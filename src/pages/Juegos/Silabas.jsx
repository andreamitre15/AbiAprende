import { useState } from 'react';
import Header from '../../components/Header/Header';
import RewardModal from '../../components/RewardModal/RewardModal';
import { useProgress } from '../../context/ProgressContext';
import { leerNivel } from '../../nivel.js';
import { hablar } from '../../voz.js';
import { mezclar, uno } from './azar.js';

const PALABRAS = [
  ['pe-lo-ta ⚽', 'ca-sa 🏠', 'ga-to 🐱', 'lu-na 🌙', 'pa-to 🦆', 'me-sa 🪑', 'so-pa 🍲'],
  ['pe-lo-ta ⚽', 'ca-mi-sa 👕', 'to-ma-te 🍅', 'za-pa-to 👞', 'co-ne-jo 🐰', 'ba-na-na 🍌'],
  ['ma-ri-po-sa 🦋', 'e-le-fan-te 🐘', 'di-no-sau-rio 🦕', 'cho-co-la-te 🍫', 'te-le-fo-no ☎️'],
];

function nueva() {
  const n = leerNivel();
  const [texto, dibujo] = uno(PALABRAS[n - 1]).split(' ');
  const silabas = texto.split('-');
  const todas = n === 3 ? [...silabas, 'pu', 'mi'] : silabas;
  return { silabas, dibujo, fichas: mezclar(todas) };
}

export default function Silabas() {
  const [r, setR] = useState(nueva);
  const [usadas, setUsadas] = useState([]);
  const { ganarEstrellas } = useProgress();
  const lista = usadas.length === r.silabas.length;
  const tocar = (i) => {
    hablar(r.fichas[i]);
    if (r.fichas[i] !== r.silabas[usadas.length]) return;
    setUsadas([...usadas, i]);
    if (usadas.length + 1 === r.silabas.length) {
      ganarEstrellas(1);
      hablar(r.silabas.join(''), false); // al completar, lee la palabra entera
    }
  };
  return (
    <div>
      <Header titulo="Sílabas" />
      <main className="juego">
        <p className="consigna" data-voz={`Armá la palabra ${r.silabas.join('')}`}>Armá la palabra</p>
        <div className="muestra">{r.dibujo}</div>
        <div className="muestra">{r.silabas.map((s, i) => (i < usadas.length ? s.toUpperCase() : '__')).join(' ')}</div>
        <div className="fila">{r.fichas.map((s, i) => <button key={i} className="ficha" disabled={usadas.includes(i)} onClick={() => tocar(i)}>{s.toUpperCase()}</button>)}</div>
      </main>
      {lista && <RewardModal mensaje={`¡Armaste ${r.silabas.join('').toUpperCase()}!`} onClose={() => { setR(nueva()); setUsadas([]); }} />}
    </div>
  );
}
