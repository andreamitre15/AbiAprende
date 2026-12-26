import { useState, useRef, useEffect } from 'react';
import Header from '../../components/Header/Header';
import RewardModal from '../../components/RewardModal/RewardModal';
import { useProgress } from '../../context/ProgressContext';
import { leerNivel } from '../../nivel.js';
import { azar } from './azar.js';

const PASOS = { '⬆️': [0, -1], '⬇️': [0, 1], '⬅️': [-1, 0], '➡️': [1, 0] };
const mover = (p, d, n) => {
  const x = (p % n) + PASOS[d][0], y = Math.floor(p / n) + PASOS[d][1];
  return x < 0 || y < 0 || x >= n || y >= n ? -1 : y * n + x;
};

function nuevo() {
  const nivel = leerNivel(), n = nivel + 3;
  for (;;) {
    const rocas = new Set();
    while (rocas.size < [3, 6, 10][nivel - 1]) rocas.add(azar(1, n * n - 2));
    const vistas = [0]; // comprueba que haya un camino posible
    for (const p of vistas)
      for (const d in PASOS) {
        const q = mover(p, d, n);
        if (q >= 0 && !rocas.has(q) && !vistas.includes(q)) vistas.push(q);
      }
    if (vistas.includes(n * n - 1)) return { n, rocas };
  }
}

export default function Camino() {
  const [m, setM] = useState(nuevo);
  const [plan, setPlan] = useState([]);
  const [pos, setPos] = useState(0);
  const [corriendo, setCorriendo] = useState(false);
  const [gano, setGano] = useState(false);
  const [aviso, setAviso] = useState('');
  const reloj = useRef(null);
  const { ganarEstrellas } = useProgress();
  useEffect(() => () => clearInterval(reloj.current), []);

  const jugar = () => {
    let p = 0, i = 0;
    setPos(0); setAviso(''); setCorriendo(true);
    reloj.current = setInterval(() => {
      const q = i < plan.length ? mover(p, plan[i++], m.n) : -1;
      if (q >= 0 && !m.rocas.has(q)) { p = q; setPos(q); }
      const llego = p === m.n * m.n - 1;
      if (llego || q < 0 || m.rocas.has(q)) {
        clearInterval(reloj.current);
        setCorriendo(false);
        if (llego) { setGano(true); ganarEstrellas(1); }
        else setAviso('¡Casi! Cambiá las flechas 💪');
      }
    }, 450);
  };
  const otro = () => { setM(nuevo()); setPlan([]); setPos(0); setGano(false); };

  return (
    <div>
      <Header titulo="Camino con flechas" />
      <main className="juego">
        <p className="consigna">Llevá al unicornio hasta la estrella</p>
        <div className="tablero" style={{ gridTemplateColumns: `repeat(${m.n}, 1fr)` }}>
          {Array.from({ length: m.n * m.n }, (_, i) => <div key={i}>{i === pos ? '🦄' : m.rocas.has(i) ? '🪨' : i === m.n * m.n - 1 ? '⭐' : ''}</div>)}
        </div>
        <div className="caja">{plan.join(' ') || '…'}</div>
        <div className="fila">{Object.keys(PASOS).map((d) => <button key={d} className="ficha" disabled={corriendo} onClick={() => setPlan([...plan, d])}>{d}</button>)}</div>
        <div className="fila">
          <button className="ficha" disabled={corriendo} onClick={() => { setPlan(plan.slice(0, -1)); setPos(0); }}>⌫</button>
          <button className="ficha" disabled={corriendo || !plan.length} onClick={jugar}>▶️</button>
        </div>
        <p>{aviso}</p>
      </main>
      {gano && <RewardModal mensaje="¡Encontraste el camino!" onClose={otro} />}
    </div>
  );
}
