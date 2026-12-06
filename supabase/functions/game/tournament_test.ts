// deno test supabase/functions/game/tournament_test.ts
// Whole tournaments against the in-memory database.
import { Game, type Json } from "./game.ts";
import {
  CUP_KO_ROUND,
  cupGroups,
  cupKnockout,
  doubleElimination,
  FINAL_ROUND,
  knockoutFirstRound,
  roundRobin,
  standings,
  Tournaments,
} from "./tournament.ts";
import { spectatorView } from "./game.ts";
import { asDb, assert, FakeDb, playToEnd, refused } from "./fake_db.ts";

function people(db: FakeDb, ids: string[], premium: string[] = []) {
  for (const id of ids) {
    db.tables.profiles.push({ id, display_name: id, is_premium: premium.includes(id) });
  }
  return new Map(ids.map((id) => [id, {
    t: new Tournaments(asDb(db), id, false, id),
    g: new Game(asDb(db), id, false, id),
  }]));
}

/** Plays every game of [match] in its room; returns how many were played. */
async function playMatch(db: FakeDb, match: Json, all: ReturnType<typeof people>) {
  const room = () => db.tables.game_rooms.find((r) => r.id === match.room_id)!;
  const teams = db.tables.tournament_teams;
  const a = teams.find((t) => t.id === match.team_a)!;
  const b = teams.find((t) => t.id === match.team_b)!;
  // Null: the computer plays that seat.
  const seats = [a.player_a, b.player_a, a.player_b, b.player_b] as (string | null)[];
  const people = seats.flatMap((id, i) => id ? [[i, id] as [number, string]] : []);
  const code = room().code as string;
  for (const [, id] of people) {
    if (!db.tables.game_seats.some((s) => s.room_id === room().id && s.user_id === id)) {
      await all.get(id)!.g.join({ code });
    }
  }
  let games = 0;
  for (; games < 6; games++) {
    if (room().status !== "playing") {
      if (match.status === "done") break;
      await all.get(people[people.length - 1][1])!.g.start({ roomId: room().id });
    }
    await playToEnd(db, room().id as string, new Map(people.map(([i, id]) => [i, all.get(id)!.g])));
    if (match.status === "done") {
      games++;
      break;
    }
  }
  return games;
}

const live = (db: FakeDb) =>
  db.tables.tournament_matches.find((m) =>
    m.status !== "done" && m.team_b && m.room_id
  );

/** Achievement ids unlocked by [user]. */
function feats(db: FakeDb, user: unknown): string[] {
  return db.tables.achievements_unlocked
    .filter((r) => r.user_id === user).map((r) => r.achievement as string).sort();
}

/** The champion team's players. */
function champions(db: FakeDb): string[] {
  const t = db.tables.tournaments[0];
  const team = db.tables.tournament_teams.find((x) => x.id === t.champion)!;
  return [team.player_a as string, team.player_b as string];
}

Deno.test("spectators never see covered cards", () => {
  const v = spectatorView({
    hand: ["4p"],
    partner: ["7c"],
    myTurn: true,
    plays: [{ s: 0, c: "Ae", x: true }, { s: 1, c: "3o" }],
    rounds: [{ p: [{ s: 2, c: "Kc", x: true }], t: 2 }],
  });
  assert((v.hand as unknown[]).length === 0 && !("partner" in v) && !("myTurn" in v));
  const plays = v.plays as Json[];
  assert(!("c" in plays[0]) && plays[1].c === "3o");
  assert(!("c" in ((v.rounds as Json[])[0].p as Json[])[0]));
});

Deno.test("draws: byes and round robin rounds", () => {
  const ko = knockoutFirstRound(["a", "b", "c", "d", "e"]);
  assert(ko.length === 4);
  assert(ko.filter(([, b]) => b === null).length === 3, "3 byes");
  const rr = roundRobin(["a", "b", "c", "d", "e"]);
  assert(rr.length === 5, "5 rounds for 5 teams");
  const pairs = new Set(rr.flat().map(([x, y]) => [x, y].sort().join()));
  assert(pairs.size === 10, "everyone plays everyone once");
});

