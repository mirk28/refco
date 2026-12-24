import type { ExchangeText } from "../../types";

export const binance: ExchangeText = {
  referral: {
    codeName: "Referral ID",
    whereShort: "Campo “Referral ID (Optional)” en el último paso del registro",
    apply:
      "Introdúcelo en el campo “Referral ID (Optional)” en el último paso del registro, o abre el enlace de registro de esta página, que lo completa por ti.",
    whereToEnter:
      "Binance pide el código de referido en el último paso del registro – después de que hayas confirmado tu correo electrónico o tu número de teléfono y creado una contraseña – tanto en el sitio web como en la app. Si llegas a través de un enlace de referido, Binance completa el código por ti y muestra junto a él una marca de verificación verde con “Linked”. Si no, escribe NAKAMOTOS en el campo “Referral ID (Optional)”. El paso es opcional y se puede omitir.",
    afterSignupShort: "Sí – en un plazo de 30 días, antes de cualquier depósito u operación",
    afterSignup:
      "Sí, con condiciones. La vinculación estándar de Binance te permite añadir un código de referido que falte en su página de vinculación de referidos (binance.com/en/activity/referral/bind-ref) si tu cuenta tiene menos de 30 días, no tiene depósitos ni actividad de trading, todavía no tiene una relación de referido y es una cuenta principal, si tu verificación de identidad no se usó en otra cuenta en los últimos 180 días y si la cuenta no está marcada por wash trading. Una vez vinculada la relación de referido, Binance indica que no se puede cambiar ni eliminar. Para algunas cuentas ya existentes sin referidor, Binance describe una solicitud aparte, Affiliate Rebind (una revinculación a través del afiliado): la inicia el afiliado, Binance fija sus propias condiciones – entre ellas, menos de 5,000 USD de volumen de trading en los últimos 90 días y 150,000 USD de volumen en los 30 días siguientes a la solicitud – y no garantiza la aprobación. Operar tanto volumen cuesta comisiones y conlleva un riesgo real de pérdidas, así que nunca es un motivo para operar más.",
    inviteeReward:
      "NAKAMOTOS te devuelve hasta el 20% de tus comisiones de trading: el 17 de diciembre de 2026, la página de registro de Binance para el código mostraba “Son of Nakamoto (Code: NAKAMOTOS)” con “Up to 20% trade rebates”. Binance suma el reembolso cada hora y lo abona en tu cuenta Spot en un plazo de unas seis horas tras cada operación que haya generado una comisión. Además, NAKAMOTOS es un código de afiliado con el Affiliate-Boosted Welcome Bonus de Binance: tareas por valor de hasta 100 USD nada más registrarte y, una vez verificada tu identidad en un plazo de 30 días, siete niveles de depósito y trading por valor de hasta 19,700 USD más; en total, hasta 19,800 USD en cupones.",
    guide: [
      "Binance tiene dos modos de referidos, y un usuario nuevo solo puede estar en uno de ellos. Un enlace con reparto de comisiones como binance.com/join?ref=NAKAMOTOS – el de esta página – funciona en el lado Pro: quien te refiere gana una comisión sobre tus comisiones de trading y te devuelve una parte como reembolso. El otro modo, Referral Lite, funciona con cupones de reembolso de comisiones de trading para primeras compras y operaciones pequeñas; Binance no emite esos cupones con un código con reparto de comisiones como NAKAMOTOS.",
      "Un solo referido cubre Spot, Margen y Futuros. Cuando más adelante abres una cuenta de Futuros, Binance muestra un segundo campo opcional, “Futures Referral ID”. Solo acepta un código de la misma persona que invitó a tu cuenta principal: con NAKAMOTOS, vuelve a escribir NAKAMOTOS o deja el campo vacío.",
      "Importa dónde vives. Desde el 1 de julio de 2026, los usuarios registrados en países del Espacio Económico Europeo (EEE) ya no pueden participar de ninguna forma en el programa de referidos de Binance. Las Referral Program Additional Notes de Binance (sus notas adicionales del programa de referidos) excluyen además a los residentes en Singapur, a los usuarios de Binance FZE (su entidad de Dubái) y de Binance Israel, a quienes residen en Japón como usuarios referidos, a los usuarios establecidos en Turquía y a los usuarios referidos residentes en Hong Kong, y Binance ha eliminado las comisiones de referidos para los usuarios con base en el Reino Unido. Aun así puedes abrir una cuenta desde los países en los que Binance presta servicio, pero entonces el referido no tiene ningún efecto.",
    ],
  },
  signup: {
    methods: ["un correo electrónico", "un número de teléfono", "Google", "Apple", "Telegram"],
    steps: [
      {
        title: "Abre la página de registro de Binance",
        text: "Usa el botón de registro de esta página. Abre la página de registro de Binance con el referido ya incluido – Binance muestra “Son of Nakamoto (Code: NAKAMOTOS)” junto al formulario.",
      },
      {
        title: "Introduce tu correo electrónico o tu número de teléfono",
        text: "O continúa con Google, Apple o Telegram. Acepta los Términos de uso y el Aviso de privacidad para seguir.",
      },
      {
        title: "Confirma el código de 6 dígitos",
        text: "Binance envía un código de verificación de 6 dígitos a tu correo o a tu teléfono. Es válido durante 30 minutos.",
      },
      {
        title: "Crea una contraseña",
        text: "Al menos 8 caracteres, incluidos una letra mayúscula y un número.",
      },
      {
        title: "Revisa el código de referido",
        text: "En el último paso, el Referral ID ya debería estar completado, con una marca de verificación verde y “Linked”. Si el campo está vacío, escribe NAKAMOTOS – u omítelo si no quieres un referido.",
      },
      {
        title: "Verifica tu identidad",
        text: "Después, Binance te lleva a la verificación de identidad. Todos los usuarios nuevos deben completarla antes de depositar u operar.",
      },
    ],
    kycShort: "Obligatoria para todos los productos",
    kyc: "Sí. Binance exige que todos los usuarios nuevos completen la verificación de identidad (estado “Verified”) antes de usar cualquier producto – incluidos los depósitos y las operaciones con criptomonedas. Eliges un documento, lo subes y superas una prueba de vida; Binance afirma que la revisión suele terminar en un plazo de 48 horas. Las cuentas más antiguas que nunca se verificaron solo pueden hacer retiros.",
    documents:
      "La mayoría de los usuarios puede verificarse con un pasaporte, un documento nacional de identidad o una licencia de conducir, seguido de una prueba de vida (facial).",
    minAge: "18 años, o la mayoría de edad de tu país de residencia si es más alta (Términos de uso de Binance)",
  },
  welcomeTasks: [
    { task: "Tras el registro: tareas para principiantes", reward: "Hasta 100 USD" },
    { task: "Tras la verificación de identidad, nivel 1: depósito neto de 100 USD y 3,000 USD de volumen de trading spot en 7 días", reward: "Hasta 100 USD" },
    { task: "Nivel 2: depósito neto de 200 USD y 10,000 USD de volumen de trading spot en 7 días", reward: "Hasta 200 USD" },
    { task: "Nivel 3: depósito neto de 500 USD y 30,000 USD de volumen de trading spot en 7 días", reward: "Hasta 400 USD" },
    { task: "Nivel 4: depósito neto de 2,000 USD y 500,000 USD de volumen de trading en spot o futuros en 14 días", reward: "Hasta 1,000 USD" },
    { task: "Nivel 5: depósito neto de 5,000 USD y 5,000,000 USD de volumen de trading en spot o futuros en 14 días", reward: "Hasta 3,000 USD" },
    { task: "Nivel 6: depósito neto de 10,000 USD y 20,000,000 USD de volumen de trading en spot o futuros en 30 días", reward: "Hasta 5,000 USD" },
    { task: "Nivel 7: depósito neto de 20,000 USD y 50,000,000 USD de volumen de trading en spot o futuros en 30 días", reward: "Hasta 10,000 USD" },
  ],
  tokenDiscount:
    "Pagar las comisiones en BNB reduce un 25% las comisiones spot (0.075% en lugar de 0.10%) y un 10% las comisiones de futuros USDⓈ-M (0.018% maker / 0.045% taker en lugar de 0.02% / 0.05%).",
  extraFeeMarkets: ["Futuros COIN-M"],
  sourceLabels: [
    "Binance: Cómo registrarse en el sitio web (paso del referido)",
    "Binance: Cómo registrarse en la app",
    "Binance: Vincular un código de referido después del registro",
    "Binance: Función Affiliates Rebind (solicitud aparte para cuentas ya existentes)",
    "Binance: Modos Referral Pro y Referral Lite",
    "Binance: Referral Program Additional Notes (restricciones regionales)",
    "Binance: Recompensas de bienvenida para nuevos usuarios (cupones de reembolso de comisiones)",
    "Binance: Affiliate-Boosted Welcome Bonus (tareas y niveles)",
    "Binance: Tasas de comisión del trading spot",
    "Binance: Tasas de comisión de los futuros USDⓈ-M",
    "Binance: Tasas de comisión de los futuros COIN-M",
    "Binance: Apalancamiento y margen de los futuros USDⓈ-M",
    "Binance: Límites de apalancamiento para cuentas de futuros nuevas",
    "Binance: Verificación de identidad",
    "Binance: Términos de uso",
    "Binance: Lista de países prohibidos",
    "Binance: Licencias y registros",
    "Binance: Prueba de reservas",
    "Binance: Fondo SAFU",
    "Binance: Acerca de",
  ],
  feeDiscount: "",
  referralCovers: ["Spot", "Margen", "Futuros"],
  bonusHeadline: "Reembolso de hasta el 20% en comisiones más bono de bienvenida de hasta 19,800 USD",
  titleOffer: "hasta 20% y $19,800",
  codePage: {
    top: ["También en binance.com: la página del ", "código de referido de Binance", " NAKAMOTOS."],
    inText: ["El reembolso y el bono de bienvenida también están resumidos en la ", "página de NAKAMOTOS en binance.com", ", con un botón de registro que ya incluye el código."],
  },
  benefits: [
    "Hasta el 20% de tus comisiones de trading de vuelta, como muestra la página de registro de Binance para el código",
    "Bono de bienvenida de afiliado: tareas por valor de hasta 100 USD tras el registro y después hasta 19,700 USD más en siete niveles tras la verificación de identidad en un plazo de 30 días",
    "Un solo referido cubre Spot, Margen y Futuros – no hace falta un segundo código",
    "25% de descuento en las comisiones spot y 10% en las comisiones de futuros USDⓈ-M si pagas las comisiones en BNB",
    "La vinculación estándar de Binance todavía admite el código hasta 30 días después del registro si no has depositado ni operado",
  ],
  benefitNote:
    "El bono de bienvenida es el Affiliate-Boosted Welcome Bonus de Binance. Solo se aplica a los registros hechos con el enlace de un afiliado aprobado, como NAKAMOTOS (comprobado el 19 de diciembre de 2026; el 17 de diciembre de 2026, la página de registro de NAKAMOTOS mostraba “Up to $19,800 new user bonus”). Binance paga las recompensas como cupones en el Rewards Hub. Las tareas por valor de hasta 19,700 USD se asignan en las 2 horas siguientes a la verificación de identidad, y solo si te verificas en los 30 días posteriores al registro. Cada nivel exige un depósito neto y un volumen de trading en un plazo de 7 a 30 días: el primero, 100 USD y 3,000 USD; el último, necesario para el importe completo, 20,000 USD y 50,000,000 USD. Binance da estas tareas a los primeros 1,000 nuevos usuarios por afiliado en cada periodo móvil de 30 días, puede mostrar tareas distintas según el usuario y la región, y puede cambiar el programa sin previo aviso. Donde el programa de referidos no se aplica, por ejemplo en el EEE, tampoco se aplica el bono.",
  headquarters: "Operado a través de entidades con licencia del ADGM en Abu Dabi",
  regulation: "Regulado por la FSRA del ADGM (Abu Dabi); otras licencias y registros, entre ellos Dubái (VARA), Baréin, Kazajistán, Australia y Japón",
  users: "320M+ usuarios registrados (según Binance)",
  assets: "600+ criptomonedas",
  maxLeverage: "Hasta 150x (perpetuos BTCUSDT y ETHUSDT)",
  feeNote: "Los niveles VIP más altos reducen aún más las tasas.",
  products: ["Spot", "Margen", "Futuros USDⓈ-M y COIN-M", "Opciones", "Copy trading", "Bots de trading", "Earn y Launchpool"],
  tagline: "El mayor mercado de derivados por interés abierto",
  quickAnswer:
    "El código de referido de Binance es NAKAMOTOS. Te devuelve hasta el 20% de tus comisiones de trading y desbloquea el bono de bienvenida de Binance de hasta 19,800 USD en cupones: hasta 100 USD tras el registro y el resto en tareas de depósito y trading tras la verificación de identidad. Introdúcelo en el campo “Referral ID (Optional)” en el último paso del registro; el botón de esta página lo completa por ti. ¿Lo olvidaste? La vinculación estándar de Binance lo admite en un plazo de 30 días, antes de cualquier depósito u operación. Los residentes del EEE están excluidos desde el 1 de julio de 2026. Código comprobado el 17 de diciembre de 2026. NAKAMOTOS es nuestro código: Binance nos paga una comisión, sin coste adicional para ti.",
  about: [
    "Binance se lanzó en julio de 2017 y, según su propio relato, se convirtió en el mayor exchange de criptomonedas del mundo en 180 días. Hoy declara más de 320 millones de usuarios registrados en más de 180 países y lista más de 600 criptomonedas. En derivados es el mayor de los siete exchanges que se comparan aquí: en la fecha de nuestros datos de mercado tenía más interés abierto que los tres exchanges siguientes del ranking de derivados de CoinMarketCap juntos. El interés abierto muestra el tamaño, no los costes de trading – no medimos los spreads ni el deslizamiento (slippage).",
    "Un solo inicio de sesión da acceso al trading spot y con margen, a los futuros con margen en USDⓈ y con margen en criptomonedas, a opciones, bots de trading y copy trading, además de Earn y Launchpool. El apalancamiento en los futuros USDⓈ-M llega hasta 150x en los perpetuos BTCUSDT y ETHUSDT para posiciones de hasta 300,000 USDT; los contratos con margen en criptomonedas llegan hasta 125x. Las cuentas de futuros nuevas no pueden usar más de 20x durante sus primeros 30 días.",
    "Binance.com está regulado por la Financial Services Regulatory Authority de Abu Dhabi Global Market (ADGM) a través de tres entidades con licencia. Binance también enumera licencias y registros en Dubái (VARA), Baréin, Kazajistán, Australia (AUSTRAC), India, Indonesia, Japón, Nueva Zelanda, Tailandia, México, El Salvador, Argentina, Brasil y Sudáfrica. Binance publica una prueba de reservas y permite a los usuarios que han iniciado sesión comprobar que su propio saldo está incluido, y su fondo de emergencia SAFU tenía aproximadamente 1,000 millones de dólares a febrero de 2026.",
  ],
  highlights: [
    { title: "El mayor mercado de derivados", text: "N.º 1 por interés abierto en el ranking de derivados de CoinMarketCap." },
    { title: "Comisiones de futuros bajas", text: "0.02% maker / 0.05% taker en el nivel estándar, un 10% menos con BNB." },
    { title: "Todo en una sola app", text: "Futuros, opciones, bots, copy trading y Earn en una sola cuenta." },
  ],
  pros: [
    "El mayor interés abierto del ranking de derivados de CoinMarketCap",
    "Comisiones estándar competitivas con un descuento adicional por BNB",
    "Una prueba de reservas publicada y el fondo SAFU, de aproximadamente 1,000 millones de dólares",
    "Un código de referido que falte todavía se puede añadir en un plazo de 30 días con la vinculación estándar, antes de cualquier depósito u operación",
  ],
  cons: [
    "No está disponible en Estados Unidos, Canadá ni los Países Bajos",
    "La verificación de identidad es obligatoria antes de que puedas depositar u operar",
    "Las cuentas de futuros nuevas están limitadas a un apalancamiento de 20x durante los primeros 30 días",
    "Los residentes del EEE están excluidos del programa de referidos desde julio de 2026",
  ],
  bestFor: [
    "Traders activos de futuros que quieren el mayor mercado de derivados",
    "Traders que quieren una sola plataforma para todo",
    "Usuarios de alto volumen que se benefician de los niveles VIP",
  ],
  firstTrade: {
    heading: "¿Ya depositaste y no llega el reembolso? Haz tu primera operación",
    intro:
      "El reembolso de NAKAMOTOS es una parte de las comisiones de trading que pagas. Un depósito por sí solo no genera ninguna comisión, así que no recibes nada hasta tu primera operación – y muchos usuarios nuevos se detienen justo después de depositar.",
    steps: [
      { title: "Abre el trading Spot", text: "En la app toca Trade; en el sitio web abre Trade → Spot y elige un par como BTC/USDT." },
      { title: "Coloca una orden pequeña", text: "Compra una cantidad pequeña con una orden de mercado o con una orden límite – como usuario regular pagas la misma comisión spot del 0.10% en ambos casos. El formulario de la orden muestra la cantidad mínima que Binance acepta para ese par." },
      { title: "Paga la comisión en BNB", text: "Con BNB en tu billetera Spot y el pago de comisiones en BNB activado, la comisión spot baja un 25% – y el reembolso de NAKAMOTOS se suma encima." },
      { title: "Encuentra el reembolso", text: "Binance suma el reembolso cada hora y lo abona en tu cuenta Spot en un plazo de unas seis horas tras cada operación que haya generado una comisión; tu historial de operaciones muestra cuánto te costó cada operación en comisiones." },
      { title: "Revisa las tareas de bienvenida", text: "Abre el Rewards Hub en la app: las tareas de bienvenida deben completarse en un número determinado de días, así que míralas justo después de tu primer depósito." },
    ],
    note: "Opera solo con dinero que puedas permitirte perder. El reembolso reduce tus comisiones; no te protege de las pérdidas por variaciones de precio.",
  },
  signupTip:
    "Completa la verificación de identidad de inmediato: Binance no permite que las cuentas nuevas depositen ni operen sin ella, y los niveles de bienvenida por valor de hasta 19,700 USD solo se asignan si te verificas en los 30 días siguientes al registro.",
  safety:
    "Binance publica una prueba de reservas y permite a los usuarios que han iniciado sesión comprobar que su propio saldo está incluido. Activa la autenticación de dos factores justo después de registrarte – Binance recomienda al menos un método de 2FA. El fondo SAFU está pensado para proteger a los usuarios en casos extremos. Ningún exchange centralizado está libre de riesgos, así que mantén allí solo los fondos con los que operas activamente.",
  restricted:
    "La lista de países prohibidos de Binance (actualizada el 5 de enero de 2026) nombra a Estados Unidos, Canadá, los Países Bajos, Cuba, Corea del Norte, Irán, Crimea y las llamadas Repúblicas Populares de Donetsk y Lugansk.",
  faqs: [
    {
      topic: "referral",
      q: "¿NAKAMOTOS es un código de referido de Binance que funciona?",
      a: "Sí. El 17 de diciembre de 2026, el enlace binance.com/join?ref=NAKAMOTOS abrió la propia página de registro de Binance, que mostraba “Son of Nakamoto (Code: NAKAMOTOS)” junto al formulario de registro, acompañado de “Up to 20% trade rebates” y “Up to $19,800 new user bonus”.",
    },
    {
      topic: "referral",
      q: "¿Cuál es la diferencia entre Binance Referral Pro y Referral Lite?",
      a: "Son dos modos separados, y un usuario nuevo solo puede estar en uno. En Referral Pro, quien te refiere gana una comisión sobre tus comisiones de trading y puede compartir una parte contigo como reembolso. En Referral Lite, ambas partes reciben cupones de reembolso de comisiones de trading por completar pequeñas tareas de primera compra y primera operación. NAKAMOTOS comparte comisiones contigo, así que funciona en el lado Pro y los cupones de Lite no se aplican.",
    },
    {
      topic: "referral",
      q: "¿Hay un código de referido aparte para Binance Futures?",
      a: "Binance muestra un campo opcional “Futures Referral ID” cuando abres una cuenta de Futuros. Solo acepta un código de la misma persona cuyo código o enlace usaste para registrarte – con NAKAMOTOS, eso es de nuevo NAKAMOTOS –, así que un solo referido cubre Spot, Margen y Futuros.",
    },
    {
      topic: "referral",
      q: "¿Puedo cambiar mi código de referido de Binance más adelante?",
      a: "No. Binance indica que, una vez establecida la relación de referido, no se puede cambiar ni eliminar. Solo una cuenta sin ningún referido puede vincular uno: con la vinculación estándar, en un plazo de 30 días desde el registro y antes de su primer depósito u operación, o – en el caso de algunas cuentas ya existentes – mediante la solicitud aparte Affiliate Rebind, que tiene sus propias condiciones y cuya aprobación no está garantizada.",
    },
    {
      topic: "referral",
      q: "¿Funciona el código de referido de Binance en la UE?",
      a: "Ya no. Según las Referral Program Additional Notes de Binance, los usuarios registrados en países del EEE no son elegibles para participar en el programa de referidos de Binance desde el 1 de julio de 2026. Esas mismas notas excluyen también a los usuarios de Singapur, de Binance FZE (Dubái) y de Binance Israel, a los residentes en Japón como usuarios referidos, a los usuarios establecidos en Turquía y a los usuarios referidos residentes en Hong Kong, y no pagan comisiones de referidos por los usuarios con base en el Reino Unido.",
    },
    {
      topic: "signup",
      q: "¿Puedo registrarme en Binance con Google, Apple o Telegram?",
      a: "Sí. Además de un correo electrónico o un número de teléfono, la página de registro de Binance ofrece “Continue with Google”, “Continue with Apple” y “Continue with Telegram”.",
    },
    {
      topic: "signup",
      q: "¿Cuáles son los requisitos de la contraseña de Binance?",
      a: "Una contraseña de Binance necesita al menos 8 caracteres, incluidos una letra mayúscula y un número.",
    },
    {
      topic: "signup",
      q: "¿Cuánto tiempo es válido el código de verificación de Binance?",
      a: "El código de 6 dígitos que Binance envía a tu correo o a tu teléfono durante el registro es válido durante 30 minutos.",
    },
    {
      topic: "signup",
      q: "¿Cuánto tarda la verificación de identidad de Binance?",
      a: "Binance afirma que la revisión suele completarse en un plazo de 48 horas después de que envías tu documento y superas la prueba de vida.",
    },
    {
      topic: "signup",
      q: "¿Puedo usar Binance sin KYC?",
      a: "No. Todos los usuarios nuevos deben estar verificados antes de poder usar los productos de Binance, incluidos los depósitos y las operaciones con criptomonedas. Las cuentas antiguas sin verificar solo pueden retirar.",
    },
    {
      topic: "bonus",
      q: "¿Cuál es el bono de bienvenida de Binance para nuevos usuarios?",
      a: "Con un código de afiliado como NAKAMOTOS, es el Affiliate-Boosted Welcome Bonus de Binance, que vale hasta 19,800 USD en cupones. Las tareas por valor de hasta 100 USD aparecen tras el registro. En las 2 horas siguientes a la verificación de identidad, Binance añade siete niveles por valor de hasta 19,700 USD; cada uno pide un depósito neto y un volumen de trading en un plazo de 7 a 30 días, desde 100 USD y 3,000 USD en el primer nivel hasta 20,000 USD y 50,000,000 USD en el último. Verifícate en los 30 días siguientes al registro; si no, la segunda parte no se asigna.",
    },
    {
      topic: "bonus",
      q: "¿Puedo retirar el bono de bienvenida de Binance?",
      a: "No como dinero en efectivo. Binance paga las recompensas como cupones en el Rewards Hub, no como saldo en efectivo. El Rewards Hub muestra para qué sirve cada cupón y cuándo caduca.",
    },
    {
      topic: "bonus",
      q: "¿Qué países están excluidos de los cupones de bienvenida de Binance?",
      a: "El bono requiere un referido válido, así que no se aplica donde el programa de referidos de Binance está cerrado, como en el EEE desde el 1 de julio de 2026. Para los cupones de bienvenida, los términos de Binance excluyen además, entre otros, al Reino Unido, Estados Unidos, Canadá, los Países Bajos, Croacia, Noruega, Islandia, Liechtenstein, Serbia, Albania, Rusia, Japón, Singapur y Hong Kong. La lista completa está en el artículo de ayuda de Binance sobre las recompensas de bienvenida.",
    },
    {
      topic: "fees",
      q: "¿De cuánto es el descuento en comisiones de Binance con BNB?",
      a: "Pagar las comisiones en BNB reduce un 25% las comisiones spot – 0.075% en lugar de 0.10% para los usuarios regulares – y un 10% las comisiones de futuros USDⓈ-M, lo que da 0.018% maker y 0.045% taker.",
    },
    {
      topic: "fees",
      q: "¿Cuál es el apalancamiento máximo en Binance?",
      a: "Hasta 150x en los contratos perpetuos USDⓈ-M BTCUSDT y ETHUSDT para posiciones de hasta 300,000 USDT, y hasta 125x en el perpetuo BTCUSD con margen en criptomonedas. Las cuentas de futuros con menos de 30 días no pueden usar más de 20x. Un apalancamiento alto aumenta drásticamente el riesgo de liquidación.",
    },
    {
      topic: "fees",
      q: "¿Cuáles son las comisiones de los futuros COIN-M de Binance?",
      a: "Los usuarios regulares pagan 0.02% maker y 0.05% taker en los futuros COIN-M, las mismas tasas que en los contratos USDⓈ-M con margen en USDT.",
    },
    {
      topic: "safety",
      q: "¿Binance está disponible en Estados Unidos?",
      a: "No. Estados Unidos figura en la lista de países prohibidos de Binance, junto con Canadá y los Países Bajos.",
    },
    {
      topic: "safety",
      q: "¿Qué es el fondo SAFU de Binance?",
      a: "SAFU (Secure Asset Fund for Users) es un fondo que Binance creó para proteger los activos de los usuarios en casos extremos. Binance indica que, a febrero de 2026, tenía criptoactivos por un valor aproximado de 1,000 millones de dólares y que se repone si cae por debajo de 800 millones de dólares.",
    },
    {
      topic: "safety",
      q: "¿Cómo compruebo la prueba de reservas de Binance?",
      a: "Binance publica una prueba de reservas en su página de prueba de reservas y permite a los usuarios que han iniciado sesión comprobar que su propio saldo está incluido.",
    },
    {
      topic: "referral",
      q: "¿NAKAMOTOS es el mejor código de referido de Binance?",
      a: "Los códigos se diferencian en la parte de las comisiones de trading que su titular devuelve y en si incluyen una oferta de bienvenida de afiliado. NAKAMOTOS te devuelve hasta el 20% de tus comisiones de trading, como muestra su página de registro (“Up to 20% trade rebates”), e incluye el bono de bienvenida de hasta 19,800 USD. Abre la página de registro de un código y lee lo que muestra antes de registrarte, y no te fíes de una página que prometa más de lo que muestra la página de registro.",
    },
    {
      topic: "referral",
      q: "¿Qué parte de mis comisiones me devuelve NAKAMOTOS?",
      a: "Hasta el 20%, como muestra la página de registro de Binance para el código (“Up to 20% trade rebates”). No te fíes de una página que prometa más de lo que muestra la página de registro.",
    },
    {
      topic: "referral",
      q: "¿NAKAMOTOS es un código de referido oficial de Binance?",
      a: "NAKAMOTOS es un código de afiliado auténtico de Binance: la propia página de registro de Binance nombra a su titular, “Son of Nakamoto (Code: NAKAMOTOS)”. Este sitio web es independiente y no lo opera Binance. NAKAMOTOS es nuestro código, así que Binance nos paga una comisión sobre tus comisiones de trading, sin coste adicional para ti.",
    },
  ],
};
