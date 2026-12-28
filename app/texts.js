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
  // ----- B1 -----
  { key: "grandma-story", level: "B1", after: "used-to", voice: "female", title: "Cuando era niña", kind: "Un recuerdo", lines: [
    ["quando eu era menina, eu morava numa cidade muito pequena.", "KUÃ-du eu É-ra me-NI-na, eu mo-RA-va NU-ma si-DA-dyi MŨI-tu pe-KE-na.", "Cuando era niña, vivía en un pueblo muy chico."],
    ["não tinha luz, e à noite meu pai contava histórias pra gente.", "nãu CHI-ña lus, i a NOI-chi meu pai kõ-TA-va is-TÓ-rias pra ZHẼ-chi.", "No había luz, y en la noche mi papá nos contaba historias."],
    ["meus irmãos e eu andávamos uma hora pra chegar na escola.", "meus ir-MÃUS i eu ã-DA-va-mus U-ma Ó-ra pra she-GAR na is-KÓ-la.", "Mis hermanos y yo caminábamos una hora para llegar a la escuela."],
    ["um dia começou a chover, e o rio subiu muito rápido.", "ũ DYI-a ko-me-SOU a sho-VER, i u JI-u su-BIU MŨI-tu JA-pi-du.", "Un día empezó a llover, y el río subió muy rápido."],
    ["a gente não podia voltar pra casa, e um homem nos levou no cavalo dele.", "a ZHẼ-chi nãu po-DYI-a vou-TAR pra KA-za, i ũ O-mẽi nus le-VOU nu ka-VA-lu DE-li.", "No podíamos volver a la casa, y un hombre nos llevó en su caballo."],
    ["hoje tem uma ponte, mas eu ainda me lembro daquele cavalo.", "O-zhi tẽi U-ma PÕ-chi, mas eu a-Ĩ-da mi LẼ-bru da-KE-li ka-VA-lu.", "Hoy hay un puente, pero todavía me acuerdo de aquel caballo."],
  ], questions: [
    ["¿Cómo iban los niños a la escuela?", "A pie", "En autobús", "A caballo"],
    ["¿Por qué no podían volver a casa?", "El río había subido", "Estaba oscuro", "El puente se había roto"],
    ["¿Qué hay hoy que antes no había?", "Un puente", "Una escuela", "Un río"],
  ] },
  { key: "apartment-ad", level: "B1", after: "renting", voice: "male", title: "Se renta departamento", kind: "Un anuncio", lines: [
    ["aluga-se apartamento no centro, perto do metrô.", "a-LU-ga-si a-par-ta-MẼ-tu nu SẼ-tru, PÉR-tu du me-TRO.", "Se renta departamento en el centro, cerca del metro."],
    ["dois quartos, um banheiro, cozinha com fogão e geladeira.", "dois KUAR-tus, ũ ba-ÑEI-ru, ko-ZI-ña kõ fo-GÃU i zhe-la-DEI-ra.", "Dos recámaras, un baño, cocina con estufa y refri."],
    ["aluguel: dois mil reais por mês, mais um mês de depósito.", "a-lu-GUÉU: dois miu je-AIS pur meis, mais ũ meis dyi de-PÓ-zi-tu.", "Renta: dos mil reales al mes, más un mes de depósito."],
    ["a água está incluída. a luz e a internet não estão incluídas.", "a A-gua is-TA ĩ-klu-I-da. a lus i a ĩ-ter-NÉ-chi nãu is-TÃU ĩ-klu-I-das.", "El agua está incluida. La luz y el internet no están incluidos."],
    ["não aceita animais.", "nãu a-SEI-ta a-ni-MAIS.", "No se aceptan mascotas."],
    ["pra visitar, ligue depois das seis da tarde.", "pra vi-zi-TAR, LI-gui de-POIS das seis da TAR-dyi.", "Para visitarlo, llame después de las seis de la tarde."],
  ], questions: [
    ["Tienes un perro. ¿Lo puedes rentar?", "No, no aceptan mascotas", "Sí", "Solo con más depósito"],
    ["¿Qué pagas aparte de la renta?", "La luz y el internet", "El agua", "Nada"],
    ["¿Cuándo debes llamar?", "Después de las seis de la tarde", "Antes de las seis", "En la mañana"],
  ] },
  { key: "shop-email", level: "B1", after: "complaints", voice: "female", title: "Un correo a una tienda", kind: "Un correo", lines: [
    ["bom dia. há duas semanas, eu comprei uma luminária na sua loja.", "bõ DYI-a. a DU-as se-MA-nas, eu kõ-PREI U-ma lu-mi-NA-ria na SU-a LÓ-zha.", "Buenos días. Hace dos semanas compré una lámpara en su tienda."],
    ["me disseram que ela chegava em três dias, mas chegou ontem.", "mi dyi-SÉ-rãu ki É-la she-GA-va ẽi treis DYI-as, mas she-GOU Õ-tẽi.", "Me dijeron que llegaba en tres días, pero llegó ayer."],
    ["além disso, ela está quebrada, e não é da cor que eu pedi.", "a-LẼI DYI-su, É-la is-TA ke-BRA-da, i nãu é da kor ki eu pe-DYI.", "Además, está rota, y no es del color que pedí."],
    ["eu liguei duas vezes, mas ninguém me ajudou.", "eu li-GUEI DU-as VE-zis, mas nĩ-GUẼI mi a-zhu-DOU.", "Llamé dos veces, pero nadie me ayudó."],
    ["eu gostaria que vocês trocassem, ou que devolvessem o meu dinheiro.", "eu gos-ta-RI-a ki vo-SEIS tro-KA-sẽi, ou ki de-vou-VE-sẽi u meu dyi-ÑEI-ru.", "Me gustaría que me la cambiaran, o que me devolvieran mi dinero."],
    ["obrigada pela ajuda. Ana Torres", "o-bri-GA-da PE-la a-ZHU-da. A-na TO-jis", "Gracias por su ayuda. Ana Torres"],
  ], questions: [
    ["¿Qué compró Ana?", "Una lámpara", "Una mesa", "Un teléfono"],
    ["¿Cuántas cosas están mal con la lámpara?", "Dos: está rota y es del color equivocado", "Una: está rota", "Ninguna: solo llegó tarde"],
    ["¿Qué quiere ella?", "Una nueva o su dinero", "Un descuento", "Una llamada"],
  ] },
  { key: "the-wallet", level: "B1", after: "work", voice: null, title: "La billetera", kind: "Un cuento", lines: [
    ["o Mateus estava no ônibus quando viu uma carteira no chão.", "u ma-TEUS is-TA-va nu Ô-ni-bus KUÃ-du viu U-ma kar-TEI-ra nu shãu.", "Mateus estaba en el autobús cuando vio una billetera en el piso."],
    ["dentro tinha muito dinheiro, e a foto de uma família.", "DẼ-tru CHI-ña MŨI-tu dyi-ÑEI-ru, i a FÓ-tu dyi U-ma fa-MI-lia.", "Adentro había mucho dinero y la foto de una familia."],
    ["um amigo disse pra ele: se eu fosse você, eu não diria nada.", "ũ a-MI-gu DYI-si pra E-li: si eu FO-si vo-SE, eu nãu dyi-RI-a NA-da.", "Un amigo le dijo: si yo fuera tú, no diría nada."],
    ["mas o Mateus procurou o endereço, e foi na casa naquela mesma noite.", "mas u ma-TEUS pro-ku-ROU u ẽ-de-RE-su, i foi na KA-za na-KÉ-la MEZ-ma NOI-chi.", "Pero Mateus buscó la dirección y fue a la casa esa misma noche."],
    ["uma senhora abriu a porta. quando ela viu a carteira, começou a chorar.", "U-ma se-ÑO-ra a-BRIU a PÓR-ta. KUÃ-du É-la viu a kar-TEI-ra, ko-me-SOU a sho-RAR.", "Una señora abrió la puerta. Cuando vio la billetera, empezó a llorar."],
    ["era o dinheiro pra operação do filho dela.", "É-ra u dyi-ÑEI-ru pra o-pe-ra-SÃU du FI-liu DÉ-la.", "Era el dinero para la operación de su hijo."],
    ["ela perguntou como podia agradecer. ele disse: com um café.", "É-la per-gũ-TOU KO-mu po-DYI-a a-gra-de-SER. E-li DYI-si: kõ ũ ka-FÉ.", "Ella le preguntó cómo podía darle las gracias. Él dijo: con un café."],
  ], questions: [
    ["¿Dónde encontró Mateus la billetera?", "En un autobús", "En un café", "En la casa de la señora"],
    ["Según su amigo, ¿qué debía hacer?", "No decir nada", "Ir a la policía", "Buscar la dirección"],
    ["¿Para qué era el dinero?", "Para la operación de un hijo", "Para un viaje", "Para la renta"],
    ["¿Qué pidió Mateus?", "Un café", "Dinero", "Nada"],
  ] },
  { key: "friend-letter", level: "B1", after: "sharing-faith", voice: "female", title: "Noticias de una amiga", kind: "Una carta", lines: [
    ["querida Sara, espero que você e a sua família estejam bem.", "ke-RI-da SA-ra, is-PÉ-ru ki vo-SE i a SU-a fa-MI-lia is-TE-zhãu bẽi.", "Querida Sara: espero que tú y tu familia estén bien."],
    ["minha mãe já saiu do hospital, graças a Deus.", "MI-ña mãi zha sa-IU du os-pi-TAU, GRA-sas a deus.", "Mi mamá ya salió del hospital, gracias a Dios."],
    ["quando ela estava doente, eu tinha muito medo, e não conseguia dormir.", "KUÃ-du É-la is-TA-va do-Ẽ-chi, eu CHI-ña MŨI-tu ME-du, i nãu kõ-se-GUI-a dor-MIR.", "Cuando estaba enferma, yo tenía mucho miedo y no podía dormir."],
    ["uma noite, eu li um versículo: não tenha medo, porque eu estou com você.", "U-ma NOI-chi, eu li ũ ver-SI-ku-lu: nãu TE-ña ME-du, pur-KE eu is-TOU kõ vo-SE.", "Una noche leí un versículo: no tengas miedo, porque yo estoy contigo."],
    ["desde aquele dia, eu sinto paz. eu sei que você orou por nós.", "DEZ-dyi a-KE-li DYI-a, eu SĨ-tu pais. eu sei ki vo-SE o-ROU pur nós.", "Desde ese día siento paz. Sé que oraste por nosotros."],
    ["eu queria que você viesse no Natal. a gente está com saudade!", "eu ke-RI-a ki vo-SE vi-É-si nu na-TAU. a ZHẼ-chi is-TA kõ sau-DA-dyi!", "Me gustaría que vinieras en Navidad. ¡Te extrañamos!"],
  ], questions: [
    ["¿Cómo está la mamá ahora?", "Ya salió del hospital", "Sigue en el hospital", "Está de visita con Sara"],
    ["¿Qué ayudó a la amiga a tener paz?", "Un versículo que leyó", "Una medicina", "Una llamada"],
    ["¿Qué quiere ella?", "Que Sara venga en Navidad", "Que Sara escriba más", "Poder viajar"],
  ] },
];
