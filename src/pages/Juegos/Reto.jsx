import { useState } from 'react';
import Header from '../../components/Header/Header';
import RewardModal from '../../components/RewardModal/RewardModal';
import { useProgress } from '../../context/ProgressContext';
import { leerNivel } from '../../nivel.js';
import { RETOS } from './retos.js';

export default function Reto({ tipo }) {
  const [titulo, generar] = RETOS[tipo];
  const [r, setR] = useState(() => generar(leerNivel()));
  const [estado, setEstado] = useState(null);
  const { ganarEstrellas } = useProgress();
  const responder = (op) => {
    if (estado === 'bien') return;
    if (op !== r.correcta) return setEstado('mal');
    setEstado('bien');
    ganarEstrellas(1);
  };
  return (
    <div>
      <Header titulo={titulo} />
      <main className="juego">
        <p className="consigna" data-voz={r.voz}>{r.pregunta}</p>
        {r.muestra && <div className="muestra">{r.muestra}</div>}
        {r.grupos && <div className="dos">{r.grupos.map((g, i) => <div key={i} className="caja">{g}</div>)}</div>}
        <div className="fila">{r.opciones.map((op) => <button key={op} className="ficha" onClick={() => responder(op)}>{op}</button>)}</div>
        {estado === 'mal' && <p>¡Probá otra vez! 💪</p>}
      </main>
      {estado === 'bien' && <RewardModal mensaje="¡Muy bien pensado!" onClose={() => { setR(generar(leerNivel())); setEstado(null); }} />}
    </div>
  );
}