Deno.test("knockout with pairs, a best-of-3 final", async () => {
  const db = new FakeDb();
  const ids = Array.from({ length: 10 }, (_, i) => `p${i}`);
  const all = people(db, ids, ["p0"]);
  const owner = all.get("p0")!.t;
  await refused(() => all.get("p1")!.t.create({ name: "Copa" }), "premium_required");
  const { id } = await owner.create({
    name: "Copa do sofá",
    format: "knockout",
    entry: "pairs",
    maxTeams: 8,
    bestOf: 1,
    finalBestOf: 3,
    rules: { tempo: 0 },
  });
  for (let i = 0; i < 10; i += 2) {
    const { code } = await all.get(ids[i])!.t.register({ tournamentId: id, as: "pair" }) as Json;
    if (i === 0) {
      await refused(
        () => all.get(ids[1])!.t.register({ tournamentId: id, as: "join", code: "ZZZZ" }),
        "bad_team_code",
      );
    }
    await all.get(ids[i + 1])!.t.register({ tournamentId: id, as: "join", code });
  }
  await refused(
    () => all.get("p3")!.t.register({ tournamentId: id, as: "pair" }),
    "already_registered",
  );
  await refused(() => all.get("p1")!.t.start({ tournamentId: id }), "not_owner");
  await owner.start({ tournamentId: id });
  const t = db.tables.tournaments[0];
  assert(t.status === "running");
  const first = db.tables.tournament_matches.filter((m) => m.round === 1);
  assert(first.length === 4 && first.filter((m) => m.status === "done").length === 3);
  // Nobody else gets into a match room.
  const m = live(db)!;
  const code = db.tables.game_rooms.find((r) => r.id === m.room_id)!.code;
  const zz = people(db, ["zz"]).get("zz")!;
  const outsider = zz.g;
  await refused(() => outsider.join({ code }), "not_in_match");
  await refused(() => outsider.watch({ roomId: m.room_id }), "not_in_tournament");
  // "Chamar os jogadores": only someone of the match; the others are called.
  await refused(() => zz.t.call({ roomId: m.room_id }), "not_in_match");
  {
    const a = db.tables.tournament_teams.find((x) => x.id === m.team_a)!;
    const called = await all.get(a.player_a as string)!.t.call({ roomId: m.room_id }) as Json;
    assert(called.called === 3, `called ${called.called}`);
  }

  // Someone of another pair watches the match: no cards in hand.
  {
    const teams = db.tables.tournament_teams;
    const playing = [m.team_a, m.team_b];
    const watcher = teams.find((x) => !playing.includes(x.id))!.player_a as string;
    const a = teams.find((x) => x.id === m.team_a)!;
    const b = teams.find((x) => x.id === m.team_b)!;
    for (const p of [a.player_a, b.player_a, a.player_b, b.player_b]) {
      await all.get(p as string)!.g.join({ code });
    }
    const seen = await all.get(watcher)!.g.watch({ roomId: m.room_id }) as Json;
    assert(seen.status === "playing", `status ${seen.status}`);
    const frame = seen.frame as Json;
    assert(Array.isArray(frame.hand) && (frame.hand as unknown[]).length === 0, "no hand");
    assert(!("mustAnswer" in frame) && !("partner" in frame));
  }

  let final = 0;
  for (let i = 0; i < 10 && t.status === "running"; i++) {
    const next = live(db);
    assert(next, "a match to play");
    const games = await playMatch(db, next, all);
    if (next.best_of === 3) final = games;
  }
  assert((t.status as string) === "finished", `status ${t.status}`);
  assert(typeof t.champion === "string");
  assert(final >= 2 && final <= 3, `final had ${final} games`);
  const last = db.tables.tournament_matches.at(-1)!;
  assert(last.round === 3 && last.winner === t.champion);
  // Achievements: the champions'; everyone who played gets "Estreante".
  for (const p of champions(db)) {
    assert(
      feats(db, p).join() === "tour_champion,tour_first,tour_knockout",
      `champion feats ${feats(db, p)}`,
    );
  }
  const playedSomething = db.tables.achievements_unlocked
    .filter((r) => r.achievement === "tour_first").length;
  assert(playedSomething >= 6, `estreantes ${playedSomething}`);
  assert(!db.tables.achievements_unlocked.some((r) => r.achievement === "tour_bo5_final"));
});

