# Checking the Portuguese (and the Spanish): a guide for the native speaker

The course was written by Claude, not by a native speaker, so every phrase needs a native speaker's eye
before learners rely on it. The phrases are in [app/course.js](../app/course.js), the conversations in
[app/dialogues.js](../app/dialogues.js). Most of the Portuguese is the same as in the
[course for English speakers](https://github.com/THEBEST1278/Portuguese-Learning-Pimsleur-Style); the Spanish side is new.

## What to look for

1. **Would a Brazilian actually say it this way?** The course teaches everyday Brazilian Portuguese.
2. **The Spanish meanings and notes.** They are in Latin American Spanish (mostly Mexican). Change anything
   that sounds wrong or too regional.
3. **The pronunciation guide,** written in Spanish spelling (obrigado: o-bri-GA-du).
4. **The computer voice.** Listen in the app: if a voice says something wrong, note it. Your recording
   (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon), or tell Claude the phrase id (like `hello`) and the fix. After
changing a phrase, run `node tools/check_course.js` and `python3 tools/generate_audio.py`.

Also worth a look: the sounds in [app/letters.js](../app/letters.js), the sound pairs in
[app/tones.js](../app/tones.js), the new sentences in [app/drills.js](../app/drills.js), the word stories
and false friends in [app/etymology.js](../app/etymology.js), the songs in [app/songs.js](../app/songs.js) and
the word meanings in [app/lexicon.js](../app/lexicon.js).

## Please check these first

| Phrase id | Question |
|---|---|
| `live-us`, `im-american` | The learner is from Mexico in the examples. *Eu moro no México*, *sou mexicano*: natural? |
| `speak-english` | *Você fala espanhol?* to a stranger in the street: right? |
| `god-be-with-you` | *Fica com Deus* explained as an affectionate goodbye: right for most of Brazil? |
| `-r` (sound) | The final *r* is described as soft, like a light Spanish j in Rio. Clear enough for all regions? |
| `polvo`, `vaso`, `copo` (false friends) | Are the Spanish meanings right for Brazil? |
| pairs | *pau* is used as *palo* in the listening pairs. Change it if it feels wrong in a course. |
| All of B1 | Units 39 to 50, their conversations and the five longer texts: written by the author, not read by a native speaker yet. |
| `went-to-sea`, `church-with-me` | *ia pra praia*, *ir na igreja*: the course writes *pra* and *na* as people speak. Fine? |
| `wish-could` | *quem me dera poder ir*: do people still say it, or *queria tanto poder ir*? |
| `could-go-together` | *a gente podia ir junto*: or *juntos*? |
| `utilities` | *o condomínio está incluído?*: the right question to ask? |
| `deposit` | *de quanto é o depósito?*: or *o caução*, *a caução*? |
| `pets` | *aceita animais?*: or *aceita pet?* |
| `asked-wait` | *ele pediu pra eu esperar ele*: natural when speaking? |
| `forgive-us` | *perdoa a gente* in a prayer: or *nos perdoa*? |
