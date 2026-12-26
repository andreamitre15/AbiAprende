import { azar, mezclar, uno } from './azar.js';
const lista = (t) => t.split(' ').map((x) => x.split(':'));

function patron(n) {
  const [a, b, c] = mezclar(['🔴', '🔵', '🟢', '🟡', '🐶', '🐱', '⭐']);
  const u = uno([[[a, b]], [[a, a, b], [a, b, c]], [[a, a, b, c], [a, b, b, c]]][n - 1]);
  const largo = u.length * 2 + azar(0, u.length - 1);
  return { pregunta: '¿Qué sigue?', muestra: Array.from({ length: largo }, (_, i) => u[i % u.length]).join(' ') + ' ❓',
    opciones: mezclar([a, b, c]), correcta: u[largo % u.length] };
}

const SONIDOS = lista('sol:☀️ mesa:🪑 pato:🦆 luna:🌙 gato:🐱 rana:🐸 oso:🐻 abeja:🐝 tren:🚂 foca:🦭 uva:🍇 elefante:🐘');
const IGUAL = lista('pato:🦆:pera:🍐 sol:☀️:sapo:🐸 mesa:🪑:mono:🐵 luna:🌙:león:🦁 gato:🐱:globo:🎈 casa:🏠:cama:🛏️');
const RIMA = lista('gato:🐱:pato:🦆 sol:☀️:caracol:🐌 ratón:🐭:botón:🔘 flor:🌸:tambor:🥁');
function sonidos(n) {
  if (n < 3) {
    const [palabra, dibujo] = uno(SONIDOS);
    const ok = palabra[0].toUpperCase();
    const otras = mezclar([...'SMPLGROATFUE'].filter((l) => l !== ok)).slice(0, n + 1);
    return { pregunta: '¿Con qué letra empieza?', voz: `¿Con qué letra empieza ${palabra}?`, muestra: dibujo, opciones: mezclar([ok, ...otras]), correcta: ok };
  }
  const rima = Math.random() < 0.5;
  const banco = rima ? RIMA : IGUAL;
  const par = uno(banco);
  const otros = mezclar(banco.filter((p) => p !== par)).slice(0, 2).map((p) => p[3]);
  const texto = rima ? '¿Cuál rima con' : '¿Cuál empieza igual que';
  return { pregunta: rima ? '¿Cuál rima?' : '¿Cuál empieza igual?', voz: `${texto} ${par[0]}?`, muestra: par[1], opciones: mezclar([par[3], ...otros]), correcta: par[3] };
}

function comparar(n) {
  const max = [10, 20, 100][n - 1];
  const a = azar(1, max), b = Math.random() < 0.2 ? a : azar(1, max);
  const mas = Math.random() < 0.5;
  const correcta = a === b ? 'Igual' : (a > b) === mas ? '⬅️ Este' : 'Este ➡️';
  return { pregunta: `¿Dónde hay ${mas ? 'más' : 'menos'}?`, grupos: n < 3 ? ['🍓'.repeat(a), '🍓'.repeat(b)] : [a, b],
    opciones: ['⬅️ Este', 'Igual', 'Este ➡️'], correcta };
}

const GRUPOS = ['🐶🐱🐸🐻🦊🐵', '🍎🍌🍇🍓🍐🍉', '🚗🚌🚲🚂🚁⛵', '👕👖👗🧦🧢🧥'].map((g) => [...new Intl.Segmenter().segment(g)].map((s) => s.segment));
function intruso(n) {
  let grupo, otro, pregunta = '¿Cuál es el intruso?';
  if (n === 3) {
    grupo = ['🦅', '🦜', '🦋', '🐝', '🦉']; otro = ['🐘', '🐢', '🐄', '🐶'];
    pregunta = 'Uno no vuela. ¿Cuál es?';
  } else [grupo, otro] = mezclar(GRUPOS);
  const x = uno(otro);
  return { pregunta, opciones: mezclar([x, ...mezclar(grupo).slice(0, n === 1 ? 3 : 4)]), correcta: x };
}

export const RETOS = {
  patrones: ['¿Qué sigue?', patron], sonidos: ['Sonidos', sonidos],
  comparar: ['Más o menos', comparar], intruso: ['El intruso', intruso],
};
