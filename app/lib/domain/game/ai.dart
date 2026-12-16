import 'dart:math';

import '../scorekeeper/team.dart';
import 'cards.dart';
import 'truco_game.dart';

enum AiLevel {
  easy('Fácil'),
  medium('Médio'),
  hard('Difícil');

  const AiLevel(this.label);
  final String label;
}

/// A computer player's temper, on top of its level. Neutral is 0 / 1.
class BotStyle {
  const BotStyle({
    this.raise = 0,
    this.facao = 1,
    this.run = 0,
    this.slowplay = 1,
    this.reraise = 0,
  });

  /// Added to the chance of winning needed to call truco (negative: calls
  /// more; for the easy level, taken off the chance of calling at random).
  final double raise;

  /// Times the usual chance of passing facão.
  final double facao;

  /// Added to how sure it must be to accept (positive: runs more).
  final double run;

  /// Times the usual chance of keeping quiet with a hand all but won.
  final double slowplay;

  /// Added to the chance needed to raise over a call (seis on a truco).
  final double reraise;

  static const neutral = BotStyle();
}

/// Computer player. It only sees a [PlayerView], like a human would.
///
/// * easy: mostly random cards, random bets;
/// * medium: sensible card play, bets on a quick estimate of the hand;
/// * hard: simulates many possible deals of the unknown cards to pick the
///   card and the bet with the best odds, and bluffs now and then.
class TrucoBot {
  TrucoBot(
    this.level, {
    Random? random,
    this.style = BotStyle.neutral,
    this.raiseWeights,
  }) : _random = random ?? Random();

  /// How much a raise from each seat says about their cards (the weight of
  /// a good card in their hand when they call): about 1.8 for someone who
  /// calls with good cards, 1 for someone who calls at random (an easy
  /// computer, "truca à toa"). Null: 1.8 for everyone.
  final List<double>? raiseWeights;

  final AiLevel level;
  final Random _random;

  /// The player's temper: how often they call, bluff, run (see [Persona]).
  final BotStyle style;

  String? _partnerSignal;
  String? _partnerAdvice;
  bool _adviceFromPerson = false;

  /// [partnerSignal]: what the partner signalled this round ("call": they
  /// close it, play low; "help": play strong).
  ///
  /// [partnerAdvice]: answering a raise, what the partner said they'd do
  /// ("accept", "fold" or "raise"); [adviceFromPerson] when a person said
  /// it (weighed a bit more: they may know things the computer doesn't).
  GameAction decide(
    PlayerView v, {
    String? partnerSignal,
    String? partnerAdvice,
    bool adviceFromPerson = false,
  }) {
    _partnerSignal = partnerSignal;
    _partnerAdvice = partnerAdvice;
    _adviceFromPerson = adviceFromPerson;
    final legal = v.legalActions;
    if (legal.isEmpty) throw StateError('no legal action for ${v.seat}');
    if (v.iron) {
      // Nobody sees their cards in a "mão de ferro".
      final plays = legal.whereType<PlayCard>().where((p) => !p.covered);
      return plays.elementAt(_random.nextInt(plays.length));
    }
    return switch (v.phase) {
      GamePhase.decision => _decision(v),
      GamePhase.raisePending => _answerRaise(v, legal),
      _ => _onTurn(v, legal),
    };
  }

  // ------------------------------------------------------------ betting --

  int get _samples => switch (level) {
    AiLevel.easy => 0,
    AiLevel.medium => 40,
    AiLevel.hard => 220,
  };

  GameAction _decision(PlayerView v) {
    if (level == AiLevel.easy) {
      return _random.nextDouble() < 0.6 ? Accept(v.seat) : Fold(v.seat);
    }
    var p = winProbability(v, samples: _samples);
    // Leading the first round, our good cards are out of position: whoever
    // plays after can kill them cheaply.
    if (level == AiLevel.hard && teamOfSeat(nextSeat(v.dealer)) == v.team) {
      p -= 0.08;
    }
    // Playing risks the decision value; running gives away the base value.
    final play = v.rules.decisionHandValue;
    final run = v.rules.baseValue;
    final threshold = (play - run) / (2 * play);
    final opp = v.scoreOf(v.team.other);
    // If running loses the game anyway, always play.
    if (opp + run >= v.rules.targetScore) return Accept(v.seat);
    return p > threshold + _noise(0.08) ? Accept(v.seat) : Fold(v.seat);
  }

