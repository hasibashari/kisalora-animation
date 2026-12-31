// Pasangan yang benar dari faulty-story.js, shot demi shot. Boleh ditiru: contoh memakai rig() dan pz(). Harus lolos qc.py tanpa temuan.
import {
  M,
  clamp,
  lerp,
  ramp,
  sin,
  abs,
  J,
  mixL,
  kv,
  q,
  E,
  pop,
  ring,
  kick,
  dip,
  cam,
  K,
  m,
  Bk,
  JL,
  balon,
  TX,
  bunga,
  ikut,
  lajur,
  potret,
  film,
  rig,
  pz,
  BERDIRI,
  SENDER,
  A,
} from './director.js';
import { SIANG, MENDUNG, HUJAN } from './lighting.js';

// ---------- waktu: [id shot, frame mulai], 30 frame per detik. Potongan jatuh 0-3 frame sebelum kata pertamanya ----------
export const TOTAL = 480;
const ST = [
  ['X1', 0],
  ['X2', 40],
  ['X3', 80],
  ['X4', 120],
  ['X5', 260],
  ['X6', 300],
  ['X7', 340],
  ['OK', 380],
];
/** cara masuk tiap shot: W = kamera disentak ke arah [x, y], Z = tembus maju, tanpa entri = potongan biasa */
const TR = {};

// ---------- tokoh: satu objek per orang, dipakai di semua shot supaya tidak pernah berubah ----------
const KAMU = {
  cloth: '#2f9f8f',
  pant: '#4a5578',
  skin: '#d99a6c',
  hat: 'none',
  h1: 'rambut',
  hb: 'rambutB',
  rb: 'A',
  bx: 'jaketRaka',
  shoe: '#2b2140',
  hr: 'payung',
  R: 'pegangEs',
  L: 'down',
};
const PAKDE = {
  cloth: '#e0912f',
  pant: '#4a4460',
  skin: '#c98a5e',
  hat: 'cap',
  cap: '#2f8f86',
  apron: '#f4efe2',
  shoe: '#2b2140',
};
const SARUNG = {
  cloth: '#f7f4ea',
  pant: '#c98a5e',
  skin: '#c98a5e',
  hat: 'bald',
  bx: 'singlet',
  mid: 'sarung',
  stache: '#e8e4da',
  shoe: '#7a4a2c',
};
const OJOL = {
  cloth: '#14ad38',
  pant: '#2b2f45',
  skin: '#d99a6c',
  hat: 'none',
  h1: 'helm',
  hb: 'hbO',
  bx: 'ojolBx',
  shoe: '#2b2140',
};
const W1 = {
    cloth: '#ef7f5a',
    pant: '#4a4460',
    hat: 'hair',
    hair: '#5a3b2a',
    skin: '#e2a878',
    seed: 7,
  },
  W2 = {
    cloth: '#6f8fe0',
    pant: '#3b3f5e',
    hat: 'hair',
    hair: '#2a2230',
    skin: '#d99a6c',
    specs: 1,
    seed: 4,
  };

// ---------- lokasi: isi world.p yang dipakai beberapa shot ----------
const WARUNG = {
  gerobak: { p: [3.3, 0.12, -11.05], r: [0, -0.45, 0] },
  bangkuB: { p: [4.3, 0.12, -7.6], r: [0, -1.35, 0] },
};
const PARKIR = {
  motorA: { p: [-3.9, 0, -8.6], r: [0, 0.3, 0] },
  mobilB: { p: [-5.0, 0, -14] },
  mobilG: { p: [-8.45, 0, -6], r: [0, Math.PI, 0] },
  angkot: { p: [-8.4, 0, -17], r: [0, Math.PI, 0] },
};
const JLN = {
  ...WARUNG,
  ...PARKIR,
  motorC: { p: [-2.2, 0.12, -9.4], r: [0, 2.2, 0] },
  kardusG: { p: [4.6, 0.12, -9.2], r: [0, 0.6, 0] },
};

// ---------- adegan: s = detik film. Kembalikan cam, foc (titik fokus), ap (blur), act (kartu), world ----------
/** 1A ditulis sebagai fungsi waktu supaya 3B bisa menyambung ke sini (loop) */
const S1A = (s) => {
  const t = 0.95;
  return {
    // t = saat kata "payung"
    cam: K(s, [
      [-0.4, cam([0.75, 1.3, -1.2], [0.62, 1.2, -9], 40, 2)],
      [t - 0.06, cam([0.7, 1.34, -1.8], [0.62, 1.22, -9], 40, 3), 'halus'],
      [t + 0.12, cam([0.6, 1.62, -3.0], [0.6, 1.5, -9], 40, -2), 'snap'],
      [1.7, cam([0.6, 1.62, -3.15], [0.6, 1.5, -9], 40, 0), 'lin'],
    ]),
    foc: [0.6, 1.4, -6],
    ap: 0.0016,
    shake: kick(s, t, 0.01),
    sh: [0.6, 0, -8],
    world: { p: { ...JLN, ...bunga(1.55, 0.45, -2.75, 0.3, 0.6) } },
    act: [
      m(
        {
          ...KAMU,
          expr: s < t ? 'santai' : 'jumawa',
          py: q(4 * sin(s * 2.4) + 9 * ring(s, t, 2.2, 3)),
          cr: q(14 * dip(s, t, 7)),
        },
        [0.6, 0.12, -6]
      ),
      ...TX('TADAA!', [0.6, 2.5, -6.3], 0.46, '#ffd23a', s - t, 0.55),
    ],
  };
};
const O = { ...KAMU, bx: undefined, hr: undefined, lengan: 'pendek' },
  KM = cam([0.6, 1.2, -2], [0.6, 1.1, -9], 42, 0),
  SH = (act, x = {}) => ({
    cam: KM,
    foc: [0.6, 1.2, -6],
    ap: 0.0006,
    hand: 0,
    sh: [0.6, 0, -8],
    world: { p: JLN },
    act,
    ...x,
  });
