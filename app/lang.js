// El idioma que enseña esta app: portugués de Brasil, explicado en español. Todo lo que el motor (app.js)
// necesita saber del portugués está aquí. El narrador habla español; las voces hablan portugués.
(function () {
  const api = {
    code: 'pt',
    bcp47: 'pt-BR',
    // el narrador del navegador
    narrator: 'es-US',
    narratorPrefer: ['es-us', 'es-mx', 'es-419', 'es'],
    name: 'portugués',
    dir: 'ltr',
    // Las dos personas de cada conversación (las voces Antonio y Francisca de Microsoft, hasta que las
    // grabaciones de un hablante nativo las reemplacen).
    speakers: { male: 'Pedro', female: 'Ana' },
    testPhrase: 'oi, tudo bem?',
    // Lo que no es parte de una palabra: se quedan las letras con sus tildes, y el guion de bem-vindo.
    notLetters: /[^A-Za-zÀ-ÖØ-öø-ÿ-]/g,
    wordRe: /[A-Za-zÀ-ÖØ-öø-ÿ]/,
    // La guía de pronunciación: una por palabra, en letras del español, con las sílabas separadas por
    // guiones y la sílaba fuerte en mayúsculas (obrigado: o-bri-GA-du).
    romUnit: /[^\s]+/g,
    plainReading: false,
    stripPoints: s => s,
    // Reconocimiento de voz: sin tildes, mayúsculas ni puntuación.
    speechNorm: s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[\s.,!?…'"-]/g, ''),
    syncUrl: 'https://aprende-portugues-sync.businessempire767.workers.dev',

    // Sonidos: qué letras de `text` hacen el sonido de la tarjeta `it`, para resaltarlas (it.th, y sus
    // otras escrituras en it.also).
    part(it, text) {
      const chars = [...text], low = chars.map(c => c.toLowerCase()), on = chars.map(() => false);
      const sp = [...it.th.replace(/^-/, '').toLowerCase()];
      const at = i => sp.every((c, k) => low[i + k] === c);
      if (it.kind === 'ending') {
        const i = chars.length - sp.length;
        if (i >= 0 && at(i)) sp.forEach((c, k) => { on[i + k] = true; });
      } else if (it.kind === 'vowel') {
        const fold = c => (sp.length === 1 && 'aiu'.includes(sp[0]) ? c.normalize('NFD').replace(/\u0301/g, '').normalize('NFC') : c);
        const i = low.findIndex(c => fold(c) === sp[0]);
        if (i >= 0) on[i] = true;
      } else {
        for (let i = 0; i + sp.length <= chars.length; i++) {
          if (!at(i)) continue;
          if (sp.length === 1 && 'rs'.includes(sp[0]) && (low[i - 1] === sp[0] || low[i + 1] === sp[0])) continue;
          sp.forEach((c, k) => { on[i + k] = true; });
        }
      }
      if (on.some(Boolean)) return on;
      // Not spelled that way here, but the same sound: an accent left off or added (nossa, também),
      // a first r said like rr (Rio), te and de at the end said chi and dji (noite, tarde), g before e or i
      // said like j (gente).
      const bare = c => c.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      const bl = low.map(bare), bs = sp.map(bare);
      const other = {
        rr: () => (bl[0] === 'r' ? [0] : []),
        ti: () => (/te$/.test(bl.join('')) ? [chars.length - 2, chars.length - 1] : []),
        di: () => (/de$/.test(bl.join('')) ? [chars.length - 2, chars.length - 1] : []),
        j: () => bl.flatMap((c, i) => (c === 'g' && 'ei'.includes(bl[i + 1] || '-') ? [i] : [])),
      }[it.th];
      if (other) other().forEach(i => { on[i] = true; });
      else for (let i = 0; i + bs.length <= chars.length; i++) {
        if (!bs.every((c, k) => bl[i + k] === c)) continue;
        bs.forEach((c, k) => { on[i + k] = true; });
        if (it.kind === 'vowel') break;
      }
      return on;
    },

    // La pestaña Sonidos: los sonidos que el español no tiene, o escribe de otra manera.
    letters: {
      tab: 'Sonidos',
      kinds: { vowel: 'vocal', nasal: 'sonido nasal', consonant: 'escritura', ending: 'final de palabra' },
      intro: k => 'Este sonido se dice así:',
      ask: k => '¿Cómo se dice este sonido?',
      which: k => '¿Qué letras hacen este sonido? Imagínalas.',
      soundAsk: it => '¿Cómo se dice?',
      soundIntro: n => `${n} sonidos, unos pocos nuevos en cada ronda`,
      spoken: false,            // el nombre de la tarjeta es una palabra clave: "suena como" muestra la escritura
      today: 'Cinco minutos con los sonidos del portugués.',
    },

    // Formas que cambian:
    //   {m|f}      la forma de quien habla: hombre | mujer
    //   {>m|f}     la forma de quien escucha: a un hombre | a una mujer
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
