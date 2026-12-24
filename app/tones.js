// El portugués no tiene tonos: las herramientas de tonos del motor (del curso de tailandés) quedan apagadas.
// Lo que se usa aquí es SOUNDS, los pares de Escuchar › Sonidos difíciles: palabras que cambian por un solo
// sonido que al oído hispano se le escapa; y KINDS, sus nombres.
//   { key, kind, title, words: [[portugués, guía, significado], ...] }
(function () {
  const SOUNDS = [
    { key: 'nasal-1', kind: 'nasal', title: 'por la nariz o no', words: [['pão', 'pãu', 'pan'], ['pau', 'pau', 'palo']] },
    { key: 'nasal-2', kind: 'nasal', title: 'por la nariz o no', words: [['lã', 'lã', 'lana'], ['lá', 'la', 'allá']] },
    { key: 'nasal-3', kind: 'nasal', title: 'por la nariz o no', words: [['mão', 'mãu', 'mano'], ['mau', 'mau', 'malo']] },
    { key: 'vowel-1', kind: 'vowel', title: 'o abierta o cerrada', words: [['avó', 'a-VÓ', 'abuela'], ['avô', 'a-VO', 'abuelo']] },
    { key: 'vowel-2', kind: 'vowel', title: 'o abierta o cerrada', words: [['vovó', 'vo-VÓ', 'abuelita'], ['vovô', 'vo-VO', 'abuelito']] },
    { key: 'vowel-3', kind: 'vowel', title: 'é o i', words: [['é', 'é', 'es'], ['e', 'i', 'y']] },
    { key: 'z-1', kind: 'z', title: 's o z que zumba', words: [['caça', 'KA-sa', 'caza'], ['casa', 'KA-za', 'casa']] },
    { key: 'z-2', kind: 'z', title: 's o z que zumba', words: [['doce', 'DO-si', 'dulce'], ['doze', 'DO-zi', 'doce (12)']] },
    { key: 'z-3', kind: 'z', title: 's o z que zumba', words: [['assa', 'A-sa', 'asa (en el horno)'], ['asa', 'A-za', 'ala']] },
    { key: 'bv-1', kind: 'bv', title: 'b o v', words: [['bem', 'bẽi', 'bien'], ['vem', 'vẽi', 'viene']] },
    { key: 'bv-2', kind: 'bv', title: 'b o v', words: [['bala', 'BA-la', 'bala; caramelo'], ['vala', 'VA-la', 'zanja']] },
    { key: 'sh-1', kind: 'sh', title: 'sh o zh', words: [['chá', 'sha', 'té'], ['já', 'zha', 'ya']] },
    { key: 'sh-2', kind: 'sh', title: 'sh o zh', words: [['queixo', 'KEI-shu', 'barbilla'], ['queijo', 'KEI-zhu', 'queso']] },
    { key: 'r-1', kind: 'r', title: 'r o rr', words: [['caro', 'KA-ru', 'caro'], ['carro', 'KA-ju', 'carro']] },
  ];
  const KINDS = { nasal: 'Por la nariz', vowel: 'Abierta o cerrada', z: 's o z', bv: 'b o v', sh: 'sh o zh', r: 'r o rr' };
  const api = {
    check: () => null,
    SOUNDS, KINDS,
    // lo que el motor espera de un idioma con tonos o acento, vacío:
    LIST: [], LABEL: {}, SHORT: {}, CONTOUR: {}, CONTRASTS: [], CHANGES: [],
    CHART: { heads: [], rows: {}, cols: [] },
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