Deno.test("round robin of people alone; walkovers", async () => {
  const db = new FakeDb();
  const ids = Array.from({ length: 7 }, (_, i) => `s${i}`);
  const all = people(db, ids, ["s0"]);
  const { id } = await all.get("s0")!.t.create({
    name: "Rodízio",
    format: "round_robin",
    entry: "solo",
    maxTeams: 8,
  });
  await refused(
    () => all.get("s1")!.t.register({ tournamentId: id, as: "pair" }),
    "solo_only",
  );
  for (const p of ids) await all.get(p)!.t.register({ tournamentId: id, as: "solo" });
  await all.get("s0")!.t.start({ tournamentId: id });
  // 7 people: 3 pairs, one left out.
  assert(db.tables.tournament_teams.length === 3);
  assert(db.tables.tournament_teams.every((x) => x.player_b));
  const matches = db.tables.tournament_matches;
  assert(matches.length === 3, `${matches.length} matches`);
  // Round 1: one team shows up, the other doesn't.
  const m = matches.find((x) => x.round === 1)!;
  const team = db.tables.tournament_teams.find((x) => x.id === m.team_a)!;
  const code = db.tables.game_rooms.find((r) => r.id === m.room_id)!.code;
  await all.get(team.player_a as string)!.g.join({ code });
  const sweeper = new Tournaments(asDb(db), "", false, "");
  assert((await sweeper.sweep()).decided === 0, "not late yet");
  for (const x of matches) x.deadline = new Date(Date.now() - 1000).toISOString();
  assert((await sweeper.sweep()).decided === 3);
  assert(m.winner === m.team_a && m.walkover === true);
  assert(matches.filter((x) => x.winner === null).length === 2, "both lost");
  assert(db.tables.tournaments[0].status === "finished");
  // A pair drawn by the app won (by walkover: no game, no "Estreante"; a
  // match both teams lost by walkover: not unbeaten).
  for (const p of champions(db)) {
    assert(
      feats(db, p).join() === "tour_champion,tour_random_partner,tour_round_robin",
      `feats ${feats(db, p)}`,
    );
  }
});

Deno.test("slow knockout: games start by themselves", async () => {
  const db = new FakeDb();
  const ids = Array.from({ length: 8 }, (_, i) => `l${i}`);
  const all = people(db, ids, ["l0"]);
  const { id } = await all.get("l0")!.t.create({
    name: "Lentinho",
    format: "knockout",
    entry: "both",
    maxTeams: 4,
    bestOf: 3,
    rules: { lento: 2 },
  });
  for (const p of ids.slice(0, 4)) await all.get(p)!.t.register({ tournamentId: id, as: "solo" });
  const { code } = await all.get("l4")!.t.register({ tournamentId: id, as: "pair" }) as Json;
  await all.get("l5")!.t.register({ tournamentId: id, as: "join", code });
  await all.get("l6")!.t.register({ tournamentId: id, as: "pair" });
  await all.get("l0")!.t.start({ tournamentId: id });
  // l0..l3 alone + l6 waiting: two pairs drawn, one left out.
  assert(db.tables.tournament_teams.length === 3, "3 teams");
  const rooms = db.tables.game_rooms;
  assert(rooms.length === 1 && rooms[0].status === "playing", "slow match already on");
  assert(db.tables.game_seats.length === 4);
  const m = live(db)!;
  await playMatch(db, m, all);
  assert(m.status === "done");
  assert(((m.games_a as number) + (m.games_b as number)) >= 2, "a series");
});

