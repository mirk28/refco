import type { ExchangeText } from "../../types";

export const binance: ExchangeText = {
  referral: {
    codeName: "Referral ID",
    whereShort: "Campo “Referral ID (Optional)” na última etapa do cadastro",
    apply:
      "Digite-o no campo “Referral ID (Optional)” na última etapa do cadastro ou abra o link de cadastro desta página, que já preenche o código para você.",
    whereToEnter:
      "A Binance pede o código de indicação na última etapa do cadastro – depois que você confirma seu e-mail ou número de telefone e cria uma senha –, tanto no site quanto no app. Se você chegar por um link de indicação, a Binance preenche o código sozinha e mostra ao lado dele um ícone verde de confirmação com “Linked”. Caso contrário, digite NAKAMOTOS no campo “Referral ID (Optional)”. A etapa é opcional e pode ser pulada.",
    afterSignupShort: "Sim – em até 30 dias, antes de qualquer depósito ou operação",
    afterSignup:
      "Sim, com condições. Pela vinculação padrão da Binance, você vincula um código de indicação que ficou faltando na página de vínculo de indicação (binance.com/en/activity/referral/bind-ref), se a sua conta tiver menos de 30 dias, não tiver nenhum depósito nem atividade de negociação, ainda não tiver indicação e for uma conta principal, se a sua verificação de identidade não tiver sido usada em outra conta nos últimos 180 dias e se a conta não estiver sinalizada por wash trading. Depois que a indicação é vinculada, a Binance afirma que ela não pode ser alterada nem removida. Para algumas contas já existentes sem indicador, a Binance descreve um pedido separado, o Affiliate Rebind (revinculação por afiliado): quem inicia o pedido é o afiliado, a Binance define condições próprias – entre elas, menos de 5.000 USD de volume de negociação nos últimos 90 dias e 150.000 USD de volume em até 30 dias após o pedido – e não garante a aprovação. Negociar tanto assim custa taxas e traz um risco real de perda, por isso nunca é motivo para negociar mais.",
    inviteeReward:
      "O NAKAMOTOS devolve a você até 20% das suas taxas de negociação: em 17 de dezembro de 2026, a página de cadastro da Binance para o código mostrava “Son of Nakamoto (Code: NAKAMOTOS)” com “Up to 20% trade rebates”. A Binance soma o reembolso a cada hora e o paga na sua conta Spot em cerca de seis horas após cada operação que cobrou taxa. Além disso, o NAKAMOTOS é um código de afiliado com o Affiliate-Boosted Welcome Bonus da Binance: tarefas que valem até 100 USD logo após o cadastro e, depois que sua identidade for verificada em até 30 dias, sete níveis de depósito e negociação que valem até mais 19.700 USD – até 19.800 USD em vouchers no total.",
    guide: [
      "A Binance trabalha com dois modos de indicação, e cada novo usuário só pode estar em um deles. Um link com divisão de taxas como binance.com/join?ref=NAKAMOTOS – o desta página – funciona no lado Pro: quem indica ganha uma comissão sobre as suas taxas de negociação e devolve parte dela a você como reembolso. O outro modo, o Referral Lite, funciona com vouchers de reembolso de taxas de negociação para primeiras compras e operações de valor baixo; a Binance não emite esses vouchers com um código de divisão de taxas como o NAKAMOTOS.",
      "Uma única indicação vale para Spot, Margem e Futuros. Quando você abre mais tarde uma conta de Futuros, a Binance mostra um segundo campo, opcional: “Futures Referral ID”. Ele só aceita um código do mesmo indicador que convidou a sua conta principal: com o NAKAMOTOS, digite NAKAMOTOS de novo ou deixe o campo vazio.",
      "O país onde você mora importa. Desde 1º de julho de 2026, usuários cadastrados em países do EEE (Espaço Econômico Europeu) não podem mais participar de forma alguma do programa de indicação da Binance. As Referral Program Additional Notes da Binance (notas adicionais do programa de indicação) também excluem residentes de Singapura, usuários da Binance FZE (a entidade da Binance em Dubai) e da Binance Israel, residentes no Japão como usuários indicados, usuários baseados na Turquia e usuários indicados residentes em Hong Kong, e a Binance retirou as comissões de indicação para usuários baseados no Reino Unido. Ainda dá para abrir uma conta nos países atendidos pela Binance, mas aí a indicação não tem efeito.",
    ],
  },
  signup: {
    methods: ["um endereço de e-mail", "um número de telefone", "Google", "Apple", "Telegram"],
    steps: [
      {
        title: "Abra a página de cadastro da Binance",
        text: "Use o botão de cadastro desta página. Ele abre a página de cadastro da Binance com a indicação já vinculada – a Binance exibe “Son of Nakamoto (Code: NAKAMOTOS)” ao lado do formulário.",
      },
      {
        title: "Informe seu e-mail ou número de telefone",
        text: "Ou continue com Google, Apple ou Telegram. Aceite os Termos de Uso e o Aviso de Privacidade para avançar.",
      },
      {
        title: "Confirme o código de 6 dígitos",
        text: "A Binance envia um código de verificação de 6 dígitos para o seu e-mail ou telefone. Ele vale por 30 minutos.",
      },
      {
        title: "Crie uma senha",
        text: "No mínimo 8 caracteres, com pelo menos uma letra maiúscula e um número.",
      },
      {
        title: "Confira o código de indicação",
        text: "Na última etapa, o Referral ID já deve aparecer preenchido, com um ícone verde de confirmação e “Linked”. Se o campo estiver vazio, digite NAKAMOTOS – ou pule a etapa se não quiser usar uma indicação.",
      },
      {
        title: "Verifique sua identidade",
        text: "Em seguida, a Binance leva você à verificação de identidade. Todo novo usuário precisa concluí-la antes de depositar ou negociar.",
      },
    ],
    kycShort: "Obrigatória para todos os produtos",
    kyc: "Sim. A Binance exige que todo novo usuário conclua a verificação de identidade (status “Verified”) antes de usar qualquer produto – inclusive depósitos e operações com cripto. Você escolhe um documento, faz o upload e passa por uma prova de vida; segundo a Binance, a análise costuma ficar pronta em até 48 horas. Contas antigas que nunca foram verificadas só podem fazer saques.",
    documents:
      "A maioria dos usuários pode se verificar com passaporte, carteira de identidade ou de motorista e, depois, uma prova de vida (facial).",
    minAge: "18 anos, ou a maioridade do lugar onde você mora, se ela for mais alta (Termos de Uso da Binance)",
  },
  welcomeTasks: [
    { task: "Após o cadastro: tarefas para iniciantes", reward: "Até 100 USD" },
    { task: "Após a verificação de identidade, nível 1: depósito líquido de 100 USD e 3.000 USD de volume de negociação no Spot em 7 dias", reward: "Até 100 USD" },
    { task: "Nível 2: depósito líquido de 200 USD e 10.000 USD de volume de negociação no Spot em 7 dias", reward: "Até 200 USD" },
    { task: "Nível 3: depósito líquido de 500 USD e 30.000 USD de volume de negociação no Spot em 7 dias", reward: "Até 400 USD" },
    { task: "Nível 4: depósito líquido de 2.000 USD e 500.000 USD de volume de negociação no Spot ou em Futuros em 14 dias", reward: "Até 1.000 USD" },
    { task: "Nível 5: depósito líquido de 5.000 USD e 5.000.000 USD de volume de negociação no Spot ou em Futuros em 14 dias", reward: "Até 3.000 USD" },
    { task: "Nível 6: depósito líquido de 10.000 USD e 20.000.000 USD de volume de negociação no Spot ou em Futuros em 30 dias", reward: "Até 5.000 USD" },
    { task: "Nível 7: depósito líquido de 20.000 USD e 50.000.000 USD de volume de negociação no Spot ou em Futuros em 30 dias", reward: "Até 10.000 USD" },
  ],
  tokenDiscount:
    "Pagar as taxas em BNB dá 25% de desconto no Spot (0,075% em vez de 0,10%) e 10% nos Futuros USDⓈ-M (0,018% maker / 0,045% taker em vez de 0,02% / 0,05%).",
  extraFeeMarkets: ["Futuros COIN-M"],
  sourceLabels: [
    "Binance: Como se cadastrar pelo site (etapa do código de indicação)",
    "Binance: Como se cadastrar pelo app",
    "Binance: Vincular um código de indicação depois do cadastro",
    "Binance: Recurso Affiliates Rebind (pedido separado para contas já existentes)",
    "Binance: Modos Referral Pro e Referral Lite",
    "Binance: Referral Program Additional Notes (restrições regionais)",
    "Binance: Recompensas de boas-vindas para novos usuários (vouchers de reembolso de taxas)",
    "Binance: Affiliate-Boosted Welcome Bonus (tarefas e níveis)",
    "Binance: Taxas de negociação no Spot",
    "Binance: Taxas dos Futuros USDⓈ-M",
    "Binance: Taxas dos Futuros COIN-M",
    "Binance: Alavancagem e margem dos Futuros USDⓈ-M",
    "Binance: Limites de alavancagem para novas contas de Futuros",
    "Binance: Verificação de identidade",
    "Binance: Termos de Uso",
    "Binance: Lista de países proibidos",
    "Binance: Licenças e registros",
    "Binance: Prova de reservas",
    "Binance: Fundo SAFU",
    "Binance: Sobre a empresa",
  ],
  feeDiscount: "",
  referralCovers: ["Spot", "Margem", "Futuros"],
  bonusHeadline: "Até 20% de reembolso nas taxas e bônus de boas-vindas de até 19.800 USD",
  titleOffer: "até 20% e US$ 19.800",
  codePage: {
    top: ["Também no binance.com: a página do ", "código de indicação Binance", " NAKAMOTOS."],
    inText: ["O reembolso e o bônus de boas-vindas também estão resumidos na ", "página do NAKAMOTOS no binance.com", ", com um botão de cadastro que já preenche o código."],
  },
  benefits: [
    "Até 20% das suas taxas de negociação de volta, como mostra a página de cadastro da Binance para o código",
    "Bônus de boas-vindas de afiliado: tarefas que valem até 100 USD após o cadastro e depois até mais 19.700 USD em sete níveis após a verificação de identidade em até 30 dias",
    "Uma indicação vale para Spot, Margem e Futuros – sem segundo código",
    "25% de desconto no Spot e 10% nos Futuros USDⓈ-M pagando as taxas em BNB",
    "A vinculação padrão da Binance ainda aceita o código até 30 dias após o cadastro, se você não tiver feito depósitos nem operações",
  ],
  benefitNote:
    "O bônus de boas-vindas é o Affiliate-Boosted Welcome Bonus da Binance. Ele só vale para cadastros feitos pelo link de um afiliado aprovado, como o NAKAMOTOS (verificado em 19 de dezembro de 2026; em 17 de dezembro de 2026, a página de cadastro do NAKAMOTOS mostrava “Up to $19,800 new user bonus”). A Binance paga as recompensas como vouchers no Rewards Hub. As tarefas que valem até 19.700 USD são atribuídas em até 2 horas após a verificação de identidade, e só se você se verificar em até 30 dias após o cadastro. Cada nível exige um depósito líquido e um volume de negociação em 7 a 30 dias: o primeiro, 100 USD e 3.000 USD; o último, necessário para chegar ao valor total, 20.000 USD e 50.000.000 USD. A Binance dá essas tarefas aos primeiros 1.000 novos usuários por afiliado em cada período móvel de 30 dias, pode mostrar tarefas diferentes conforme o usuário e a região e pode alterar o programa sem aviso prévio. Onde o programa de indicação não vale, por exemplo no EEE, o bônus também não vale.",
  headquarters: "Opera por meio de entidades licenciadas pelo ADGM em Abu Dhabi",
  regulation:
    "Regulada pela FSRA do ADGM (Abu Dhabi); outras licenças e registros, incluindo Dubai (VARA), Bahrein, Cazaquistão, Austrália e Japão",
  users: "320M+ usuários cadastrados (segundo a Binance)",
  assets: "600+ criptomoedas",
  maxLeverage: "Até 150x (contratos perpétuos BTCUSDT e ETHUSDT)",
  feeNote: "Níveis VIP mais altos reduzem ainda mais as taxas.",
  products: ["Spot", "Margem", "Futuros USDⓈ-M e COIN-M", "Opções", "Copy trading", "Robôs de trading", "Earn e Launchpool"],
  tagline: "O maior mercado de derivativos em open interest",
  quickAnswer:
    "O código de indicação da Binance é NAKAMOTOS. Ele devolve a você até 20% das suas taxas de negociação e libera o bônus de boas-vindas da Binance de até 19.800 USD em vouchers: até 100 USD após o cadastro e o restante em tarefas de depósito e negociação após a verificação de identidade. Digite-o no campo “Referral ID (Optional)” na última etapa do cadastro; o botão desta página já preenche o código para você. Esqueceu? A vinculação padrão da Binance aceita o código em até 30 dias, antes de qualquer depósito ou operação. Residentes do EEE estão excluídos desde 1º de julho de 2026. Código verificado em 17 de dezembro de 2026. NAKAMOTOS é o nosso código: a Binance nos paga uma comissão, sem custo extra para você.",
  about: [
    "A Binance foi lançada em julho de 2017 e, segundo a própria empresa, tornou-se a maior exchange de criptomoedas do mundo em 180 dias. Hoje ela informa ter mais de 320 milhões de usuários cadastrados em mais de 180 países e lista mais de 600 criptomoedas. Em derivativos, é a maior das sete corretoras comparadas aqui: na data dos nossos dados de mercado, tinha mais open interest (contratos em aberto) do que as três corretoras seguintes do ranking de derivativos da CoinMarketCap somadas. O open interest mostra tamanho, não custos de negociação – não medimos spreads nem slippage.",
    "Com um único login, você acessa a negociação Spot (mercado à vista) e com margem, Futuros com margem em USDⓈ e com margem em moeda, opções, robôs de trading e copy trading, além de Earn e Launchpool. A alavancagem nos Futuros USDⓈ-M chega a 150x nos contratos perpétuos BTCUSDT e ETHUSDT para posições de até 300.000 USDT; os contratos com margem em moeda vão até 125x. Contas de Futuros novas não podem usar mais de 20x nos primeiros 30 dias.",
    "A Binance.com é regulada pela Financial Services Regulatory Authority do Abu Dhabi Global Market (ADGM) por meio de três entidades licenciadas. A Binance também informa licenças e registros em Dubai (VARA), Bahrein, Cazaquistão, Austrália (AUSTRAC), Índia, Indonésia, Japão, Nova Zelândia, Tailândia, México, El Salvador, Argentina, Brasil e África do Sul. A Binance publica uma prova de reservas e permite que usuários logados confiram se o próprio saldo está incluído, e seu fundo de emergência SAFU tinha cerca de US$ 1 bilhão em fevereiro de 2026.",
  ],
  highlights: [
    { title: "Maior mercado de derivativos", text: "1º lugar em open interest no ranking de derivativos da CoinMarketCap." },
    { title: "Taxas baixas em Futuros", text: "0,02% maker / 0,05% taker no nível padrão, 10% a menos com BNB." },
    { title: "Tudo em um só app", text: "Futuros, opções, robôs, copy trading e Earn em uma única conta." },
  ],
  pros: [
    "O maior open interest do ranking de derivativos da CoinMarketCap",
    "Taxas padrão competitivas, com desconto extra para quem paga em BNB",
    "Prova de reservas publicada e fundo SAFU de cerca de US$ 1 bilhão",
    "Pela vinculação padrão, um código de indicação que ficou faltando ainda pode ser adicionado em até 30 dias, antes de qualquer depósito ou operação",
  ],
  cons: [
    "Indisponível nos Estados Unidos, no Canadá e na Holanda",
    "A verificação de identidade é obrigatória antes de depositar ou negociar",
    "Contas de Futuros novas ficam limitadas a 20x de alavancagem nos primeiros 30 dias",
    "Residentes do EEE estão excluídos do programa de indicação desde julho de 2026",
  ],
  bestFor: [
    "Traders ativos de Futuros que querem o maior mercado de derivativos",
    "Traders que querem uma única plataforma para tudo",
    "Usuários de alto volume que aproveitam os níveis VIP",
  ],
  firstTrade: {
    heading: "Depositou e o reembolso não chegou? Faça sua primeira negociação",
    intro:
      "O reembolso do NAKAMOTOS é uma parte das taxas de negociação que você paga. Um depósito, sozinho, não paga taxa nenhuma, então nada volta até a sua primeira negociação – e muitos usuários novos param logo depois de depositar.",
    steps: [
      { title: "Abra o trading Spot", text: "No app, toque em Trade; no site, abra Trade → Spot e escolha um par como BTC/USDT." },
      { title: "Faça uma ordem pequena", text: "Compre um valor pequeno com uma ordem a mercado ou limitada – como usuário comum, você paga a mesma taxa de 0,10% no Spot nos dois casos. O formulário da ordem mostra o valor mínimo que a Binance aceita para o par." },
      { title: "Pague a taxa em BNB", text: "Com BNB na carteira Spot e o pagamento de taxas em BNB ativado, a taxa do Spot fica 25% menor – e o reembolso do NAKAMOTOS vem por cima." },
      { title: "Encontre o reembolso", text: "A Binance soma o reembolso a cada hora e o paga na sua conta Spot em cerca de seis horas após cada operação que cobrou taxa; o histórico de negociações mostra quanto cada operação custou em taxas." },
      { title: "Confira as tarefas de boas-vindas", text: "Abra o Rewards Hub no app: as tarefas de boas-vindas precisam ser concluídas dentro de um número definido de dias, então veja-as logo depois do seu primeiro depósito." },
    ],
    note: "Só negocie com dinheiro que você pode se dar ao luxo de perder. O reembolso reduz suas taxas; ele não protege você de perdas com a variação de preço.",
  },
  signupTip:
    "Faça a verificação de identidade logo de início: a Binance não deixa contas novas depositarem nem negociarem sem ela, e os níveis de boas-vindas que valem até 19.700 USD só são atribuídos se você se verificar em até 30 dias após o cadastro.",
  safety:
    "A Binance publica uma prova de reservas e permite que usuários logados confiram se o próprio saldo está incluído. Ative a autenticação de dois fatores logo após o cadastro – a Binance recomenda pelo menos um método de 2FA. O fundo SAFU serve para proteger os usuários em casos extremos. Nenhuma corretora centralizada é livre de riscos, então só deixe nela o dinheiro com que você negocia ativamente.",
  restricted:
    "A lista de países proibidos da Binance (atualizada em 5 de janeiro de 2026) inclui os Estados Unidos, o Canadá, a Holanda, Cuba, a Coreia do Norte, o Irã, a Crimeia e as chamadas Repúblicas Populares de Donetsk e Luhansk.",
  faqs: [
    {
      topic: "referral",
      q: "O código de indicação Binance NAKAMOTOS funciona?",
      a: "Sim. Em 17 de dezembro de 2026, o link binance.com/join?ref=NAKAMOTOS abriu a página de cadastro da própria Binance, que exibia “Son of Nakamoto (Code: NAKAMOTOS)” ao lado do formulário de inscrição, junto com “Up to 20% trade rebates” e “Up to $19,800 new user bonus”.",
    },
    {
      topic: "referral",
      q: "Qual a diferença entre Binance Referral Pro e Referral Lite?",
      a: "São dois modos separados, e cada novo usuário só pode estar em um deles. No Referral Pro, quem indica ganha comissão sobre as suas taxas de negociação e pode compartilhar parte dela com você como reembolso. No Referral Lite, os dois lados recebem vouchers de reembolso de taxas de negociação ao concluir pequenas tarefas de primeira compra e primeira operação. O NAKAMOTOS divide as taxas com você, então funciona no lado Pro e os vouchers do Lite não se aplicam.",
    },
    {
      topic: "referral",
      q: "Existe código de indicação separado para Binance Futures?",
      a: "A Binance mostra um campo opcional “Futures Referral ID” quando você abre uma conta de Futuros. Ele só aceita um código do mesmo indicador cujo código ou link você usou no cadastro – com o NAKAMOTOS, é o próprio NAKAMOTOS de novo –, então uma única indicação vale para Spot, Margem e Futuros.",
    },
    {
      topic: "referral",
      q: "Posso trocar o código de indicação da Binance depois?",
      a: "Não. A Binance afirma que, depois que o vínculo de indicação é criado, ele não pode ser alterado nem removido. Só uma conta sem nenhuma indicação pode vincular um código: pela vinculação padrão, em até 30 dias após o cadastro e antes do primeiro depósito ou da primeira operação, ou – no caso de algumas contas já existentes – pelo pedido separado de Affiliate Rebind, que tem condições próprias e não tem aprovação garantida.",
    },
    {
      topic: "referral",
      q: "O código de indicação da Binance funciona na União Europeia?",
      a: "Não mais. Segundo as Referral Program Additional Notes da Binance, usuários cadastrados em países do EEE não podem participar do Programa de Indicação da Binance desde 1º de julho de 2026. As mesmas notas também excluem usuários de Singapura, da Binance FZE (Dubai) e da Binance Israel, residentes no Japão como usuários indicados, usuários baseados na Turquia e usuários indicados residentes em Hong Kong, e não preveem comissões de indicação para usuários baseados no Reino Unido.",
    },
    {
      topic: "signup",
      q: "Posso me cadastrar na Binance com Google, Apple ou Telegram?",
      a: "Sim. Além do e-mail ou do número de telefone, a página de cadastro da Binance oferece “Continue with Google”, “Continue with Apple” e “Continue with Telegram”.",
    },
    {
      topic: "signup",
      q: "Quais são os requisitos de senha da Binance?",
      a: "A senha da Binance precisa ter no mínimo 8 caracteres, com pelo menos uma letra maiúscula e um número.",
    },
    {
      topic: "signup",
      q: "Quanto tempo vale o código de verificação da Binance?",
      a: "O código de 6 dígitos que a Binance envia para o seu e-mail ou telefone durante o cadastro vale por 30 minutos.",
    },
    {
      topic: "signup",
      q: "Quanto tempo demora a verificação de identidade da Binance?",
      a: "Segundo a Binance, a análise costuma ficar pronta em até 48 horas depois que você envia o documento e passa pela prova de vida.",
    },
    {
      topic: "signup",
      q: "Dá para usar a Binance sem KYC?",
      a: "Não. Todo novo usuário precisa estar verificado para usar os produtos da Binance, inclusive depósitos e operações com cripto. Contas antigas não verificadas só podem sacar.",
    },
    {
      topic: "bonus",
      q: "Qual é o bônus de boas-vindas da Binance para novos usuários?",
      a: "Com um código de afiliado como o NAKAMOTOS, é o Affiliate-Boosted Welcome Bonus da Binance, que vale até 19.800 USD em vouchers. Tarefas que valem até 100 USD aparecem após o cadastro. Em até 2 horas após a verificação de identidade, a Binance adiciona sete níveis que valem até 19.700 USD; cada um pede um depósito líquido e um volume de negociação em 7 a 30 dias, de 100 USD e 3.000 USD no primeiro nível a 20.000 USD e 50.000.000 USD no último. Faça a verificação em até 30 dias após o cadastro, ou a segunda parte não é atribuída.",
    },
    {
      topic: "bonus",
      q: "Posso sacar o bônus de boas-vindas da Binance?",
      a: "Não em dinheiro. A Binance paga as recompensas como vouchers no Rewards Hub, não como saldo em dinheiro. O Rewards Hub mostra para que serve cada voucher e quando ele expira.",
    },
    {
      topic: "bonus",
      q: "Quais países estão excluídos dos vouchers de boas-vindas da Binance?",
      a: "O bônus exige uma indicação válida, então não vale onde o programa de indicação da Binance está fechado, como no EEE desde 1º de julho de 2026. Para os vouchers de boas-vindas, os termos da Binance também excluem, entre outros, o Reino Unido, os Estados Unidos, o Canadá, a Holanda, a Croácia, a Noruega, a Islândia, Liechtenstein, a Sérvia, a Albânia, a Rússia, o Japão, Singapura e Hong Kong. A lista completa está no artigo de ajuda da Binance sobre as recompensas de boas-vindas.",
    },
    {
      topic: "fees",
      q: "Qual é o desconto nas taxas da Binance pagando com BNB?",
      a: "Pagar as taxas em BNB dá 25% de desconto no Spot – 0,075% em vez de 0,10% para usuários comuns – e 10% nos Futuros USDⓈ-M, o que resulta em 0,018% maker e 0,045% taker.",
    },
    {
      topic: "fees",
      q: "Qual é a alavancagem máxima da Binance?",
      a: "Até 150x nos contratos perpétuos USDⓈ-M BTCUSDT e ETHUSDT para posições de até 300.000 USDT, e até 125x no perpétuo BTCUSD com margem em moeda. Contas de Futuros com menos de 30 dias não podem usar mais de 20x. Alavancagem alta aumenta drasticamente o risco de liquidação.",
    },
    {
      topic: "fees",
      q: "Quais são as taxas dos Futuros COIN-M da Binance?",
      a: "Usuários comuns pagam 0,02% maker e 0,05% taker nos Futuros COIN-M, as mesmas taxas dos contratos USDⓈ-M com margem em USDT.",
    },
    {
      topic: "safety",
      q: "A Binance está disponível nos EUA?",
      a: "Não. Os Estados Unidos estão na lista de países proibidos da Binance, junto com o Canadá e a Holanda.",
    },
    {
      topic: "safety",
      q: "O que é o fundo SAFU da Binance?",
      a: "O SAFU (Secure Asset Fund for Users) é um fundo que a Binance criou para proteger os ativos dos usuários em casos extremos. Segundo a Binance, em fevereiro de 2026 ele tinha cerca de US$ 1 bilhão em criptoativos e é reabastecido se cair abaixo de US$ 800 milhões.",
    },
    {
      topic: "safety",
      q: "Como conferir a prova de reservas da Binance?",
      a: "A Binance publica uma prova de reservas na sua página de prova de reservas e permite que usuários logados confiram se o próprio saldo está incluído.",
    },
    {
      topic: "referral",
      q: "O NAKAMOTOS é o melhor código de indicação da Binance?",
      a: "Os códigos diferem na parte das taxas de negociação que o dono repassa e em trazerem ou não uma oferta de boas-vindas de afiliado. O NAKAMOTOS devolve a você até 20% das suas taxas de negociação, como mostra a página de cadastro dele (“Up to 20% trade rebates”), e traz o bônus de boas-vindas de até 19.800 USD. Abra a página de cadastro de um código e leia o que ela mostra antes de se cadastrar, e não confie em uma página que prometa mais do que a página de cadastro mostra.",
    },
    {
      topic: "referral",
      q: "Quanto das minhas taxas o NAKAMOTOS devolve?",
      a: "Até 20%, como mostra a página de cadastro da Binance para o código (“Up to 20% trade rebates”). Não confie em uma página que prometa mais do que a página de cadastro mostra.",
    },
    {
      topic: "referral",
      q: "O NAKAMOTOS é um código de indicação oficial da Binance?",
      a: "O NAKAMOTOS é um código de afiliado legítimo da Binance: a própria página de cadastro da Binance mostra o nome do dono, “Son of Nakamoto (Code: NAKAMOTOS)”. Este site é independente e não é operado pela Binance. NAKAMOTOS é o nosso código, então a Binance nos paga uma comissão sobre as suas taxas de negociação, sem custo extra para você.",
    },
  ],
};
