import { HashRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home/Home';
import Letras from './pages/Letras/Letras';
import Palabras from './pages/Palabras/Palabras';
import Escribir from './pages/Escribir/Escribir';
import Trazado from './pages/Trazado/Trazado';
import Numeros from './pages/Numeros/Numeros';
import Memoria from './pages/Memoria/Memoria';
import Recompensas from './pages/Recompensas/Recompensas';

import Reto from './pages/Juegos/Reto';
import Silabas from './pages/Juegos/Silabas';
import Camino from './pages/Juegos/Camino';

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/"            element={<Home />} />
        <Route path="/letras"      element={<Letras />} />
        <Route path="/palabras"    element={<Palabras />} />
        <Route path="/escribir"    element={<Escribir />} />
        <Route path="/trazado"     element={<Trazado />} />
        <Route path="/numeros"     element={<Numeros />} />
        <Route path="/memoria"     element={<Memoria />} />
        <Route path="/recompensas" element={<Recompensas />} />
      <Route path="/patrones" element={<Reto key="patrones" tipo="patrones" />} />
        <Route path="/sonidos" element={<Reto key="sonidos" tipo="sonidos" />} />
        <Route path="/comparar" element={<Reto key="comparar" tipo="comparar" />} />
        <Route path="/intruso" element={<Reto key="intruso" tipo="intruso" />} />
        <Route path="/silabas" element={<Silabas />} />
        <Route path="/camino" element={<Camino />} />
      </Routes>
    </HashRouter>
  );
}
