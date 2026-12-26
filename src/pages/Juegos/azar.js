export const azar = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
export const mezclar = (l) => [...l].sort(() => Math.random() - 0.5);
export const uno = (l) => l[azar(0, l.length - 1)];