  GameAction _answerRaise(PlayerView v, List<GameAction> legal) {
    // Winning what they ask already wins us the game: raising again gains
    // us nothing and lets them win the game with it (doze when nove was
    // already enough).
    final canReraise =
        legal.any((a) => a is Raise) &&
        v.scoreOf(v.team) + v.rules.stakes[v.pending!.toLevel] <
            v.rules.targetScore;
    if (level == AiLevel.easy) {
      // Even a beginner sees a hand already decided: nothing left can beat
      // the card on the table (or nothing can lose).
      final sure = _sureOutcome(v);
      if (sure == false) return Fold(v.seat);
      if (sure == true) return Accept(v.seat);
      // A beginner mostly does what the partner says.
      final advice = _partnerAdvice;
      if (advice != null && _random.nextDouble() < 0.75) {
        return switch (advice) {
          'raise' when canReraise => Raise(v.seat),
          'fold' => Fold(v.seat),
          _ => Accept(v.seat),
        };
      }
      final r = _random.nextDouble();
      if (canReraise && r < 0.05) return Raise(v.seat);
      return r < (0.65 - style.run).clamp(0.1, 0.95)
          ? Accept(v.seat)
          : Fold(v.seat);
    }
    final pending = v.pending!;
    final current = v.rules.stakes[v.stakeLevel];
    final asked = v.rules.stakes[pending.toLevel];
    // A raise says the other team likes its cards; a raise over our own
    // call ("seis!" after our truco) is rarely a facão: the risk is too
    // big. The hard bot weighs both in its simulation (and still takes a
    // little off a re-raise); the medium one takes a bit off for each.
    final reraise = pending.toLevel >= 2;
    final theirs = opponentRaises(v);
    final p =
        winProbability(v, samples: _samples) -
        (level == AiLevel.hard
            ? (reraise ? 0.06 : 0)
            : 0.08 + 0.1 * theirs.reraises) -
        style.run +
        _adviceShift(v);
    final opp = v.scoreOf(v.team.other);
    if (opp + current >= v.rules.targetScore) {
      // Running ends the game: fight.
      return canReraise && p > 0.7 ? Raise(v.seat) : Accept(v.seat);
    }
    if (canReraise && p > 0.78 + style.reraise + _noise(0.05)) {
      return Raise(v.seat);
    }
    // Accepting is worth p*asked - (1-p)*asked; running costs `current`.
    final accept = (2 * p - 1) * asked;
    // Now and then the hard bot calls a truco it would run from, so a facão
    // doesn't always work against it; never with a hand that is hopeless,
    // and seldom for a careful player.
    final bluffCall =
        level == AiLevel.hard &&
        p > 0.2 &&
        _random.nextDouble() < 0.06 * style.facao;
    return accept > -current + _noise(0.3) || bluffCall
        ? Accept(v.seat)
        : Fold(v.seat);
  }

  /// How much the partner's opinion moves the chance of winning: their
  /// cards are partly hidden from this player, so "Joga!" or "Seis!" says
  /// they can help, "Corre!" that they can't. A hand already decided (no
  /// hidden card can change it) doesn't listen.
  double _adviceShift(PlayerView v) {
    final advice = _partnerAdvice;
    if (advice == null || _sureOutcome(v) != null) return 0;
    final weight = _adviceFromPerson ? 1.25 : 1.0;
    return weight *
        switch (advice) {
          'raise' => 0.14,
          'accept' => 0.07,
          _ => -0.12,
        };
  }

  /// true when the hand is surely won, false when surely lost, null when
  /// it still depends on hidden cards (every sampled deal agrees).
  bool? _sureOutcome(PlayerView v) {
    final p = winProbability(v, samples: 40);
    if (p <= 0.001) return false;
    if (p >= 0.999) return true;
    return null;
  }

  /// What this player would answer to the raise if it were theirs to
  /// answer: the advice of the partner of whoever must answer.
  GameAction suggestAnswer(PlayerView v) {
    _partnerAdvice = null;
    final p = v.pending!;
    return _answerRaise(v, [
      Accept(v.seat),
      Fold(v.seat),
      if (p.toLevel + 1 < v.rules.stakes.length) Raise(v.seat),
    ]);
  }