Deno.test("double elimination bracket: shape", () => {
  for (const n of [3, 4, 5, 8, 11, 16]) {
    const ms = doubleElimination(Array.from({ length: n }, (_, i) => `t${i}`));
    const size = 2 ** Math.ceil(Math.log2(Math.max(n, 4)));
    // Winners: size - 1 matches; losers: size - 2; two grand finals.
    assert(ms.filter((m) => m.bracket === "winners").length === size - 1, `w ${n}`);
    assert(ms.filter((m) => m.bracket === "losers").length === size - 2, `l ${n}`);
    assert(ms.filter((m) => m.bracket === "final").length === 2);
  }
});

Deno.test("repescagem: nobody is out with one loss", async () => {
  const db = new FakeDb();
  const ids = Array.from({ length: 10 }, (_, i) => `d${i}`);
  const all = people(db, ids, ["d0"]);
  const { id } = await all.get("d0")!.t.create({
    name: "Repescagem",
    format: "double_elimination",
    entry: "pairs",
    maxTeams: 8,
    bestOf: 1,
    finalBestOf: 1,
    rules: { tempo: 0 },
  });
  for (let i = 0; i < 10; i += 2) {
    const { code } = await all.get(ids[i])!.t.register({ tournamentId: id, as: "pair" }) as Json;
    await all.get(ids[i + 1])!.t.register({ tournamentId: id, as: "join", code });
  }
  await all.get("d0")!.t.start({ tournamentId: id });
  const t = db.tables.tournaments[0];
  for (let i = 0; i < 40 && t.status === "running"; i++) {
    const next = live(db);
    assert(next, "a match to play");
    await playMatch(db, next, all);
  }
  assert((t.status as string) === "finished", `status ${t.status}`);
  // Every team but the champion lost exactly twice (or once, if it only
  // lost the second grand final... that is still two losses overall).
  const losses = new Map<string, number>();
  for (const m of db.tables.tournament_matches) {
    if (m.status !== "done" || !m.team_b || !m.winner) continue;
    const lost = m.winner === m.team_a ? m.team_b : m.team_a;
    losses.set(lost as string, (losses.get(lost as string) ?? 0) + 1);
  }
  for (const team of db.tables.tournament_teams) {
    const n = losses.get(team.id as string) ?? 0;
    if (team.id === t.champion) assert(n <= 1, "champion lost at most once");
    else assert(n === 2, `team lost ${n} times`);
  }
  const reset = db.tables.tournament_matches.find((m) => m.round === FINAL_ROUND + 1)!;
  assert(reset.status === "done");
  // Came back through the repescagem, or went straight to the title.
  const droppedOnce = db.tables.tournament_matches.some((m) =>
    m.bracket === "winners" && m.status === "done" && m.team_b &&
    (m.team_a === t.champion || m.team_b === t.champion) && m.winner !== t.champion
  );
  for (const p of champions(db)) {
    const f = feats(db, p);
    assert(f.includes("tour_knockout") && f.includes("tour_champion"));
    assert(f.includes(droppedOnce ? "tour_comeback" : "tour_clean"), `feats ${f}`);
    assert(!f.includes(droppedOnce ? "tour_clean" : "tour_comeback"));
  }
});

