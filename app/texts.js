// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [portugués, pronunciation guide, meaning]
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Letreros en la calle", kind: "Letreros", lines: [
    ["aberto", "a-BÉR-tu", "Abierto"],
    ["fechado hoje", "fe-SHA-du O-zhi", "Cerrado hoy"],
    ["saída", "sa-I-da", "Salida"],
    ["banheiro", "ba-ÑEI-ru", "Baño"],
    ["farmácia", "far-MA-sia", "Farmacia"],
  ], questions: [
    ["¿Qué letrero indica por dónde salir?", 2, 0, 4],
    ["Te duele la cabeza. ¿Qué letrero buscas?", 4, 3, 2],
    ["¿Cuál te dice que vuelvas mañana?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Ana se presenta", kind: "Una presentación", lines: [
    ["oi! meu nome é Ana.", "oi! meu NO-mi é A-na.", "¡Hola! Me llamo Ana."],
    ["eu moro em São Paulo.", "eu MÓ-ru ẽi sãu PAU-lu.", "Vivo en São Paulo."],
    ["tenho trinta anos e sou professora.", "TE-ñu TRĨ-ta A-nus i sou pru-fe-SO-ra.", "Tengo treinta años y soy maestra."],
    ["sou casada e tenho dois filhos.", "sou ka-ZA-da i TE-ñu dois FI-lius.", "Estoy casada y tengo dos hijos."],
    ["eu gosto de música.", "eu GÓS-tu dyi MU-zi-ka.", "Me gusta la música."],
  ], questions: [
    ["¿Cuántos años tiene Ana?", "Treinta", "Veinte", "Cincuenta"],
    ["¿En qué trabaja?", "Es maestra", "Es doctora", "Es estudiante"],
    ["¿Cuántos hijos tiene?", "Dos", "Uno", "Tres"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "Un amigo que llega tarde", kind: "Un mensaje", lines: [
    ["oi! desculpa, estou atrasado.", "oi! dyis-KUU-pa, is-TOU a-tra-ZA-du.", "¡Hola! Perdón, voy tarde."],
    ["está chovendo muito.", "is-TA sho-VẼ-du MŨI-tu.", "Está lloviendo mucho."],
    ["estou no ônibus.", "is-TOU nu Ô-ni-bus.", "Estoy en el autobús."],
    ["chego no café em dez minutos.", "SHE-gu nu ka-FÉ ẽi déis mi-NU-tus.", "Llego al café en diez minutos."],
    ["estou com muita fome! até logo!", "is-TOU kõ MŨI-ta FÓ-mi! a-TÉ LO-gu!", "¡Tengo mucha hambre! ¡Nos vemos pronto!"],
  ], questions: [
    ["¿Qué tiempo hace?", "Está lloviendo", "Hace sol", "Está nevando"],
    ["¿Cómo viene tu amigo?", "En autobús", "En tren", "A pie"],
    ["¿Dónde se van a ver?", "En el café", "En la estación", "En el hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "shopping", voice: "female", title: "La lista de compras", kind: "Una nota", lines: [
    ["por favor, vai no mercado.", "pur fa-VOR, vai nu mer-KA-du.", "Por favor, ve al mercado."],
    ["a gente precisa de pão, leite e ovos.", "a ZHẼ-chi pre-SI-za dyi pãu, LEI-chi i Ó-vus.", "Necesitamos pan, leche y huevos."],
    ["e um quilo de tomate.", "i ũ KI-lu dyi to-MA-chi.", "Y un kilo de tomates."],
    ["não compra peixe: é caro demais.", "nãu KÕ-pra PEI-shi: é KA-ru dyi-MAIS.", "No compres pescado: es demasiado caro."],
    ["obrigada! até hoje à noite.", "o-bri-GA-da! a-TÉ O-zhi a NOI-chi.", "¡Gracias! Nos vemos esta noche."],
  ], questions: [
    ["¿Cuántos tomates tienes que comprar?", "Un kilo", "Medio kilo", "Dos kilos"],
    ["¿Qué no debes comprar?", "Pescado", "Huevos", "Pan"],
    ["¿Cuándo se van a ver?", "Esta noche", "Mañana", "El domingo"],
  ] },
  { key: "trip-message", level: "A2", after: "past-1", voice: "female", title: "Un mensaje desde Salvador", kind: "Un mensaje", lines: [
    ["oi! agora estou em Salvador.", "oi! a-GÓ-ra is-TOU ẽi sau-va-DOR.", "¡Hola! Ahora estoy en Salvador."],
    ["é a minha primeira vez aqui, e é muito lindo.", "é a MI-ña pri-MEI-ra vez a-KI, i é MŨI-tu LĨ-du.", "Es mi primera vez aquí, y es muy bonito."],
    ["ontem fui no museu.", "Õ-tẽi fui nu mu-ZEU.", "Ayer fui al museo."],
    ["a comida é muito boa, e é barata.", "a ku-MI-da é MŨI-tu BO-a, i é ba-RA-ta.", "La comida es muy buena y es barata."],
    ["amanhã vai chover, então vou ficar no hotel.", "a-ma-ÑÃ vai sho-VER, ẽ-TÃU vou fi-KAR nu o-TÉU.", "Mañana va a llover, así que me quedo en el hotel."],
    ["estou com saudade de você!", "is-TOU kõ sau-DA-dyi dyi vo-SE!", "¡Te extraño!"],
  ], questions: [
    ["¿Qué hizo ayer tu amiga?", "Fue al museo", "Fue al mercado", "Fue a la playa"],
    ["¿Cómo es la comida?", "Buena y barata", "Buena pero cara", "No muy buena"],
    ["¿Por qué se queda mañana en el hotel?", "Va a llover", "Va a hacer mucho calor", "El museo está cerrado"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "Un mensaje de la abuela", kind: "Un mensaje", lines: [
    ["oi, meu amor! como você está hoje?", "oi, meu a-MOR! KO-mu vo-SE is-TA O-zhi?", "¡Hola, mi amor! ¿Cómo estás hoy?"],
    ["sua mãe disse que você está com febre.", "SU-a mãi DYI-si ki vo-SE is-TA kõ FÉ-bri.", "Tu mamá dice que tienes fiebre."],
    ["bebe chá e dorme muito.", "BÉ-bi sha i DÓR-mi MŨI-tu.", "Toma té y duerme mucho."],
    ["não vai pro trabalho amanhã.", "nãu vai pru tra-BA-liu a-ma-ÑÃ.", "No vayas al trabajo mañana."],
    ["eu oro por você todo dia.", "eu Ó-ru pur vo-SE TO-du DYI-a.", "Oro por ti todos los días."],
    ["melhoras! Deus te abençoe!", "me-LIÓ-ras! deus chi a-bẽ-SO-i!", "Que te mejores pronto. ¡Dios te bendiga!"],
  ], questions: [
    ["¿Qué dice mamá?", "Que tienes fiebre", "Que te duele la cabeza", "Que llegas tarde"],
    ["¿Qué debes tomar?", "Té", "Café", "Leche"],
    ["¿Qué no debes hacer mañana?", "Ir al trabajo", "Dormir mucho", "Tomar té"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "La billetera perdida", kind: "Un cuento", lines: [
    ["um dia, a Júlia foi no mercado.", "ũ DYI-a, a ZHU-lia foi nu mer-KA-du.", "Un día, Júlia fue al mercado."],
    ["de repente ela disse: \"onde está a minha carteira?\"", "dyi je-PẼ-chi É-la DYI-si: \"Õ-dyi is-TA a MI-ña kar-TEI-ra?\"", "De repente dijo: «¿Dónde está mi billetera?»."],
    ["ela estava muito preocupada.", "É-la is-TA-va MŨI-tu pre-o-ku-PA-da.", "Estaba muy preocupada."],
    ["um homem disse: \"essa é a sua carteira?\"", "ũ O-mẽi DYI-si: \"É-sa é a SU-a kar-TEI-ra?\"", "Un hombre dijo: «¿Esta es tu billetera?»."],
    ["\"sim! obrigada!\", disse a Júlia.", "\"sĩ! o-bri-GA-da!\", DYI-si a ZHU-lia.", "«¡Sí! ¡Gracias!», dijo Júlia."],
    ["no final ela estava feliz. \"graças a Deus!\"", "nu fi-NAU É-la is-TA-va fe-LIS. \"GRA-sas a deus!\"", "Al final estaba feliz. «¡Gracias a Dios!»."],
  ], questions: [
    ["¿Adónde fue Júlia?", "Al mercado", "Al banco", "Al hotel"],
    ["¿Qué le faltaba?", "La billetera", "El teléfono", "La llave"],
    ["¿Quién la tenía?", "Un hombre", "Una amiga", "Su esposo"],
  ] },
];