  GameAction _onTurn(PlayerView v, List<GameAction> legal) {
    final canRaise = legal.any((a) => a is Raise);
    if (canRaise && _wantsToRaise(v)) return Raise(v.seat);
    return _chooseCard(v, legal);
  }

  bool _wantsToRaise(PlayerView v) {
    final ours = v.scoreOf(v.team);
    // No point raising a hand that already wins the game.
    if (ours + v.handValue >= v.rules.targetScore) return false;
    final leading = v.currentPlays.isEmpty;
    // About to lead ("tornar") right after killing the last round: at a
    // real table the truco comes before the kill, almost never after it
    // (killing first already tells them we're strong).
    final last = v.rounds.isEmpty ? null : v.rounds.last;
    final justKilled =
        leading && last != null && !last.tied && last.topSeat == v.seat;
    switch (level) {
      case AiLevel.easy:
        // Never a truco on a hand already lost.
        if (_sureOutcome(v) == false) return false;
        return _random.nextDouble() < (0.08 - style.raise).clamp(0.01, 0.5);
      case AiLevel.medium:
        if (justKilled) {
          return _facaoAffordable(v) && _random.nextDouble() < 0.01;
        }
        final p = winProbability(v, samples: _samples);
        // A truco that gives them the game if lost wants a sure hand.
        final risky = !_facaoAffordable(v);
        return p > (risky ? 0.85 : 0.72) + style.raise + _noise(0.06) ||
            (!risky &&
                !_theyKnowTheyWin(v) &&
                _random.nextDouble() < 0.03 * style.facao);
      case AiLevel.hard:
        if (justKilled) {
          return _facaoAffordable(v) && _random.nextDouble() < 0.01;
        }
        // Cards that kill this round: the truco goes before playing one,
        // judged by how the hand goes after the kill.
        final top = v.currentPlays.fold<int>(
          -2,
          (m, p) => max(m, v.strengthOf(p)),
        );
        final killers = [
          if (!leading)
            for (final c in v.hand)
              if (v.strength(c) > top) c,
        ];
        var (:p, :gain) = raiseGain(v);
        if (killers.isNotEmpty && v.hand.length > 1) {
          for (final c in killers) {
            final k = raiseGain(v, firstCard: c);
            p = max(p, k.p);
            gain = max(gain, k.gain);
          }
        }
        // The last card and nothing can beat it: asking more costs
        // nothing (they run and give what they'd lose anyway, or take it
        // and lose more).
        if (v.hand.length == 1 && p >= 0.999) return true;
        // A hand that is all but won: let the other team get excited and
        // call truco (then raise them); ask before the last kill.
        if (p > 0.9 && v.hand.length > 1) {
          final lastKill = killers.isNotEmpty && v.hand.length == 2;
          if (!lastKill && _random.nextDouble() < 0.8 * style.slowplay) {
            return false;
          }
        }
        // Opening the hand with truco is rarely right: the first round is
        // still a guess. Only at the extremes, and not always: a very
        // strong hand, or a very weak one (a 4-4-4) to passar facão, so
        // an opening truco can't be read as strength.
        if (v.rounds.isEmpty && leading) {
          if (p > 0.85 + _noise(0.03)) return _random.nextDouble() < 0.35;
          final weak = v.hand.every((c) => v.strength(c) <= 3); // 7 or less
          if (weak) {
            return _facaoAffordable(v) &&
                _random.nextDouble() < 0.3 * style.facao;
          }
          return false;
        }
        // A good chance isn't enough: they run from the deals that are
        // bad for them, so the truco has to gain over playing on. And it
        // has to gain more the earlier it comes: waiting a round shows
        // more cards (the partner's, theirs), and the truco "fechando" in
        // the second round, or on the last card, is better informed.
        final wait = v.hand.length >= 3
            ? 0.8
            : v.hand.length == 2
            ? 0.15
            : 0.0;
        // A truco that hands them the game if lost (they at 9, say): only
        // with a hand all but won. Playing on, a lost hand gives them one
        // tento; this one gives them everything.
        final risky = !_facaoAffordable(v);
        if (p > (risky ? 0.9 : 0.62) + style.raise + _noise(0.03) &&
            gain > wait + 3 * style.raise + _noise(0.05)) {
          return true;
        }
        // Rare "facão", late in the hand when fewer cards are hidden;
        // never when they can see they win, nor when a call would give
        // them the game.
        return v.rounds.isNotEmpty &&
            p < 0.3 &&
            !_theyKnowTheyWin(v) &&
            _facaoAffordable(v) &&
            _random.nextDouble() < 0.04 * style.facao;
    }
  }

