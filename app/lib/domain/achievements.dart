/// Achievements unlocked by the server from confirmed ranked games.
/// Ids match supabase/migrations/20261110000004_achievements.sql and
/// 20261111030000_game_achievements.sql.
enum Achievement {
  firstGame(
    'first_game',
    'Primeira mão',
    'Termine sua primeira partida rankeada.',
  ),
  firstWin('first_win', 'Primeira vitória', 'Vença uma partida rankeada.'),
  veteran10('veteran_10', 'Veterano', 'Jogue 10 partidas rankeadas.'),
  veteran50('veteran_50', 'Veterano de mesa', 'Jogue 50 partidas rankeadas.'),
  veteran100('veteran_100', 'Lenda do truco', 'Jogue 100 partidas rankeadas.'),
  shutout(
    'shutout',
    'Uh! Doze a zero!',
    'Vença uma partida por 12 x 0.',
    hidden: true,
  ),
  comeback(
    'comeback',
    'Virada histórica',
    'Vença depois de estar perdendo por 8 tentos ou mais.',
    hidden: true,
  ),
  streak5('streak_5', 'Embalado', 'Vença 5 partidas rankeadas seguidas.'),
  loyalPartner(
    'loyal_partner',
    'Parceiro fiel',
    'Jogue 10 partidas rankeadas com o mesmo parceiro.',
  ),
  revenge(
    'revenge',
    'Revanche',
    'Vença a dupla que ganhou de você na partida anterior.',
    hidden: true,
  ),
  groupGame(
    'group_game',
    'Turma formada',
    'Jogue uma partida rankeada valendo para um grupo.',
  ),

  // The truco game (ranked games only; see lib/domain/game/game_feats.dart).
  gameFirstWin(
    'game_first_win',
    'Primeira vitória no jogo',
    'Vença uma partida rankeada de truco no app.',
  ),
  gameWins10(
    'game_wins_10',
    'Truqueiro',
    'Vença 10 partidas rankeadas de truco no app.',
  ),
  gameShutout(
    'game_shutout',
    'Passa negão, passa loirinha!',
    'Vença uma partida de truco no app por 12 x 0.',
    hidden: true,
  ),
  gameTruco12(
    'game_truco_12',
    'Doze!',
    'Ganhe uma mão com o truco aceito valendo 12.',
    hidden: true,
  ),
  gameRanWon(
    'game_ran_won',
    'Correu e ganhou',
    'Corra de um truco e ainda vença a partida.',
  ),
  gameIronHand('game_iron_hand', 'Mão de ferro', 'Ganhe uma mão de ferro.'),
  gameComadre(
    'game_comadre',
    'Jogo de comadre',
    'Vença uma partida sem ninguém pedir ou aceitar truco.',
    hidden: true,
  ),
  gameAceRiver(
    'game_ace_river',
    'Ace on the river',
    'Ganhe uma mão jogando o ás de espadas na última rodada.',
  ),
  game666(
    'game_666',
    'Besta enjaulada',
    'Ganhe uma mão em que você recebeu três 6.',
    hidden: true,
  ),
  gameSeisBurro(
    'game_seis_burro',
    'Seis! Burro!',
    'Ganhe uma mão com o adversário correndo do seu seis.',
    hidden: true,
  ),
  gameCasalMaior(
    'game_casal_maior',
    'Casal maior',
    'Ganhe uma mão em que você recebeu o gato e a copas.',
  ),
  gameCasalMenor(
    'game_casal_menor',
    'Casal menor',
    'Ganhe uma mão em que você recebeu a salmoura e a espadilha.',
  ),
  gameCasalPreto(
    'game_casal_preto',
    'Casal preto',
    'Ganhe uma mão em que você recebeu a espadilha e o gato.',
  ),
  gameCasalVermelho(
    'game_casal_vermelho',
    'Casal vermelho',
    'Ganhe uma mão em que você recebeu a salmoura e a copas.',
  ),

