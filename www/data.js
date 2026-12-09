/* Conteúdo do app: cardápio padrão e frases debochadas */
window.JD = {
  cardapioPadrao: {
    1: {
      cafe: 'Pão na chapa + café do trabalho + 1 ovo cozido que você leva de casa',
      almoco: 'Prato do hospital: metade salada/legumes, 1 proteína, arroz moderado, sem repetir',
      lanche: 'Iogurte ou ovo cozido (de casa) + café',
      janta: 'Shake de whey: whey + banana + aveia + leite'
    },
    2: {
      cafe: 'Pão na chapa + café + queijo branco ou ovo cozido + 1 fruta',
      almoco: 'Prato do hospital: metade salada/legumes, 1 proteína, arroz moderado, sem repetir',
      lanche: 'Queijo branco ou iogurte + café',
      janta: 'Omelete de 3 ovos com queijo e tomate + 1 pão'
    },
    3: {
      cafe: 'Pão na chapa + café + 1 ovo cozido + 1 fruta',
      almoco: 'Prato do hospital: metade salada/legumes, 1 proteína, arroz moderado, sem repetir',
      lanche: 'Iogurte grego ou ovo cozido + café',
      janta: 'Atum com salada e 1 pão'
    },
    4: {
      cafe: 'Pão na chapa + café + queijo branco + 1 fruta',
      almoco: 'Prato do hospital: metade salada/legumes, 1 proteína, arroz moderado, sem repetir',
      lanche: 'Iogurte ou ovo cozido (de casa) + café',
      janta: 'Iogurte grego + fruta + aveia (ou shake de whey)'
    },
    5: {
      cafe: 'Pão na chapa + café + 1 ovo cozido + 1 fruta',
      almoco: 'Prato do hospital: metade salada/legumes, 1 proteína, arroz moderado, sem repetir',
      lanche: 'Iogurte ou queijo + café',
      janta: 'Livre (iFood): grelhado, poke ou prato bem montado'
    }
  },

  receitaShake: [
    '1 scoop de whey',
    '1 banana',
    '2 colheres (sopa) de aveia',
    '200 a 300 ml de leite (ou água)',
    'Opcional: 1 colher de pasta de amendoim ou cacau em pó',
    'Bate tudo no liquidificador por 1 minuto. Pronto, janta feita.'
  ],

  compras: [
    'Whey protein',
    'Bananas',
    'Aveia',
    'Leite',
    'Ovos (bastante)',
    'Queijo branco / cottage',
    'Atum em lata',
    'Iogurte grego',
    'Frutas da semana',
    'Tomate e folhas para salada',
    'Pão (integral, se curtir)',
    'Pasta de amendoim (opcional)'
  ],

  dicasIfood: [
    'Escolha grelhado (frango, peixe ou carne magra) com legumes e salada',
    'Poke, salada com proteína ou sushi/sashimi (fuja do frito e do excesso de cream cheese)',
    'Sem refri e sem sobremesa no combo',
    'Peça sem molho extra',
    'Coma metade e guarde o resto para o almoço de amanhã',
    'Evite combo duplo, hambúrguer duplo, pizza e fritura'
  ],

  lanche: [
    'Pão com margarina sozinho às 15h30 é a receita do iFood das 20h. Cadê o ovo cozido?',
    'Seu eu da noite implora: come proteína agora. Iogurte, ovo, queijo... só pão não vale.',
    'Lanche da tarde: a única hora em que dá para ajudar a janta de graça. Aproveita.',
    'Barriga roncando às 20h é decisão tomada às 15h30. Bora de proteína.',
    'Café puro e pão não é lanche, é pedido de socorro. Acrescenta um ovo aí!',
    'Lanche com proteína = menos negociação com a vontade de pizza.',
    'Alô! O iogurte na bolsa não se come sozinho.',
    'Cada ovo cozido agora é um hambúrguer a menos hoje à noite. A matemática é essa.',
    'Come um lanche decente, que a janta agradece e o entregador de iFood respeita.',
    'Plot twist: lanchar direito é a parte mais fácil de emagrecer. Aproveita.'
  ],

  pre: [
    'Atenção: o app do iFood está te chamando. Ignora. Hoje a janta é em casa e é rápida.',
    'Larga o dedo do iFood! O shake leva 5 minutos. O entregador leva 50 e uma parte do seu salário.',
    'Respira. A vontade de pedir passa em uns 10 minutos. O pedido ia ficar com você por muito mais tempo.',
    'Seu estômago grita "hambúrguer", seu cérebro grita "shake". Hoje o cérebro ganha.',
    'Aviso amigável: abrir o iFood agora é entrar no cardápio infinito. Ninguém volta o mesmo.',
    'Combo duplo em promoção é armadilha. Foge dela.',
    'Cupom de frete grátis? Ignora. A gente não é fraca, é estratégica.',
    'Cinco minutinhos de liquidificador contra uma hora de arrependimento. Faz a conta.',
    'Hoje o delivery vai passar fome, não você.',
    'Missão da noite: passar pelo iFood sem baixar a guarda. Você consegue!'
  ],

  janta: [
    'Hora da janta! Whey, banana, aveia, leite. Liquidificador, 5 minutos, zero taxa de entrega.',
    'Já fez a janta? Ela não se faz sozinha (a tecnologia ainda não chegou lá).',
    'Omelete de 3 ovos com queijo? Pronto em 8 minutos, mais rápido que qualquer entrega.',
    'Janta pronta mais rápido que o iFood. Isso se chama vitória logística.',
    'Seu eu do futuro, de camiseta mais folgada, agradece a janta de hoje.',
    'Hoje o cardápio da casa tem: coisa boa, rápida e sem taxa de entrega.',
    'Janta simples hoje = fim de semana mais tranquilo. Bora!',
    'Atum com salada e um pão: cinco minutos e nenhum arrependimento.',
    'Sem desculpa: o liquidificador está te olhando com carinho.',
    'A janta de hoje já está no app. Escolhe, faz, marca. Simples assim.'
  ],

  checkin: [
    'E aí, sobreviveu? Entra no app e marca a janta de hoje.',
    'Check-in da noite: janta em casa? Marca lá e mantém a sequência!',
    'Marcar a janta leva 3 segundos e alimenta a sua sequência. Faz isso.',
    'Se pediu iFood, tudo bem: registra no app e amanhã a gente volta. Se não pediu, comemora!',
    'A sequência de dias não se mantém sozinha. Abre o app e confirma.',
    'Hora da prestação de contas! O app quer saber como foi a janta.'
  ],

  agua: [
    'Bebe água! Muitas vezes é sede disfarçada de fome.',
    'Tá com fome? Primeiro um copo d\'água. Depois a gente conversa.',
    'Hidratação não é frescura: menos fome fingida, mais disposição.',
    'Alô, copo d\'água! Chegou a sua vez.',
    'Seu rim mandou lembrar: uma aguinha aí.',
    'Pausa, água, respira. Repete.',
    'Beber água é o exercício mais fácil do dia. Aproveita.',
    'Meta do dia: 8 copos. Quantos já foram?'
  ],

  pesagem: [
    'Segunda é dia de subir na balança. Em jejum, antes do café, sempre nas mesmas condições.',
    'Registra o peso no app. O número é só informação, não sentença.',
    'Pesagem semanal: pega o número, registra, segue o plano. Sem drama.',
    'Hora de pisar na balança. Ela não julga, só informa.',
    'Uma pesagem por semana basta. Todo dia vira novela.',
    'Dia de pesar! Mesmo horário, mesma roupa e vida que segue.'
  ],

  livre: [
    'Hoje é dia livre! Pede com carinho: grelhado, poke ou um prato bem montado. Sem culpa.',
    'Dia livre autorizado pelo app! Aproveita, sem a sobremesa quádrupla.',
    'Hoje pode pedir. Dica: prato principal, sem refri, e para quando estiver satisfeito.',
    'Dia livre é planejado, não é descontrole. Aproveita!'
  ],

  fraseDoDia: [
    'Cada janta feita em casa é um voto a favor do seu futuro eu.',
    'Motivação vai e vem. O shake pronto às 19h30 fica.',
    'Hoje o entregador vai sentir a sua falta. Ele supera.',
    'Pequenas decisões, grandes resultados. E um liquidificador.',
    'Não precisa ser perfeita, precisa ser consistente. Ninguém ganha troféu por perfeição.',
    'Fome às 20h? Só mais um teste do estômago. Você sabe o gabarito.',
    'O iFood não vai fechar amanhã. A promoção também não é única, juro.',
    'Você já pediu muitas jantas. A de hoje pode ser diferente.',
    'Proteína no lanche, shake na janta, paz na alma.',
    'Seu corpo agradece, seu bolso também.',
    'Dia bom é dia de ovo cozido na bolsa.',
    'Um dia de cada vez, uma janta de cada vez.',
    'Quem vence o iFood na segunda começa a semana ganhando.',
    'A vontade passa. A conquista fica.'
  ],

  vontade: [
    'Calma! Essa vontade é uma onda: sobe, chega no pico e vai embora. Surfa por 10 minutos.',
    'O iFood não sabe o que você precisa, só sabe o que você já pediu.',
    'Respira fundo, bebe um copo d\'água e deixa o timer rodar.',
    'Você aguenta 10 minutinhos. Já aguentou reunião mais longa.',
    'O hambúrguer vai estar lá amanhã. A sua sequência pode não estar.',
    'Esse desejo é só marketing bem feito. Resiste.',
    'Quase ninguém se arrepende do shake. Do combo família, muita gente.'
  ],

  sugestoes: [
    'Shake de whey com banana e aveia (5 min)',
    'Omelete de 3 ovos com queijo e tomate',
    'Iogurte grego com fruta e aveia',
    'Atum com salada e 1 pão',
    'Ovos mexidos com pão na chapa'
  ],

  venci: [
    'Venceu! O iFood chora no canto dele. 🏆',
    'Mais uma vitória pro time da casa!',
    'Vontade derrotada. Seu eu do futuro mandou um joinha.',
    'Boa! Isso é força de vontade e liquidificador.',
    'Sensacional! Agora faz a janta e marca no app.',
    'Oficial: você é mais forte que cupom de desconto.'
  ],

  pediu: [
    'Tudo bem, acontece. Pede com inteligência e amanhã a gente segue.',
    'Sem drama! Registrado. Amanhã tem shake.',
    'Ok, pediu. Respeitamos. Vai de grelhado e sem refri.'
  ]
};