  /// A facão called makes them win the game with what it asks: too dear.
  static bool _facaoAffordable(PlayerView v) =>
      v.scoreOf(v.team.other) + v.rules.stakes[v.stakeLevel + 1] <
      v.rules.targetScore;

  double _noise(double amp) => (_random.nextDouble() * 2 - 1) * amp;

  // ---------------------------------------------------------- card play --

  GameAction _chooseCard(PlayerView v, List<GameAction> legal) {
    final hand = v.hand;
    if (level == AiLevel.easy && _random.nextDouble() < 0.55) {
      return PlayCard(v.seat, hand[_random.nextInt(hand.length)]);
    }
    Card card;
    final signal = _partnerSignal;
    if (signal != null && hand.length > 1 && level != AiLevel.easy) {
      // The partner (contra-pé or pé) asked: "call" leaves the round to
      // them (lowest card), "help" asks for the strongest.
      final byStrength = [...hand]
        ..sort((a, b) => v.strength(a).compareTo(v.strength(b)));
      return PlayCard(
        v.seat,
        signal == 'help' ? byStrength.last : byStrength.first,
      );
    }
    if (level == AiLevel.hard && hand.length > 1) {
      card = _bestCardBySimulation(v);
    } else {
      final strengths = [for (final c in hand) v.strength(c)];
      card =
          hand[heuristicPick(
            strengths,
            current: [
              for (final p in v.currentPlays) (p.seat, v.strengthOf(p)),
            ],
            seat: v.seat,
            roundWinners: [for (final r in v.rounds) r.winner],
          )];
    }
    // A card that changes nothing in this round may go face down, hiding
    // information for the truco still to come. Never one that wins or
    // ties (after the first round a tie decides the hand), never in the
    // last round and never when nobody can raise any more (mão de onze,
    // stake at its top): then there is nothing to hide it for.
    if (level == AiLevel.hard &&
        v.canCover &&
        hand.length > 1 &&
        _raisesAhead(v) &&
        _changesNothing(v, card) &&
        _random.nextDouble() < 0.5) {
      return PlayCard(v.seat, card, covered: true);
    }
    // Leading after winning the first with the hand all but won (the gato
    // kept for the third): a low card face down looks weak, so they keep
    // their good cards and may call truco, instead of spending a manilha
    // to beat a card shown.
    if (level == AiLevel.hard &&
        v.canCover &&
        v.currentPlays.isEmpty &&
        v.rounds.length == 1 &&
        v.rounds.first.winner == v.team &&
        hand.length > 1 &&
        _raisesAhead(v) &&
        !v.rules.isManilha(card, vira: v.vira) &&
        winProbability(v, samples: 120) > 0.9) {
      return PlayCard(v.seat, card, covered: true);
    }
    return PlayCard(v.seat, card);
  }

  /// Can anyone still call or raise in this hand? Not in a mão de onze
  /// (or with both teams at 11), nor once the stake is at its top.
  static bool _raisesAhead(PlayerView v) =>
      v.decisionTeam == null &&
      !v.bothAtDecision &&
      v.stakeLevel + 1 < v.rules.stakes.length;

  /// Whether playing [card] face up leaves this round exactly as a face-down
  /// card would: it neither wins nor ties it for the team.
  bool _changesNothing(PlayerView v, Card card) {
    if (v.currentPlays.isEmpty) return false;
    var mine = -1, theirs = -1;
    for (final p in v.currentPlays) {
      final s = v.strengthOf(p);
      if (teamOfSeat(p.seat) == v.team) {
        mine = max(mine, s);
      } else {
        theirs = max(theirs, s);
      }
    }
    final open = max(mine, v.strength(card));
    return (open.compareTo(theirs)).sign == (mine.compareTo(theirs)).sign;
  }