Deno.test("round robin plays round by round; the champions are congratulated", async () => {
  const db = new FakeDb();
  const ids = Array.from({ length: 8 }, (_, i) => `r${i}`);
  const all = people(db, ids, ["r0"]);
  const { id } = await all.get("r0")!.t.create({
    name: "Pontos corridos",
    format: "round_robin",
    entry: "pairs",
    maxTeams: 4,
    rules: { tempo: 0 },
  });
  for (let i = 0; i < 8; i += 2) {
    const { code } = await all.get(ids[i])!.t.register({ tournamentId: id, as: "pair" }) as Json;
    await all.get(ids[i + 1])!.t.register({ tournamentId: id, as: "join", code });
  }
  await all.get("r0")!.t.start({ tournamentId: id });
  const matches = db.tables.tournament_matches;
  const opened = () => matches.filter((m) => m.room_id).map((m) => m.round as number);
  assert(matches.length === 6, `${matches.length} matches`);
  assert(opened().length === 2 && opened().every((r) => r === 1), `opened ${opened()}`);
  const t = db.tables.tournaments[0];
  for (let i = 0; i < 10 && t.status === "running"; i++) {
    const next = live(db);
    assert(next, "a match to play");
    const round = next.round as number;
    assert(
      matches.filter((m) => (m.round as number) < round).every((m) => m.status === "done"),
      "earlier rounds over",
    );
    await playMatch(db, next, all);
  }
  assert((t.status as string) === "finished", `status ${t.status}`);
  assert(opened().length === 6, "every match got its room");
  const lostAGame = matches.some((m) =>
    (m.team_a === t.champion && (m.games_b as number) > 0) ||
    (m.team_b === t.champion && (m.games_a as number) > 0)
  );
  for (const p of champions(db)) {
    const f = feats(db, p);
    assert(f.includes("tour_round_robin") && !f.includes("tour_knockout"));
    assert(f.includes("tour_unbeaten") === !lostAGame, `feats ${f}`);
  }
});

Deno.test("copa: groups and the crossed knockout", () => {
  const ids = (n: number) => Array.from({ length: n }, (_, i) => `t${i}`);
  assert(cupGroups(ids(5)).length === 1, "one group below 6");
  assert(cupGroups(ids(6)).map((g) => g.length).join() === "3,3");
  assert(cupGroups(ids(11)).length === 2);
  assert(cupGroups(ids(12)).length === 4);
  assert(cupGroups(ids(32)).every((g) => g.length === 4) && cupGroups(ids(32)).length === 8);
  const ko = cupKnockout([["a1", "a2"], ["b1", "b2"], ["c1", "c2"], ["d1", "d2"]]);
  assert(
    ko.map((p) => p.join("-")).join() === "a1-b2,c1-d2,b1-a2,d1-c2",
    `${ko.map((p) => p.join("-"))}`,
  );
  assert(cupKnockout([["a1", "a2", "a3"]]).map((p) => p.join("-")).join() === "a1-a2");
});

Deno.test("copa: groups round by round, then semifinals and the final", async () => {
  const db = new FakeDb();
  const ids = Array.from({ length: 12 }, (_, i) => `c${i}`);
  const all = people(db, ids, ["c0"]);
  const { id } = await all.get("c0")!.t.create({
    name: "Copa",
    format: "cup",
    entry: "pairs",
    maxTeams: 8,
    finalBestOf: 3,
    shutoutEnds: true,
    rules: { tempo: 0 },
  });
  for (let i = 0; i < 12; i += 2) {
    const { code } = await all.get(ids[i])!.t.register({ tournamentId: id, as: "pair" }) as Json;
    await all.get(ids[i + 1])!.t.register({ tournamentId: id, as: "join", code });
  }
  await all.get("c0")!.t.start({ tournamentId: id });
  const matches = db.tables.tournament_matches;
  // 6 pairs: two groups of 3, 3 rounds (one rests each round).
  assert(matches.length === 6, `${matches.length} group matches`);
  assert(new Set(matches.map((m) => m.group_no)).size === 2);
  const t = db.tables.tournaments[0];
  for (let i = 0; i < 20 && t.status === "running"; i++) {
    const next = live(db);
    assert(next, "a match to play");
    if ((next.round as number) < CUP_KO_ROUND) {
      assert(
        matches.filter((m) => (m.round as number) < (next.round as number))
          .every((m) => m.status === "done"),
        "earlier group rounds over",
      );
    } else {
      assert(
        matches.filter((m) => (m.round as number) < CUP_KO_ROUND)
          .every((m) => m.status === "done"),
        "groups over before the knockout",
      );
    }
    await playMatch(db, next, all);
  }
  assert((t.status as string) === "finished", `status ${t.status}`);
  const ko = matches.filter((m) => (m.round as number) >= CUP_KO_ROUND);
  assert(ko.length === 3, `${ko.length} knockout matches`);
  const final = ko.find((m) => m.round === CUP_KO_ROUND + 1)!;
  assert(final.best_of === 3 && final.winner === t.champion);
  // The semifinals cross the groups.
  const group = (team: unknown) =>
    matches.find((m) => m.group_no != null && (m.team_a === team || m.team_b === team))!
      .group_no;
  for (const m of ko.filter((x) => x.round === CUP_KO_ROUND)) {
    assert(group(m.team_a) !== group(m.team_b), "crossed");
  }
  for (const p of champions(db)) {
    const f = feats(db, p);
    assert(f.includes("tour_cup") && !f.includes("tour_knockout"), `feats ${f}`);
  }
});

