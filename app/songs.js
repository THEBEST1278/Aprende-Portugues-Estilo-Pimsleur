// Las canciones: solo letras libres de derechos (canciones tradicionales y un versículo de la Biblia).
//   sections: líneas con th (portugués), rom (guía), en (significado) y gloss: pares [español, portugués]
//   words: las palabras clave, que se enseñan primero y también entran en Palabras
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: 'ciranda', title: 'ciranda, cirandinha', titleEn: 'Ciranda, Cirandinha', artist: 'Tradicional · una ronda',
    source: 'https://www.youtube.com/results?search_query=Ciranda%20cirandinha', sourceLabel: 'Oírla en YouTube', video: '',
    about: 'La ronda que cantan los niños tomados de la mano en todo Brasil. La más fácil para empezar.',
    sections: [
      { name: 'Canción', lines: [
        { th: 'ciranda, cirandinha', rom: 'si-RÃ-da, si-rã-DYI-ña', en: 'Ronda, rondita',
          gloss: [['Ronda', 'ciranda'], ['rondita', 'cirandinha']] },
        { th: 'vamos todos cirandar', rom: 'VA-mus TO-dus si-rã-DAR', en: 'vamos todos a bailar la ronda',
          gloss: [['vamos', 'vamos'], ['todos', 'todos'], ['bailar la ronda', 'cirandar']] },
        { th: 'vamos dar a meia volta', rom: 'VA-mus dar a MEI-a VÓU-ta', en: 'vamos a dar la media vuelta',
          gloss: [['vamos', 'vamos'], ['dar', 'dar'], ['media', 'meia'], ['vuelta', 'volta']] },
        { th: 'volta e meia vamos dar', rom: 'VÓU-ta i MEI-a VA-mus dar', en: 'vuelta y media vamos a dar',
          gloss: [['vuelta', 'volta'], ['y', 'e'], ['media', 'meia'], ['vamos', 'vamos'], ['dar', 'dar']] },
      ] },
      { name: 'Estrofa', lines: [
        { th: 'o anel que tu me deste', rom: 'u a-NÉU ki tu mi DÉS-chi', en: 'El anillo que tú me diste',
          gloss: [['anillo', 'anel'], ['que', 'que'], ['tú', 'tu'], ['me', 'me'], ['diste', 'deste']] },
        { th: 'era vidro e se quebrou', rom: 'É-ra VI-dru i si ke-BROU', en: 'era de vidrio y se quebró',
          gloss: [['era', 'era'], ['vidrio', 'vidro'], ['y', 'e'], ['se quebró', ['se', 'quebrou']]] },
      ] },
    ],
    words: [
      { id: 'song-ciranda', en: 'una ronda (baile en círculo)', th: 'ciranda', rom: 'si-RÃ-da' },
      { id: 'song-cirandinha', en: 'una rondita', th: 'cirandinha', rom: 'si-rã-DYI-ña' },
      { id: 'song-todos', en: 'todos', th: 'todos', rom: 'TO-dus' },
      { id: 'song-volta', en: 'la vuelta', th: 'volta', rom: 'VÓU-ta' },
      { id: 'song-anel', en: 'un anillo', th: 'anel', rom: 'a-NÉU' },
      { id: 'song-tu', en: 'tú (en canciones y en algunas regiones)', th: 'tu', rom: 'tu', note: [{ en: 'La mayoría de los brasileños dice você. Tu se usa en el sur, en el norte y en canciones viejas.' }] },
      { id: 'song-vidro', en: 'el vidrio', th: 'vidro', rom: 'VI-dru' },
      { id: 'song-quebrou', en: 'se quebró', th: 'quebrou', rom: 'ke-BROU' },
    ],
  },
  {
    id: 'se-essa-rua', title: 'se essa rua fosse minha', titleEn: 'Se Essa Rua Fosse Minha', artist: 'Tradicional',
    source: 'https://www.youtube.com/results?search_query=Se%20essa%20rua%20fosse%20minha', sourceLabel: 'Oírla en YouTube', video: '',
    about: 'Si esta calle fuera mía, la mandaría empedrar con diamantes para que pasara mi amor: canción de cuna y de amor.',
    sections: [
      { name: 'Canción', lines: [
        { th: 'se essa rua, se essa rua fosse minha', rom: 'si É-sa JU-a, si É-sa JU-a FO-si MI-ña', en: 'Si esta calle, si esta calle fuera mía',
          gloss: [['Si', 'se'], ['esta', 'essa'], ['calle', 'rua'], ['fuera', 'fosse'], ['mía', 'minha']] },
        { th: 'eu mandava, eu mandava ladrilhar', rom: 'eu mã-DA-va, eu mã-DA-va la-dri-LIAR', en: 'yo mandaría, yo mandaría empedrar',
          gloss: [['yo', 'eu'], ['mandaría', 'mandava'], ['empedrar', 'ladrilhar']] },
        { th: 'com pedrinhas, com pedrinhas de brilhante', rom: 'kõ pe-DRI-ñas, kõ pe-DRI-ñas dyi bri-LIÃ-chi', en: 'con piedritas, con piedritas de brillante',
          gloss: [['con', 'com'], ['piedritas', 'pedrinhas'], ['de', 'de'], ['brillante', 'brilhante']] },
        { th: 'para o meu, para o meu amor passar', rom: 'PA-ra u meu, PA-ra u meu a-MOR pa-SAR', en: 'para que mi, para que mi amor pasara',
          gloss: [['para', 'para'], ['mi', 'meu'], ['amor', 'amor'], ['pasara', 'passar']] },
      ] },
    ],
    words: [
      { id: 'song-rua', en: 'la calle', th: 'rua', rom: 'JU-a' },
      { id: 'song-fosse', en: 'fuera (si fuera)', th: 'fosse', rom: 'FO-si' },
      { id: 'song-mandava', en: 'mandaría (mandaba)', th: 'mandava', rom: 'mã-DA-va' },
      { id: 'song-ladrilhar', en: 'poner baldosas, empedrar', th: 'ladrilhar', rom: 'la-dri-LIAR' },
      { id: 'song-pedrinhas', en: 'piedritas', th: 'pedrinhas', rom: 'pe-DRI-ñas' },
      { id: 'song-brilhante', en: 'el diamante; brillante', th: 'brilhante', rom: 'bri-LIÃ-chi' },
      { id: 'song-amor', en: 'el amor; mi amor (una persona)', th: 'amor', rom: 'a-MOR' },
      { id: 'song-passar', en: 'pasar', th: 'passar', rom: 'pa-SAR' },
    ],
  },
  {
    id: 'o-cravo', title: 'o cravo brigou com a rosa', titleEn: 'O Cravo Brigou com a Rosa', artist: 'Tradicional',
    source: 'https://www.youtube.com/results?search_query=O%20cravo%20brigou%20com%20a%20rosa', sourceLabel: 'Oírla en YouTube', video: '',
    about: 'El clavel se peleó con la rosa debajo de un balcón. Todo niño brasileño la sabe.',
    sections: [
      { name: 'Canción', lines: [
        { th: 'o cravo brigou com a rosa', rom: 'u KRA-vu bri-GOU kõ a JÓ-za', en: 'El clavel se peleó con la rosa',
          gloss: [['clavel', 'cravo'], ['se peleó', 'brigou'], ['con', 'com'], ['la', 'a'], ['rosa', 'rosa']] },
        { th: 'debaixo de uma sacada', rom: 'de-BAI-shu dyi U-ma sa-KA-da', en: 'debajo de un balcón',
          gloss: [['debajo', 'debaixo'], ['de', 'de'], ['un', 'uma'], ['balcón', 'sacada']] },
        { th: 'o cravo saiu ferido', rom: 'u KRA-vu sa-IU fe-RI-du', en: 'el clavel salió herido',
          gloss: [['clavel', 'cravo'], ['salió', 'saiu'], ['herido', 'ferido']] },
        { th: 'e a rosa despedaçada', rom: 'i a JÓ-za dis-pe-da-SA-da', en: 'y la rosa, despedazada',
          gloss: [['y', 'e'], ['rosa', 'rosa'], ['despedazada', 'despedaçada']] },
      ] },
    ],
    words: [
      { id: 'song-cravo', en: 'el clavel (una flor)', th: 'cravo', rom: 'KRA-vu' },
      { id: 'song-brigou', en: 'se peleó', th: 'brigou', rom: 'bri-GOU' },
      { id: 'song-rosa', en: 'la rosa; rosado', th: 'rosa', rom: 'JÓ-za' },
      { id: 'song-debaixo', en: 'debajo', th: 'debaixo', rom: 'de-BAI-shu' },
      { id: 'song-sacada', en: 'el balcón', th: 'sacada', rom: 'sa-KA-da' },
      { id: 'song-saiu', en: 'salió', th: 'saiu', rom: 'sa-IU' },
      { id: 'song-ferido', en: 'herido', th: 'ferido', rom: 'fe-RI-du' },
      { id: 'song-despedacada', en: 'despedazada', th: 'despedaçada', rom: 'dis-pe-da-SA-da' },
    ],
  },
  {
    id: 'peixe-vivo', title: 'peixe vivo', titleEn: 'Peixe Vivo', artist: 'Tradicional · de Minas Gerais',
    source: 'https://www.youtube.com/results?search_query=Peixe%20vivo%20cantiga', sourceLabel: 'Oírla en YouTube', video: '',
    about: '¿Cómo puede vivir el pez fuera del agua fría? ¿Cómo podré vivir sin tu compañía? Una canción de saudade.',
    sections: [
      { name: 'Canción', lines: [
        { th: 'como pode o peixe vivo', rom: 'KO-mu PÓ-dyi u PEI-shi VI-vu', en: 'Cómo puede el pez vivo',
          gloss: [['Cómo', 'como'], ['puede', 'pode'], ['pez', 'peixe'], ['vivo', 'vivo']] },
        { th: 'viver fora da água fria', rom: 'vi-VER FÓ-ra da A-gua FRI-a', en: 'vivir fuera del agua fría',
          gloss: [['vivir', 'viver'], ['fuera', 'fora'], ['agua', 'água'], ['fría', 'fria']] },
        { th: 'como poderei viver', rom: 'KO-mu po-de-REI vi-VER', en: 'cómo podré vivir',
          gloss: [['cómo', 'como'], ['podré', 'poderei'], ['vivir', 'viver']] },
        { th: 'sem a tua, sem a tua', rom: 'sẽi a TU-a, sẽi a TU-a', en: 'sin tu, sin tu',
          gloss: [['sin', 'sem'], ['tu', 'tua']] },
        { th: 'sem a tua companhia', rom: 'sẽi a TU-a kõ-pa-ÑI-a', en: 'sin tu compañía',
          gloss: [['sin', 'sem'], ['tu', 'tua'], ['compañía', 'companhia']] },
      ] },
    ],
    words: [
      { id: 'song-peixe', en: 'el pez; el pescado', th: 'peixe', rom: 'PEI-shi' },
      { id: 'song-vivo', en: 'vivo', th: 'vivo', rom: 'VI-vu' },
      { id: 'song-viver', en: 'vivir', th: 'viver', rom: 'vi-VER' },
      { id: 'song-fora', en: 'fuera', th: 'fora', rom: 'FÓ-ra' },
      { id: 'song-fria', en: 'fría', th: 'fria', rom: 'FRI-a' },
      { id: 'song-poderei', en: 'podré', th: 'poderei', rom: 'po-de-REI' },
      { id: 'song-tua', en: 'tu, tuya (con tu)', th: 'tua', rom: 'TU-a' },
      { id: 'song-companhia', en: 'la compañía', th: 'companhia', rom: 'kõ-pa-ÑI-a' },
    ],
  },
  {
    id: 'senhor-pastor', title: 'o Senhor é o meu pastor', titleEn: 'O Senhor É o Meu Pastor', artist: 'Salmo 23:1 · muchas melodías',
    source: 'https://www.youtube.com/results?search_query=O%20Senhor%20%C3%A9%20o%20meu%20pastor%20nada%20me%20faltar%C3%A1%20louvor', sourceLabel: 'Oírla en YouTube', video: '',
    about: 'Salmo 23:1: el Señor es mi pastor, nada me faltará. Se canta en iglesias de todo Brasil.',
    sections: [
      { name: 'Canción', lines: [
        { th: 'o Senhor é o meu pastor', rom: 'u se-ÑOR é u meu pas-TOR', en: 'El Señor es mi pastor',
          gloss: [['Señor', 'Senhor'], ['es', 'é'], ['mi', 'meu'], ['pastor', 'pastor']] },
        { th: 'nada me faltará', rom: 'NA-da mi fau-ta-RA', en: 'nada me faltará',
          gloss: [['nada', 'nada'], ['me', 'me'], ['faltará', 'faltará']] },
      ] },
    ],
    words: [
      { id: 'song-senhor', en: 'el Señor; señor', th: 'Senhor', rom: 'se-ÑOR', note: [{ en: 'Así también se le dice usted a un hombre mayor: o senhor.' }] },
      { id: 'song-pastor', en: 'el pastor', th: 'pastor', rom: 'pas-TOR' },
      { id: 'song-faltara', en: 'faltará', th: 'faltará', rom: 'fau-ta-RA' },
    ],
  },
];

// Las palabras de cada canción son también una unidad de Palabras, con su repaso.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Canción · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