  /// Keeps the heuristic card unless simulations clearly favour another.
  Card _bestCardBySimulation(PlayerView v) {
    final hand = v.hand;
    final strengths = [for (final c in hand) v.strength(c)];
    final usual =
        hand[heuristicPick(
          strengths,
          current: [for (final p in v.currentPlays) (p.seat, v.strengthOf(p))],
          seat: v.seat,
          roundWinners: [for (final r in v.rounds) r.winner],
        )];
    // Leading a round that decides the hand (the first tied or lost, or
    // one each): the strongest card. A low one only wins in the
    // simulations because the rules of thumb there let the next player
    // answer it cheaply; a real player beats it with what it takes, and
    // our best card would never have played.
    // Unless we know the partner holds a better card than any of ours
    // (seen for some reason): then the lowest, keeping our best for the
    // next round in case this one ties.
    final first = v.rounds.isEmpty ? null : v.rounds.first;
    if (v.currentPlays.isEmpty &&
        first != null &&
        (first.winner != v.team || v.rounds.length > 1)) {
      final ours = strengths.reduce(max);
      final partnerBest = (v.partnerHand ?? const <Card>[]).fold<int>(
        -1,
        (m, c) => max(m, v.strength(c)),
      );
      if (partnerBest > ours) {
        return hand.reduce((a, b) => v.strength(a) <= v.strength(b) ? a : b);
      }
      return usual;
    }
    // Every card is judged on the same deals of the hidden cards, so the
    // comparison isn't noise; the usual card wins only a real tie.
    final seed = _random.nextInt(1 << 30);
    double chance(Card c) =>
        winProbability(v, samples: 160, firstCard: c, sampler: Random(seed));
    // Winning this round ends the hand and the hand ends the game (a mão de
    // onze, say): among cards that do as well, the strongest, to close it
    // now. In other hands the lower card (or a truco) may be the play.
    final decides =
        first != null &&
        (first.tied || first.winner == v.team) &&
        v.currentPlays.isNotEmpty &&
        v.scoreOf(v.team) + v.handValue >= v.rules.targetScore;
    var best = usual;
    var bestScore = chance(usual) + (decides ? 0 : 0.005);
    for (final c in hand) {
      if (c == usual) continue;
      final score = chance(c);
      final better =
          score > bestScore + 1e-9 ||
          (decides &&
              (score - bestScore).abs() < 1e-9 &&
              v.strength(c) > v.strength(best));
      if (better) {
        bestScore = score;
        best = c;
      }
    }
    return best;
  }

  /// Whether the other team would take a truco with these cards (what is
  /// left in both their hands): a manilha, two 2s or 3s, or one with the
  /// first round already theirs. They know their own cards; whoever
  /// calls truco doesn't, and they run exactly from the deals the caller
  /// would have won anyway.
  static bool _wouldAccept(List<int> cards, List<Team?> rounds, Team team) {
    var good = 0;
    for (final c in cards) {
      if (c >= 10) return true;
      if (c >= 8) good++;
    }
    final firstOurs = rounds.isNotEmpty && rounds.first == team;
    return good >= 2 || (good == 1 && firstOurs);
  }

  /// What calling the next raise now is worth over not calling it, in
  /// points (per hand): they run from the deals that are bad for them and
  /// take the ones that are good, so the chance of winning that counts is
  /// the one in the deals they take, not the overall one.
  ({double p, double gain}) raiseGain(PlayerView v, {Card? firstCard}) {
    final deals = <({double weight, double win, bool accepts})>[];
    final p = winProbability(
      v,
      samples: _samples,
      firstCard: firstCard,
      deals: deals,
    );
    final current = v.rules.stakes[v.stakeLevel].toDouble();
    final asked = v.rules.stakes[v.stakeLevel + 1].toDouble();
    var raise = 0.0, total = 0.0;
    for (final d in deals) {
      total += d.weight;
      raise += d.weight * (d.accepts ? asked * (2 * d.win - 1) : current);
    }
    if (total == 0) return (p: p, gain: 0);
    final quiet = current * (2 * p - 1);
    return (p: p, gain: raise / total - quiet);
  }

  /// The other team can see they win this round, and with it the hand:
  /// their card on the table beats every card not yet played. A facão
  /// then fools nobody.
  static bool _theyKnowTheyWin(PlayerView v) {
    if (v.currentPlays.isEmpty) return false;
    var theirs = -2, ours = -2;
    for (final p in v.currentPlays) {
      final s = v.strengthOf(p);
      if (teamOfSeat(p.seat) == v.team) {
        ours = max(ours, s);
      } else {
        theirs = max(theirs, s);
      }
    }
    if (theirs <= ours) return false;
    final known = v.knownCards;
    final unplayed = [
      for (final c in fullDeck)
        if (!known.contains(c)) c,
      ...v.hand,
      ...?v.partnerHand,
    ];
    if (unplayed.any((c) => v.strength(c) >= theirs)) return false;
    // Winning this round must win them the hand.
    final w = [for (final r in v.rounds) r.winner];
    return handOutcomeOf([...w, v.team.other])?.winner == v.team.other;
  }

