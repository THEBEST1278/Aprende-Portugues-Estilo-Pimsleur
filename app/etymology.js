// De dónde vienen las palabras: sale al tocar una palabra en el texto que se ilumina (subrayada con puntos).
//   en: qué significa; parts: sus piezas [portugués, guía, significado]; note: la historia
window.ETYMOLOGY = {
  'obrigado': { en: 'gracias (lo dice un hombre)', parts: [['obrigado', 'o-bri-GA-du', 'obligado']], note: 'Es: quedo obligado contigo, como el antiguo español muy obligado. Por eso una mujer dice obrigada.' },
  'obrigada': { en: 'gracias (lo dice una mujer)', parts: [['obrigada', 'o-bri-GA-da', 'obligada']], note: 'Quedo obligada contigo.' },
  'cafezinho': { en: 'un cafecito', parts: [['café', 'ka-FÉ', 'café'], ['-zinho', 'ZI-ñu', '-cito']], note: 'El -ito del español es -inho en portugués: minutinho, un minutito.' },
  'minutinho': { en: 'un momentito', parts: [['minuto', 'mi-NU-tu', 'minuto'], ['-inho', 'I-ñu', '-ito']], note: 'Los brasileños usan -inho todo el tiempo.' },
  'meio-dia': { en: 'el mediodía', parts: [['meio', 'MEI-u', 'medio'], ['dia', 'DYI-a', 'día']] },
  'segunda-feira': { en: 'el lunes', parts: [['segunda', 'se-GŨ-da', 'segunda'], ['feira', 'FEI-ra', 'feria']], note: 'El segundo día, contando desde el domingo. En el latín de la Iglesia, feria era un día de fiesta. Terça es el tercero, quarta el cuarto.' },
  'parabéns': { en: 'felicidades', parts: [['para', 'PA-ra', 'para'], ['bens', 'bẽis', 'bienes']], note: 'Como parabién en español.' },
  'tchau': { en: 'chao', parts: [['tchau', 'chau', 'del italiano ciao']], note: 'Llegó con los inmigrantes italianos, igual que el chao del español.' },
  'valeu': { en: 'gracias (informal)', parts: [['valeu', 'va-LEU', 'valió']], note: 'Valió la pena: de ahí el gracias entre amigos.' },
  'nossa': { en: '¡guau!', parts: [['nossa', 'NÓ-sa', 'nuestra']], note: 'Corto de Nossa Senhora, Nuestra Señora. También es nuestra: nossa casa, nuestra casa.' },
  'saudade': { en: 'extrañar a alguien o algo', parts: [['saudade', 'sau-DA-dyi', 'del latín solitas, soledad']], note: 'Es prima de la palabra soledad: la tristeza dulce por lo que está lejos.' },
  'ar-condicionado': { en: 'el aire acondicionado', parts: [['ar', 'ar', 'aire'], ['condicionado', 'kõ-dyi-sio-NA-du', 'acondicionado']] },
  'cadê': { en: '¿dónde está?', parts: [['que é de', 'ki é dyi', 'qué es de']], note: '¿Qué es de…?, gastado por el uso.' },
  'você': { en: 'tú, usted', parts: [['vossa mercê', 'VÓ-sa mer-SE', 'vuestra merced']], note: 'Vuestra merced, igual que usted en español. En Brasil terminó siendo el tú de todos los días.' },
};

