import 'dart:math';

import 'package:flutter_test/flutter_test.dart';
import 'package:truco/domain/game/ai.dart';
import 'package:truco/domain/game/game_session.dart';
import 'package:truco/domain/game/rules.dart';
import 'package:truco/domain/game/truco_game.dart';
import 'package:truco/domain/scorekeeper/team.dart';

GameSession people({List<Map<String, Object?>> log = const []}) => GameSession(
  rules: TrucoRules.paulista,
  seed: 5,
  firstDealer: 3,
  bots: const [null, null, null, null],
  log: log,
);

void main() {
  group('drawing a card for the first dealer', () {
    GameSession drawing({
      List<Map<String, Object?>> log = const [],
      bool draw = true,
    }) => GameSession(
      rules: TrucoRules.paulista,
      seed: 9,
      firstDealer: 1,
      bots: const [null, AiLevel.medium, null, AiLevel.medium],
      log: log,
      drawDealer: draw,
    );

    test('the highest card deals; replays the same', () {
      final s = drawing();
      final start = s.advance();
      expect(s.drawing, isTrue);
      expect(s.waitingFor, isNull);
      // The two computer players drew already.
      expect(start[0]!.last.draw!.picks.keys, containsAll([1, 3]));
      expect(start[0]!.last.draw!.canPick, isTrue);
      expect(
        () => s.act(0, s.game.legalActions(0).first),
        throwsA(isA<GameRuleError>()),
      );
      final taken = start[0]!.last.draw!.picks.values.toSet();
      final free = [
        for (var i = 0; i < 20; i++)
          if (!taken.contains(i)) i,
      ];
      s.pick(0, free[0]);
      expect(s.drawing, isTrue);
      final frames = s.pick(2, free[1]);
      expect(s.drawing, isFalse);
      final reveal = frames[0]!.firstWhere((v) => v.draw?.dealer != null).draw!;
      expect(reveal.cards, hasLength(4));
      final best = reveal.cards.entries.reduce(
        (a, b) =>
            GameSession.drawStrength(a.value) >=
                GameSession.drawStrength(b.value)
            ? a
            : b,
      );
      expect(reveal.dealer, best.key);
      expect(s.game.dealer, best.key);
      expect(frames[0]!.last.draw, isNull);
      // Rebuilt from the log (as the server does), without the flag.
      final again = drawing(log: s.log, draw: false);
      expect(again.drawing, isFalse);
      expect(again.game.dealer, best.key);
      expect(again.viewFor(0).toJson(), s.viewFor(0).toJson());
    });

    test('nobody draws in time: the dealer is drawn by lot', () {
      final s = drawing()..advance();
      final frames = s.timeout();
      expect(s.drawing, isFalse);
      expect(s.game.dealer, 1);
      expect(frames[0]!.first.draw!.timedOut, isTrue);
      expect(drawing(log: s.log, draw: false).game.dealer, 1);
    });

    test('someone drew in time: the others get a random card', () {
      final s = drawing()..advance();
      // The computers drew already: take a card none of them took.
      final taken = s.viewFor(0).draw!.picks.values.toSet();
      s.pick(
        0,
        [for (var i = 0; i < 12; i++) i].firstWhere((i) => !taken.contains(i)),
      );
      s.timeout();
      expect(s.drawing, isFalse);
      final again = drawing(log: s.log, draw: false);
      expect(again.game.dealer, s.game.dealer);
    });
  });

  test('giving a game up: the other team wins, also after a replay', () {
    final s = people();
    s.forfeit(1);
    expect(s.game.phase, GamePhase.gameOver);
    expect(s.game.winner, Team.a);
    expect(s.game.forfeited, Team.b);
    expect(s.game.scores[Team.a], TrucoRules.paulista.targetScore);
    expect(s.viewFor(0).forfeited, Team.b);
    final again = people(log: s.log);
    expect(again.game.winner, Team.a);
    expect(again.game.forfeited, Team.b);
  });

  test('missing 3 moves in a row gives a tournament game up', () {
    final s = people();
    final first = s.waitingFor!;
    var guard = 0;
    while (s.game.phase != GamePhase.gameOver && guard++ < 200) {
      s.timeout(missLimit: 3);
    }
    expect(s.log.last['t'], 'forfeit');
    final quitter = s.log.last['s']! as int;
    expect(s.game.forfeited, teamOfSeat(quitter));
    // The 3 moves before the W.O. were the computer's.
    expect(
      s.log
          .where((e) => e['s'] == quitter && e['t'] != 'forfeit')
          .toList()
          .reversed
          .take(3)
          .every((e) => e['to'] == true),
      isTrue,
    );
    expect(first, isNotNull);
  });

  test('a move of their own resets the count', () {
    final s = people();
    final seat = s.waitingFor!;
    s.timeout(missLimit: 3);
    expect(s.missedInARow(seat), 1);
    while (s.waitingFor != seat) {
      s.timeout();
    }
    final action = s.game.legalActions(seat).first;
    s.act(seat, action);
    expect(s.missedInARow(seat), 0);
  });

  group('showing the cards after a hand worth 3+', () {
    /// Truco at once, and the other team runs.
    GameSession trucoHand() {
      final s = people();
      final caller = s.waitingFor!;
      s.act(caller, Raise(caller));
      final answer = s.waitingFor!;
      s.act(answer, Fold(answer));
      return s;
    }

    test('the game waits until everyone showed or passed', () {
      final s = trucoHand();
      expect(s.game.phase, GamePhase.handOver);
      expect(s.revealing, isTrue);
      final hand = s.game.handNumber;
      final seats = [
        for (var x = 0; x < 4; x++)
          if (s.canShowFor(x)) x,
      ];
      expect(seats, hasLength(4)); // nobody played a card
      final frames = s.show(seats.first);
      expect(s.game.shown[seats.first], hasLength(3));
      // Everyone sees the shown cards.
      for (final x in seats) {
        expect(frames[x]!.last.shown[seats.first], hasLength(3));
      }
      expect(s.viewFor(seats.first).canShow, isFalse);
      for (final x in seats.skip(1)) {
        expect(s.game.handNumber, hand);
        s.pass(x);
      }
      expect(s.game.handNumber, hand + 1);
      expect(s.game.shown, isEmpty);
      expect(s.revealing, isFalse);
    });

    test('time running out deals the next hand; replays agree', () {
      final s = trucoHand();
      s.show(s.waitingFor ?? 0);
      final hand = s.game.handNumber;
      s.timeout();
      expect(s.game.handNumber, hand + 1);
      final again = people(log: s.log);
      expect(again.game.handNumber, hand + 1);
      expect(again.revealing, isFalse);
    });

    test('passing hides the question at once; bots never hold it up', () {
      final s = trucoHand();
      final seat = [
        for (var x = 0; x < 4; x++)
          if (s.canShowFor(x)) x,
      ].first;
      final frames = s.pass(seat);
      expect(frames[seat]!.first.canShow, isFalse);
      expect(frames[seat]!.first.delayMs, 0);
    });

    test('hands without truco do not wait', () {
      final s = people();
      var guard = 0;
      while (s.game.handNumber == 1 && guard++ < 50) {
        final seat = s.waitingFor!;
        s.act(seat, s.game.legalActions(seat).whereType<PlayCard>().first);
      }
      expect(s.game.handNumber, 2);
    });
  });

  group("the partner's advice on a raise", () {
    test('a person suggests; the player on turn decides; replays agree', () {
      final s = people();
      final caller = s.waitingFor!;
      s.act(caller, Raise(caller));
      final answerer = s.game.responder!;
      final partner = partnerOf(answerer);
      expect(s.viewFor(partner).canSuggest, isTrue);
      expect(s.viewFor(answerer).canSuggest, isFalse);
      expect(s.viewFor(caller).canSuggest, isFalse);
      // Advice only: the partner can't answer.
      expect(
        () => s.act(partner, Accept(partner)),
        throwsA(isA<GameRuleError>()),
      );
      final frames = s.suggest(partner, 'fold');
      expect(frames[answerer]!.last.speech[partner], 'Corre!');
      expect(s.viewFor(partner).canSuggest, isFalse);
      expect(() => s.suggest(partner, 'accept'), throwsA(isA<GameRuleError>()));
      final again = people(log: s.log);
      expect(again.viewFor(answerer).speech[partner], 'Corre!');
      s.act(answerer, Accept(answerer));
      expect(s.viewFor(partner).canSuggest, isFalse);
    });

    test('a computer partner says what it would do', () {
      // People at 0 and 3: when 3 calls truco, 0 answers and the computer
      // at 2 gives its advice.
      final s = GameSession(
        rules: TrucoRules.paulista,
        seed: 5,
        firstDealer: 3,
        bots: const [null, AiLevel.hard, AiLevel.hard, null],
      );
      s.advance();
      var guard = 0;
      while (guard++ < 200 && s.game.phase != GamePhase.raisePending) {
        final w = s.waitingFor!;
        if (w == 3 && s.game.canRaise(3)) {
          s.act(3, const Raise(3));
          break;
        }
        s.act(w, s.game.legalActions(w).whereType<PlayCard>().first);
      }
      expect(s.game.phase, GamePhase.raisePending);
      expect(s.game.responder, 0);
      expect(['Joga!', 'Corre!', 'Seis!'], contains(s.viewFor(0).speech[2]));
      expect(s.log.where((e) => e['t'] == 'suggest'), hasLength(1));
    });
  });

  group("a computer waits for its partner's opinion on a raise", () {
    /// Person at 0 and 1, computers at 2 (0's partner) and 3. Seat 1 calls
    /// truco when the computer at 2 must answer it.
    GameSession raised({List<Map<String, Object?>> log = const []}) {
      final s = GameSession(
        rules: TrucoRules.paulista,
        seed: 5,
        firstDealer: 0,
        bots: const [null, null, AiLevel.hard, AiLevel.hard],
        random: Random(3),
        log: log,
      );
      if (log.isNotEmpty) return s;
      s.advance();
      var guard = 0;
      while (guard++ < 200 && s.game.phase != GamePhase.raisePending) {
        final w = s.waitingFor!;
        if (w == 1 && s.game.canRaise(1)) {
          s.act(1, const Raise(1));
          break;
        }
        s.act(w, s.game.legalActions(w).whereType<PlayCard>().first);
      }
      return s;
    }

    test('waits; answers as soon as the person opines', () {
      final s = raised();
      expect(s.game.phase, GamePhase.raisePending);
      expect(s.game.responder, 2);
      expect(s.opining, isTrue);
      expect(s.waitingFor, isNull);
      expect(s.viewFor(0).canSuggest, isTrue);
      s.suggest(0, 'accept');
      expect(s.opining, isFalse);
      final i = s.log.lastIndexWhere((e) => e['t'] == 'suggest');
      expect(s.log[i]['s'], 0);
      expect(s.log[i + 1]['s'], 2, reason: 'the computer answers next');
      // Rebuilt from the log, the same.
      final again = raised(log: s.log);
      expect(again.opining, isFalse);
      expect(again.game.stakeLevel, s.game.stakeLevel);
    });

    test('without an opinion, answers alone when the time is up', () {
      final s = raised();
      expect(s.opining, isTrue);
      s.timeout();
      expect(s.log.any((e) => e['t'] == 'opine-end'), isTrue);
      expect(s.opining, isFalse);
      final i = s.log.lastIndexWhere((e) => e['t'] == 'opine-end');
      expect(s.log[i + 1]['s'], 2);
      final again = raised(log: s.log);
      expect(again.opining, isFalse);
    });

    test('a computer partner opines before the computer answers', () {
      final s = GameSession(
        rules: TrucoRules.paulista,
        seed: 5,
        firstDealer: 3,
        bots: const [null, AiLevel.hard, AiLevel.hard, AiLevel.hard],
        random: Random(7),
      );
      s.advance();
      var guard = 0;
      while (guard++ < 200 && !s.game.canRaise(0)) {
        final w = s.waitingFor!;
        s.act(w, s.game.legalActions(w).whereType<PlayCard>().first);
      }
      s.act(0, const Raise(0));
      final answer = s.log.indexWhere(
        (e) => e['s'] == 1 && e['t'] != 'play',
        s.log.lastIndexWhere((e) => e['t'] == 'raise' && e['s'] == 0),
      );
      expect(answer, greaterThan(0));
      expect(s.log[answer - 1], containsPair('t', 'suggest'));
      expect(s.log[answer - 1]['s'], 3);
    });

    test('the advice moves a close call', () {
      // The same answer asked many times: "Corre!" makes running more
      // likely than "Joga!".
      final s = raised();
      final v = s.game.viewFor(2);
      int accepts(String advice) {
        var n = 0;
        for (var i = 0; i < 40; i++) {
          final a = TrucoBot(
            AiLevel.medium,
            random: Random(i),
          ).decide(v, partnerAdvice: advice, adviceFromPerson: true);
          if (a is! Fold) n++;
        }
        return n;
      }

      expect(accepts('accept'), greaterThanOrEqualTo(accepts('fold')));
    });
  });

  group('signals between partners', () {
    test('the pé signals the partner before they play; the table sees it', () {
      final s = people();
      // First round: the leader and the next seat are 0-1 places; the
      // contra-pé and pé may signal while their partner hasn't played.
      final lead = s.game.turn;
      final pe = (lead + 3) % 4, contra = (lead + 2) % 4;
      expect(s.viewFor(pe).canSignal, isTrue);
      expect(s.viewFor(contra).canSignal, isTrue);
      expect(s.viewFor(lead).canSignal, isFalse);
      s.signal(contra, 'call');
      expect(s.viewFor(lead).partnerSignal, 'call');
      expect(s.viewFor(contra).mySignal, 'call');
      expect(s.viewFor(pe).partnerSignal, isNull);
      // Everyone at the table sees it, as at a real one.
      for (var x = 0; x < 4; x++) {
        expect(s.viewFor(x).signals[contra], 'call');
      }
      expect(() => s.signal(contra, 'help'), throwsA(isA<GameRuleError>()));
      // Once the leader played, the contra-pé's chance is gone.
      s.act(lead, PlayCard(lead, s.game.handOf(lead).first));
      expect(s.viewFor(contra).canSignal, isFalse);
      expect(s.viewFor(pe).canSignal, isTrue);
      final again = people(log: s.log);
      expect(again.viewFor(lead).partnerSignal, 'call');
    });

    test('a computer partner follows the signal', () {
      // Person at 0 (pé when 1 leads... ), the bot at 2 plays after.
      final s = GameSession(
        rules: TrucoRules.paulista,
        seed: 21,
        firstDealer: 0, // seat 1 leads: 2 is second, 0 is the pé
        bots: const [null, null, AiLevel.medium, AiLevel.medium],
        random: Random(4),
      );
      expect(s.game.turn, 1);
      expect(s.viewFor(0).canSignal, isTrue);
      s.signal(0, 'help');
      final hand2 = [...s.game.handOf(2)];
      s.act(1, PlayCard(1, s.game.handOf(1).first));
      final played = s.game.currentPlays.firstWhere((p) => p.seat == 2).card;
      final strongest = hand2.reduce(
        (a, b) =>
            s.rules.strength(a, vira: s.game.vira) >=
                s.rules.strength(b, vira: s.game.vira)
            ? a
            : b,
      );
      expect(played, strongest);
    });

    test('a computer calls with a real game, not with a lone gato', () {
      int calls(List<int> hand, AiLevel level) {
        final r = Random(1);
        var n = 0;
        for (var i = 0; i < 1000; i++) {
          if (botSignalFor(hand, level, r) == 'call') n++;
        }
        return n;
      }

      // Gato + 3: a game.
      expect(calls([13, 9, 2], AiLevel.hard), 1000);
      // Gato as the last card closes the round.
      expect(calls([13], AiLevel.hard), 1000);
      // Just the gato (or the copas): hard never calls, the others now and
      // then.
      expect(calls([13, 3, 1], AiLevel.hard), 0);
      expect(calls([12, 5], AiLevel.hard), 0);
      expect(calls([13, 3, 1], AiLevel.medium), inInclusiveRange(80, 250));
      expect(calls([13, 3, 1], AiLevel.easy), inInclusiveRange(250, 450));
      expect(botSignalFor([5, 3, 1], AiLevel.hard, Random(1)), 'help');
    });
  });
}