Deno.test("completed with the computer: a partner for who is alone, computer pairs", async () => {
  const db = new FakeDb();
  const ids = ["h0", "h1", "h2"];
  const all = people(db, ids, ["h0"]);
  const { id } = await all.get("h0")!.t.create({
    name: "Com o computador",
    format: "knockout",
    entry: "pairs",
    maxTeams: 8,
    bestOf: 3,
    botLevel: "easy",
    rules: { tempo: 0 },
  });
  const { code } = await all.get("h0")!.t.register({ tournamentId: id, as: "pair" }) as Json;
  await all.get("h1")!.t.register({ tournamentId: id, as: "join", code });
  // h2's partner never came: the computer plays with h2.
  await all.get("h2")!.t.register({ tournamentId: id, as: "pair" });
  await all.get("h0")!.t.start({ tournamentId: id });
  const teams = db.tables.tournament_teams;
  assert(teams.length === 8, `${teams.length} teams`);
  const lone = teams.find((x) => x.player_a === "h2")!;
  assert(lone.bot_b === true && !lone.player_b && lone.name_b, "a computer partner");
  const bots = teams.filter((x) => x.bot_a && x.bot_b);
  assert(bots.length === 6 && bots.every((x) => !x.player_a && x.name_a && x.name_b));
  const matches = db.tables.tournament_matches;
  // Computer against computer: decided at once (a best of 3).
  const cpu = matches.filter((m) =>
    bots.some((x) => x.id === m.team_a) && bots.some((x) => x.id === m.team_b) && m.round === 1
  );
  assert(cpu.length >= 1 && cpu.every((m) => m.status === "done" && !m.room_id), "computer matches played");
  assert(cpu.every((m) => Math.max(m.games_a as number, m.games_b as number) === 2));
  const t = db.tables.tournaments[0];
  for (let i = 0; i < 10 && t.status === "running"; i++) {
    const next = live(db);
    if (!next) break;
    await playMatch(db, next, all);
  }
  assert((t.status as string) === "finished", `status ${t.status}`);
  assert(matches.filter((m) => m.round === 3).length === 1 && t.champion, `a champion ${JSON.stringify(matches.map((m) => [m.round, m.slot, m.status, !!m.winner]))} ${t.champion}`);
  // Nobody counts the computer for achievements.
  assert(db.tables.achievements_unlocked.every((r) => typeof r.user_id === "string"));
});

Deno.test("one person and the computer, in every format", async () => {
  for (const format of ["knockout", "double_elimination", "round_robin", "cup"]) {
    const db = new FakeDb();
    const all = people(db, ["z0"], ["z0"]);
    const { id } = await all.get("z0")!.t.create({
      name: "Sozinho",
      format,
      entry: "solo",
      maxTeams: format === "cup" ? 8 : 4,
      botLevel: "hard",
      rules: { tempo: 0 },
    });
    await all.get("z0")!.t.register({ tournamentId: id, as: "solo" });
    await all.get("z0")!.t.start({ tournamentId: id });
    const t = db.tables.tournaments[0];
    for (let i = 0; i < 30 && t.status === "running"; i++) {
      const next = live(db);
      assert(next, `${format}: a match to play`);
      await playMatch(db, next, all);
    }
    assert((t.status as string) === "finished" && t.champion, `${format}: ${t.status}`);
  }
});