// Familias: cómo cambian las palabras del español al portugués, y los falsos amigos (Palabras › Familias).
//   { root, en, note, words: [[portugués, guía, significado], ...] }
window.ROOTS = [
  { root: '-ção', en: 'español -ción', note: 'Cambia -ción por -ção y ya sabes cientos de palabras. Suena sãu.', words: [['estação', 'is-ta-SÃU', 'estación'], ['informação', 'ĩ-for-ma-SÃU', 'información'], ['situação', 'si-tua-SÃU', 'situación'], ['educação', 'e-du-ka-SÃU', 'educación'], ['nação', 'na-SÃU', 'nación']] },
  { root: '-dade', en: 'español -dad', words: [['cidade', 'si-DA-dyi', 'ciudad'], ['universidade', 'u-ni-ver-si-DA-dyi', 'universidad'], ['possibilidade', 'po-si-bi-li-DA-dyi', 'posibilidad'], ['qualidade', 'kua-li-DA-dyi', 'calidad']] },
  { root: '-vel', en: 'español -ble', note: 'La l final suena u: vew.', words: [['incrível', 'ĩ-KRI-veu', 'increíble'], ['possível', 'po-SI-veu', 'posible'], ['terrível', 'te-JI-veu', 'terrible'], ['confortável', 'kõ-for-TA-veu', 'cómodo, confortable']] },
  { root: '-gem', en: 'español -je', note: 'En portugués son femeninas: a viagem, a mensagem.', words: [['mensagem', 'mẽ-SA-zhẽi', 'mensaje'], ['viagem', 'vi-A-zhẽi', 'viaje'], ['garagem', 'ga-RA-zhẽi', 'garaje'], ['coragem', 'ko-RA-zhẽi', 'coraje, valor']] },
  { root: 'f-', en: 'español h-', note: 'El español perdió la f del latín y dejó una h muda. El portugués la conservó.', words: [['falar', 'fa-LAR', 'hablar'], ['fazer', 'fa-ZER', 'hacer'], ['filho', 'FI-liu', 'hijo'], ['fome', 'FÓ-mi', 'hambre'], ['farinha', 'fa-RI-ña', 'harina'], ['folha', 'FO-lia', 'hoja']] },
  { root: 'ch', en: 'español ll', note: 'La ch suena sh.', words: [['chegar', 'she-GAR', 'llegar'], ['chave', 'SHA-vi', 'llave'], ['chuva', 'SHU-va', 'lluvia'], ['chamar', 'sha-MAR', 'llamar'], ['cheio', 'SHEI-u', 'lleno'], ['chorar', 'sho-RAR', 'llorar']] },
  { root: 'lh', en: 'español j', note: 'Donde el español tiene j en medio de la palabra, muchas veces hay lh.', words: [['trabalho', 'tra-BA-liu', 'trabajo'], ['filho', 'FI-liu', 'hijo'], ['mulher', 'mu-LIÉR', 'mujer'], ['olho', 'O-liu', 'ojo'], ['melhor', 'me-LIÓR', 'mejor']] },
  { root: 'o', en: 'español ue', note: 'El español parte la o en ue. El portugués no.', words: [['porta', 'PÓR-ta', 'puerta'], ['novo', 'NO-vu', 'nuevo'], ['nove', 'NÓ-vi', 'nueve'], ['fogo', 'FO-gu', 'fuego'], ['escola', 'is-KÓ-la', 'escuela']] },
  { root: 'e', en: 'español ie', note: 'El español parte la e en ie. El portugués no.', words: [['sete', 'SÉ-chi', 'siete'], ['tempo', 'TẼ-pu', 'tiempo'], ['bem', 'bẽi', 'bien'], ['festa', 'FÉS-ta', 'fiesta'], ['terra', 'TÉ-ja', 'tierra']] },
  { root: 'r', en: 'español l', note: 'Después de otra consonante, el portugués muchas veces cambia la l por r.', words: [['praia', 'PRAI-a', 'playa'], ['igreja', 'i-GRE-zha', 'iglesia'], ['branco', 'BRÃ-ku', 'blanco'], ['obrigado', 'o-bri-GA-du', 'obligado'], ['prato', 'PRA-tu', 'plato']] },
  { root: '¡Ojo!', en: 'falsos amigos', note: 'Se parecen al español, pero quieren decir otra cosa.', words: [['esquisito', 'is-ki-ZI-tu', 'raro, extraño'], ['cartão', 'kar-TÃU', 'tarjeta'], ['acordar', 'a-kor-DAR', 'despertarse'], ['polvo', 'POU-vu', 'pulpo'], ['oficina', 'o-fi-SI-na', 'taller'], ['escritório', 'is-kri-TÓ-riu', 'oficina'], ['sobrenome', 'so-bri-NO-mi', 'apellido'], ['pegar', 'pe-GAR', 'agarrar, tomar'], ['vaso', 'VA-zu', 'maceta, florero'], ['copo', 'KÓ-pu', 'vaso']] },
];
