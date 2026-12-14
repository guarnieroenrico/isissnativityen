/* SOTTOTITOLI DELLA NARRAZIONE (in italiano) - modifica solo questo file.

   Incolla il testo che dice la voce dentro `testo` (tra gli apici inversi `...`), scena per scena.
   Il sito lo divide in frasi e le fa comparire in sincronia con l'audio, in proporzione alla lunghezza.
   Se la voce non parte subito o finisce prima della musica, regola:
     start = secondo in cui la voce inizia      end = secondo in cui la voce finisce (se lo togli, usa la fine dell'audio)
   Se vuoi i tempi esatti, al posto di `testo` scrivi `cues`: [ [secondo, "frase"], [secondo, "frase"], ... ]
   Finché `testo` e `cues` sono vuoti non compare nessun sottotitolo (e il bottone "Sottotitoli" resta nascosto).
   Dopo ogni modifica cambia il numero CACHE in sw.js, come per gli altri file.

   Durata audio: scena 1 = 126 s, scena 2 = 258 s. */
window.SUBS = {
  1: { start: 0, end: 126, testo: `` },   // Scena 1 · Nel deserto (audio/scena1.mp3)
  2: { start: 0, end: 258, testo: `` },   // Scena 2 · A Betlemme (audio/scena2.mp3)
};
