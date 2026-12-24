// Los sonidos del portugués, para la pestaña Sonidos: lo que el español no tiene, o escribe de otra manera.
//   th: la escritura; name: una palabra clave con ese sonido, y rom su guía; kind: la clase;
//   sound: el sonido, corto; say: lo que explica el narrador; example: otra palabra {th, rom, en};
//   also: otras escrituras del mismo sonido; same: suena igual que…; note: una nota
// Un hablante nativo debe revisar cada palabra (docs/REVIEW.md).
(() => {
  const S = (kind, th, name, rom, sound, say, example, more = {}) => ({ id: 'L:' + th, th, name, rom, kind, sound, say, example, ...more });
  const ex = (th, rom, en) => ({ th, rom, en });

  window.LETTERS = {
    groups: [
      {
        key: 'vowels', title: 'Sonidos 1 · Vocales abiertas y cerradas',
        items: [
          S('vowel', 'é', 'café', 'ka-FÉ', 'é abierta', 'la e abierta: abre más la boca que en español. La tilde aguda la marca', ex('pé', 'pé', 'pie')),
          S('vowel', 'ê', 'você', 'vo-SE', 'e cerrada', 'la e cerrada, como la e del español. La marca el circunflejo', ex('três', 'treis', 'tres')),
          S('vowel', 'ó', 'avó', 'a-VÓ', 'ó abierta', 'la o abierta: abre más la boca, casi hacia una a', ex('nossa', 'NÓ-sa', 'guau'), { note: 'sin tilde, la o puede ser abierta o cerrada: escucha y copia' }),
          S('vowel', 'ô', 'avô', 'a-VO', 'o cerrada', 'la o cerrada, como la o del español', ex('ônibus', 'Ô-ni-bus', 'autobús')),
        ],
      },
      {
        key: 'endings', title: 'Sonidos 2 · El final de las palabras',
        items: [
          S('ending', '-o', 'obrigado', 'o-bri-GA-du', 'u', 'la o al final, sin fuerza, se dice u', ex('tudo', 'TU-du', 'todo')),
          S('ending', '-e', 'noite', 'NOI-chi', 'i', 'la e al final, sin fuerza, se dice i', ex('leite', 'LEI-chi', 'leche')),
          S('ending', '-l', 'Brasil', 'bra-ZIU', 'u', 'la l al final de una sílaba se dice u', ex('legal', 'le-GAU', 'genial')),
          S('ending', '-r', 'falar', 'fa-LAR', 'r suave', 'la r al final es suave. En Río y en gran parte de Brasil suena como una j suave, y mucha gente no la dice', ex('comer', 'ko-MER', 'comer')),
        ],
      },
      {
        key: 'nasal', title: 'Sonidos 3 · Por la nariz',
        items: [
          S('nasal', 'ão', 'pão', 'pãu', 'ãu', 'di au, con el aire saliendo por la nariz. La virgulilla marca la nariz', ex('não', 'nãu', 'no')),
          S('nasal', 'ã', 'irmã', 'ir-MÃ', 'ã', 'una a por la nariz, sin decir n', ex('amanhã', 'a-ma-ÑÃ', 'mañana')),
          S('nasal', 'õe', 'põe', 'põi', 'õi', 'oi por la nariz', ex('limões', 'li-MÕIS', 'limones')),
          S('nasal', 'em', 'bem', 'bẽi', 'ẽi', 'em al final es ei por la nariz. Los labios no se cierran: la m no se dice', ex('também', 'tã-BẼI', 'también')),
          S('nasal', 'im', 'sim', 'sĩ', 'ĩ', 'una i por la nariz, sin cerrar los labios', ex('fim', 'fĩ', 'fin')),
          S('nasal', 'om', 'bom', 'bõ', 'õ', 'una o por la nariz, sin cerrar los labios', ex('com', 'kõ', 'con')),
          S('nasal', 'um', 'um', 'ũ', 'ũ', 'una u por la nariz, sin cerrar los labios', ex('algum', 'au-GŨ', 'algún')),
          S('nasal', 'an', 'cantar', 'kã-TAR', 'ã', 'una vocal antes de m o n en la misma sílaba se va por la nariz', ex('quando', 'KUÃ-du', 'cuando')),
        ],
      },
      {
        key: 'consonants-1', title: 'Sonidos 4 · Los que zumban: z, j, v',
        items: [
          S('consonant', 's', 'casa', 'KA-za', 'z', 'una sola s entre vocales zumba, como una abeja: zzz. Pon la mano en la garganta y siéntela vibrar', ex('mesa', 'ME-za', 'mesa')),
          S('consonant', 'z', 'zero', 'ZÉ-ru', 'z', 'la z también zumba. No es la s del español, ni la zeta de España', ex('fazer', 'fa-ZER', 'hacer')),
          S('consonant', 'j', 'hoje', 'O-zhi', 'zh', 'la j, y la g antes de e o i, suenan como la y de Argentina con vibración: zh', ex('gente', 'ZHẼ-chi', 'gente')),
          S('consonant', 'v', 'você', 'vo-SE', 'v', 'la v no es b: los dientes de arriba tocan el labio de abajo, y vibra', ex('vou', 'vou', 'voy')),
          S('consonant', 'ch', 'chave', 'SHA-vi', 'sh', 'la ch suena sh, como al pedir silencio', ex('chá', 'sha', 'té')),
          S('consonant', 'x', 'caixa', 'KAI-sha', 'sh', 'la x casi siempre suena sh', ex('peixe', 'PEI-shi', 'pescado'), { note: 'en algunas palabras es ks, como en táxi, o z, como en exatamente' }),
        ],
      },
      {
        key: 'consonants-2', title: 'Sonidos 5 · ti, di, r, lh, nh, ç',
        items: [
          S('consonant', 'ti', 'tia', 'CHI-a', 'chi', 'la t antes del sonido i, también antes de una e final, suena como la ch de chico', ex('noite', 'NOI-chi', 'noche')),
          S('consonant', 'di', 'dia', 'DYI-a', 'dyi', 'la d antes del sonido i, también antes de una e final, suena como la j de jeans', ex('tarde', 'TAR-dyi', 'tarde')),
          S('consonant', 'rr', 'carro', 'KA-ju', 'j suave', 'la rr, y la r al principio, no vibran: suenan como una j suave', ex('Rio', 'JI-u', 'Río')),
          S('consonant', 'r', 'caro', 'KA-ru', 'r', 'una sola r entre vocales es la misma r de caro en español', ex('obrigado', 'o-bri-GA-du', 'gracias')),
          S('consonant', 'lh', 'trabalho', 'tra-BA-liu', 'li', 'la lh es la elle de Castilla: casi li en familia', ex('filho', 'FI-liu', 'hijo')),
          S('consonant', 'nh', 'banheiro', 'ba-ÑEI-ru', 'ñ', 'la nh es la ñ', ex('minha', 'MI-ña', 'mi')),
          S('consonant', 'ç', 'açúcar', 'a-SU-kar', 's', 'la ç es siempre s', ex('licença', 'li-SẼ-sa', 'permiso'), { same: 'ss' }),
          S('consonant', 'qu', 'queijo', 'KEI-zhu', 'k', 'qu antes de e o i es k, como en español', ex('quem', 'kẽi', 'quién'), { note: 'antes de a sí se dice la u: quanto' }),
        ],
      },
    ],
  };
})();
