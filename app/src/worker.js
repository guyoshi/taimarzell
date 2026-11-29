// Build script replaces this marker with the small, versioned app shell.
const ASSETS = __ASSETS__;
const prefix = "data/";
const CATALOG_CATEGORIES = [
  {
    "id": "catalogo-1",
    "name": "Amor • Panorama e perguntas rápidas"
  },
  {
    "id": "catalogo-2",
    "name": "Amor • Início e novas conexões"
  },
  {
    "id": "catalogo-3",
    "name": "Amor • Relação atual e intimidade"
  },
  {
    "id": "catalogo-4",
    "name": "Amor • Afastamento e decisões"
  },
  {
    "id": "catalogo-5",
    "name": "Autoconhecimento • Identidade e amor-próprio"
  },
  {
    "id": "catalogo-6",
    "name": "Autoconhecimento • Padrões e escolhas"
  },
  {
    "id": "catalogo-7",
    "name": "Autoconhecimento • Limites e relações saudáveis"
  },
  {
    "id": "catalogo-8",
    "name": "Autoconhecimento • Apego e reconstrução"
  },
  {
    "id": "catalogo-9",
    "name": "Autoconhecimento • Segurança emocional e comunicação"
  }
];
const CATALOG_READINGS = [
  {
    "id": "catalogo-tiragem-01",
    "name": "Panorama Amoroso",
    "categoryId": "catalogo-1",
    "priceCents": 3000,
    "priceBrlCents": 18000,
    "description": "Um panorama geral, sem foco em uma pessoa específica: o que tende a se mover na sua vida amorosa no próximo mês: encontros, decisões importantes, mudanças, reviravoltas.",
    "questions": [
      "Principais movimentos amorosos do mês",
      "Decisões importantes que podem surgir",
      "Possíveis encontros ou reviravoltas",
      "Conselho geral pra aproveitar o período"
    ],
    "indications": [
      "Não tem uma pergunta específica, mas quer se planejar emocionalmente pro mês que vem",
      "Está numa fase de transição amorosa (fim de relação, começo de algo novo, indecisão) e quer um panorama mais amplo",
      "Gosta de acompanhar sua energia mês a mês, como um “check-up” amoroso"
    ]
  },
  {
    "id": "catalogo-tiragem-02",
    "name": "Perguntas Rápidas",
    "categoryId": "catalogo-1",
    "priceCents": 900,
    "priceBrlCents": 5500,
    "description": "Você escolhe até duas perguntas objetivas sobre amor, e recebe a resposta direta, sem enrolação.",
    "questions": [],
    "indications": [
      "Só quer saber algo pontual, tipo “ele(a) vai me chamar essa semana?” ou “essa pessoa pensa em mim?”",
      "Já sabe exatamente o que quer perguntar e não precisa de uma leitura completa sobre a relação",
      "Quer conhecer meu trabalho antes de pedir uma consulta maior"
    ],
    "questionGuidance": "Até duas perguntas objetivas sobre amor, escolhidas pela cliente (não há perguntas fixas)."
  },
  {
    "id": "catalogo-tiragem-03",
    "name": "Novo Amor Está Chegando",
    "categoryId": "catalogo-2",
    "priceCents": 2300,
    "priceBrlCents": 14000,
    "description": "Pra quem está de coração aberto pra uma pessoa nova. Vejo características dessa pessoa, como vocês provavelmente vão se conhecer, e uma estimativa de tempo até isso acontecer.",
    "questions": [
      "Qual a energia e o jeito de ser dessa pessoa (personalidade, não aparência)",
      "Em que contexto vocês podem se conhecer: por acaso, por indicação de alguém, num ambiente que já faz parte da sua rotina (trabalho, academia, grupo de amigos) ou em algo novo que você ainda não frequenta",
      "Que tipo de conexão vocês vão construir",
      "O que essa pessoa vai trazer de diferente pra sua vida",
      "O que você precisa resolver em si antes dela chegar",
      "Conselho pra se preparar pra essa chegada"
    ],
    "indications": [
      "Está solteira(o) e curiosa(o) sobre quem vem por aí",
      "Quer se preparar emocionalmente pra uma nova fase amorosa"
    ]
  },
  {
    "id": "catalogo-tiragem-04",
    "name": "Conhecendo o Crush",
    "categoryId": "catalogo-2",
    "priceCents": 1600,
    "priceBrlCents": 9500,
    "description": "Leitura focada numa conexão que ainda está no início: ficante, crush, alguém que você conheceu recentemente. Eu vejo compatibilidade, intenção da outra pessoa e pra onde essa conexão tende a caminhar.",
    "questions": [
      "Qual é a energia de vocês?",
      "O que você deve saber sobre essa pessoa?",
      "Quais são as reais intenções dele com você?",
      "O que pode fortalecer a relação?",
      "O que pode atrapalhar a relação?",
      "Possível futuro da relação"
    ],
    "indications": [
      "Está ficando com alguém e quer saber se rola algo mais sério",
      "Conheceu uma pessoa há pouco tempo e sente uma conexão, mas não sabe se é mútua",
      "Está em dúvida se essa pessoa é de confiança ou só está enrolando"
    ]
  },
  {
    "id": "catalogo-tiragem-05",
    "name": "Desejo, Intimidade e Conexão",
    "categoryId": "catalogo-3",
    "priceCents": 2500,
    "priceBrlCents": 15000,
    "description": "Consulta voltada pro lado íntimo da relação: o que essa pessoa sente e pensa nos momentos de intimidade com você, se ela pensa em você depois, e coisas que ela sente mas ainda não teve coragem de te dizer.",
    "questions": [
      "O que essa pessoa sente durante a intimidade com você",
      "Se ela pensa em você depois desses momentos",
      "Se existe algo que ela sente mas não teve coragem de dizer",
      "Se é apenas desejo físico ou tem sentimento envolvido",
      "Se vocês terão novos momentos assim no futuro"
    ],
    "indications": [
      "Quer entender melhor a conexão física e emocional que existe entre vocês",
      "Sente que existe uma tensão ou desejo não resolvido entre vocês dois",
      "Quer saber se, pra essa pessoa, é só atração física ou se tem sentimento por trás"
    ]
  },
  {
    "id": "catalogo-tiragem-06",
    "name": "Energia Profunda do Casal",
    "categoryId": "catalogo-3",
    "priceCents": 2800,
    "priceBrlCents": 17000,
    "description": "A consulta mais completa pra quem já está numa relação estabelecida. Vai além do “está bem ou mal”: entra em conexão emocional, comunicação, intenções reais de cada lado, o que está atrapalhando o casal e pra onde a relação está indo.",
    "questions": [
      "Conexão emocional/espiritual entre vocês",
      "Como está a comunicação do casal",
      "Intenções reais de cada lado",
      "O que está atrapalhando o casal",
      "Futuro da relação",
      "Conselho pra fortalecer o vínculo"
    ],
    "indications": [
      "Está numa relação séria (namoro, casamento, união) e quer um olhar mais profundo, não só uma resposta rápida",
      "Sente que existe um padrão de briga ou desentendimento que se repete e quer entender a raiz",
      "Quer saber o que fazer pra fortalecer a relação, não só “se vai dar certo”"
    ]
  },
  {
    "id": "catalogo-tiragem-07",
    "name": "Raio-X da Relação",
    "categoryId": "catalogo-3",
    "priceCents": 1800,
    "priceBrlCents": 11000,
    "description": "Uma leitura completa sobre o estado atual do seu relacionamento: não é um simples sim ou não, é um raio-x da relação inteira: sentimentos dos dois lados, pontos fortes, o que está travando, o que está por trás dos comportamentos e um conselho pra seguir.",
    "questions": [
      "Como está a relação nesse momento",
      "O que o(a) parceiro(a) está sentindo",
      "O que você está sentindo",
      "Pontos fortes da relação",
      "O que está gerando desgaste ou travando",
      "O que está oculto e não foi dito",
      "Conselho prático pra seguir"
    ],
    "indications": [
      "Está numa relação e sente que “tem algo estranho no ar”, mas não sabe nomear o quê",
      "Quer entender se os dois estão na mesma página",
      "A relação mudou recentemente e você quer entender o motivo antes de tomar qualquer atitude"
    ]
  },
  {
    "id": "catalogo-tiragem-08",
    "name": "Vai Deixar Quem Está Com Ele(a)?",
    "categoryId": "catalogo-4",
    "priceCents": 2500,
    "priceBrlCents": 15000,
    "description": "Pra situações de rivalidade ou triângulo amoroso, quando essa pessoa está (ou pode estar) envolvida com outra além de você. Vejo se ela tende a deixar esse outro vínculo, se existe chance de ela voltar pra você, e o motivo real do afastamento.",
    "questions": [
      "Se essa pessoa pretende romper o outro vínculo",
      "Se existe chance real de ela voltar/ficar com você",
      "Por que ela se afastou ou ficou em cima do muro",
      "Conselho sobre como agir nessa situação"
    ],
    "indications": [
      "Está numa situação onde existe uma “terceira pessoa” envolvida (seja um ex, um affair ou outro relacionamento)",
      "Quer entender se essa pessoa vai romper o outro vínculo pra ficar com você",
      "Precisa entender por que a pessoa se afastou ou ficou em cima do muro"
    ]
  },
  {
    "id": "catalogo-tiragem-09",
    "name": "Amor Atual OU Um Novo?",
    "categoryId": "catalogo-4",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Pra quando você está no meio de uma dúvida entre duas possibilidades: reatar com alguém do passado ou abrir espaço pra uma pessoa nova. Mostro qual dessas duas situações tende a se concretizar primeiro na sua vida.",
    "questions": [
      "Se existe chance real de reatar com a pessoa do passado",
      "Se existe uma pessoa nova a caminho",
      "Qual das duas situações se concretiza primeiro",
      "Onde vale mais a pena focar sua energia agora"
    ],
    "indications": [
      "Ainda pensa em uma pessoa do passado, mas também está aberta(o) a conhecer alguém novo",
      "Não sabe se deve “esperar” por alguém ou seguir em frente",
      "Quer entender pra onde sua vida amorosa está realmente caminhando"
    ]
  },
  {
    "id": "catalogo-tiragem-10",
    "name": "Chá de Sumissu?",
    "categoryId": "catalogo-4",
    "priceCents": 1900,
    "priceBrlCents": 11500,
    "description": "Feita especificamente pra quando alguém te deixou sem resposta: sumiu, ficou frio(a), bloqueou ou parou de dar satisfação. Vejo o que essa pessoa está pensando/sentindo agora, e quais serão as próximas atitudes dela em relação a você.",
    "questions": [
      "Por que essa pessoa se afastou/sumiu",
      "O que ela está sentindo/pensando agora em relação a você",
      "Se ela pretende voltar a dar sinal",
      "Quais serão as próximas atitudes dela",
      "Conselho sobre como agir nessa situação"
    ],
    "indications": [
      "Mandou mensagem e não teve resposta (ou a resposta veio seca e sem explicação)",
      "A pessoa te bloqueou ou sumiu sem dar um motivo claro",
      "Quer saber se ela vai voltar a dar sinal ou se o silêncio vai continuar"
    ]
  },
  {
    "id": "catalogo-tiragem-11",
    "name": "Sentimento Verdadeiro?",
    "categoryId": "catalogo-4",
    "priceCents": 2100,
    "priceBrlCents": 13000,
    "description": "Consulta voltada pra depois de um término. Vejo se o sentimento dessa pessoa por você era (e ainda é) verdadeiro, se existe chance real de reconciliação, e o que está acontecendo com ela nesse momento de afastamento.",
    "questions": [
      "Se o sentimento dela(e) era/é verdadeiro",
      "Motivo real do afastamento ou término",
      "Se existe chance real de reconciliação",
      "O que essa pessoa está sentindo/pensando agora",
      "O que fazer nesse momento"
    ],
    "indications": [
      "Terminou recentemente e ainda tem dúvida se o que vocês tinham era real",
      "Quer saber se existe chance de reatar, mesmo com a pessoa distante ou fria agora",
      "Está tentando entender se deve esperar por uma volta ou seguir em frente"
    ]
  },
  {
    "id": "catalogo-tiragem-12",
    "name": "Insistir OU Desistir?",
    "categoryId": "catalogo-4",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Pra quando você está num impasse emocional: não sabe se continua tentando ou se solta de vez. Vejo o que essa pessoa realmente sente, se há chance real da relação evoluir, e te dou um conselho direto sobre o melhor caminho.",
    "questions": [
      "O que essa pessoa sente por você agora",
      "Se existe motivo real pra insistir",
      "O que tende a acontecer se você continuar tentando",
      "O que tende a acontecer se você desistir",
      "Conselho direto sobre o melhor caminho"
    ],
    "indications": [
      "Está numa relação (ou quase-relação) desgastante e não sabe se vale continuar lutando por ela",
      "Já tentou várias vezes se aproximar e sente que está gastando energia à toa",
      "Precisa de clareza pra parar de girar em torno da mesma dúvida"
    ]
  },
  {
    "id": "catalogo-tiragem-13",
    "name": "Amor-Próprio: O Que Preciso Reconhecer em Mim?",
    "categoryId": "catalogo-5",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para voltar a atenção para você. Descubra aspectos da sua personalidade que talvez estejam sendo deixados de lado, reconheça suas qualidades e compreenda o que precisa ser trabalhado para construir uma relação mais saudável consigo mesma.",
    "questions": [
      "Como você realmente se enxerga neste momento?",
      "Quais qualidades e forças pessoais você ainda não reconhece?",
      "O que pode estar prejudicando sua autoestima?",
      "Em quais situações você costuma deixar de priorizar a si mesma?",
      "O que precisa desenvolver para fortalecer sua relação consigo mesma?"
    ],
    "indications": [
      "Está com a autoestima abalada.",
      "Sente que perdeu sua identidade dentro de relacionamentos.",
      "Tem dificuldade em reconhecer suas próprias qualidades.",
      "Costuma depender da aprovação ou atenção de outras pessoas para se sentir valorizada."
    ]
  },
  {
    "id": "catalogo-tiragem-14",
    "name": "A Mulher que Você Está se Tornando",
    "categoryId": "catalogo-5",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura dedicada ao seu desenvolvimento pessoal. Compreenda o momento que está vivendo, reconheça aquilo que precisa transformar e identifique quais aspectos de si mesma merecem mais atenção para construir uma nova fase da sua vida.",
    "questions": [
      "Que fase de transformação pessoal você está vivendo?",
      "Quais características suas precisam ser valorizadas?",
      "O que você precisa deixar para trás para evoluir?",
      "Quais atitudes podem estar impedindo seu crescimento pessoal?",
      "Que direção pode favorecer a mulher que deseja se tornar?"
    ],
    "indications": [
      "Sente que está passando por mudanças internas.",
      "Quer deixar para trás uma versão sua que já não representa quem deseja ser.",
      "Está cansada de repetir comportamentos e escolhas.",
      "Deseja se conhecer melhor e desenvolver sua melhor versão."
    ]
  },
  {
    "id": "catalogo-tiragem-15",
    "name": "Estou Me Perdendo Para Não Perder Alguém?",
    "categoryId": "catalogo-5",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para mulheres que, muitas vezes, acabam colocando a relação acima da própria identidade. Investigue até que ponto você tem cedido, mudado seus comportamentos ou abandonado suas vontades para manter alguém por perto.",
    "questions": [
      "Quanto você tem mudado ou deixado de lado para manter alguém na sua vida?",
      "Quais partes da sua identidade podem estar sendo negligenciadas?",
      "O que você tem tolerado por medo de perder essa pessoa?",
      "Como essa relação pode estar afetando sua autoestima e autonomia?",
      "O que precisa recuperar ou transformar para voltar a priorizar a si mesma?"
    ],
    "indications": [
      "Sente que deixou de ser quem era depois de entrar numa relação.",
      "Mudou sua personalidade ou seus hábitos para agradar alguém.",
      "Tem dificuldade em defender suas vontades.",
      "Percebe que está colocando a felicidade de outra pessoa sempre à frente da sua."
    ]
  },
  {
    "id": "catalogo-tiragem-16",
    "name": "Quem Sou Eu Fora dos Meus Relacionamentos?",
    "categoryId": "catalogo-5",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para mulheres que sentem que a vida amorosa ocupa tanto espaço que acabam esquecendo quem são individualmente.",
    "questions": [
      "Como está sua identidade individual neste momento?",
      "Quais partes de si mesma você tem negligenciado?",
      "O quanto sua felicidade depende da vida amorosa?",
      "Quais interesses, desejos e características precisa resgatar?",
      "Como pode fortalecer sua individualidade?"
    ],
    "indications": [
      "Sente que vive em função de relacionamentos.",
      "Deixou hobbies, amizades ou objetivos pessoais de lado.",
      "Não sabe mais o que deseja para si mesma.",
      "Quer recuperar sua individualidade."
    ]
  },
  {
    "id": "catalogo-tiragem-17",
    "name": "Estou Sendo Fiel a Mim Mesma?",
    "categoryId": "catalogo-5",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para refletir sobre suas escolhas, comportamentos e a maneira como tem conduzido a própria vida.",
    "questions": [
      "Suas escolhas atuais estão alinhadas com aquilo que realmente deseja?",
      "Em quais situações você tem ignorado suas próprias vontades?",
      "O que está fazendo apenas para corresponder às expectativas de outras pessoas?",
      "Quais verdades sobre si mesma precisa reconhecer?",
      "O que precisa mudar para viver de maneira mais coerente com quem você é?"
    ],
    "indications": [
      "Sente que está vivendo para agradar outras pessoas.",
      "Tem dificuldade em reconhecer suas próprias vontades.",
      "Costuma se anular para evitar conflitos.",
      "Sente que precisa mudar de direção, mas não sabe por onde começar."
    ]
  },
  {
    "id": "catalogo-tiragem-18",
    "name": "Padrões que se Repetem",
    "categoryId": "catalogo-6",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para olhar além das pessoas que passaram pela sua vida e compreender o que existe em comum entre essas histórias. Identifique comportamentos recorrentes, escolhas emocionais e situações que talvez estejam fazendo você reviver os mesmos ciclos.",
    "questions": [
      "Quais padrões você costuma repetir nas suas relações amorosas?",
      "Que tipo de pessoa você tende a atrair ou escolher?",
      "Quais comportamentos seus podem contribuir para ciclos que se repetem?",
      "O que você ainda não conseguiu reconhecer ou compreender sobre suas escolhas amorosas?",
      "O que precisa mudar para romper esses padrões?"
    ],
    "indications": [
      "Percebe que sempre acaba vivendo histórias amorosas parecidas.",
      "Costuma se envolver com homens que apresentam os mesmos comportamentos.",
      "Sente que muda de relacionamento, mas os problemas continuam sendo os mesmos.",
      "Quer entender por que certas situações se repetem na sua vida amorosa."
    ]
  },
  {
    "id": "catalogo-tiragem-19",
    "name": "O Que Eu Preciso Parar de Confundir com Amor?",
    "categoryId": "catalogo-6",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para mulheres que desejam compreender melhor a diferença entre amor, apego, carência, dependência emocional e idealização. Identifique comportamentos que talvez esteja romantizando e perceba se aquilo que você procura nas relações realmente corresponde ao amor que deseja viver.",
    "questions": [
      "O que você costuma interpretar como demonstração de amor, mas pode não ser?",
      "Você confunde intensidade emocional com conexão verdadeira?",
      "Quais comportamentos acaba romantizando nas suas relações?",
      "O que pode estar impedindo você de reconhecer um amor saudável?",
      "O que precisa aprender a diferenciar para construir relações mais equilibradas?"
    ],
    "indications": [
      "Costuma confundir ciúmes com demonstração de amor.",
      "Acredita que sofrer por alguém é sinal de amar muito.",
      "Romantiza atitudes inconsistentes ou relações complicadas.",
      "Tem dificuldade em reconhecer quando está recebendo menos do que merece."
    ]
  },
  {
    "id": "catalogo-tiragem-20",
    "name": "Por Que Me Envolvo com Homens Indisponíveis?",
    "categoryId": "catalogo-6",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para investigar por que você pode acabar se envolvendo repetidamente com homens que não estão emocionalmente preparados ou disponíveis para construir uma relação. Compreenda suas escolhas, expectativas e comportamentos diante de pessoas que não conseguem oferecer a reciprocidade que procura.",
    "questions": [
      "Que características você costuma procurar nas pessoas por quem se interessa?",
      "O que pode fazer você se envolver com homens emocionalmente indisponíveis?",
      "Quais necessidades ou expectativas podem influenciar essas escolhas?",
      "O que faz você continuar investindo mesmo quando não existe reciprocidade suficiente?",
      "O que precisa reconhecer para mudar esse padrão de escolha?"
    ],
    "indications": [
      "Costuma gostar de homens que não sabem o que querem.",
      "Sempre acaba envolvida com alguém que não está disponível emocionalmente.",
      "Sente que precisa conquistar a atenção e o interesse de alguém.",
      "Investe muito em relações nas quais recebe pouco em troca."
    ]
  },
  {
    "id": "catalogo-tiragem-21",
    "name": "Estou Preparada Para um Amor Saudável?",
    "categoryId": "catalogo-6",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura voltada para compreender seu momento emocional e sua disponibilidade para construir uma nova história. Identifique questões que ainda precisam de atenção, reconheça suas necessidades e compreenda o que pode favorecer relações mais maduras e recíprocas.",
    "questions": [
      "Como você se encontra emocionalmente para viver uma nova relação?",
      "Quais experiências passadas ainda podem influenciar suas escolhas?",
      "Quais comportamentos precisam ser trabalhados antes de construir uma nova relação?",
      "O que você realmente procura e precisa num relacionamento?",
      "O que pode ajudar você a se preparar para viver uma relação mais saudável?"
    ],
    "indications": [
      "Está solteira e deseja voltar a conhecer alguém.",
      "Saiu de um relacionamento e não sabe se está pronta para outro.",
      "Tem medo de repetir os erros do passado.",
      "Deseja construir uma relação diferente das que já viveu."
    ]
  },
  {
    "id": "catalogo-tiragem-22",
    "name": "O Que Me Impede de Ser Feliz no Amor?",
    "categoryId": "catalogo-6",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para investigar os obstáculos emocionais e comportamentais que podem estar dificultando a construção de uma vida amorosa satisfatória. Compreenda o que precisa ser reconhecido, trabalhado ou transformado para deixar de viver relações que não correspondem ao que deseja.",
    "questions": [
      "Quais fatores internos podem estar dificultando sua vida amorosa?",
      "Quais expectativas podem estar influenciando negativamente suas escolhas?",
      "Que comportamentos seus merecem mais atenção?",
      "O que você precisa deixar de carregar das experiências anteriores?",
      "Qual mudança de postura pode favorecer sua vida amorosa?"
    ],
    "indications": [
      "Sente que nunca consegue viver uma relação verdadeiramente feliz.",
      "Percebe que sempre encontra dificuldades quando começa a gostar de alguém.",
      "Está cansada de repetir histórias amorosas frustrantes.",
      "Deseja compreender o que pode mudar em si e nas suas escolhas."
    ]
  },
  {
    "id": "catalogo-tiragem-23",
    "name": "O Que Eu Realmente Preciso em um Relacionamento?",
    "categoryId": "catalogo-6",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para mulheres que desejam compreender melhor suas necessidades afetivas e deixar de escolher relacionamentos apenas pela atração ou pelo envolvimento emocional. Descubra o que realmente importa para você e quais aspectos devem ser valorizados na construção de uma relação.",
    "questions": [
      "Quais são suas necessidades emocionais mais importantes numa relação?",
      "O que você costuma procurar num homem e o que realmente precisa?",
      "Quais características e comportamentos são essenciais para você?",
      "O que não deveria mais aceitar ou negociar numa relação?",
      "Como pode alinhar suas escolhas amorosas com aquilo que realmente deseja viver?"
    ],
    "indications": [
      "Não sabe exatamente o que procura num relacionamento.",
      "Costuma se envolver antes de perceber se existe compatibilidade.",
      "Tem dificuldade em identificar suas próprias necessidades.",
      "Deseja estabelecer critérios mais claros para suas escolhas amorosas."
    ]
  },
  {
    "id": "catalogo-tiragem-24",
    "name": "Estou Escolhendo ou Apenas Aceitando o Que Aparece?",
    "categoryId": "catalogo-6",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para compreender como você escolhe as pessoas com quem se envolve e se suas decisões estão alinhadas com aquilo que realmente deseja viver.",
    "questions": [
      "Você escolhe seus relacionamentos de acordo com suas necessidades ou pelo medo de ficar sozinha?",
      "Quais critérios utiliza para decidir se alguém merece fazer parte da sua vida?",
      "O que costuma fazer você ignorar incompatibilidades?",
      "Quais características deveria valorizar mais nas suas escolhas?",
      "O que precisa mudar para assumir uma postura mais consciente na vida amorosa?"
    ],
    "indications": [
      "Costuma aceitar qualquer oportunidade de relacionamento.",
      "Tem dificuldade em reconhecer incompatibilidades.",
      "Insiste em pessoas que não correspondem às suas expectativas.",
      "Deseja ser mais criteriosa nas suas escolhas amorosas."
    ]
  },
  {
    "id": "catalogo-tiragem-25",
    "name": "Por Que Me Saboto Quando Algo Dá Certo?",
    "categoryId": "catalogo-6",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para compreender por que, em determinadas situações, você acaba dificultando algo que gostaria que desse certo. Investigue inseguranças, mecanismos de defesa e comportamentos que podem estar interferindo na sua vida amorosa.",
    "questions": [
      "Quais comportamentos seus podem estar sabotando suas oportunidades amorosas?",
      "O que pode despertar medo ou resistência quando alguém demonstra interesse verdadeiro?",
      "Quais inseguranças influenciam suas atitudes?",
      "Por que pode acabar afastando pessoas ou situações que deseja viver?",
      "O que precisa reconhecer para desenvolver comportamentos mais saudáveis?"
    ],
    "indications": [
      "Costuma afastar pessoas quando começa a gostar delas.",
      "Encontra defeitos em alguém assim que a relação começa a evoluir.",
      "Tem dificuldade em aceitar que alguém goste verdadeiramente de você.",
      "Percebe que acaba estragando oportunidades que gostaria de viver."
    ]
  },
  {
    "id": "catalogo-tiragem-26",
    "name": "Estou Presa à Expectativa ou à Realidade Dessa Pessoa?",
    "categoryId": "catalogo-6",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para mulheres que se encontram emocionalmente envolvidas com alguém e sentem dificuldade em separar aquilo que realmente acontece daquilo que gostariam que acontecesse. Uma oportunidade para confrontar expectativas, idealizações e comportamentos reais.",
    "questions": [
      "Como você realmente enxerga essa pessoa?",
      "O quanto suas expectativas podem estar influenciando a maneira como a interpreta?",
      "Quais atitudes concretas dessa pessoa você pode estar ignorando?",
      "Você está envolvida com quem ela demonstra ser ou com quem gostaria que ela fosse?",
      "O que precisa reconhecer para enxergar essa relação com mais clareza?"
    ],
    "indications": [
      "Está apaixonada pelo potencial de alguém.",
      "Sempre acredita que a pessoa vai mudar.",
      "Encontra justificativas para atitudes que não correspondem às suas expectativas.",
      "Sente que está mais envolvida com a possibilidade de um futuro do que com a realidade atual."
    ]
  },
  {
    "id": "catalogo-tiragem-27",
    "name": "Estou Repetindo a História das Mulheres da Minha Família?",
    "categoryId": "catalogo-6",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para investigar como as experiências familiares, os exemplos recebidos e as crenças aprendidas podem influenciar sua maneira de amar e se relacionar. Reconheça possíveis padrões transmitidos entre gerações e reflita sobre quais deles deseja continuar ou transformar.",
    "questions": [
      "Quais referências familiares podem ter influenciado sua maneira de compreender o amor?",
      "Que comportamentos ou crenças sobre relacionamentos você pode ter aprendido ao longo da vida?",
      "Existem padrões familiares que você reconhece nas suas próprias escolhas?",
      "O que você deseja manter e o que precisa fazer diferente?",
      "Como pode construir uma história amorosa mais alinhada com aquilo que deseja viver?"
    ],
    "indications": [
      "Percebe semelhanças entre seus relacionamentos e os das mulheres da sua família.",
      "Cresceu observando relações amorosas difíceis.",
      "Tem medo de repetir a história da sua mãe ou de outras mulheres da família.",
      "Deseja construir uma maneira diferente de viver o amor."
    ]
  },
  {
    "id": "catalogo-tiragem-28",
    "name": "Por Que Aceito Tão Pouco?",
    "categoryId": "catalogo-7",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura voltada para compreender por que, em determinadas situações, você acaba colocando as necessidades de outra pessoa acima das suas. Vamos investigar comportamentos, inseguranças e padrões que podem fazer você tolerar situações que não correspondem ao amor que deseja viver.",
    "questions": [
      "Como você enxerga o seu próprio valor dentro de uma relação?",
      "Por que pode acabar aceitando menos do que realmente deseja e merece?",
      "Quais necessidades emocionais podem estar influenciando suas escolhas?",
      "O que faz você permanecer em situações que não lhe fazem bem?",
      "O que precisa reconhecer para começar a se posicionar de maneira diferente?"
    ],
    "indications": [
      "Aceita migalhas de atenção e carinho.",
      "Tem dificuldade em exigir reciprocidade.",
      "Sempre encontra justificativas para comportamentos que a machucam.",
      "Tem medo de perder alguém e acaba deixando suas próprias necessidades de lado."
    ]
  },
  {
    "id": "catalogo-tiragem-29",
    "name": "Sinais de Alerta: O Que Estou Ignorando?",
    "categoryId": "catalogo-7",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para observar a relação com mais clareza e refletir sobre atitudes, incoerências e possíveis sinais de alerta, sem romantizar situações que merecem atenção. As cartas não comprovam intenções ou abuso.",
    "questions": [
      "Quais comportamentos dessa pessoa merecem sua atenção?",
      "Que possíveis sinais de alerta vale observar na maneira como ele se relaciona com você?",
      "Existe alguma diferença entre o que ele demonstra e o que realmente pratica?",
      "O que você pode estar minimizando ou justificando nessa relação?",
      "Qual postura seria mais saudável para você diante dessa situação?"
    ],
    "indications": [
      "Está conhecendo alguém e ainda não sabe se pode confiar.",
      "Percebe atitudes contraditórias e não sabe como interpretá-las.",
      "Sente que alguma coisa não está certa, mas não consegue identificar o quê.",
      "Costuma justificar comportamentos que a deixam desconfortável."
    ]
  },
  {
    "id": "catalogo-tiragem-30",
    "name": "Limites: Até Onde Você Está Disposta a Ir?",
    "categoryId": "catalogo-7",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para compreender como você se posiciona diante das pessoas e até que ponto tem respeitado suas próprias necessidades. Reconheça onde precisa estabelecer limites e o que pode estar impedindo você de se colocar em primeiro lugar.",
    "questions": [
      "Você consegue reconhecer e respeitar os próprios limites?",
      "Em quais situações costuma ultrapassar seus limites para agradar alguém?",
      "O que dificulta dizer não ou se posicionar?",
      "Como a falta de limites pode afetar suas relações?",
      "O que precisa mudar para estabelecer relações mais equilibradas?"
    ],
    "indications": [
      "Tem dificuldade em dizer não.",
      "Tem medo de desagradar ou perder alguém ao se posicionar.",
      "Costuma aceitar situações com as quais não concorda.",
      "Sente que entrega muito e recebe pouco nas relações."
    ]
  },
  {
    "id": "catalogo-tiragem-31",
    "name": "Estou Sendo Amada ou Apenas Conveniente?",
    "categoryId": "catalogo-7",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para analisar a dinâmica de uma relação e compreender se existe equilíbrio, consideração e reciprocidade ou se você está ocupando um lugar que atende mais às necessidades da outra pessoa do que às suas.",
    "questions": [
      "Como você tem sido posicionada nessa relação?",
      "Existe reciprocidade entre o que você oferece e recebe?",
      "Quais comportamentos dessa pessoa merecem sua atenção?",
      "Você pode estar aceitando uma relação nos termos e conveniências da outra pessoa?",
      "O que precisa observar antes de continuar investindo emocionalmente?"
    ],
    "indications": [
      "Ele procura você apenas quando precisa de alguma coisa.",
      "Sente que está sempre disponível, mas não recebe a mesma atenção.",
      "Percebe que a relação acontece somente quando é conveniente para ele.",
      "Não sabe se está sendo realmente valorizada."
    ]
  },
  {
    "id": "catalogo-tiragem-32",
    "name": "Por Que Sempre Sou Eu Que Corro Atrás?",
    "categoryId": "catalogo-7",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para mulheres que sentem estar sempre fazendo o esforço necessário para manter alguém por perto. Compreenda seus comportamentos diante da falta de iniciativa e reconheça quando o investimento emocional deixa de ser equilibrado.",
    "questions": [
      "Por que você costuma assumir a iniciativa e a responsabilidade de manter o contato?",
      "O que faz você continuar procurando alguém que demonstra pouca iniciativa?",
      "Como reage quando não recebe a atenção que espera?",
      "Você consegue reconhecer quando está investindo mais do que recebe?",
      "O que precisa mudar na sua postura para buscar relações mais recíprocas?"
    ],
    "indications": [
      "É sempre quem manda a primeira mensagem.",
      "Sente que precisa implorar por atenção.",
      "Tem dificuldade em parar de procurar alguém.",
      "Percebe que, se não tomar iniciativa, a relação simplesmente não acontece."
    ]
  },
  {
    "id": "catalogo-tiragem-33",
    "name": "Estou Vivendo uma Relação Emocionalmente Saudável?",
    "categoryId": "catalogo-7",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para observar a dinâmica do relacionamento e compreender como ele está afetando sua vida emocional. Analise comportamentos, limites, respeito e reciprocidade para identificar aspectos positivos e situações que precisam ser revistas.",
    "questions": [
      "Como essa relação está afetando seu bem-estar emocional?",
      "Existe equilíbrio entre respeito, atenção, liberdade e reciprocidade?",
      "Quais comportamentos dentro dessa relação merecem atenção?",
      "Você consegue expressar suas necessidades sem medo de represálias?",
      "O que precisa considerar para decidir como deseja conduzir essa relação?"
    ],
    "indications": [
      "Não sabe se está vivendo uma relação saudável.",
      "Sente que precisa medir constantemente suas palavras e atitudes.",
      "Tem dificuldade em conversar sobre o que a incomoda.",
      "Percebe que está emocionalmente desgastada dentro da relação."
    ]
  },
  {
    "id": "catalogo-tiragem-34",
    "name": "Por Que Me Sinto Responsável pelos Sentimentos dos Outros?",
    "categoryId": "catalogo-7",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para compreender a necessidade constante de agradar, evitar conflitos e assumir a responsabilidade pelo bem-estar emocional das outras pessoas. Investigue como esse comportamento pode estar prejudicando sua individualidade e seus relacionamentos.",
    "questions": [
      "Por que você sente necessidade de agradar e evitar desagradar as pessoas?",
      "Como reage quando alguém fica chateado com você?",
      "O que faz você assumir responsabilidades emocionais que não são suas?",
      "Como essa necessidade de agradar interfere nos seus limites pessoais?",
      "O que precisa desenvolver para respeitar suas próprias necessidades sem se sentir culpada?"
    ],
    "indications": [
      "Sente culpa quando diz não.",
      "Tem medo de decepcionar as pessoas.",
      "Coloca as necessidades dos outros sempre em primeiro lugar.",
      "Acaba se responsabilizando até pelas reações e emoções alheias."
    ]
  },
  {
    "id": "catalogo-tiragem-35",
    "name": "Dependência Emocional ou Amor?",
    "categoryId": "catalogo-8",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para refletir sobre os sentimentos que mantêm você ligada a alguém. Compreenda se suas escolhas estão sendo guiadas pelo amor, pelo medo da solidão, pela insegurança ou pela dificuldade de desapegar.",
    "questions": [
      "O que mantém você emocionalmente ligada a essa pessoa?",
      "O quanto o medo da perda influencia suas atitudes?",
      "Você consegue distinguir o que sente da necessidade de ter essa pessoa por perto?",
      "Quais comportamentos podem indicar uma ligação emocional desequilibrada?",
      "O que precisa compreender para desenvolver mais autonomia emocional?"
    ],
    "indications": [
      "Sente que não consegue se afastar de alguém, mesmo quando sofre.",
      "Tem medo constante de ser abandonada.",
      "Pensa excessivamente em uma pessoa e sente dificuldade em se concentrar em si mesma.",
      "Confunde saudade, apego e necessidade emocional."
    ]
  },
  {
    "id": "catalogo-tiragem-36",
    "name": "Depois Dele: Como Me Reconstruir?",
    "categoryId": "catalogo-8",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para mulheres que estão tentando se reencontrar depois de uma experiência amorosa difícil. Mais do que olhar para quem ficou para trás, esta tiragem direciona a atenção para você, para o que viveu e para aquilo que precisa reconstruir dentro de si.",
    "questions": [
      "O que essa experiência amorosa deixou emocionalmente em você?",
      "Quais sentimentos ou situações você ainda precisa elaborar?",
      "O que essa relação revelou sobre suas necessidades e escolhas?",
      "O que precisa deixar para trás para seguir em frente?",
      "Qual caminho pode ajudar você a recuperar sua autonomia e confiança?"
    ],
    "indications": [
      "Saiu recentemente de um relacionamento.",
      "Ainda sente dificuldade em superar alguém.",
      "Percebe que a experiência afetou sua autoestima.",
      "Quer seguir em frente sem carregar os mesmos padrões para uma próxima relação."
    ]
  },
  {
    "id": "catalogo-tiragem-37",
    "name": "Por Que Tenho Medo de Ficar Sozinha?",
    "categoryId": "catalogo-8",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para compreender a relação que você tem com a própria companhia e investigar como o medo de ficar sozinha pode influenciar suas decisões amorosas. Reflita sobre o que precisa trabalhar para não transformar a presença de alguém numa condição para se sentir feliz ou valorizada.",
    "questions": [
      "Como você se sente quando não tem alguém ao seu lado?",
      "O que pode estar por trás do medo da solidão?",
      "Como esse medo influencia suas escolhas amorosas?",
      "O que faz você permanecer em situações que talvez já não queira viver?",
      "O que precisa desenvolver para se sentir completa independentemente de um relacionamento?"
    ],
    "indications": [
      "Tem dificuldade em ficar solteira.",
      "Costuma entrar rapidamente em novos relacionamentos.",
      "Permanece com alguém por medo de recomeçar.",
      "Sente que precisa ter uma pessoa ao seu lado para se sentir completa."
    ]
  },
  {
    "id": "catalogo-tiragem-38",
    "name": "Por Que Não Consigo Desapegar?",
    "categoryId": "catalogo-8",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para compreender os motivos pelos quais você continua emocionalmente ligada a alguém, mesmo quando sabe que precisa seguir em frente.",
    "questions": [
      "O que ainda mantém você emocionalmente ligada a essa pessoa?",
      "O que torna tão difícil aceitar o encerramento dessa história?",
      "Você está presa à pessoa ou àquilo que imaginou viver com ela?",
      "Quais sentimentos ou expectativas ainda precisa elaborar?",
      "O que pode ajudar você a recuperar sua liberdade emocional?"
    ],
    "indications": [
      "Não consegue esquecer alguém.",
      "Continua esperando uma pessoa que já não está presente.",
      "Tem dificuldade em aceitar o fim de uma relação.",
      "Sente que vive emocionalmente presa ao passado."
    ]
  },
  {
    "id": "catalogo-tiragem-39",
    "name": "Quais Feridas do Passado Ainda Influenciam Minha Vida Amorosa?",
    "categoryId": "catalogo-8",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para compreender como experiências anteriores podem continuar influenciando suas escolhas, reações e expectativas amorosas.",
    "questions": [
      "Quais experiências passadas ainda podem influenciar sua maneira de amar?",
      "Como essas experiências afetam sua confiança e segurança emocional?",
      "Quais medos ou comportamentos podem ter sido desenvolvidos a partir dessas vivências?",
      "O que você ainda precisa reconhecer ou elaborar?",
      "O que pode ajudar você a construir relações sem repetir antigas defesas emocionais?"
    ],
    "indications": [
      "Tem dificuldade em confiar novamente.",
      "Carrega inseguranças de relacionamentos anteriores.",
      "Percebe que reage às situações atuais como se estivesse revivendo o passado.",
      "Deseja compreender melhor suas próprias reações emocionais."
    ]
  },
  {
    "id": "catalogo-tiragem-40",
    "name": "Intuição ou Insegurança? O Que Estou Sentindo?",
    "categoryId": "catalogo-9",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para mulheres que sentem que alguma coisa está incomodando, mas não conseguem entender se estão percebendo sinais importantes ou se estão sendo influenciadas por medos e experiências anteriores. Uma oportunidade para olhar para suas emoções e compreender melhor suas reações.",
    "questions": [
      "O que está por trás dos sentimentos que você vem experimentando?",
      "Quais situações estão despertando suas inseguranças?",
      "Existe algum comportamento concreto que merece sua atenção?",
      "Você pode estar interpretando situações atuais através de experiências passadas?",
      "Como pode desenvolver mais clareza e confiança na própria percepção?"
    ],
    "indications": [
      "Vive desconfiada dentro das relações.",
      "Tem medo de ser enganada ou abandonada.",
      "Não sabe se deve confiar no que sente.",
      "Já passou por situações difíceis e sente que isso influencia suas relações atuais."
    ]
  },
  {
    "id": "catalogo-tiragem-41",
    "name": "Por Que Tenho Tanto Medo de Não Ser Escolhida?",
    "categoryId": "catalogo-9",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para compreender a necessidade de aprovação e o medo de não ser suficiente para alguém.",
    "questions": [
      "De onde pode vir a necessidade de ser escolhida e validada por alguém?",
      "Como o medo da rejeição influencia suas atitudes amorosas?",
      "Você costuma competir por atenção ou tentar provar o seu valor?",
      "O que faz você sentir que precisa ser suficientemente boa para alguém ficar?",
      "O que precisa reconhecer para deixar de procurar validação nas outras pessoas?"
    ],
    "indications": [
      "Sente necessidade constante de ser desejada.",
      "Fica insegura quando um homem demonstra menos interesse.",
      "Costuma se comparar com outras mulheres.",
      "Sente que precisa provar que merece ser amada."
    ]
  },
  {
    "id": "catalogo-tiragem-42",
    "name": "Por Que Tenho Dificuldade em Confiar nas Pessoas?",
    "categoryId": "catalogo-9",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para compreender as dificuldades relacionadas à confiança e como elas podem influenciar seus relacionamentos.",
    "questions": [
      "O que pode estar por trás da sua dificuldade em confiar?",
      "Como experiências anteriores influenciam sua confiança?",
      "Você costuma desconfiar mesmo quando não existem motivos concretos?",
      "Quais comportamentos podem estar prejudicando suas relações?",
      "O que precisa desenvolver para construir relações com mais segurança?"
    ],
    "indications": [
      "Tem dificuldade em confiar num novo parceiro.",
      "Vive esperando ser decepcionada.",
      "Sente necessidade de controlar determinadas situações.",
      "Tem medo de voltar a sofrer como sofreu anteriormente."
    ]
  },
  {
    "id": "catalogo-tiragem-43",
    "name": "Por Que Tenho Ciúmes e Medo de Ser Trocada?",
    "categoryId": "catalogo-9",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para compreender a origem dos ciúmes, das comparações e do medo de não ser suficiente. Identifique como essas emoções podem influenciar suas atitudes e suas relações.",
    "questions": [
      "O que pode estar por trás do seu ciúme e medo de perder alguém?",
      "Quais inseguranças são despertadas quando existe outra mulher envolvida?",
      "Como você costuma reagir quando sente que está perdendo a atenção de alguém?",
      "Até que ponto o medo de ser substituída influencia seus comportamentos?",
      "O que precisa trabalhar para desenvolver mais segurança emocional?"
    ],
    "indications": [
      "Sente ciúmes excessivos.",
      "Tem medo de que seu parceiro se interesse por outra mulher.",
      "Costuma se comparar com outras mulheres.",
      "Precisa constantemente de provas de que é desejada e valorizada."
    ]
  },
  {
    "id": "catalogo-tiragem-44",
    "name": "Por Que Tenho Dificuldade em Demonstrar o Que Sinto?",
    "categoryId": "catalogo-9",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para compreender as barreiras emocionais que podem dificultar a comunicação e a demonstração de sentimentos. Investigue seus mecanismos de proteção e a maneira como se relaciona com a própria vulnerabilidade.",
    "questions": [
      "Como você costuma lidar com seus próprios sentimentos?",
      "O que dificulta expressar suas emoções e necessidades?",
      "Quais medos podem surgir quando precisa demonstrar vulnerabilidade?",
      "Como sua dificuldade de comunicação pode afetar seus relacionamentos?",
      "O que precisa desenvolver para expressar seus sentimentos com mais segurança?"
    ],
    "indications": [
      "Tem dificuldade em dizer que gosta de alguém.",
      "Guarda sentimentos até chegar ao limite.",
      "Evita conversas importantes por medo da reação da outra pessoa.",
      "Costuma parecer indiferente mesmo quando está emocionalmente envolvida."
    ]
  }
];
const CATALOG_RULES = "REGRAS GERAIS\n\n🎙️ Resposta em áudio, de forma objetiva, com foto das cartas tiradas.\n\n⏱️ Prazo padrão: até 2 a 3 dias úteis.\n\n⚡ Atendimento no mesmo dia: disponível mediante pagamento da consulta + taxa de urgência (dobro do valor da consulta escolhida).\n\n💳 Em caso de desistência, não há reembolso.\n\n🔒 São tendências com base na energia do momento, não sentenças definitivas.\n\n🚫 Não atendo tarólogas/cartomantes ou quem faz trabalhos espirituais.\n\n### Orientação adicional para as novas tiragens\n\nAs leituras são instrumentos de reflexão e não substituem acompanhamento psicológico. As cartas não comprovam intenções, traição, manipulação ou abuso. Diante de risco ou violência, priorize a segurança e busque apoio especializado.";
const catalogName = s => String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]/g,"");
async function seedCatalog(bucket) {
  if(await item(bucket,"settings","catalog44Seeded"))return;
  const categories=await list(bucket,"categories"), readings=await list(bucket,"readings"), now=today();
  const ids=new Map();
  for(const category of CATALOG_CATEGORIES){
    const old=categories.find(c=>c.id===category.id||catalogName(c.name)===catalogName(category.name));
    ids.set(category.id,old?.id||category.id);
    if(!old)await put(bucket,"categories",{...category,createdAt:now});
  }
  for(const template of CATALOG_READINGS){
    const old=readings.find(r=>r.id===template.id||catalogName(r.name)===catalogName(template.name));
    const categoryId=ids.get(template.categoryId);
    if(old){
      const updated={...old,priceBrlCents:old.priceBrlCents??template.priceBrlCents,questions:old.questions?.length?old.questions:template.questions,indications:old.indications?.length?old.indications:template.indications,questionGuidance:old.questionGuidance||template.questionGuidance||"",description:old.description||template.description,categoryId:old.categoryId||categoryId};
      await put(bucket,"readings",updated);
    }else{
      await put(bucket,"readings",{...template,categoryId,durationMinutes:null,deliveryDays:3,deliveryType:"áudio",tags:[],status:"active",imageFileId:null,createdAt:now,updatedAt:now});
    }
  }
  await put(bucket,"settings",{id:"catalog44Seeded",value:"1"});
}
const valid = new Set(["readings", "clients", "sessions", "notes", "categories", "files", "settings"]);
const today = () => new Date().toISOString();
const uid = () => crypto.randomUUID();
const clean = (v, max=5000) => String(v ?? "").trim().slice(0,max);
const required = (v,label,max=200) => { const s=clean(v,max); if(!s)throw Error(`${label} é obrigatório.`); return s; };
const euros = (v) => { const n=Number(v??0); if(!Number.isFinite(n)||n<0||n>1000000)throw Error("Valor inválido."); return Math.round(n*100); };
const arr = (v) => Array.isArray(v)?v:[];
const json = (v,status=200) => Response.json(v,{status,headers:{"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
const key = (type,id) => `${prefix}${type}/${id}.json`;
async function item(bucket,type,id){if(!valid.has(type)||!id)return null;const obj=await bucket.get(key(type,id));return obj?await obj.json():null}
async function put(bucket,type,record){await bucket.put(key(type,record.id),JSON.stringify(record),{httpMetadata:{contentType:"application/json"}});return record}
async function list(bucket,type){
  const keys=[];let cursor;
  do {const batch=await bucket.list({prefix:`${prefix}${type}/`,cursor,limit:1000});keys.push(...batch.objects.map(x=>x.key));cursor=batch.truncated?batch.cursor:undefined}while(cursor);
  const out=[];
  for(let i=0;i<keys.length;i+=25){const chunk=await Promise.all(keys.slice(i,i+25).map(async k=>{const o=await bucket.get(k);return o?await o.json():null}));out.push(...chunk.filter(Boolean))}
  return out;
}
async function seed(bucket){
  if(await item(bucket,"settings","categoriesSeeded"))return;
  for(const [id,name] of [["amor","Amor"],["carreira","Carreira"],["autoconhecimento","Autoconhecimento"],["familia","Família"],["espiritualidade","Espiritualidade"]]){if(!await item(bucket,"categories",id))await put(bucket,"categories",{id,name,createdAt:today()})}
  await put(bucket,"settings",{id:"categoriesSeeded",value:"1"});
}
async function snapshot(bucket){
  await seed(bucket);
  await seedCatalog(bucket);
  const [readings,clients,sessions,notes,files,categories,settings]=await Promise.all(["readings","clients","sessions","notes","files","categories","settings"].map(t=>list(bucket,t)));
  readings.sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt));clients.sort((a,b)=>a.name.localeCompare(b.name,"pt"));
  sessions.sort((a,b)=>b.createdAt.localeCompare(a.createdAt));notes.sort((a,b)=>b.createdAt.localeCompare(a.createdAt));files.sort((a,b)=>b.createdAt.localeCompare(a.createdAt));
  return {readings,clients,sessions,notes,files,categories:categories.sort((a,b)=>a.name.localeCompare(b.name,"pt")),settings:Object.fromEntries(settings.map(x=>[x.id,x.value]))};
}
async function execute(bucket,action,input){
  const now=today();
  if(action==="save_category"){
    const old=await item(bucket,"categories",input.id);
    return put(bucket,"categories",{id:old?.id||uid(),name:required(input.name,"Nome",80),createdAt:old?.createdAt||now});
  }
  if(action==="save_reading"){
    const old=await item(bucket,"readings",input.id);
    const duration=input.durationMinutes===""||input.durationMinutes==null?null:Number(input.durationMinutes);
    const days=input.deliveryDays===""||input.deliveryDays==null?null:Number(input.deliveryDays);
    if(duration!==null&&(!Number.isInteger(duration)||duration<0||duration>1440))throw Error("Duração inválida.");
    if(days!==null&&(!Number.isInteger(days)||days<0||days>365))throw Error("Prazo inválido.");
    const record={id:old?.id||uid(),name:required(input.name,"Nome",160),description:clean(input.description,8000),priceCents:euros(input.price),priceBrlCents:input.priceBrl==null?(old?.priceBrlCents??null):input.priceBrl===""?null:euros(input.priceBrl),questions:input.questions==null?(old?.questions||[]):(Array.isArray(input.questions)?input.questions:String(input.questions).split("\n")).map(x=>clean(x,1000)).filter(Boolean).slice(0,30),indications:input.indications==null?(old?.indications||[]):(Array.isArray(input.indications)?input.indications:String(input.indications).split("\n")).map(x=>clean(x,1000)).filter(Boolean).slice(0,30),questionGuidance:input.questionGuidance==null?(old?.questionGuidance||""):clean(input.questionGuidance,1000),durationMinutes:duration,deliveryDays:days,deliveryType:["texto","áudio","vídeo","chamada","presencial"].includes(input.deliveryType)?input.deliveryType:"texto",categoryId:clean(input.categoryId,80)||null,tags:arr(input.tags).map(x=>clean(x,40)).filter(Boolean).slice(0,20),status:["active","paused","archived"].includes(input.status)?input.status:"active",imageFileId:clean(input.imageFileId,80)||null,createdAt:old?.createdAt||now,updatedAt:now};
    return put(bucket,"readings",record);
  }
  if(action==="save_client"){
    const old=await item(bucket,"clients",input.id);
    return put(bucket,"clients",{id:old?.id||uid(),name:required(input.name,"Nome",160),contact:clean(input.contact,500),summary:clean(input.summary,8000),createdAt:old?.createdAt||now,updatedAt:now});
  }
  if(action==="add_session"){
    const clientId=required(input.clientId,"Cliente",80),client=await item(bucket,"clients",clientId);
    if(!client)throw Error("Cliente não encontrado.");
    const readingId=clean(input.readingId,80)||null,reading=readingId?await item(bucket,"readings",readingId):null;
    const courtesy=Boolean(input.courtesy);
    const priceCents=courtesy?0:input.price==null||input.price===""?(reading?.priceCents||0):euros(input.price);
    const questions=arr(input.questions??reading?.questions?.map(question=>({question,cards:[]}))).slice(0,30).map(q=>({question:clean(q.question,1000),cards:arr(q.cards).map(c=>clean(c,100)).filter(Boolean).slice(0,30)}));
    return put(bucket,"sessions",{id:uid(),clientId,readingId,readingName:required(input.readingName||reading?.name,"Tiragem",160),priceCents,courtesy,questions,taiInterpretation:clean(input.taiInterpretation,30000),aiInterpretation:clean(input.aiInterpretation,30000),notes:clean(input.notes,10000),createdAt:now});
  }
  if(action==="add_client_note"){
    const clientId=required(input.clientId,"Cliente",80);
    if(!await item(bucket,"clients",clientId))throw Error("Cliente não encontrado.");
    return put(bucket,"notes",{id:uid(),clientId,kind:["contexto","preferencia","observacao","acompanhamento"].includes(input.kind)?input.kind:"observacao",title:required(input.title,"Título",160),body:required(input.body,"Nota",12000),source:input.source==="ai"?"ai":"manual",createdAt:now});
  }
  if(action==="save_setting"){
    const id=required(input.key,"Chave",80);
    if(!["durationMinutes","deliveryDays","deliveryType","fileCategories","theme"].includes(id))throw Error("Configuração desconhecida.");
    let value=clean(input.value,2000);
    if(id==="theme"&&!['pink','raspberry'].includes(value))throw Error("Tema inválido.");
    return put(bucket,"settings",{id,value,updatedAt:now});
  }
  if(action==="add_file_link"){
    const url=required(input.url,"Ligação",2000);
    if(!/^https:\/\//i.test(url))throw Error("A ligação deve começar por https://.");
    return put(bucket,"files",{id:uid(),name:required(input.name,"Nome",200),mimeType:"text/uri-list",size:0,externalUrl:url,storageKey:null,category:clean(input.category,80)||"Geral",clientId:clean(input.clientId,80)||null,sessionId:clean(input.sessionId,80)||null,createdAt:now});
  }
  throw Error("Ação desconhecida.");
}
async function remove(bucket,type,id){
  if(!["readings","clients","sessions","notes","categories","files"].includes(type))throw Error("Tipo desconhecido.");
  const record=await item(bucket,type,id);
  if(!record)throw Error("Registo não encontrado.");
  if(type==="clients"){
    const sessions=await list(bucket,"sessions");if(sessions.some(s=>s.clientId===id))throw Error("Este cliente tem histórico. Apague primeiro as tiragens do histórico.");
  }
  if(type==="files"&&record.storageKey)await bucket.delete(record.storageKey);
  await bucket.delete(key(type,id));return {ok:true};
}
const schema={type:"object",additionalProperties:false};
const txt=(description)=>({type:"string",description});
const tool=(name,description,properties,required=[])=>({name,description,inputSchema:{...schema,properties,required}});
const tools=[
  tool("list_readings","Ler o catálogo e os preços da Tai.",{}),
  tool("list_clients","Procurar clientes antes de alterar a ficha ou guardar um histórico.",{query:txt("Parte do nome; vazio lista todos.")}),
  tool("get_client_history","Ler a ficha, as leituras, as notas e os arquivos de um cliente por ID.",{clientId:txt("ID exato retornado por list_clients.")},["clientId"]),
  tool("save_reading","Criar ou editar uma tiragem; preço em euros. Use o ID existente para editar.",{id:txt("ID existente opcional."),name:txt("Nome."),description:txt("Descrição."),price:{type:"number"},priceBrl:{type:"number",description:"Preço em reais."},questions:{type:"array",items:{type:"string"}},indications:{type:"array",items:{type:"string"}},questionGuidance:txt("Orientação para perguntas livres."),durationMinutes:{type:"integer"},deliveryDays:{type:"integer"},deliveryType:{type:"string",enum:["texto","áudio","vídeo","chamada","presencial"]},categoryId:txt("ID da categoria."),tags:{type:"array",items:{type:"string"}},status:{type:"string",enum:["active","paused","archived"]},imageFileId:txt("ID de imagem guardada no site.")},["name","price"]),
  tool("save_client","Criar ou editar uma ficha de cliente. Use o ID existente para editar.",{id:txt("ID opcional."),name:txt("Nome."),contact:txt("Contacto."),summary:txt("Resumo privado.")},["name"]),
  tool("register_reading_for_client","Registar uma tiragem já paga, preservando separadamente perguntas, cartas, leitura da Tai e interpretação da IA. Confirme o ID do cliente.",{clientId:txt("ID exato do cliente."),readingId:txt("ID da tiragem no catálogo."),readingName:txt("Nome para tiragem avulsa."),price:{type:"number",description:"Valor personalizado em euros; omita para usar o catálogo."},courtesy:{type:"boolean"},questions:{type:"array",items:{type:"object",properties:{question:{type:"string"},cards:{type:"array",items:{type:"string"}}},required:["question","cards"]}},taiInterpretation:txt("Leitura da Tai."),aiInterpretation:txt("Interpretação da IA."),notes:txt("Observações.")},["clientId"]),
  tool("save_client_note","Acrescentar nota datada ao cliente sem reescrever histórico, sempre num dos tipos estruturados.",{clientId:txt("ID exato do cliente."),kind:{type:"string",enum:["contexto","preferencia","observacao","acompanhamento"]},title:txt("Título."),body:txt("Conteúdo verificado.")},["clientId","kind","title","body"]),
  tool("add_file_link","Guardar uma ligação HTTPS na biblioteca ou ficha de cliente. Arquivos locais são enviados pelo painel.",{name:txt("Nome."),url:txt("URL HTTPS."),category:txt("Categoria."),clientId:txt("ID opcional do cliente.")},["name","url"]),
  tool("list_files","Listar arquivos e ligações guardados.",{clientId:txt("Filtrar pelo cliente."),category:txt("Filtrar categoria.")}),
];
const rpc=(id,result)=>json({jsonrpc:"2.0",id,result});
const toolContent=(value)=>({content:[{type:"text",text:JSON.stringify(value)}]});
async function mcp(request,bucket){
  let body;try{body=await request.json()}catch{return json({jsonrpc:"2.0",id:null,error:{code:-32700,message:"JSON inválido."}})}
  const id=body.id??null,args=body.params?.arguments||{},name=body.params?.name;
  if(body.method==="server/discover")return rpc(id,{supportedVersions:["2026-07-28"],capabilities:{tools:{}}});
  if(body.method==="tools/list")return rpc(id,{tools});
  if(body.method!=="tools/call")return json({jsonrpc:"2.0",id,error:{code:-32601,message:"Método desconhecido."}});
  try{
    const data=await snapshot(bucket);
    if(name==="list_readings")return rpc(id,toolContent({readings:data.readings,categories:data.categories,rules:CATALOG_RULES}));
    if(name==="list_clients")return rpc(id,toolContent(data.clients.filter(x=>x.name.toLowerCase().includes(clean(args.query).toLowerCase()))));
    if(name==="get_client_history"){
      const client=data.clients.find(x=>x.id===args.clientId);if(!client)throw Error("Cliente não encontrado.");
      return rpc(id,toolContent({client,sessions:data.sessions.filter(x=>x.clientId===args.clientId),notes:data.notes.filter(x=>x.clientId===args.clientId),files:data.files.filter(x=>x.clientId===args.clientId)}));
    }
    if(name==="list_files")return rpc(id,toolContent(data.files.filter(x=>(!args.clientId||x.clientId===args.clientId)&&(!args.category||x.category===args.category)).map(x=>({...x,viewUrl:`/api/file/${x.id}`}))));
    const action={save_reading:"save_reading",save_client:"save_client",register_reading_for_client:"add_session",save_client_note:"add_client_note",add_file_link:"add_file_link"}[name];
    if(!action)throw Error("Ferramenta desconhecida.");
    return rpc(id,toolContent(await execute(bucket,action,{...args,source:name==="save_client_note"?"ai":"manual"})));
  }catch(e){return rpc(id,{content:[{type:"text",text:e.message||"Erro inesperado."}],isError:true})}
}
const staticResponse=(path)=>{const entry=ASSETS[path];if(!entry)return null;return new Response(entry.base64?Uint8Array.from(atob(entry.content),c=>c.charCodeAt(0)):entry.content,{headers:{"Content-Type":entry.type,"Cache-Control":path==="/"?"private, no-store":"private, max-age=3600","X-Content-Type-Options":"nosniff"}})};
export default {async fetch(request,env){
  const url=new URL(request.url),path=url.pathname;
  if(!request.headers.get("oai-authenticated-user-id"))return new Response("Acesso privado",{status:401});
  if(!env.BUCKET)return new Response("Armazenamento indisponível",{status:503});
  if(path==="/mcp"&&request.method==="POST")return mcp(request,env.BUCKET);
  if(path==="/api/snapshot"&&request.method==="GET")return json(await snapshot(env.BUCKET));
  if(path==="/api/action"&&request.method==="POST"){
    if(request.headers.get("origin")&&request.headers.get("origin")!==url.origin)return json({error:"Origem inválida."},403);
    try{const {action,input}=await request.json();return json({result:await execute(env.BUCKET,action,input||{})})}catch(e){return json({error:e.message||"Erro inesperado."},400)}
  }
  if(path==="/api/delete"&&request.method==="POST"){
    if(request.headers.get("origin")&&request.headers.get("origin")!==url.origin)return json({error:"Origem inválida."},403);
    try{const {type,id}=await request.json();return json(await remove(env.BUCKET,type,id))}catch(e){return json({error:e.message||"Erro inesperado."},400)}
  }
  if(path==="/api/upload"&&request.method==="POST"){
    if(request.headers.get("origin")&&request.headers.get("origin")!==url.origin)return json({error:"Origem inválida."},403);
    try{const form=await request.formData(),file=form.get("file");if(!(file instanceof File)||!file.size||file.size>20_000_000)throw Error("Escolha um arquivo de até 20 MB.");
      if(!["image/","audio/","application/pdf","text/plain","video/mp4"].some(x=>file.type.startsWith(x)))throw Error("Tipo não permitido.");
      const id=uid(),storageKey=`uploads/${id}`,record={id,name:clean(file.name,200),mimeType:file.type,size:file.size,storageKey,externalUrl:null,category:clean(form.get("category"),80)||"Geral",clientId:clean(form.get("clientId"),80)||null,sessionId:null,createdAt:today()};
      await env.BUCKET.put(storageKey,file.stream(),{httpMetadata:{contentType:file.type}});try{await put(env.BUCKET,"files",record)}catch(e){await env.BUCKET.delete(storageKey);throw e}return json({result:record});
    }catch(e){return json({error:e.message||"Erro inesperado."},400)}
  }
  if(path.startsWith("/api/file/")&&request.method==="GET"){
    const record=await item(env.BUCKET,"files",path.slice(10));if(!record)return new Response("Não encontrado",{status:404});
    if(record.externalUrl)return Response.redirect(record.externalUrl,302);
    const obj=await env.BUCKET.get(record.storageKey);if(!obj)return new Response("Não encontrado",{status:404});
    const type=/^(image\/|audio\/|video\/|application\/pdf|text\/plain)/.test(record.mimeType)?record.mimeType:"application/octet-stream";
    return new Response(obj.body,{headers:{"Content-Type":type,"Content-Disposition":`inline; filename*=UTF-8''${encodeURIComponent(record.name)}`,"X-Content-Type-Options":"nosniff","Cache-Control":"private, no-store"}});
  }
  if(request.method==="GET")return staticResponse(path==="/"?"/":path)||staticResponse("/");
  return new Response("Não encontrado",{status:404});
}};