  // --------------------------------------------------------- simulation --

  /// The other team's raises in this hand: whether they called the truco,
  /// and how many times they raised over a call of ours. Raises alternate
  /// between the teams, so theirs are every other level down from their
  /// last one.
  static ({bool truco, int reraises}) opponentRaises(PlayerView v) {
    final p = v.pending;
    final int top;
    if (p != null && p.team == v.team.other) {
      top = p.toLevel;
    } else if (v.lastRaiser == v.team.other) {
      top = v.stakeLevel;
    } else if (v.lastRaiser == v.team) {
      top = v.stakeLevel - 1;
    } else {
      top = 0;
    }
    if (top <= 0) return (truco: false, reraises: 0);
    final truco = top.isOdd;
    return (truco: truco, reraises: (top + 1) ~/ 2 - (truco ? 1 : 0));
  }

  /// Chance that this seat's team wins the current hand, estimated by
  /// dealing the unknown cards at random [samples] times and playing the
  /// rest of the hand out with [heuristicPick] for everyone.
  double winProbability(
    PlayerView v, {
    required int samples,
    Card? firstCard,
    Random? sampler,
    List<({double weight, double win, bool accepts})>? deals,
  }) {
    if (samples <= 0) return 0.5;
    final dealer = sampler ?? _random;
    final known = v.knownCards;
    final pool = [
      for (final c in fullDeck)
        if (!known.contains(c)) c,
    ];
    final partner = partnerOf(v.seat);
    final partnerHand = v.partnerHand;
    final seesPartner =
        partnerHand != null && partnerHand.length == v.handCountOf(partner);
    // The hard bot reads a raise from the other team as a sign of strength
    // and gives more weight to deals where they hold good cards.
    final oppRaised =
        level == AiLevel.hard &&
        (v.pending?.team == v.team.other || v.lastRaiser == v.team.other);
    final raiser = v.pending?.team == v.team.other ? v.pending!.seat : null;
    final raiseWeight = raiser == null ? 1.8 : (raiseWeights?[raiser] ?? 1.8);
    // A truco says they like their cards, as much as that player's trucos
    // usually mean. A raise over ours (seis on our truco, doze on our nove)
    // says a lot more: they have seen the risk, and only a player who calls
    // at random (an easy computer) makes one without the cards; and it
    // speaks of manilhas more than of 2s and 3s.
    final (:truco, :reraises) = oppRaised
        ? opponentRaises(v)
        : (truco: false, reraises: 0);
    final overWeight = raiseWeight > 1 ? max(raiseWeight, 1.8) : raiseWeight;
    final goodWeight =
        (truco ? raiseWeight : 1) * pow(overWeight, reraises).toDouble();
    final manilhaWeight =
        (truco ? raiseWeight : 1) * pow(overWeight, 2 * reraises).toDouble();
    final gameForThem =
        v.stakeLevel + 1 < v.rules.stakes.length &&
        v.scoreOf(v.team.other) + v.rules.stakes[v.stakeLevel + 1] >=
            v.rules.targetScore;
    var wins = 0.0, total = 0.0;
    for (var i = 0; i < samples; i++) {
      pool.shuffle(dealer);
      var k = 0;
      final hands = List<List<int>>.generate(4, (s) {
        if (s == v.seat) return [for (final c in v.hand) v.strength(c)];
        // Partner cards we may see (all, or just one when we dealt); the
        // rest are drawn at random like everyone else's.
        final seen = s == partner
            ? (partnerHand ?? const <Card>[])
            : const <Card>[];
        final n = v.handCountOf(s) - seen.length;
        final h = [
          for (final c in seen) v.strength(c),
          for (var j = 0; j < n; j++) v.strength(pool[k + j]),
        ];
        k += n;
        return h;
      });
      var weight = 1.0;
      if (oppRaised) {
        for (final s in [nextSeat(v.seat), nextSeat(partner)]) {
          for (final str in hands[s]) {
            if (str >= 10) {
              weight *= manilhaWeight;
            } else if (str >= 8) {
              weight *= goodWeight;
            }
          }
        }
      }
      final current = [
        for (final p in v.currentPlays) (p.seat, v.strengthOf(p)),
      ];
      final roundWinners = [for (final r in v.rounds) r.winner];
      final forced = firstCard == null ? null : (v.seat, v.strength(firstCard));
      total += weight;
      // With the game in reach (what we'd ask wins it for them), they
      // take anything.
      final accepts = deals == null
          ? false
          : gameForThem ||
                _wouldAccept(
                  [...hands[nextSeat(v.seat)], ...hands[nextSeat(partner)]],
                  roundWinners,
                  v.team.other,
                );
      final double value;
      if (seesPartner) {
        // Both hands of our team are known: play the rest out with every
        // seat choosing its best card, instead of rules of thumb that can
        // waste a manilha (keep the salmoura when the pé has espadilha).
        value = bestPlayValue(
          hands: hands,
          current: current,
          turn: v.turn,
          roundWinners: roundWinners,
          team: v.team,
          forcedFirst: forced,
        );
      } else {
        final w = simulateHand(
          hands: hands,
          current: current,
          turn: v.turn,
          roundWinners: roundWinners,
          forcedFirst: forced,
        );
        value = w == v.team
            ? 1
            : w == null
            ? 0.5
            : 0;
      }
      wins += weight * value;
      deals?.add((weight: weight, win: value, accepts: accepts));
    }
    return wins / total;
  }
}

