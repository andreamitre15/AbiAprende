import { useNavigate, useLocation } from 'react-router-dom';
import { useProgress } from '../../context/ProgressContext';
import styles from './Header.module.css';

export default function Header({ titulo }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { estrellas } = useProgress();
  const isHome = location.pathname === '/';

  const leer = () => {
    const el = document.querySelector('#root p') || document.querySelector('h1');
    const texto = el.dataset.voz || el.textContent.replace(/\p{Extended_Pictographic}/gu, '');
    const voz = new SpeechSynthesisUtterance(texto);
    voz.lang = 'es-AR';
    speechSynthesis.cancel();
    speechSynthesis.speak(voz);
  };

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        {!isHome && (
          <button className={styles.backBtn} onClick={() => navigate(-1)} aria-label="Volver">
            ←
          </button>
        )}
        {isHome && <span className={styles.logo}>✨</span>}
      </div>

      <h1 className={styles.titulo}>{titulo || 'Abi Aprende'}</h1>

      <div className={styles.right}>
        <button className="btnEscuchar" onClick={leer}><span>🔊</span>Escuchar</button>
        <span className={styles.stars}>⭐ {estrellas}</span>
      </div>
    </header>
  );
}
