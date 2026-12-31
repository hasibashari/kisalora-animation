// Contoh main-character.js untuk dipelajari cara menggambarnya, bukan untuk dipakai: character.py menolak gambar dari berkas ini.
// Robot: antena (h0), layar muka (f0), pelat dan baut (h1), punggung (hb), benda yang keluar dari perut (bx).
export const PROFIL = {
  nama: 'Loket 3',
  prompt:
    'robot tua bekas mesin loket kereta, badan toska karatan, kepalanya ada antena bengkok, layarnya jadi muka, di perut keluar karcis',
  sifat: 'Taat aturan sampai menyusahkan.',
  ciri: ['antena bengkok', 'muka layar', 'karcis keluar dari perut', 'baut di samping kepala'],
};
HOOK.antena = (p, x, hc) => {
  p.stroke(
    [
      [x + 26, hc - 100],
      [x + 20, hc - 158],
      [x + 58, hc - 190],
    ],
    20
  );
  p.stroke(
    [
      [x + 26, hc - 100],
      [x + 20, hc - 158],
      [x + 58, hc - 190],
    ],
    8,
    '#c9d3d6'
  );
  p.ell(x + 62, hc - 194, 17, 17, '#e2473f', 9);
  for (const s of [-1, 1]) {
    p.poly(rrect(x + s * 128 - 20, hc - 22, x + s * 128 + 20, hc + 44, 10), '#8d9aa0', 10);
    p.stroke(
      [
        [x + s * 128, hc - 8],
        [x + s * 128, hc + 30],
      ],
      6
    );
  }
};
HOOK.layar = (p, x, hc) => {
  const q = rrect(x - 92, hc - 44, x + 92, hc + 88, 36);
  p.poly(q, '#dff6ea', 9);
  p.stroke(curve([x - 76, hc + 2], [x - 76, hc - 28], [x - 46, hc - 28], 8), 6, '#ffffff');
};
HOOK.pelat = (p, x, hc, o) => {
  const q = blobPts(x, hc, headBlob(3, 114, 0)),
    g = mul(o.skin, [0.7, 0.7, 0.78]);
  p.clip(q, () => {
    p.stroke(curve([x - 120, hc - 58], [x, hc - 74], [x + 120, hc - 58], 12), 6, g);
    for (const [a, b, r] of [
      [-84, -84, 15],
      [74, -92, 11],
      [-98, 74, 14],
    ])
      p.ell(x + a, hc + b, r, r * 0.8, '#b9693a', 0);
  });
  for (const a of [-56, 0, 56]) p.ell(x + a, hc - 88 + Math.abs(a) * 0.12, 6, 6, '#e6efe9', 4);
};
HOOK.pelatB = (p, x, hc, o) => {
  const g = mul(o.skin, [0.62, 0.64, 0.74]);
  for (const b of [-30, 0, 30]) p.poly(rrect(x - 52, hc + b - 7, x + 52, hc + b + 7, 7), g, 6);
  for (const s of [-1, 1]) p.ell(x + s * 74, hc - 58, 7, 7, '#e6efe9', 4);
};
HOOK.badanTiket = (p, x, o) => {
  const g = mul(o.cloth, [0.68, 0.68, 0.78]);
  p.stroke(
    [
      [x - 130, 566],
      [x + 130, 566],
    ],
    7,
    g
  );
  for (const [a, b, r] of [
    [-76, 720, 18],
    [70, 600, 12],
    [84, 742, 15],
  ])
    p.ell(x + a, b, r, r * 0.8, '#b9693a', 0);
  if (o.back) {
    for (let i = 0; i < 4; i++) p.poly(rrect(x - 50, 610 + i * 28, x + 50, 622 + i * 28, 6), g, 5);
    return;
  }
  p.poly(
    [
      [x - 34, 654],
      [x + 34, 654],
      [x + 34, 748],
      [x + 20, 738],
      [x + 6, 748],
      [x - 8, 738],
      [x - 22, 748],
      [x - 34, 740],
    ],
    '#fff3df',
    7
  );
  for (const y of [682, 700, 718])
    p.stroke(
      [
        [x - 20, y],
        [x + (y === 700 ? 8 : 20), y],
      ],
      5,
      '#8a7f74'
    );
  p.poly(rrect(x - 52, 632, x + 52, 658, 9), '#2b2f3a', 8);
  for (const [i, c] of ['#e2473f', '#ffd23a', '#58c46a'].entries())
    p.ell(x - 28 + i * 28, 602, 9, 9, c, 5);
};
export const UTAMA = {
  cloth: '#3f9c96',
  pant: '#6d7b82',
  skin: '#57b0a8',
  hat: 'none',
  kuping: 0,
  h0: 'antena',
  h1: 'pelat',
  hb: 'pelatB',
  f0: 'layar',
  bx: 'badanTiket',
  topStyle: 'jacket',
  bottomStyle: 'pants',
  footwear: 'boots',
  shoe: '#4a545a',
  mid: 'panjangKets',
  ks: ['#4a545a', '#ffffff', '#e2473f'],
  glove: '#c9d3d6',
};
