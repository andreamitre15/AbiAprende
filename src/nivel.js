// Nivel de dificultad: 1 = Fácil, 2 = Medio, 3 = Difícil
export const leerNivel = () => Number(localStorage.getItem('abiNivel')) || 1;
export const guardarNivel = (n) => localStorage.setItem('abiNivel', n);
