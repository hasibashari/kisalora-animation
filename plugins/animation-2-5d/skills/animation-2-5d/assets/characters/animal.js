// Contoh main-character.js untuk dipelajari cara menggambarnya, bukan untuk dipakai: character.py menolak gambar dari berkas ini.
// Hewan: telinga (h0), moncong (f0, digambar sebelum mata dan mulut), belang dan kumis (h1), kuping: 0 mematikan telinga manusia.
export const PROFIL = {
  nama: 'Pak Belang',
  prompt: 'kucing oren pemilik warung, pakai rompi hijau, kupingnya sobek satu, sok bijak',
  sifat: 'Sok bijak.',
  ciri: ['kuping kiri sobek', 'belang oranye', 'rompi hijau bersaku', 'kumis panjang'],
};
const TUA = '#b85a1e';
HOOK.kupingBelang = (p, x, hc, o) => {
  for (const s of [-1, 1]) {
    const k = o.back ? -s : s,
      q = [
        [x + s * 112, hc - 34],
        ...curve([x + s * 120, hc - 100], [x + s * 118, hc - 160], [x + s * 104, hc - 176], 6),
        ...(k < 0
          ? [
              [x + s * 98, hc - 160],
              [x + s * 66, hc - 122],
              [x + s * 62, hc - 156],
            ]
          : []),
        ...curve(
          [x + s * (k < 0 ? 58 : 74), hc - (k < 0 ? 148 : 156)],
          [x + s * 50, hc - 130],
          [x + s * 26, hc - 100],
          6
        ),
      ];
    p.gradFill(q, o.skin, mul(o.skin, [0.8, 0.66, 0.7]), DEF_LIGHT);
    p.poly(q, null, 13);
    if (!o.back)
      p.poly(
        [
          [x + s * 98, hc - 70],
          [x + s * 98, hc - 138],
          [x + s * 56, hc - 108],
        ],
        '#f2b0a0',
        5
      );
  }
};
HOOK.mukaBelang = (p, x, hc) => {
  for (const s of [-1, 1]) p.ell(x + s * 23, hc + 60, 34, 27, '#fff1da', 0);
  p.ell(x, hc + 78, 34, 22, '#fff1da', 0);
};
HOOK.loreng = (p, x, hc, o) => {
  const q = blobPts(x, hc, headBlob(o.seed ?? 3, 114, o.facing || 0)),
    X = x + (o.facing || 0) * 14;
  p.clip(q, () => {
    for (const a of [-34, 0, 34])
      p.poly(
        [
          [X + a - 11, hc - 130],
          [X + a + 11, hc - 130],
          [X + a * 0.8, hc - (a ? 62 : 48)],
        ],
        TUA,
        0
      );
    for (const s of [-1, 1])
      for (const b of [4, 36])
        p.poly(
          [
            [x + s * 124, hc + b - 11],
            [x + s * 124, hc + b + 11],
            [x + s * 82, hc + b + 2],
          ],
          TUA,
          0
        );
  });
  p.poly(
    [
      [X - 10, hc + 42],
      [X + 10, hc + 42],
      [X, hc + 53],
    ],
    '#d9695f',
    5
  );
  for (const s of [-1, 1])
    for (const [b, c] of [
      [56, 48],
      [66, 70],
    ])
      p.stroke(curve([X + s * 50, hc + b], [X + s * 92, hc + b - 4], [X + s * 132, hc + c], 8), 5);
};
HOOK.lorengB = (p, x, hc) => {
  const q = blobPts(x, hc, headBlob(3, 114, 0));
  p.clip(q, () => {
    for (const b of [-96, -58, -20, 18])
      p.poly(
        curve(
          [x - 60 + Math.abs(b) * 0.3, hc + b],
          [x, hc + b + 34],
          [x + 60 - Math.abs(b) * 0.3, hc + b],
          10
        ).concat(
          curve(
            [x + 60 - Math.abs(b) * 0.3, hc + b],
            [x, hc + b + 14],
            [x - 60 + Math.abs(b) * 0.3, hc + b],
            10
          )
        ),
        TUA,
        0
      );
  });
};
HOOK.rompiBelang = (p, x, o) => {
  const V = '#2f7d4f',
    g = mul(V, [0.66, 0.68, 0.76]);
  if (o.back) {
    p.poly(rrect(x - 140, 480, x + 140, 790, 6), V, 0);
    p.stroke(
      [
        [x, 520],
        [x, 780],
      ],
      6,
      g
    );
    return;
  }
  p.ell(x, 690, 66, 96, '#fff1da', 0);
  for (const s of [-1, 1]) {
    p.poly(
      [
        [x + s * 30, 470],
        [x + s * 140, 470],
        [x + s * 140, 790],
        [x + s * 40, 790],
        [x + s * 26, 620],
      ],
      V,
      9
    );
    p.poly(
      rrect(Math.min(x + s * 48, x + s * 88), 668, Math.max(x + s * 48, x + s * 88), 716, 6),
      g,
      7
    );
    p.stroke(
      [
        [x + s * 48, 682],
        [x + s * 88, 682],
      ],
      5,
      '#ffd86a'
    );
  }
};
export const UTAMA = {
  cloth: '#e8893a',
  pant: '#e8893a',
  skin: '#e8893a',
  hat: 'none',
  kuping: 0,
  h0: 'kupingBelang',
  h1: 'loreng',
  hb: 'lorengB',
  f0: 'mukaBelang',
  bx: 'rompiBelang',
  mid: 'panjangKets',
  ks: ['#fff1da', '#ffffff', '#2f7d4f'],
  glove: '#fff1da',
};