Deno.test("leaving a tournament game gives it up (W.O.)", async () => {
  const db = new FakeDb();
  const ids = Array.from({ length: 8 }, (_, i) => `w${i}`);
  const all = people(db, ids, ["w0"]);
  const { id } = await all.get("w0")!.t.create({
    name: "Sem fujão",
    format: "knockout",
    entry: "pairs",
    maxTeams: 4,
    rules: { tempo: 0 },
  });
  for (let i = 0; i < 8; i += 2) {
    const { code } = await all.get(ids[i])!.t.register({ tournamentId: id, as: "pair" }) as Json;
    await all.get(ids[i + 1])!.t.register({ tournamentId: id, as: "join", code });
  }
  await all.get("w0")!.t.start({ tournamentId: id });
  const m = live(db)!;
  const room = () => db.tables.game_rooms.find((r) => r.id === m.room_id)!;
  const teams = db.tables.tournament_teams;
  const a = teams.find((t) => t.id === m.team_a)!;
  const b = teams.find((t) => t.id === m.team_b)!;
  for (const p of [a.player_a, b.player_a, a.player_b, b.player_b]) {
    await all.get(p as string)!.g.join({ code: room().code });
  }
  assert(room().status === "playing", `status ${room().status}`);
  await all.get(a.player_a as string)!.g.leave({ roomId: room().id });
  assert(m.status === "done", `match ${m.status}`);
  assert(m.winner === b.id, "the other pair wins");
  assert(room().status === "finished");
  assert(room().wins_b === 1);
});

Deno.test("standings: confronto direto breaks a tie on wins before the balance", () => {
  const m = (id: string, a: string, b: string, winner: string, sa: number, sb: number) => ({
    id, tournament_id: "t", round: 1, slot: 0, team_a: a, team_b: b,
    room_id: null, deadline: null, status: "done" as const, winner,
    games_a: 0, games_b: 0, best_of: 1, score_a: sa, score_b: sb,
    walkover: false, present: [],
  });
  // x and y both win twice; y has the better balance but x beat y.
  const table = standings(["x", "y", "z", "w"], [
    m("1", "x", "y", "x", 12, 10),
    m("2", "x", "z", "z", 2, 12),
    m("3", "x", "w", "x", 12, 10),
    m("4", "y", "z", "y", 12, 0),
    m("5", "y", "w", "y", 12, 0),
    m("6", "z", "w", "w", 0, 12),
  ]);
  assert(table[0].team === "x" && table[1].team === "y", JSON.stringify(table));
});

Deno.test("standings: in series, a 2 × 0 counts more than a 2 × 1", () => {
  const m = (id: string, a: string, b: string, winner: string, ga: number, gb: number) => ({
    id, tournament_id: "t", round: 1, slot: 0, team_a: a, team_b: b,
    room_id: null, deadline: null, status: "done" as const, winner,
    games_a: ga, games_b: gb, best_of: 3, score_a: 24, score_b: 24,
    walkover: false, present: [],
  });
  // x and y win two series each; x beat y, but y won its series 2 × 0.
  const table = standings(["x", "y", "z", "w"], [
    m("1", "x", "y", "x", 2, 1),
    m("2", "x", "z", "z", 1, 2),
    m("3", "x", "w", "x", 2, 1),
    m("4", "y", "z", "y", 2, 0),
    m("5", "y", "w", "y", 2, 0),
    m("6", "z", "w", "w", 0, 2),
  ]);
  assert(table[0].team === "y" && table[1].team === "x", JSON.stringify(table));
});
