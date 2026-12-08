import 'dart:math';

import 'ai.dart';

/// A computer player with a name and a way of playing: six or more for each
/// level, drawn for every game against the computer.
class Persona {
  const Persona(this.name, this.level, this.blurb, this.style);

  final String name;
  final AiLevel level;

  /// One line on how they play.
  final String blurb;
  final BotStyle style;
}

const personas = <Persona>[
  // Fácil.
  Persona('Zeca', AiLevel.easy, 'truca à toa', BotStyle(raise: -0.17)),
  Persona('Tonho', AiLevel.easy, 'medroso, corre fácil', BotStyle(run: 0.3)),
  Persona(
    'Bia',
    AiLevel.easy,
    'iniciante, aceita quase tudo',
    BotStyle(run: -0.25),
  ),
  Persona(
    'Biba',
    AiLevel.easy,
    'tem medo de trucar e de aceitar truco',
    BotStyle(raise: 0.06, run: 0.25),
  ),
  Persona('Rugilo', AiLevel.easy, 'joga no instinto', BotStyle()),
  Persona('Bean', AiLevel.easy, 'gosta de trucar', BotStyle(raise: -0.1)),
  Persona('Soriane', AiLevel.easy, 'equilibrada', BotStyle()),
  // Médio.
  Persona(
    'Dona Cida',
    AiLevel.medium,
    'só truca com jogo',
    BotStyle(raise: 0.08, facao: 0.2),
  ),
  Persona(
    'Juca Facão',
    AiLevel.medium,
    'passa facão demais',
    BotStyle(facao: 4),
  ),
  Persona('Tião', AiLevel.medium, 'equilibrado', BotStyle()),
  Persona('Satrustegue', AiLevel.medium, 'equilibrado', BotStyle()),
  Persona('Roy', AiLevel.medium, 'paga muito truco', BotStyle(run: -0.06)),
  Persona(
    'Índio',
    AiLevel.medium,
    'joga fechado, truca com jogo',
    BotStyle(raise: 0.05, facao: 0.5),
  ),
  Persona(
    'Buiú',
    AiLevel.medium,
    'truca à toa',
    BotStyle(raise: -0.06, facao: 1.5),
  ),
  Persona(
    'Prego',
    AiLevel.medium,
    'agarrado, quase não corre',
    BotStyle(run: -0.08),
  ),
  // Difícil.
  Persona(
    'Seu Lúcio',
    AiLevel.hard,
    'calculista, quase nunca passa facão',
    BotStyle(raise: 0.03, facao: 0.2, reraise: 0.05),
  ),
  Persona(
    'Valdo',
    AiLevel.hard,
    'agressivo, pede seis por cima',
    BotStyle(raise: -0.05, reraise: -0.1),
  ),
  Persona(
    'Marta',
    AiLevel.hard,
    'segura mão boa e deixa o adversário trucar',
    BotStyle(slowplay: 1.2, run: -0.03),
  ),
  Persona('Cido', AiLevel.hard, 'passa muito facão', BotStyle(facao: 4)),
  Persona('Gidalte', AiLevel.hard, 'equilibrado', BotStyle()),
  Persona(
    'Damian',
    AiLevel.hard,
    'não corre de seis e pede por cima',
    BotStyle(reraise: -0.08, run: -0.02),
  ),
  Persona(
    'Passo Longo',
    AiLevel.hard,
    'ousado, truca cedo',
    BotStyle(raise: -0.04, facao: 1.5),
  ),
];

List<Persona> personasOf(AiLevel level) => [
  for (final p in personas)
    if (p.level == level) p,
];

/// Partner and two opponents (seats 2, 1, 3), all different people.
({Persona partner, Persona right, Persona left}) drawPersonas(
  AiLevel partnerLevel,
  AiLevel opponentLevel,
  Random random,
) {
  final partner = (personasOf(partnerLevel)..shuffle(random)).first;
  final others = personasOf(opponentLevel).where((p) => p != partner).toList()
    ..shuffle(random);
  return (partner: partner, right: others[0], left: others[1]);
}

Persona? personaNamed(String name) =>
    personas.where((p) => p.name == name).firstOrNull;