  // Tournaments (unlocked by the server: supabase/functions/game/tournament.ts).
  tourFirst('tour_first', 'Estreante', 'Jogue uma partida de torneio.'),
  tourChampion('tour_champion', 'Campeão!', 'Vença um torneio.'),
  tourChampion3('tour_champion_3', 'Tricampeão', 'Vença 3 torneios.'),
  tourComeback(
    'tour_comeback',
    'Fênix',
    'Seja campeão depois de cair para a repescagem.',
    hidden: true,
  ),
  tourUnbeaten(
    'tour_unbeaten',
    'Invictos',
    'Vença um torneio todos contra todos sem perder nenhum jogo.',
  ),
  tourBo5Final(
    'tour_bo5_final',
    'Contra a variância',
    'Vença uma final melhor de 5.',
  ),
  tourKnockout(
    'tour_knockout',
    'Rei do mata-mata',
    'Vença um torneio mata-mata.',
  ),
  tourClean(
    'tour_clean',
    'Direto ao título',
    'Vença um torneio com repescagem sem nunca cair para ela.',
  ),
  tourRoundRobin(
    'tour_round_robin',
    'Pontos corridos',
    'Vença um torneio todos contra todos.',
  ),
  tourRandomPartner(
    'tour_random_partner',
    'Máquina Mortífera',
    'Vença um torneio com um parceiro sorteado pelo app.',
    hidden: true,
  ),
  tourCup(
    'tour_cup',
    'A taça do mundo é nossa',
    'Vença um torneio no formato copa.',
  ),

  // Tournaments against the computer (on the device; the app reports them).
  cpuChampion(
    'cpu_champion',
    'Campeão de sofá',
    'Vença um torneio contra o computador.',
  ),
  cpuChampion5(
    'cpu_champion_5',
    'Estante de troféus',
    'Vença 5 torneios contra o computador.',
  ),
  cpuChampion25(
    'cpu_champion_25',
    'Sala de troféus',
    'Vença 25 torneios contra o computador.',
  ),
  cpuKnockout(
    'cpu_knockout',
    'Sem segunda chance',
    'Vença um mata-mata contra o computador, sem repescagem ou sem cair '
        'para ela.',
  ),
  cpuDouble(
    'cpu_double',
    'Volta por cima',
    'Seja campeão contra o computador depois de cair para a repescagem.',
    hidden: true,
  ),
  cpuRoundRobin(
    'cpu_round_robin',
    'Regularidade',
    'Vença um torneio todos contra todos contra o computador.',
  ),
  cpuCup('cpu_cup', 'Copeiro', 'Vença uma copa contra o computador.'),
  cpuAllFormats(
    'cpu_all_formats',
    'Grand Slam',
    'Vença contra o computador nos quatro formatos: mata-mata sem '
        'repescagem, mata-mata com repescagem, todos contra todos e copa.',
  ),
  cpuEight(
    'cpu_eight',
    'Chave cheia',
    'Vença um torneio de 8 duplas contra o computador.',
  ),
  cpuUnbeaten(
    'cpu_unbeaten',
    'Sem perder um jogo',
    'Seja campeão contra o computador sem perder nenhum jogo.',
  ),
  cpuBo5Final(
    'cpu_bo5_final',
    'Final de cinco',
    'Vença uma final melhor de 5 contra o computador.',
  ),
  cpuShutoutFinal(
    'cpu_shutout_final',
    'Baile na final',
    'Ganhe um jogo da final por 12 × 0 contra o computador.',
    hidden: true,
  ),
  cpuRandomPartner(
    'cpu_random_partner',
    'Deixa o sorteio decidir',
    'Seja campeão contra o computador com o parceiro sorteado.',
  ),
  cpuEasyPartner(
    'cpu_easy_partner',
    'Carregou o piano',
    'Seja campeão contra o computador com um parceiro de nível fácil.',
    hidden: true,
  ),
  cpuPartners10(
    'cpu_partners_10',
    'Rei da mesa',
    'Seja campeão contra o computador com 10 parceiros diferentes.',
  ),

  // Treinar: the exam at the end of each level (a game with the professor).
  courseBasic(
    'course_basic',
    'Formado no ensino fundamental',
    'Passe na prova do nível básico do Treinamento.',
  ),
  courseIntermediate(
    'course_intermediate',
    'Formado no ensino médio',
    'Passe na prova do nível intermediário do Treinamento.',
  ),
  courseAdvanced(
    'course_advanced',
    'Colação de grau',
    'Passe na prova do nível avançado do Treinamento.',
  ),
  courseAll(
    'course_all',
    'Dominou a cartilha',
    'Passe nas três provas do Treinamento: sabe a cartilha de cor.',
    hidden: true,
  );

  const Achievement(
    this.id,
    this.title,
    this.description, {
    this.hidden = false,
  });

  final String id;
  final String title;
  final String description;

  /// Secret until unlocked, like in Google Play Games: a surprise.
  final bool hidden;

  /// From the app's truco game (not the scorekeeper).
  bool get game => id.startsWith('game_');

  /// From tournaments.
  bool get tournament => id.startsWith('tour_');

  /// From tournaments against the computer.
  bool get cpu => id.startsWith('cpu_');

  /// From the Treinar exams.
  bool get course => id.startsWith('course_');

  static Achievement? byId(String id) {
    for (final a in values) {
      if (a.id == id) return a;
    }
    return null;
  }
}
