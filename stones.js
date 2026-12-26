// Размеры в миллиметрах из таблицы brilliant24.ru: длина и ширина. Промежуточных значений не считаю.
export const CARATS = [0.25, 0.3, 0.5, 0.7, 0.9, 1, 1.5, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const t = (s) => s.split(' ').map((x) => { const [a, b = a] = x.split('x').map(Number); return [a, b]; });
export const SHAPES = {
  round: { name: 'Круглый', mm: t('4.1 4.4 5.1 5.6 6.01 6.4 7.4 8.2 9.3 10.2 11 11.77 12 12.85 13.22 13.63') },
  princess: { name: 'Принцесса', mm: t('3.4x3.4 3.75x3.75 4.45x4.45 4.95x4.95 5.21x5.21 5.5x5.5 6.4x6.4 7.05x7.05 8.05x8.05 8.85x8.85 9.3x9.3 9.59x9.59 11.04x11.24 11.42x11 11.61x11.37 12.27x12') },
  emerald: { name: 'Изумруд', mm: t('3x3 4.3x3.3 5.1x3.9 5.7x4.4 6.04x4.5 6.4x4.9 7.3x5.6 8.1x6.2 9.2x7.1 10.1x7.8 10.9x8.4 12.11x8.64 12.78x9.82 12.92x9.75 13.28x10.3 14.48x10.6') },
  oval: { name: 'Овал', mm: t('5x3 5.1x3.9 6.1x4.7 6.8x5.3 7.18x5.5 7.7x5.9 8.8x6.7 9.6x7.4 11x8.5 12.2x9.3 13.1x10 13.79x10.2 14.94x10.4 15.64x11 16.36x12 16.69x12.2') },
  marquise: { name: 'Маркиз', mm: t('5.5x2.5 6.5x3.7 7.7x4.4 8.66x5 9.07x5.3 9.8x5.6 11.2x6.4 12.2x7 14.1x8.1 15.5x8.9 16.6x9.5 18.81x9.24 18.92x10 19x10.6 19.2x11 21.6x11.4') },
  pear: { name: 'Груша', mm: t('4.5x2.5 5.8x3.9 6x4 7.2x5.1 7.82x5.64 8x5.5 9x6 10x6.5 12x8 14x9 15x9.5 15.34x10.32 16.31x10.66 17.69x11.68 18.63x11.45 19.36x11.93') },
  asscher: { name: 'Ашер', mm: t('3.4x3.4 3.75x3.75 4.45x4.45 4.95x4.95 5.21x5.17 5.55x5.55 6.4x6.4 7.05x7.05 8.05x8.05 8.85x8.85 9.6x9.6 9.91x9.88 10.65x10.45 11.5x11.12 12.14x11.7 12.56x11.75') },
  radiant: { name: 'Радиант', mm: t('4x3.6 4x3.6 4.8x4.5 5.3x5 5.65x5.55 6x5.5 7x6 7.5x6.8 8.5x7.7 9.5x8.5 10x9.5 9.57x9.47 11.67x10 12.35x10.5 12.37x11.3 13.21x11.54') },
  heart: { name: 'Сердце', mm: t('4x4 4.5x4.4 5.4x5.3 6x5.8 6.5x6.4 6.7x6.6 7.6x7.3 8.3x8 9.5x9.2 10.5x10 11.2x10.8 11.6x13.2 13.03x13.16 12.58x12.9 12.52x14.7 13.55x14.75') },
  cushion: { name: 'Кушон', mm: t('3.9x3.7 4x3.8 5x4.5 5.5x4.7 5.78x4.94 6.5x5.5 7.5x6.5 8x7 9x8 10x8.5 10.5x9.2 11.12x9.8 11.99x10.5 12.63x10.9 12.67x12.5 13.05x12.52') },
};
export const size = (shape, ct) => SHAPES[shape]?.mm[CARATS.indexOf(ct)] ?? null;
// На рисунке длинная сторона идёт вдоль пальца; сердце шире, чем выше.
export const box = (shape, ct) => { const s = size(shape, ct); if (!s) return null; const [a, b] = [Math.max(...s), Math.min(...s)]; return shape === 'heart' ? { w: a, h: b } : { w: b, h: a }; };
export const num = (n) => String(n).replace('.', ',');
export const label = (shape, ct) => { const s = size(shape, ct); return !s ? '' : shape === 'round' ? `${num(s[0])} мм в диаметре` : `${num(s[0])} × ${num(s[1])} мм`; };
export const CARD = 53.98; // короткая сторона банковской карты, ISO/IEC 7810 ID-1
export const scale = (px) => (px >= 120 && px <= 700 ? px / CARD : null);
export const ITEMS = [
  { id: 0, name: 'Elegance', kind: 'Кольцо', ct: '0,5 карата', price: 162069 }, { id: 1, name: 'Emerald shine', kind: 'Кольцо', ct: '2,01 карата', price: 1215253 }, { id: 2, name: 'Fancy Yellow Cushion', kind: 'Кольцо', ct: '2,22 карата', price: 1074853 },
  { id: 3, name: 'Amore', kind: 'Кольцо', ct: '3,01 карата', price: 2708167 }, { id: 4, name: 'Classic', kind: 'Пуссеты', ct: '2 по 0,25 карата', price: 178745 }, { id: 5, name: 'Royal Asscher', kind: 'Пуссеты', ct: '2 по 1,03 карата', price: 940992 },
];
export const rub = (n) => n.toLocaleString('ru-RU') + ' ₽';
// Цена известна только для кольца с сайта. Любое изменение: рассчитает менеджер.
export const ringPrice = ({ shape, ct, metal }) => (shape === 'round' && ct === 0.5 && metal === 'site' ? 162069 : null);
export const METALS = { site: 'Как на фото', w585: 'Белое золото 585', y585: 'Жёлтое золото 585', r585: 'Красное золото 585', w750: 'Белое золото 750', y750: 'Жёлтое золото 750', r750: 'Красное золото 750', pt: 'Платина 585' };
export const RING = Array.from({ length: 15 }, (_, i) => 15 + i * 0.5);
