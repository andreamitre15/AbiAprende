// Lee un texto en voz alta. cortar = false lo pone en cola, sin interrumpir.
export function hablar(texto, cortar = true) {
  const voz = new SpeechSynthesisUtterance(texto.toLowerCase());
  voz.lang = 'es-AR';
  voz.rate = 0.8;
  if (cortar) speechSynthesis.cancel();
  speechSynthesis.speak(voz);
}
