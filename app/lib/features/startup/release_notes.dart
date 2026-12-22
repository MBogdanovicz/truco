/// What's new, shown once after an update. Add a note with the next [id]
/// for every release that has something users should know about.
class ReleaseNote {
  const ReleaseNote(this.id, this.items, {this.appOnly = const []});

  final int id;
  final List<String> items;

  /// Shown only in the Android app, never on the site (e.g. ads, which the
  /// site doesn't have).
  final List<String> appOnly;
}

const releaseNotes = <ReleaseNote>[
  ReleaseNote(1, [
    'O app avisa quando tem uma versão nova na Play Store.',
    'A tela do Premium mostra o e-mail em que a compra fica.',
    'Com a mesma conta do Google, dá para comprar o Premium para mais de '
        'um e-mail.',
  ]),
  ReleaseNote(2, [
    'Conquistas! Ganhe nas partidas rankeadas e veja no Google Play Games.',
    'Ranking em tabela, com os 12 x 0 aplicados e tomados.',
    'Doze a zero no fim da partida: quem perde passa por baixo da mesa!',
    'O link de convite de sala ou grupo abre direto no app.',
    'Escolha de grupo com busca e verificação de segurança no login.',
  ]),
  ReleaseNote(3, [
    'Conquistas no Google Play Games sem avisos repetidos, só na conta do '
        'Google ligada à sua conta do app.',
    'Ranking com o saldo médio de pontos por partida.',
    'Aviso claro ao tentar entrar na própria sala com a mesma conta em '
        'outro aparelho.',
  ]),
  ReleaseNote(
    4,
    [],
    appOnly: [
      'A versão grátis agora mostra um anúncio antes das partidas. Com o '
          'Premium, nenhum anúncio.',
    ],
  ),
  ReleaseNote(5, [
    'Novo: jogue truco contra o computador! Escolha o nível do '
        'parceiro e dos adversários (fácil, médio ou difícil).',
    'Variações de regra: manilha virada ou fixa, carta coberta, mão de '
        'ferro, ver as cartas do parceiro ao receber truco ou na mão de onze, '
        'e quem dá ver a 3ª carta do parceiro.',
    'Tela com as regras do truco.',
  ]),
  ReleaseNote(6, [
    'Novo: truco online! Crie uma sala em "Jogar truco" e chame os amigos '
        'pelo código ou link. O computador joga nos lugares vazios.',
    'Partidas online com 4 pessoas com conta contam para o ranking.',
    'Ranking com filtro: Jogo, Marcador ou Ambos.',
  ]),
  ReleaseNote(7, [
    'Novo: intime o seu grupo! Na sala, toque em "Intimar o grupo" e todos '
        'com os avisos ligados recebem um chamado para jogar.',
    'Ligue os avisos em Grupos > "Receber intimações".',
    '14 conquistas novas do jogo de truco, algumas secretas.',
  ]),
  ReleaseNote(8, [
    'Novo (Premium): modo professor! Contra o computador, ele comenta as '
        'suas jogadas, ajuda a pensar nas decisões difíceis e faz um resumo '
        'no fim da partida.',
    'Novo (Premium): Treinar, com situações de jogo e a explicação da '
        'melhor jogada.',
    'Tempo de jogada nas salas online: 10, 20 ou 30 segundos, ou sem limite.',
    'Computador mais esperto: joga em dupla com o parceiro e sabe segurar '
        'o truco.',
    'Marcador e jogo contra o computador funcionam sem internet.',
  ]),
  ReleaseNote(9, [
    'Novo: torneios! Mata-mata, repescagem ou todos contra todos, públicos '
        'ou do grupo, com inscrição por dupla ou individual. Criar é Premium; '
        'participar é grátis.',
    'Novo: partida lenta, para 4 pessoas jogarem sem combinar horário, com '
        'dias para cada jogada e aviso na sua vez.',
    'Ao receber truco, se o primeiro correr, o parceiro decide.',
    'A carta coberta aparece para o parceiro.',
    'Num jogo de torneio, quem sai da mesa (ou deixa o tempo acabar 3 '
        'vezes seguidas) entrega o jogo por W.O.',
    'Se a rodada embuchar, o pé continua o mesmo.',
    'Dá para assistir um jogo pelo código da sala e sentar à mesa quando '
        'alguém sai. Na sala, dá para levantar e sentar num lugar vago, e ver o '
        'código durante o jogo.',
  ]),
  ReleaseNote(10, [
    'Nova tela de Configurações (engrenagem na tela inicial): suas regras '
        'preferidas, o visual do placar e as notificações.',
    'Escolha como você chama as manilhas e a rodada empatada (embuchar, '
        'cangar, melar...). Só você vê.',
    'Ao criar um jogo ou torneio, as regras aparecem resumidas, com um '
        'botão para mudar só naquela partida.',
    'Os torneios encerrados agora ficam no Histórico.',
    'O Treinar agora fica na tela inicial.',
    'Mesa nova: a vira fica no meio, com o baralho por cima, e logo abaixo '
        'quanto a mão vale.',
    'Truco! Sofá de zona! Um grito na mesa quando alguém pede truco.',
    'Mostrar cartas: depois de uma mão com truco ou mão de onze, dá para '
        'mostrar as cartas que sobraram na mão para a mesa.',
    'Contra o computador, quem dá as cartas na primeira partida é decidido '
        'tirando uma carta: a maior dá.',
    'Premium: escolha a cor do feltro, o verso e a frente das cartas '
        '(Configurações > Mesa e baralho).',
    'Premium: novos visuais do marcador: Carta 10, Feijões, Lousa de giz e Palitos de fósforo (agora saindo da caixinha).',
  ]),
  ReleaseNote(11, [
    'Nas salas online, quem dá as cartas no primeiro jogo também é decidido '
        'tirando uma carta: a maior dá.',
    'Revanche continua a rodada: dá as cartas quem está depois de quem deu '
        'por último.',
    'Novas conquistas de torneio: Campeão!, Tricampeão, Invictos e outras.',
    'Treinamento renovado: 36 situações em três níveis (básico, intermediário e '
        'avançado), respondidas na própria mesa, tocando na carta ou no botão.',
    'O nível básico do Treinamento agora é grátis.',
    'Salas "cada um no seu celular" do marcador agora são grátis para criar.',
    'Sem o Premium, dá para trocar o nome uma vez.',
    'Três visuais saem com conquistas: feltro azul (Truqueiro), verso preto '
        'e dourado (Campeão!) e placar de palitos (Veterano).',
    'Nova regra opcional: o parceiro vê ou não a carta coberta.',
    'O grito da mesa ficou mais raro e só sai nos momentos tensos, com '
        'frases novas.',
    'O professor foi para o Treinamento: no fim de cada nível tem uma prova, '
        'uma partida com o professor contra o computador. Passou, ganha a '
        'conquista de formado.',
    'Jogar online: ao vivo e partida lenta na mesma seção.',
  ]),
  ReleaseNote(12, [
    'Truco como no regulamento: quem responde é o jogador da vez (o próximo '
        'a jogar). O parceiro pode dar a opinião (Joga, Corre ou Seis), mas '
        'não decide por ele. O computador parceiro também opina.',
    'Sinais: o pé e o contra-pé podem chamar o jogo (as cartas são puxadas '
        'de leve) ou pedir "por favor, me ajuda!" ao parceiro, à vista de todos.',
    'O professor e o computador difícil calculam melhor quando veem as '
        'cartas do parceiro.',
    'Fim de jogo: uma pausa antes da revanche, para ver a última carta.',
    'Tentos em vez de pontos em todo o app.',
    'O computador truca antes de matar a carta, como na mesa, e não na '
        'hora de tornar.',
    'Novo: Mãos salvas. As partidas contra o computador ficam guardadas, '
        'dá para marcar uma mão na mesa (🔖) e rever jogada a jogada. Vale '
        'também para as partidas online e de torneio, e dá para mandar o '
        'link de uma mão para os amigos.',
    'Novos adversários: três jogadores em cada nível, cada um com seu '
        'jeito de jogar. Toque no nome na mesa para ver o estilo.',
    'Entrar com passkey: crie uma em Configurações e entre com a digital, '
        'sem esperar o código por e-mail.',
    'Novo: torneio contra o computador. Escolha o parceiro e enfrente as '
        'duplas do computador em mata-mata ou todos contra todos.',
    'Regra do regulamento: mão com truco que embucha nas três rodadas vai '
        'para quem trucou no escuro (quem trucou vendo carta perde). Na mão '
        'de onze toda embuchada, leva quem não está com 11.',
  ]),
  ReleaseNote(13, [
    'Treze jogadores novos no computador: Biba, Rugilo, Bean, Soriane, '
        'Satrustegue, Roy, Índio, Buiú, Prego, Cido, Gidalte, Damian e Passo '
        'Longo.',
    'Torneios mata-mata: nova regra "12 × 0 elimina" nas séries (melhor de 3 ou 5).',
    'Torneio contra o computador com 4 ou 8 duplas, repescagem e séries '
        '(melhor de 3 ou de 5, também só na final).',
  ]),
  ReleaseNote(14, [
    'Novo formato de torneio: Copa. Fase de grupos e, depois, mata-mata '
        'cruzado com os dois primeiros de cada grupo. Online e contra o '
        'computador.',
    'Torneios online podem ser completados com o computador: quem estiver '
        'sem dupla ganha um parceiro, e duplas do computador preenchem as '
        'vagas.',
    'Conquistas novas para o torneio contra o computador.',
    'Correções: o computador não encobre mais carta sem motivo e não aceita '
        'truco em mão já perdida; o placar da série no fim do jogo ficou '
        'certo.',
  ]),
  ReleaseNote(15, [
    'Nova regra: o contra-pé corta o baralho e vê a primeira carta do '
        'parceiro.',
    'Classificação dos torneios em tabela, com os classificados da Copa em '
        'dourado.',
    'Quando o 12 × 0 encerra a série, o fim do jogo avisa.',
    'No empate em vitórias, o confronto direto desempata a classificação.',
    '12 × 0 elimina também na Copa, valendo no mata-mata.',
    'O computador não chama o jogo só com o gato ou a copas.',
  ]),
  ReleaseNote(16, [
    'Cartas animadas: elas são distribuídas do monte a cada mão, e cada '
        'carta jogada sai da mão do jogador para a mesa.',
    'As cartas jogadas não cobrem mais a vira. Tocando no monte, ele fica '
        'por cima das cartas até o fim da rodada.',
    'O placar da série fica no alto da mesa, entre Nós e Eles.',
    'O computador ouve a opinião do parceiro antes de responder a um truco.',
    'Computador mais esperto na hora de trucar, principalmente no difícil.',
  ]),
  ReleaseNote(17, [
    'Torneio contra o computador: o mata-mata aparece em chaveamento, como '
        'nas copas de futebol, e o botão "Novo torneio" fica no alto da tela.',
    'Conquistas dos torneios contra o computador corrigidas: os títulos '
        'ficam todos guardados, e o Grand Slam conta a repescagem como um '
        'formato próprio.',
  ]),
];
