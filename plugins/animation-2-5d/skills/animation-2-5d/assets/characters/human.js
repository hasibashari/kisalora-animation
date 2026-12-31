// Contoh main-character.js untuk dipelajari cara menggambarnya, bukan untuk dipakai: character.py menolak gambar dari berkas ini.
// Orang: rambut baru (RB), kuncir di balik kepala (h0), jaket (bx), plester (f0).
export const PROFIL = {
  nama: 'Rara',
  prompt:
    'cewek umur 20an penjaga warnet, rambut cokelat kemerahan dikuncir dua tapi tingginya beda, jaket kuning mustar banyak tambalan, ada plester di pipi, orangnya panikan',
  sifat: 'Panik untuk hal kecil.',
  ciri: ['kuncir dua beda tinggi', 'jaket mustar bertambal', 'plester di pipi'],
};
RB.RARA = {
  c: '#7a3b2a',
  kx: 0.94,
  ky: 0.98,
  depan: (f) => ({
    d: [
      [
        ...curve([-116, 26], [-150, -52], [-108, -114], 12),
        ...curve([-108, -114], [0, -186], [108, -114], 16),
        ...curve([108, -114], [150, -52], [116, 26], 12),
        [103, 20],
        ...curve([102, -8], [92, -56], [30, -78], 10),
        ...curve([20, -80], [-70, -66], [-100, -14], 12),
        [-104, 20],
      ],
    ],
    l: [
      lok(30, -140, 140, -4, 27, -52),
      lok(-10, -142, -142, 0, 27, 54),
      lok(36, -138, 122, 26, 24, -58),
      lok(-20, -138, -122, 28, 24, 58),
      lok(26, -140, 98 + f, -28, 27, -30),
      lok(24, -140, 60 + f, -48, 27, -18),
      lok(18, -140, -92 + f, -20, 30, 34),
      lok(20, -140, -58 + f, -44, 30, 24),
      lok(24, -141, -14 + f, -50, 29, 12),
    ],
  }),
  blk: () => ({
    d: [
      [
        ...curve([-112, 40], [-152, -52], [-108, -116], 12),
        ...curve([-108, -116], [0, -186], [108, -116], 16),
        ...curve([108, -116], [152, -52], [112, 40], 12),
        ...curve([90, 78], [0, 96], [-90, 78], 14),
      ],
    ],
    l: [
      lok(-6, 84, -130, -40, 27, -26),
      lok(10, 84, 130, -10, 27, 26),
      lok(-6, 70, -108, -96, 27, -20),
      lok(10, 70, 112, -70, 27, 20),
      lok(-4, 40, -70, -140, 27, -10),
      lok(8, 40, 74, -136, 27, 10),
      lok(-2, 20, -26, -160, 25, -4),
      lok(4, 20, 30, -160, 25, 4),
    ],
  }),
};
/** dua kuncir di balik kepala: kiri tinggi, kanan rendah */
HOOK.kuncirRara = (p, x, hc, o) => {
  const C = o.hair || RB.RARA.c,
    f = o.back ? -1 : 1;
  for (const [a, b, r] of [
    [-118 * f, -92, -12 * f],
    [132 * f, -14, 14 * f],
  ]) {
    const s = Math.sign(a),
      L = [
        lok(a, b, a + s * 66, b + 74, 26, s * -30),
        lok(a, b, a + s * 26, b + 104, 25, s * -26),
        lok(a, b, a + s * 48, b + 96, 27, s * -30),
      ];
    rambutG(p, x, hc, [ellPts(a + s * 18, b + 24, 30, 36)], L, C);
    p.poly(
      rotPts(
        rrect(x + a - 17, hc + b - 15, x + a + 17, hc + b + 15, 9),
        rad(r + s * 38),
        x + a,
        hc + b
      ),
      '#2f9fb5',
      9
    );
  }
};
HOOK.jaketRara = (p, x, o) => {
  const g = mul(o.cloth, [0.7, 0.62, 0.62]);
  for (const [a, b, w, h, r, c] of [
    [-60, 600, 44, 38, -8, '#c9503f'],
    [58, 676, 48, 42, 10, '#3d7f8c'],
    [-52, 716, 40, 34, 6, '#6b4a86'],
  ])
    withT(p, x + a, b, r, 1, 1, () => {
      const q = rrect(x + a - w / 2, b - h / 2, x + a + w / 2, b + h / 2, 5);
      p.poly(q, c, 6);
      for (const [m, n] of [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ])
        p.stroke(
          [
            [x + a + m * (w / 2 - 5), b + n * (h / 2 + 5)],
            [x + a + m * (w / 2 - 5), b + n * (h / 2 - 5)],
          ],
          4,
          '#fff1d0'
        );
    });
  p.poly(rrect(x - 130, 744, x + 130, 790, 4), g, 8);
  if (o.back) {
    p.poly([...curve([x - 62, 480], [x, 560], [x + 62, 480], 12)], g, 8);
    return;
  }
  p.stroke(
    [
      [x, 520],
      [x, 770],
    ],
    9
  );
  p.stroke(
    [
      [x, 530],
      [x, 770],
    ],
    4,
    '#fff1d0'
  );
  for (const s of [-1, 1])
    p.poly(
      [
        [x, 548],
        [x + s * 60, 486],
        [x + s * 74, 520],
        [x + s * 26, 584],
      ],
      g,
      8
    );
};
HOOK.plesterRara = (p, x, hc) =>
  withT(p, x - 64, hc + 52, -24, 1, 1, () => {
    const X = x - 64,
      Y = hc + 52;
    p.poly(rrect(X - 25, Y - 9, X + 25, Y + 9, 8), '#f3cfa0', 5);
    p.poly(rrect(X - 8, Y - 8, X + 8, Y + 8, 2), '#ffe9c9', 0);
  });
export const UTAMA = {
  cloth: '#d99a26',
  pant: '#34506b',
  skin: '#e2a878',
  hair: '#7a3b2a',
  hat: 'none',
  h0: 'kuncirRara',
  h1: 'rambut',
  hb: 'rambutB',
  rb: 'RARA',
  bx: 'jaketRara',
  f0: 'plesterRara',
  topStyle: 'jacket',
  bottomStyle: 'pants',
  footwear: 'sneakers',
  shoe: '#f4efe2',
  mid: 'panjangKets',
  ks: ['#f4efe2', '#ffffff', '#c9503f'],
};