/// The value of the rest of a hand for [team] (1 won, 0.5 every round
/// tied, 0 lost) when every seat sees every card and plays its best:
/// [team] maximizes, the other team minimizes. Hands hold card strengths;
/// [forcedFirst] is the card the seat on turn must play first.
double bestPlayValue({
  required List<List<int>> hands,
  required List<(int, int)> current,
  required int turn,
  required List<Team?> roundWinners,
  required Team team,
  (int, int)? forcedFirst,
}) {
  double solve(List<(int, int)> plays, int seat, List<Team?> winners) {
    final outcome = handOutcomeOf(winners);
    if (outcome != null) {
      return outcome.winner == null
          ? 0.5
          : outcome.winner == team
          ? 1
          : 0;
    }
    if (plays.length == 4) {
      var best = -2;
      for (final p in plays) {
        best = max(best, p.$2);
      }
      final top = plays.where((p) => p.$2 == best).toList();
      final teams = top.map((p) => teamOfSeat(p.$1)).toSet();
      // A tie: whoever led the tied round leads again (as in the game).
      return solve(
        const [],
        teams.length == 1 ? top.first.$1 : plays.first.$1,
        [...winners, teams.length == 1 ? teams.single : null],
      );
    }
    final hand = hands[seat];
    if (hand.isEmpty) return 0.5;
    final ours = teamOfSeat(seat) == team;
    double? result;
    final tried = <int>{};
    for (var i = 0; i < hand.length; i++) {
      final card = hand[i];
      // Equal strengths play the same; one is enough.
      if (!tried.add(card)) continue;
      if (forcedFirst != null &&
          plays.length == current.length &&
          winners.length == roundWinners.length &&
          seat == forcedFirst.$1 &&
          card != forcedFirst.$2) {
        continue;
      }
      hand.removeAt(i);
      final value = solve([...plays, (seat, card)], nextSeat(seat), winners);
      hand.insert(i, card);
      if (result == null || (ours ? value > result : value < result)) {
        result = value;
      }
      // Can't do better than winning (or worse than losing).
      if (ours ? result == 1 : result == 0) break;
    }
    return result ?? 0.5;
  }

  return solve(current, turn, roundWinners);
}

