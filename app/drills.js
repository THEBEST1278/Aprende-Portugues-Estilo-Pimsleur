// Frases nuevas para Escuchar › Frases nuevas: cosas que el estudiante nunca ha oído, hechas solo con
// palabras que ya sabe. No se enseñan en ningún otro lado ni se repasan. Un grupo por unidad, que se abre
// cuando se aprenden sus palabras. Las respuestas equivocadas son los significados de las otras del grupo.
//   [portugués, guía de pronunciación, significado]
window.SENTENCES = [
  { unit: 'greetings', items: [
    ['bom dia, tudo bem?', 'bõ DYI-a, TU-du bẽi?', 'Buenos días, ¿todo bien?'],
    ['boa noite, tudo bem?', 'BO-a NOI-chi, TU-du bẽi?', 'Buenas noches, ¿todo bien?'],
    ['tudo bem, e você?', 'TU-du bẽi, i vo-SE?', 'Todo bien, ¿y tú?'],
    ['não, {obrigado|obrigada}', 'nãu, {o-bri-GA-du|o-bri-GA-da}', 'No, gracias.'],
    ['sim, por favor', 'sĩ, pur fa-VOR', 'Sí, por favor.'],
  ] },
  { unit: 'getting-by', items: [
    ['eu não falo inglês', 'eu nãu FA-lu ĩ-GLEIS', 'No hablo inglés.'],
    ['você fala português?', 'vo-SE FA-la por-tu-GUEIS?', '¿Hablas portugués?'],
    ['eu entendi um pouco', 'eu ẽ-tẽ-DYI ũ POU-ku', 'Entendí un poco.'],
    ['não sei português', 'nãu sei por-tu-GUEIS', 'No sé portugués.'],
  ] },
  { unit: 'numbers', items: [
    ['um, dois, três', 'ũ, dois, treis', 'Uno, dos, tres.'],
    ['quatro, cinco, seis', 'KUA-tru, SĨ-ku, seis', 'Cuatro, cinco, seis.'],
    ['sete, oito, nove', 'SÉ-chi, OI-tu, NÓ-vi', 'Siete, ocho, nueve.'],
    ['dez, nove, oito', 'déis, NÓ-vi, OI-tu', 'Diez, nueve, ocho.'],
  ] },
  { unit: 'money', items: [
    ['custa vinte reais', 'KUS-ta VĨ-chi je-AIS', 'Cuesta veinte reales.'],
    ['custa cinquenta reais', 'KUS-ta sĩ-KUẼ-ta je-AIS', 'Cuesta cincuenta reales.'],
    ['não é caro', 'nãu é KA-ru', 'No es caro.'],
    ['é barato demais', 'é ba-RA-tu dyi-MAIS', 'Es demasiado barato.'],
    ['posso pagar em dinheiro?', 'PÓ-su pa-GAR ẽi dyi-ÑEI-ru?', '¿Puedo pagar en efectivo?'],
  ] },
  { unit: 'want-have-can', items: [
    ['não quero café', 'nãu KÉ-ru ka-FÉ', 'No quiero café.'],
    ['não tenho dinheiro', 'nãu TE-ñu dyi-ÑEI-ru', 'No tengo dinero.'],
    ['eu tenho água', 'eu TE-ñu A-gua', 'Tengo agua.'],
    ['você precisa de ajuda?', 'vo-SE pre-SI-za dyi a-ZHU-da?', '¿Necesitas ayuda?'],
    ['não tem wi-fi aqui', 'nãu tẽi uai-FAI a-KI', 'No hay wifi aquí.'],
  ] },
  { unit: 'cafe', items: [
    ['café sem leite, por favor', 'ka-FÉ sẽi LEI-chi, pur fa-VOR', 'Café sin leche, por favor.'],
    ['um suco sem açúcar', 'ũ SU-ku sẽi a-SU-kar', 'Un jugo sin azúcar.'],
    ['dois cafés, por favor', 'dois ka-FÉS, pur fa-VOR', 'Dos cafés, por favor.'],
    ['um pão de queijo pra levar', 'ũ pãu dyi KEI-zhu pra le-VAR', 'Un pan de queso para llevar.'],
  ] },
  { unit: 'food', items: [
    ['não estou com fome', 'nãu is-TOU kõ FÓ-mi', 'No tengo hambre.'],
    ['estou com muita sede', 'is-TOU kõ MŨI-ta SE-dyi', 'Tengo mucha sed.'],
    ['arroz e feijão sem carne', 'a-JOZ i fei-ZHÃU sẽi KAR-ni', 'Arroz con frijoles, sin carne.'],
    ['a carne está uma delícia', 'a KAR-ni is-TA U-ma de-LI-sia', 'La carne está deliciosa.'],
  ] },
  { unit: 'directions', items: [
    ['não é longe', 'nãu é LÕ-zhi', 'No está lejos.'],
    ['é ali, à direita', 'é a-LI, a dyi-REI-ta', 'Es ahí, a la derecha.'],
    ['é aqui, à esquerda', 'é a-KI, a is-KER-da', 'Es aquí, a la izquierda.'],
    ['vira à esquerda', 'VI-ra a is-KER-da', 'Dobla a la izquierda.'],
    ['é perto da praia', 'é PÉR-tu da PRAI-a', 'Está cerca de la playa.'],
  ] },
  { unit: 'days', items: [
    ['hoje é segunda-feira', 'O-zhi é se-GŨ-da-FEI-ra', 'Hoy es lunes.'],
    ['amanhã é sábado', 'a-ma-ÑÃ é SA-ba-du', 'Mañana es sábado.'],
    ['até domingo', 'a-TÉ du-MĨ-gu', 'Hasta el domingo.'],
    ['até sexta-feira', 'a-TÉ SES-ta-FEI-ra', 'Hasta el viernes.'],
  ] },
  { unit: 'telling-time', items: [
    ['são duas horas', 'sãu DU-as Ó-ras', 'Son las dos.'],
    ['são cinco e meia', 'sãu SĨ-ku i MEI-a', 'Son las cinco y media.'],
    ['em dez minutos', 'ẽi déis mi-NU-tus', 'En diez minutos.'],
    ['às nove da manhã', 'as NÓ-vi da ma-ÑÃ', 'A las nueve de la mañana.'],
  ] },
  { unit: 'weather', items: [
    ['está muito frio hoje', 'is-TA MŨI-tu FRI-u O-zhi', 'Hoy hace mucho frío.'],
    ['amanhã vai estar quente', 'a-ma-ÑÃ vai is-TAR KẼ-chi', 'Mañana va a hacer calor.'],
    ['não estou com frio', 'nãu is-TOU kõ FRI-u', 'No tengo frío.'],
    ['está chovendo hoje', 'is-TA sho-VẼ-du O-zhi', 'Hoy está lloviendo.'],
  ] },
  { unit: 'feelings', items: [
    ['não estou {cansado|cansada}', 'nãu is-TOU {kã-SA-du|kã-SA-da}', 'No estoy {cansado|cansada}.'],
    ['estou muito {cansado|cansada}', 'is-TOU MŨI-tu {kã-SA-du|kã-SA-da}', 'Estoy muy {cansado|cansada}.'],
    ['você está triste?', 'vo-SE is-TA TRIS-chi?', '¿Estás triste?'],
    ['estou muito feliz', 'is-TOU MŨI-tu fe-LIS', 'Estoy muy feliz.'],
  ] },
  { unit: 'opinions', items: [
    ['não é lindo', 'nãu é LĨ-du', 'No es lindo.'],
    ['não é interessante', 'nãu é ĩ-te-re-SÃ-chi', 'No es interesante.'],
    ['é muito importante', 'é MŨI-tu ĩ-por-TÃ-chi', 'Es muy importante.'],
    ['prefiro chá', 'pre-FI-ru sha', 'Prefiero el té.'],
  ] },
  { unit: 'past-1', items: [
    ['comi pão', 'ko-MI pãu', 'Comí pan.'],
    ['comprei café', 'kõ-PREI ka-FÉ', 'Compré café.'],
    ['fui pra feira', 'fui pra FEI-ra', 'Fui a la feria.'],
    ['não dormi bem', 'nãu dor-MI bẽi', 'No dormí bien.'],
  ] },
  { unit: 'past-2', items: [
    ['ele foi pra praia', 'E-li foi pra PRAI-a', 'Él fue a la playa.'],
    ['ela comeu pão de queijo', 'É-la ko-MEU pãu dyi KEI-zhu', 'Ella comió pan de queso.'],
    ['ele chegou ontem', 'E-li she-GOU Õ-tẽi', 'Él llegó ayer.'],
    ['o que ela fez?', 'u ki É-la feis?', '¿Qué hizo ella?'],
  ] },
  { unit: 'future-1', items: [
    ['amanhã vou pra praia', 'a-ma-ÑÃ vou pra PRAI-a', 'Mañana voy a la playa.'],
    ['vou comprar pão', 'vou kõ-PRAR pãu', 'Voy a comprar pan.'],
    ['vamos comer arroz e feijão', 'VA-mus ko-MER a-JOZ i fei-ZHÃU', 'Vamos a comer arroz con frijoles.'],
    ['vou estar no Rio semana que vem', 'vou is-TAR nu JI-u se-MA-na ki vẽi', 'Voy a estar en Río la semana que viene.'],
  ] },
  { unit: 'already-never', items: [
    ['já estive na Bahia', 'zha is-CHI-vi na ba-I-a', 'Ya he estado en Bahía.'],
    ['nunca comi pão de queijo', 'NŨ-ka ko-MI pãu dyi KEI-zhu', 'Nunca he comido pan de queso.'],
    ['ainda não comi', 'a-Ĩ-da nãu ko-MI', 'Todavía no he comido.'],
    ['estou sempre feliz', 'is-TOU SẼ-pri fe-LIS', 'Siempre estoy feliz.'],
  ] },
];