const HIRUP = { tR: [550, 502, 1, 180, 622], expr: 'bendaDiBibir' };
const N = {
  X1: (f, l, s) =>
    SH([
      rig(
        s,
        O,
        {
          expr: 'smile',
          px: -16,
          py: 3,
          ba: 3,
          bb: -8,
          headTilt: 9,
          tR: [622, 700, 0, 112, 640],
          tL: [384, 706, 0, 112, 640],
        },
        [0.6, 0.12, -6]
      ),
    ]),
  X2: (f, l, s) => SH([rig(s, O, { expr: 'santai' }, [0.6, 0.12, -6])]),
  X3: (f, l, s) => SH([rig(s, O, { expr: 'smile', tR: [556, 596, 1, 152, 690] }, [0.6, 0.12, -6])]),
  X4: (f, l, s) =>
    SH([
      rig(
        s,
        O,
        pz(s, [
          [4, { expr: 'smile' }],
          [5, { expr: 'santai', px: 12, headTilt: -5 }],
          [6.2, { expr: 'smile', tL: [430, 640, 1, 146, 700], nd: 8 }],
          [7.6, { expr: 'santai' }],
        ]),
        [0.6, 0.12, -6]
      ),
    ]),
  X5: (f, l, s) =>
    SH([rig(s, O, { expr: 'smile' }, [2.55, 0.12, -9.6])], {
      cam: cam([3.0, 1.3, -6.0], [3.0, 1.1, -11], 46, 0),
      foc: [2.6, 1.2, -9.6],
    }),
  X6: (f, l, s) =>
    SH([rig(s, O, { expr: 'smile' }, [0.6, 0.12, -6])], {
      cam: cam([-1.6, 1.2, -2.4], [0.6, 1.1, -6], 42, 0),
    }),
  X7: (f, l, s) => SH([rig(s, O, { expr: 'smile' }, [0.6, 0.12, -6])]),
  OK: (f, l, s) =>
    SH([
      rig(
        s,
        O,
        pz(s, [
          [12.6, { expr: 'smile' }],
          [13.4, { tR: [604, 640, 1, 152, 700], expr: 'santai' }, 0.5],
          [15, { expr: 'smile' }, 0.5],
        ]),
        [0.6, 0.12, -6]
      ),
    ]),
};
/** Adegan di luar film. THUMB: isi penting di kotak tengah (y 420-1500 dari 1920), sepertiga atas untuk judul */
const LAIN = {
  THUMB: () => ({
    cam: cam([0.7, 1.5, -1.95], [0.6, 2.2, -9], 43, -2),
    foc: [0.6, 1.2, -6],
    ap: 0.0008,
    hand: 0,
    sh: [0.6, 0, -8],
    world: { p: JLN },
    act: [
      m({ ...KAMU, expr: 'jumawa', na: 1, blink: 0 }, [0.6, 0.12, -6]),
      m(
        {
          ...SARUNG,
          expr: 'kepo',
          facing: -0.7,
          look: -1,
          na: 1,
          blink: 0,
          L: 'down',
          R: 'hold',
          hr: 'kopi',
        },
        [1.5, 0.12, -7.2]
      ),
      m({ ...OJOL, expr: 'kepo', facing: 0.7, look: 1, na: 1, blink: 0 }, [-0.35, 0.12, -7.2]),
    ],
  }),
  KAMU: potret({ ...KAMU, expr: 'ramah' }),
  BELAKANG: potret(Bk({ ...KAMU, hr: undefined })),
  PAKDE: potret({ ...PAKDE, expr: 'smile', L: 'hip', R: 'down' }),
  SARUNG: potret({ ...SARUNG, expr: 'smile', L: 'down', R: 'hold', hr: 'kopi' }),
  OJOL: potret({ ...OJOL, expr: 'nyengir', L: 'down', R: 'up' }),
};
export const { SHOTS, shotAt, camAt, dofAt, lightFor, actorsAt, worldAt } = film({
  TOTAL,
  ST,
  TR,
  N,
  lain: LAIN,
});