/// Plays out the rest of a hand with [heuristicPick] for every seat and
/// returns the winning team (null if every round tied). Hands hold card
/// strengths; [hands] is consumed.
Team? simulateHand({
  required List<List<int>> hands,
  required List<(int, int)> current,
  required int turn,
  required List<Team?> roundWinners,
  (int, int)? forcedFirst,
}) {
  final winners = [...roundWinners];
  final plays = [...current];
  var seat = turn;
  var forced = forcedFirst;
  while (true) {
    final outcome = handOutcomeOf(winners);
    if (outcome != null) return outcome.winner;
    while (plays.length < 4) {
      final h = hands[seat];
      int idx;
      if (forced != null && forced.$1 == seat) {
        idx = h.indexOf(forced.$2);
        forced = null;
      } else {
        idx = heuristicPick(
          h,
          current: plays,
          seat: seat,
          roundWinners: winners,
        );
      }
      plays.add((seat, h.removeAt(idx)));
      seat = nextSeat(seat);
    }
    var best = -2;
    for (final p in plays) {
      best = max(best, p.$2);
    }
    final top = plays.where((p) => p.$2 == best).toList();
    final teams = top.map((p) => teamOfSeat(p.$1)).toSet();
    winners.add(teams.length == 1 ? teams.single : null);
    // A tie: whoever led the tied round leads again (as in the game).
    seat = teams.length == 1 ? top.first.$1 : plays.first.$1;
    plays.clear();
  }
}

/// Index of the card a sensible player would play from [hand] (strengths),
/// given the plays of the round so far as (seat, strength).
int heuristicPick(
  List<int> hand, {
  required List<(int, int)> current,
  required int seat,
  required List<Team?> roundWinners,
}) {
  int idxMin() {
    var i = 0;
    for (var j = 1; j < hand.length; j++) {
      if (hand[j] < hand[i]) i = j;
    }
    return i;
  }

  int idxMax() {
    var i = 0;
    for (var j = 1; j < hand.length; j++) {
      if (hand[j] > hand[i]) i = j;
    }
    return i;
  }

  if (hand.length == 1) return 0;
  final team = teamOfSeat(seat);
  // Losing this round loses the hand (first lost or tied, or one each).
  final decisive =
      roundWinners.isNotEmpty &&
      (roundWinners.first != team || roundWinners.length > 1);
  if (current.isEmpty) {
    // After winning the first, lead low: the partner, closer to the pé,
    // answers if needed, and the strong card stays for the third round.
    if (roundWinners.isNotEmpty) return decisive ? idxMax() : idxMin();
    // First round: whoever leads is far from the pé. Lead low and let the
    // partner (closer to the pé) play the strong card: a 3 led here can be
    // killed by a manilha, while kept it may come back with us at the pé.
    return idxMin();
  }
  var bestOpp = -2, bestOurs = -2;
  for (final (s, str) in current) {
    if (teamOfSeat(s) == team) {
      bestOurs = max(bestOurs, str);
    } else {
      bestOpp = max(bestOpp, str);
    }
  }
  // Second to play: the partner is the pé and plays after both opponents.
  // Win cheaply when a plain card does it; otherwise keep the manilhas and
  // leave the round to the partner, unless the round decides the hand.
  if (current.length == 1 && teamOfSeat(current.first.$1) != team) {
    var cheap = -1;
    for (var j = 0; j < hand.length; j++) {
      if (hand[j] > bestOpp && (cheap < 0 || hand[j] < hand[cheap])) cheap = j;
    }
    if (cheap >= 0 && (hand[cheap] < 10 || decisive)) return cheap;
    return idxMin();
  }
  // Partner is winning: save the good cards, unless an opponent still plays
  // after us and partner's card is weak.
  final last = current.length == 3;
  if (bestOurs > bestOpp && (last || bestOurs >= 8)) return idxMin();
  // The first round is ours (or tied) and this one closes the hand, with an
  // opponent still to play: close it with the strongest card ("fechar"),
  // not a middling one they can beat.
  // Only if that card wins the round now: a lost round takes the lowest.
  final closes =
      roundWinners.isNotEmpty &&
      roundWinners.length == 1 &&
      roundWinners.first != team.other &&
      hand[idxMax()] > bestOpp;
  if (closes && !last) return idxMax();
  final target = max(bestOpp, bestOurs > bestOpp ? bestOurs : -2);
  var pick = -1;
  for (var j = 0; j < hand.length; j++) {
    if (hand[j] > target && (pick < 0 || hand[j] < hand[pick])) pick = j;
  }
  if (pick >= 0) return pick;
  // Tie the round ("amarrar") when that already wins us the hand.
  if (roundWinners.isNotEmpty && roundWinners.first == team) {
    final tie = hand.indexOf(bestOpp);
    if (tie >= 0) return tie;
  }
  return idxMin();
}
