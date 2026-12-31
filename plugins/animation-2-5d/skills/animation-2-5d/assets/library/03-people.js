// 03-people.js: man(): orang serbaguna yang dipakai semua film, plus Tuan Kembung, kambing, kucing, bulan
// ===== Pemeran "Makin Ngaco, Makin Besar" (di atas toonbase.js + cast.js). Kanvas 1000x1000, telapak y=975 =====
Object.assign(FACE, {
  shout: { eye: ['shock', 'shock'], brow: [4, -7], mouth: 'laugh' },
  proud: { eye: ['dash', 'dash'], brow: [-3, -4], mouth: 'smirk' },
  oh: { eye: ['shock', 'shock'], brow: [-12, -12], mouth: 'O' },
  talk: { eye: ['happy', 'happy'], brow: [-3, -3], mouth: 'laugh' },
  sad: { eye: ['lid', 'lid'], brow: [-4, 3], mouth: 'frown' },
});
for (const n of Object.keys(FACE)) FACE[n + '_'] = { ...FACE[n], mouth: '-' };
const mouthO = (p, x, y, w, h, op) => {
  if (op <= 0.05) {
    p.stroke(curve([x - w * 0.6, y], [x, y + 8], [x + w * 0.6, y - 2], 8), 8);
    return;
  }
  const mp = [
    ...curve([x - w, y], [x, y - 5], [x + w, y], 10),
    ...curve([x + w, y], [x + w * 0.86, y + h * 0.8], [x, y + h], 10),
    ...curve([x, y + h], [x - w * 0.86, y + h * 0.8], [x - w, y], 10),
  ];
  p.poly(mp, '#5a1e28', 0);
  p.clip(mp, () => {
    p.poly(
      [
        [x - w, y - 20],
        [x + w, y - 20],
        [x + w * 0.86, y + Math.min(17, h * 0.34)],
        [x - w * 0.86, y + Math.min(17, h * 0.34)],
      ],
      '#ffffff',
      0
    );
    if (h > 26) p.ell(x + 4, y + h * 0.96, w * 0.56, h * 0.36, '#e86e78', 0);
  });
  p.poly(mp, null, 8);
};
const KY = '#34549f',
  KR = '#e23b45',
  KH = '#5b3a86',
  KSK = '#f5c9a0',
  KP = '#2a427f',
  TEAL = '#1fa79c',
  KSH = [0.5, 0.48, 0.62],
  KLP = '#263f7e';
export const btn2D = (p, x, y, r, rot = 0) =>
  withT(p, x, y, rot, 1, 1, () => {
    p.ell(x, y, r, r, KR, Math.max(4, r * 0.24));
    p.arc(x, y, r * 0.66, r * 0.66, 0, 360, Math.max(2, r * 0.1), '#a01f2c');
    p.arc(x, y, r * 0.82, r * 0.82, 200, 280, Math.max(2, r * 0.12), '#ff9aa0');
    for (const [a, b] of [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ])
      p.dot(x + a * r * 0.24, y + b * r * 0.24, r * 0.12);
  });
/** kepala Tuan Kembung: lonjong, jambul ungu, hidung runcing, kumis melintir */
export const kbHead = (p, cx, hc, o = {}) => {
  const { facing = 0, expr = 'smile', blink = 0, look = 0, light = DEF_LIGHT } = o,
    sh_ = expr === 'shout' ? 1 : 0,
    H = {
      a: 88,
      b: 118 + 14 * sh_,
      nTop: 2,
      nBot: 1.9,
      egg: -0.05,
      asym: 0.03 * facing,
      rot: 0,
      noise: 0.004,
      seed: 4,
    },
    hp = blobPts(cx, hc + 2 + 14 * sh_, H),
    f = facing * 12;
  for (const s of [-1, 1]) {
    p.ell(cx + s * 90, hc + 14, 19, 27, KSK, 9);
    p.arc(cx + s * 92, hc + 14, 8, 13, 0, 360, 4, '#c98a66');
  }
  p.shadedFill(hp, KSK, mul(KSK, [0.88, 0.7, 0.72]), light, 112);
  p.inkRing(hp, 11, thickAngle(light), 0.22);
  faceFront(
    p,
    cx,
    hc + 6,
    178,
    o.open !== undefined ? expr + '_' : expr,
    facing,
    look,
    blink,
    false,
    KSK
  );
  if (o.open !== undefined)
    mouthO(
      p,
      cx + f,
      hc + 44,
      40 * (1 + (o.mw || 0)),
      12 + 46 * o.open * (1 - 0.5 * (o.mw || 0)),
      o.open
    );
  for (const q of [-1, 1]) {
    const sb = [
      [cx + q * 93, hc + 10],
      [cx + q * 97, hc - 62],
      [cx + q * 60 + f, hc - 74],
      [cx + q * 66 + f, hc - 50],
      [cx + q * 76, hc - 30],
    ];
    p.poly(sb, KH, 8);
  }
  p.g.save();
  p.g.translate(cx, hc - 60 + (o.pd || 0));
  p.g.rotate(R2(o.pt || 0));
  p.g.translate(-cx, -(hc - 60));
  const pc = [
    [cx - 101, hc - 58],
    [cx - 88, hc - 150],
    ...curve([cx - 84, hc - 156], [cx + 2, hc - 172], [cx + 86, hc - 156], 12),
    [cx + 91, hc - 150],
    [cx + 101, hc - 58],
    ...curve([cx + 98, hc - 54], [cx, hc - 74], [cx - 98, hc - 54], 12),
  ];
  p.gradFill(pc, '#3a3346', '#15111d', light);
  p.clip(pc, () => {
    p.stroke(curve([cx - 92, hc - 132], [cx, hc - 150], [cx + 92, hc - 132], 12), 5, '#5d5470');
    p.stroke(
      [
        [cx - 70, hc - 74],
        [cx - 64, hc - 136],
      ],
      8,
      'rgba(255,255,255,.2)'
    );
    p.stroke(curve([cx - 100, hc - 66], [cx, hc - 86], [cx + 100, hc - 66], 12), 4, '#5d5470');
  });
  p.poly(pc, null, 11);
  p.g.restore();
  p.poly(
    [
      ...curve([cx - 5 + f, hc - 6], [cx - 14 + f, hc + 8], [cx - 13 + f, hc + 18], 6),
      ...curve([cx - 9 + f, hc + 23], [cx + 8 + f, hc + 26], [cx + 15 + f, hc + 19], 5),
      ...curve([cx + 14 + f, hc + 14], [cx + 6 + f, hc + 6], [cx + 5 + f, hc - 6], 6),
    ],
    mix(KSK, '#e8875f', 0.35),
    7
  );
};
const kbArm = (p, A, K, H) => {
  limb(p, A, K, H, 32, KY, 9);
  {
    const dx = H[0] - K[0],
      dy = H[1] - K[1],
      l = Math.hypot(dx, dy) || 1,
      c = [H[0] - (dx / l) * 16, H[1] - (dy / l) * 16],
      n = [(-dy / l) * 17, (dx / l) * 17];
    p.stroke(
      [
        [c[0] - n[0], c[1] - n[1]],
        [c[0] + n[0], c[1] + n[1]],
      ],
      20
    );
    p.stroke(
      [
        [c[0] - n[0], c[1] - n[1]],
        [c[0] + n[0], c[1] + n[1]],
      ],
      11,
      '#ffffff'
    );
  }
  hand(p, H[0], H[1], KSK, 20);
};
const POSE = {
  down: [
    [-1, -26, 70, -14, 150],
    [1, 26, 70, 14, 150],
  ],
  wide: [
    [-1, -90, 26, -205, 6],
    [1, 90, 26, 205, 6],
  ],
  up: [
    [-1, -100, 24, -120, -118],
    [1, 100, 24, 120, -118],
  ],
  point: [
    [-1, -84, 74, -20, 116],
    [1, 92, 10, 190, -44],
  ],
  hip: [
    [-1, -96, 66, -10, 116],
    [1, 96, 66, 10, 116],
  ],
  one: [
    [-1, -84, 74, -20, 116],
    [1, 86, -10, 92, -134],
  ],
  flail: [
    [-1, -110, -20, -170, -96],
    [1, 110, 30, 196, -20],
  ],
};
const suitV = (p, x, y0, y1, w, clip) =>
  p.clip(clip, () => {
    for (const q of [-1, 1])
      p.poly(
        [
          [x, y1 + 8],
          [x + q * w * 1.15, y0 - 30],
          [x + q * w * 2.0, y0 - 30],
          [x + q * w * 1.75, y0 + (y1 - y0) * 0.42],
          [x + q * w * 1.25, y0 + (y1 - y0) * 0.46],
          [x + q * w * 1.4, y0 + (y1 - y0) * 0.6],
        ],
        KLP,
        7
      );
    p.poly(
      [
        [x - w * 1.15, y0 - 30],
        [x + w * 1.15, y0 - 30],
        [x, y1 + 6],
      ],
      '#ffffff',
      7
    );
    p.poly(
      [
        [x - 10, y0],
        [x + 10, y0],
        [x + Math.min(16, w * 0.32), y1 - 34],
        [x, y1 - 4],
        [x - Math.min(16, w * 0.32), y1 - 34],
      ],
      TEAL,
      7
    );
  });
/** b = jari-jari perut (0 = ceking). sc = skala gambar di kanvas, dikompensasi s */
export const kb = (p, o = {}) =>
  withT(p, 500, 975, 0, o.sc || 1, o.sc || 1, () => {
    const { b = 0, a = 'down', light = DEF_LIGHT, miss = [], headTilt = 0, lean = 0, kick = 0 } = o,
      x = 500,
      cr = o.cr || 0,
      jl = o.jl || 0,
      mo = o.mo ?? 1,
      mx = (u, v) => u + (v - u) * mo,
      leg = (b ? mx(270, o.leg ?? 130) : 270) - cr,
      hip = 975 - leg,
      cy = b ? mx(hip - 115, hip + b * 0.12 - b) : 0,
      top = b ? mx(hip - 235, hip + b * 0.12 - b * 1.97) : hip - 235,
      L = b ? mx(24, Math.min(b * 0.4, 74)) : 24,
      rx = mx(62, b),
      ry = mx(140, b * 0.97),
      bs = mx(52, b * 0.52),
      ty = hip - 705;
    for (const s of [-1, 1]) {
      const kx = s * kick * (s > 0 ? 1 : 0.4);
      limb(
        p,
        [x + s * L, hip - 14],
        kick || cr
          ? [
              x + s * L + kx * 0.3 + s * Math.sqrt(Math.max(0, cr)) * (b ? 2.6 : 3.4),
              (hip + 950) / 2 + (kick ? 8 : 0),
            ]
          : null,
        [x + s * (L + 4) + kx, 948 - Math.abs(kx) * 0.3],
        38,
        KP,
        10
      );
      shoe(p, x + s * (L + 6) + kx, 971 - Math.abs(kx) * 0.3, s, kx * 0.3, '#2a2230');
    }
    withT(p, x, hip, lean, 1, 1, () => {
      limb(p, [x, top + 14], null, [x, top - 56], 34, KSK, 10);
      let sy, sx;
      if (b) {
        const tp = ellPts(x, cy, rx * (1 + jl), ry * (1 - jl), 0, 360, 0, 96);
        p.shadedFill(tp, KY, mul(KY, KSH), light, b, 0.4, 0.98, 1.38);
        p.clip(tp, () => {
          p.ell(
            x - b * 0.42,
            cy - b * 0.5,
            b * 0.2,
            b * 0.12,
            'rgba(255,255,255,.22)',
            0,
            0,
            360,
            -28
          );
          p.stroke(curve([x, cy - b], [x + b * 0.1, cy], [x, cy + b], 14), 5, '#203675');
          for (const s of [-1, 1])
            for (let i = 0; i < 3; i++)
              p.stroke(
                curve(
                  [x + s * b * 0.12, cy + (i - 1) * b * 0.52],
                  [x + s * b * 0.24, cy + (i - 1) * b * 0.52 + s * 5],
                  [x + s * b * (0.36 + 0.05 * i), cy + (i - 1) * b * 0.52 - 10],
                  6
                ),
                4,
                '#203675'
              );
        });
        suitV(p, x, top + 14, cy - bs - Math.max(11, b * 0.11) - 2, Math.max(34, b * 0.29), tp);
        p.inkRing(tp, 14, thickAngle(light));
        sy = top + mx(30, b * 0.2);
        sx = mx(48, Math.max(44, b * 0.52));
      } else {
        const tp = blobPts(x, 590 + ty, {
          a: 62,
          b: 140,
          nTop: 2.4,
          nBot: 3,
          egg: 0.08,
          asym: 0,
          rot: 0,
          noise: 0.004,
          seed: 3,
        });
        p.gradFill(tp, KY, mul(KY, KSH), light);
        p.clip(tp, () =>
          p.stroke(
            [
              [x, 450 + ty],
              [x + 2, 740 + ty],
            ],
            5,
            '#203675'
          )
        );
        suitV(p, x, 474 + ty, 566 + ty, 33, tp);
        p.inkRing(tp, 12, thickAngle(light));
        sy = 500 + ty;
        sx = 48;
      }
      for (let i = 0; i < 3; i++) {
        const bx = b ? x + b * 0.05 * (1 - Math.abs(i - 1)) : x,
          by = b ? cy + (i - 1) * bs : 584 + i * 52 + ty,
          r = b ? Math.max(11, b * 0.11) : 12;
        if (miss.includes(i)) {
          for (const s of [-1, 1])
            p.stroke(
              [
                [bx - s * r * 0.6, by - r * 0.6],
                [bx + s * r * 0.6, by + r * 0.6],
              ],
              6,
              '#fff3d6'
            );
          p.stroke(
            curve([bx, by], [bx + r, by + r * 1.1], [bx + r * 0.6, by + r * 2], 6),
            4,
            '#fff3d6'
          );
        } else btn2D(p, bx, by, r, i * 25);
      }
      p.poly(
        [
          [x - 46, top - 6],
          [x, top + 26],
          [x + 46, top - 6],
          [x + 26, top - 32],
          [x - 26, top - 32],
        ],
        '#ffffff',
        8
      );
      p.poly(
        [
          [x - 14, top + 4],
          [x + 14, top + 4],
          [x + 9, top + 30],
          [x - 9, top + 30],
        ],
        '#2fc0b2',
        7
      );
      POSE[a].forEach((v, i) => {
        const w = POSE[o.a2 || a][i],
          t = o.ak || 0,
          g = v.map((c, n) => c + (w[n] - c) * t),
          sw = (o.sw || 0) * g[0],
          w2 = i ? o.wa || 0 : o.wb || 0;
        kbArm(
          p,
          [x + g[0] * sx, sy],
          [x + g[0] * sx + g[1] + w2 * 0.25, sy + g[2] + sw * 0.4 + w2 * 0.35],
          [x + g[0] * sx + g[3] + w2 * 0.5, sy + g[4] + sw + w2]
        );
      });
      withT(p, x, top - 40, headTilt, 1, 1, () => kbHead(p, x, top - 148, o));
    });
  });
/** hanya kepala + leher + kerah, dipasang di atas perut 3D */
export const kbTop = (p, o = {}) => {
  const x = 500,
    top = 930;
  limb(p, [x, 990], null, [x, top - 60], 34, KSK, 10);
  p.poly(
    [
      [x - 60, top + 8],
      [x, top + 38],
      [x + 60, top + 8],
      [x + 30, top - 32],
      [x - 30, top - 32],
    ],
    '#ffffff',
    8
  );
  p.poly(
    [
      [x - 18, top + 14],
      [x + 18, top + 14],
      [x + 13, top + 48],
      [x - 13, top + 48],
    ],
    '#2fc0b2',
    7
  );
  withT(p, x, top - 40, o.headTilt || 0, 1, 1, () => kbHead(p, x, top - 148, o));
};
export const kbFace = (p, o = {}) =>
  withT(p, 500, 500, 0, 1.75, 1.75, () => kbHead(p, 500, 566, o));

// ---------- pemeran pendukung ----------
const MP = {
  suap: [104, 0, 229, -155],
  cross: [40, 70, -96, 74],
  carry: [44, 96, -36, 118],
  serve: [62, 76, 40, 40],
  high: [70, -40, 50, -190],
  down: [40, 84, 28, 166],
  hold: [46, 78, -44, 128],
  clap: [58, 74, -76, 60],
  up: [104, 10, 92, -128],
  open: [84, 60, 150, -10],
  reach: [70, 70, 150, 30],
  fwd: [40, 90, 96, 96],
  push: [56, 30, 20, -60],
  point: [84, 40, 190, -30],
  hip: [84, 70, 4, 120],
  eye: [96, 40, 20, -96],
};
const cubicPts = (p0, p1, p2, p3, n = 10) => {
  const o = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n,
      s = 1 - t;
    o.push([
      s * s * s * p0[0] + 3 * s * s * t * p1[0] + 3 * s * t * t * p2[0] + t * t * t * p3[0],
      s * s * s * p0[1] + 3 * s * s * t * p1[1] + 3 * s * t * t * p2[1] + t * t * t * p3[1],
    ]);
  }
  return o;
};
const torsoPts = (cx, yTop = 506, w = 204, h = 256, isSide = false) => {
  const hw = w * 0.5,
    sW = isSide ? hw * 0.88 : hw * 0.94,
    wW = isSide ? hw * 0.82 : hw * 0.9,
    hW = isSide ? hw * 0.86 : hw * 0.95,
    sy = h / 178,
    yB = yTop + h,
    yS = yTop + 26 * sy,
    yW = yTop + h * 0.64,
    d1 = 10 * sy,
    d2 = 22 * sy,
    d3 = 62 * sy,
    d4 = 14 * sy,
    d5 = 34 * sy;
  return [
    ...cubicPts(
      [cx, yTop],
      [cx + sW * 0.64, yTop],
      [cx + sW * 0.98, yTop + d1],
      [cx + sW, yS + d2],
      8
    ),
    ...cubicPts(
      [cx + sW, yS + d2],
      [cx + sW * 0.98, yS + d3],
      [cx + wW * 1.02, yW - d4],
      [cx + hW, yW + d5],
      8
    ),
    ...cubicPts([cx + hW, yW + d5], [cx + hW * 0.98, yB - 4], [cx + hW * 0.65, yB], [cx, yB], 8),
    ...cubicPts([cx, yB], [cx - hW * 0.65, yB], [cx - hW * 0.98, yB - 4], [cx - hW, yW + d5], 8),
    ...cubicPts(
      [cx - hW, yW + d5],
      [cx - wW * 1.02, yW - d4],
      [cx - sW * 0.98, yS + d3],
      [cx - sW, yS + d2],
      8
    ),
    ...cubicPts(
      [cx - sW, yS + d2],
      [cx - sW * 0.98, yTop + d1],
      [cx - sW * 0.64, yTop],
      [cx, yTop],
      8
    ),
  ];
};
const torsoVolumeOverlay = (p, cx, yTop, w, h) => {
  const g = p.g,
    ng = g.createRadialGradient(cx, yTop - 4, 14, cx, yTop + 12, w * 0.64);
  ng.addColorStop(0, 'rgba(22,14,24,0.36)');
  ng.addColorStop(0.62, 'rgba(22,14,24,0.14)');
  ng.addColorStop(1, 'rgba(22,14,24,0)');
  g.fillStyle = ng;
  g.fillRect(cx - w * 0.6, yTop, w * 1.2, h * 0.5);
  const bs = g.createLinearGradient(cx - w * 0.54, yTop, cx + w * 0.54, yTop + h);
  bs.addColorStop(0, 'rgba(255,246,224,0.22)');
  bs.addColorStop(0.32, 'rgba(255,246,224,0)');
  bs.addColorStop(0.7, 'rgba(20,14,28,0)');
  bs.addColorStop(1, 'rgba(20,14,28,0.28)');
  g.fillStyle = bs;
  g.fillRect(cx - w * 0.6, yTop, w * 1.2, h);
};
const headVolumeOverlay = (p, cx, cy, rx, ry, rim = 'rgba(255,240,195,0.56)') => {
  const g = p.g,
    sh = g.createRadialGradient(cx - 28, cy - 36, rx * 0.32, cx + 12, cy + 16, rx * 1.16);
  sh.addColorStop(0, 'rgba(255,248,228,0.12)');
  sh.addColorStop(0.56, 'rgba(255,248,228,0)');
  sh.addColorStop(0.84, 'rgba(32,18,20,0.18)');
  sh.addColorStop(1, 'rgba(32,18,20,0.34)');
  g.fillStyle = sh;
  g.fillRect(cx - rx - 6, cy - ry - 6, rx * 2 + 12, ry * 2 + 12);
  g.save();
  g.strokeStyle = rim;
  g.lineWidth = 8;
  g.globalAlpha = 0.52;
  g.beginPath();
  g.ellipse(cx, cy, rx - 11, ry - 11, 0, Math.PI * 0.96, Math.PI * 1.48);
  g.stroke();
  g.restore();
};
const drawTopStyle = (p, x, yTop, w, h, o) => {
  const ts = o.topStyle;
  if (!ts || ts === 'tee') return;
  const g = p.g,
    cl = o.coat || o.cloth || '#5aa9d6',
    ac = o.accent || '#e8b931',
    isSide = Math.abs(o.lat || 0) > 0.3,
    sx = w / 136,
    sy = h / 178,
    X = (v) => x + v * sx,
    Y = (v) => yTop + (v + 346) * sy;
  if (o.back) {
    if (ts === 'shirt' || ts === 'polo') {
      const ch = ts === 'polo' ? 22 * sy : 14 * sy;
      p.poly(rrect(X(-38), Y(-348), X(38), Y(-348) + ch, 7), mix(cl, '#ffffff', 0.18), 7);
      if (ts === 'shirt')
        p.stroke(curve([X(-54), Y(-306)], [x, Y(-294)], [X(54), Y(-306)], 8), 5, INK);
    } else if (ts === 'hoodie')
      p.poly(
        [...cubicPts([X(-50), Y(-346)], [X(-56), Y(-262)], [X(56), Y(-262)], [X(50), Y(-346)], 12)],
        mul(cl, [0.84, 0.84, 0.88]),
        8
      );
    else if (ts === 'jacket') {
      p.stroke(
        [
          [x, Y(-340)],
          [x, Y(-196)],
        ],
        5,
        INK
      );
      p.poly(rrect(X(-60), Y(-196), X(60), Y(-174), 8), ac, 7);
    } else if (ts === 'vest') {
      p.poly(rrect(X(-52), Y(-344), X(52), Y(-172), 26), mul(cl, [0.72, 0.72, 0.78]), 9);
      p.poly(rrect(X(-40), Y(-228), X(40), Y(-212), 6), mul(cl, [0.55, 0.55, 0.62]), 6);
    }
    return;
  }
  if (ts === 'shirt' || ts === 'polo') {
    const cw = isSide ? 28 : 36,
      col = mix(cl, '#ffffff', 0.18);
    p.poly(
      [
        [X(-cw), Y(-346)],
        [X(-8), Y(-314)],
        [X(-2), Y(-342)],
      ],
      col,
      7
    );
    p.poly(
      [
        [X(cw), Y(-346)],
        [X(8), Y(-314)],
        [X(2), Y(-342)],
      ],
      col,
      7
    );
    for (let i = 0; i < (ts === 'polo' ? 2 : 4); i++)
      p.dot(isSide ? X(12) : x, Y(-304 + i * 28), 5, INK);
  } else if (ts === 'hoodie') {
    const dx = isSide ? 12 : 16,
      ox = isSide ? 8 : 0;
    p.stroke(
      [
        [X(-dx + ox), Y(-338)],
        [X(-dx + ox), Y(-284)],
      ],
      5,
      'rgba(255,255,255,0.55)'
    );
    p.stroke(
      [
        [X(dx + ox), Y(-338)],
        [X(dx + ox), Y(-284)],
      ],
      5,
      'rgba(255,255,255,0.55)'
    );
    const pw = isSide ? 58 : 76;
    p.poly(rrect(X(-pw / 2), Y(-238), X(pw / 2), Y(-186), 16), mul(cl, [0.84, 0.84, 0.88]), 7);
  } else if (ts === 'jacket') {
    const jw = isSide ? 28 : 36,
      jx = isSide ? 2 : -jw / 2;
    p.poly(rrect(X(jx), Y(-346), X(jx + jw), Y(-168), 8), '#f8fafc', 7);
    p.stroke(
      [
        [X(jx + jw / 2), Y(-342)],
        [X(jx + jw / 2), Y(-172)],
      ],
      6,
      ac
    );
  } else if (ts === 'vest') {
    const vw = isSide ? 88 : 124,
      nw = isSide ? 18 : 24;
    p.poly(rrect(X(-vw / 2), Y(-344), X(vw / 2), Y(-172), 32), mul(cl, [0.72, 0.72, 0.78]), 9);
    p.poly(
      [
        [X(-nw), Y(-346)],
        [X(nw), Y(-346)],
        [x, Y(-290)],
      ],
      '#f8fafc',
      7
    );
  }
};
const drawShirtPattern = (p, x, yTop, w, h, o) => {
  const pt = o.pattern;
  if (!pt && !o.strap) return;
  const g = p.g,
    isSide = Math.abs(o.lat || 0) > 0.3,
    sx = w / 136,
    sy = h / 178,
    X = (v) => x + v * sx,
    Y = (v) => yTop + (v + 346) * sy;
  if (pt === 'stripes') {
    for (const vx of isSide ? [-24, 0, 24] : [-34, -10, 14, 38])
      p.stroke(
        [
          [X(vx), Y(-334)],
          [X(vx), Y(-182)],
        ],
        7,
        'rgba(255,248,236,0.34)'
      );
  } else if (pt === 'dots') {
    g.fillStyle = 'rgba(255,248,236,0.45)';
    const m = isSide ? 26 : 38;
    for (let r = -312; r <= -196; r += 36)
      for (let c = -m; c <= m; c += 26) {
        g.beginPath();
        g.arc(X(c + (r % 72 ? 6 : 0)), Y(r), 6.5, 0, Math.PI * 2);
        g.fill();
      }
  } else if (pt === 'kawung') {
    g.fillStyle = 'rgba(255,244,214,0.34)';
    g.strokeStyle = 'rgba(255,232,176,0.42)';
    g.lineWidth = 2.4;
    const m = isSide ? 22 : 34;
    for (let r = -312; r <= -196; r += 36)
      for (let c = -m; c <= m; c += 34) {
        const cx = c + ((r / 36) % 2 ? 0 : 8);
        for (const [ox, oy, ang] of [
          [-7, -7, -Math.PI / 4],
          [7, -7, Math.PI / 4],
          [-7, 7, Math.PI / 4],
          [7, 7, -Math.PI / 4],
        ]) {
          g.beginPath();
          g.ellipse(X(cx + ox), Y(r + oy), 8, 4.5, ang, 0, Math.PI * 2);
          g.fill();
          g.stroke();
        }
        g.beginPath();
        g.arc(X(cx), Y(r), 2.5, 0, Math.PI * 2);
        g.fill();
      }
  } else if (pt === 'plaid') {
    g.fillStyle = 'rgba(255,248,236,0.22)';
    const m = isSide ? 36 : 52,
      vxs = isSide ? [-24, 0, 24] : [-40, -14, 12, 38];
    for (const vx of vxs) g.fillRect(X(vx - 4), Y(-338), 8 * sx, 162 * sy);
    for (const vy of [-312, -276, -240, -204]) g.fillRect(X(-m), Y(vy - 4), m * 2 * sx, 8 * sy);
  } else if (pt === 'leaf') {
    const pts = isSide
      ? [
          [-14, -304, -0.5],
          [14, -268, 0.5],
          [-10, -220, -0.4],
        ]
      : [
          [-30, -306, -0.5],
          [14, -292, 0.45],
          [-6, -248, -0.35],
          [32, -234, 0.5],
          [-26, -202, 0.4],
        ];
    for (const [lx, ly, ang] of pts) {
      g.save();
      g.translate(X(lx), Y(ly));
      g.rotate(ang);
      g.fillStyle = 'rgba(255,242,190,0.52)';
      g.beginPath();
      g.ellipse(0, 0, 14, 7, 0, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = 'rgba(92,70,40,0.34)';
      g.lineWidth = 2.5;
      g.beginPath();
      g.moveTo(-11, 0);
      g.lineTo(11, 0);
      g.stroke();
      g.restore();
    }
  }
  if (o.strap)
    p.stroke(
      [
        [X(o.back ? 50 : isSide ? -32 : -50), Y(-336)],
        [X(o.back ? -50 : isSide ? 34 : 52), Y(-176)],
      ],
      isSide ? 16 : 20,
      o.accent || '#e8b931'
    );
};
const drawFootwearKit = (p, u, v, s, o) => {
  const fw = o.footwear || 'shoes',
    sh = o.shoe || (fw === 'sandals' ? '#6b4423' : fw === 'boots' ? '#2c2220' : '#2a2230'),
    sk = o.skin || '#ecbd92',
    dir = s < 0 ? -1 : 1;
  if (fw === 'sandals') {
    p.poly(rrect(u - 32, v - 18, u + 32, v + 2, 9), sh, 8);
    p.poly([...ellPts(u, v - 17, 23, 14, 180, 360), [u + 23, v - 16], [u - 23, v - 16]], sk, 6);
    if (!o.back) p.stroke(curve([u - 20, v - 14], [u, v - 28], [u + 20, v - 14], 8), 6.5, INK);
  } else if (fw === 'boots') {
    p.poly(rrect(u - 28, v - 56, u + 28, v - 8, 10), sh, 9);
    p.poly(rrect(u - 34, v - 24, u + 34, v + 4, 12), sh, 9);
    p.stroke(
      [
        [u - 20, v - 4],
        [u + 20, v - 4],
      ],
      4.5,
      'rgba(255,255,255,0.24)'
    );
  } else {
    p.poly(rrect(u - 35, v - 28, u + 35, v + 4, 14), sh, 9.5);
    p.stroke(
      [
        [u - 22, v - 3],
        [u + 22, v - 3],
      ],
      4.5,
      'rgba(244,238,228,0.7)'
    );
    if (!o.back) {
      p.stroke(
        [
          [u - 13, v - 17],
          [u + 13, v - 17],
        ],
        4.5,
        'rgba(255,250,240,0.55)'
      );
      p.arc(u + dir * 2, v - 12, 16, 10, 200, 340, 3, 'rgba(255,255,255,0.22)');
    }
  }
};
const drawBottomKit = (p, x, o, isRig = false) => {
  const bs = o.bottomStyle,
    pant = o.pant || '#3d4468',
    skin = o.skin || '#ecbd92',
    cr = o.cr || 0,
    jl = isRig ? o.jln : o.step,
    k = o.ljk ?? 1;
  const foot = (u, v, s) =>
    o.footwear ? drawFootwearKit(p, u, v, s, o) : shoe(p, u, v, s, 0, o.shoe);
  if (bs === 'sarung' || bs === 'skirt') {
    const sway = jl !== undefined ? Math.cos(jl) * 8 * k : 0,
      y0 = 720 + cr,
      h = bs === 'sarung' ? 212 : 138;
    for (const s of [-1, 1]) {
      const up =
          jl !== undefined
            ? Math.max(0, Math.sin(jl + (s > 0 ? Math.PI : 0))) * (isRig ? 40 * k : 54)
            : 0,
        u = x + s * 40,
        v = 971 - up;
      if (bs === 'skirt') limb(p, [x + s * 34, 830], null, [u, v - 22], 34, skin, 9);
      foot(u, v, s);
    }
    const w0 = 84,
      w1 = bs === 'skirt' ? 112 : 94,
      q = [
        [x - w0, y0],
        [x + w0, y0],
        [x + w1 + sway, y0 + h],
        [x - w1 + sway, y0 + h],
      ];
    p.gradFill(q, pant, mul(pant, [0.68, 0.68, 0.78]), o.light || DEF_LIGHT);
    p.poly([...q, q[0]], null, 11);
    if (bs === 'sarung') {
      for (const vx of [-44, 0, 44])
        p.stroke(
          [
            [x + vx, y0 + 6],
            [x + vx + sway * 0.65, y0 + h - 6],
          ],
          5,
          'rgba(255,248,236,0.28)'
        );
      for (const vy of [y0 + 60, y0 + 120, y0 + 175])
        p.stroke(
          [
            [x - 86 + sway * 0.25, vy],
            [x + 86 + sway * 0.25, vy],
          ],
          5,
          'rgba(255,248,236,0.28)'
        );
    }
    return;
  }
  for (const s of [-1, 1]) {
    if (o.sit) {
      limb(p, [x + s * 50, 770], null, [x + s * 56, 832], 44, pant, 10);
      limb(p, [x + s * 56, 830], null, [x + s * 62, 892], 34, skin, 9);
      foot(x + s * 62, 914, s);
      continue;
    }
    const up =
      jl !== undefined
        ? Math.max(0, Math.sin(jl + (s > 0 ? Math.PI : 0))) * (isRig ? 40 * k : 54)
        : 0;
    const hip = isRig ? keKanvas(o, 'pinggul', [x + s * 34, 744]) : [x + s * 34, 740 + cr];
    const ank = [x + s * 40, 950 - up],
      mid = [(hip[0] + ank[0]) * 0.5 + s * 4, (hip[1] + ank[1]) * 0.5 - up * 0.35];
    limb(p, hip, null, mid, 44, pant, 10);
    limb(p, mid, null, ank, 34, skin, 9);
    foot(ank[0], 971 - up, s);
  }
};
const drawShoulderTowelKit = (p, x, yTop, w, h, o) => {
  if (!o.towel) return;
  const tw = o.towel,
    sx = w / 136,
    sy = h / 178,
    f = o.back ? -1 : 1,
    X = (v) => x + v * f * sx,
    Y = (v) => yTop + (v + 346) * sy,
    botY = o.back ? -282 : -268;
  const q = [
    [X(-18), Y(-347)],
    ...curve([X(-18), Y(-347)], [X(-34), Y(-352)], [X(-50), Y(-333)], 6),
    ...curve([X(-50), Y(-333)], [X(-54), Y(-305)], [X(-48), Y(botY)], 6),
    ...curve([X(-48), Y(botY)], [X(-34), Y(botY + 7)], [X(-20), Y(botY)], 6),
    ...curve([X(-20), Y(botY)], [X(-15), Y(-306)], [X(-18), Y(-347)], 6),
  ];
  p.gradFill(q, tw, mul(tw, [0.72, 0.72, 0.78]), o.light || DEF_LIGHT);
  p.poly([...q, q[0]], null, 7);
  const dc = mul(tw, [0.7, 0.7, 0.75]);
  p.stroke(curve([X(-34), Y(-344)], [X(-36), Y(-310)], [X(-33), Y(botY - 2)], 8), 3.5, dc);
  for (const vy of [botY - 12, botY - 22])
    p.stroke(curve([X(-44), Y(vy)], [X(-34), Y(vy + 4)], [X(-24), Y(vy)], 6), 4.5, dc);
};
const drawBodyAccessoriesKit = (p, x, yTop, w, h, o) => {
  const acc = o.accessories;
  if (!Array.isArray(acc) || !acc.length) return;
  const sx = w / 136,
    sy = h / 178,
    X = (v) => x + v * sx,
    Y = (v) => yTop + (v + 346) * sy,
    ac = o.accent || '#e8b931';
  if (acc.includes('scarf')) {
    const ac = o.scarfColor || o.accent || '#e8b931',
      d = mul(ac, [0.72, 0.72, 0.78]),
      kl = mix(ac, '#ffffff', 0.3);
    if (!o.back) {
      const tail = [
        [X(14), Y(-326)],
        [X(38), Y(-328)],
        [X(46), Y(-254)],
        [X(16), Y(-256)],
      ];
      p.gradFill(tail, ac, d, o.light || DEF_LIGHT);
      p.poly([...tail, tail[0]], null, 7);
      p.stroke(
        [
          [X(24), Y(-256)],
          [X(26), Y(-244)],
        ],
        4.5,
        d
      );
      p.stroke(
        [
          [X(38), Y(-256)],
          [X(40), Y(-244)],
        ],
        4.5,
        d
      );
    }
    const ring = [
      [X(-58), Y(-356)],
      ...curve([X(-58), Y(-356)], [x, Y(-338)], [X(58), Y(-356)], 8),
      ...curve([X(58), Y(-356)], [X(65), Y(-338)], [X(60), Y(-322)], 6),
      ...curve([X(60), Y(-322)], [x, Y(-302)], [X(-60), Y(-322)], 8),
      ...curve([X(-60), Y(-322)], [X(-65), Y(-338)], [X(-58), Y(-356)], 6),
    ];
    p.gradFill(ring, ac, d, o.light || DEF_LIGHT);
    p.poly([...ring, ring[0]], null, 8);
    p.stroke(curve([X(-50), Y(-336)], [x, Y(-318)], [X(50), Y(-336)], 8), 4, d);
    p.stroke(curve([X(-44), Y(-349)], [x, Y(-336)], [X(42), Y(-349)], 8), 3.5, kl);
    if (!o.back) p.ell(X(26), Y(-328), 21, 16, ac, 7);
  }
  if (o.back) return;
  if (acc.includes('idCard')) {
    p.stroke(curve([X(-28), Y(-346)], [X(-18), Y(-304)], [x, Y(-280)], 8), 7, ac);
    p.stroke(curve([X(28), Y(-346)], [X(18), Y(-304)], [x, Y(-280)], 8), 7, ac);
    p.poly(rrect(X(-8), Y(-285), X(8), Y(-274), 3), '#94a3b8', 4);
    p.poly(rrect(X(-22), Y(-276), X(22), Y(-222), 7), '#f8fafc', 6);
    p.poly(rrect(X(-14), Y(-264), X(14), Y(-252), 2), ac, 0);
    p.poly(rrect(X(-14), Y(-244), X(14), Y(-236), 2), '#cbd5e1', 0);
    p.poly(rrect(X(-14), Y(-232), X(6), Y(-226), 2), '#cbd5e1', 0);
  }
  if (acc.includes('necklace')) {
    p.arc(x, Y(-360), 46, 36, 25, 155, 9, INK);
    p.arc(x, Y(-360), 46, 36, 25, 155, 5, ac);
    p.ell(x, Y(-324), 11, 11, ac, 5);
    p.dot(x - 3, Y(-327), 3, 'rgba(255,255,255,0.7)');
  }
};
/** o: cloth, pant, skin, hat(hair|cap|bun|hijab|bald), hair, cap, apron, coat, tie, specs, beard, btn, belly, back, sit, L, R */
export const man = (p, o0 = {}) => {
  const o = gayaTokoh({ ...o0, skin: o0.skin ?? '#ecbd92' }); // rambut, telinga, dan topi membaca o.skin langsung
  const {
      cloth = '#5aa9d6',
      pant = '#3d4468',
      skin,
      hat = 'hair',
      hair = '#33253a',
      expr = 'smile',
      facing = 0,
      look = 0,
      blink = 0,
      light = DEF_LIGHT,
      L = 'down',
      R = 'down',
      lean = 0,
      headTilt = 0,
      belly = 0,
      seed = 3,
      back = false,
    } = o,
    x = 500,
    th = thickAngle(light),
    sl = o.coat || cloth,
    late = [];
  const kakiD = o.sit && o.mid && HOOK[o.mid].duduk;
  if (!o.tk && !kakiD)
    if (['shorts', 'sarung', 'skirt'].includes(o.bottomStyle) && !o.mid)
      drawBottomKit(p, x, o, false);
    else
      for (const s of [-1, 1])
        if (o.sit) {
          limb(p, [x + s * 50, 770], null, [x + s * 62, 890], 40, pant, 10);
          o.footwear ? drawFootwearKit(p, x + s * 62, 914, s, o) : shoe(p, x + s * 62, 914, s);
        } else if (o.melayang !== undefined) {
          const w = o.melayang,
            kn = [x + s * 44 + w * 30 + (s > 0 ? 16 : -4), 838],
            ft = [
              x + s * 36 + w * 86 + (s > 0 ? -4 : 26),
              s > 0 ? 926 - Math.abs(w) * 30 : 944 - Math.abs(w) * 8,
            ];
          limb(p, [x + s * 34, 736], kn, ft, 42, pant, 10);
          shoe(p, ft[0] + 4, ft[1] + 20, 1, 34 + w * 26, o.shoe);
        } else {
          const cr = o.cr || 0,
            up =
              o.step === undefined ? 0 : Math.max(0, Math.sin(o.step + (s > 0 ? Math.PI : 0))) * 54;
          limb(
            p,
            [x + s * 34, 740 + cr],
            up || cr > 0.5
              ? [x + s * (38 + Math.sqrt(cr) * 3 + up * 0.15), 850 + cr * 0.5 - up * 0.6]
              : null,
            [x + s * 40, 950 - up],
            42,
            pant,
            10
          );
          if (o.mid !== 'panjangKets')
            o.footwear
              ? drawFootwearKit(p, x + s * 40, 971 - up, s, o)
              : shoe(p, x + s * 40, 971 - up, s, 0, o.shoe);
        }
  if (kakiD) kakiD(p, x, o);
  else if (o.mid) HOOK[o.mid](p, x, o);
  withT(
    p,
    x,
    760,
    lean,
    1 + (o.cr || 0) * 0.0009,
    1 - (o.cr || 0) * 0.0007,
    () => {
      const by = belly ? 700 : 634,
        tw = belly ? belly * 2 : 204,
        th_ = belly ? belly * 1.88 : 256,
        ty_ = belly ? by - th_ * 0.5 : 506,
        tp = belly ? ellPts(x, by, belly, belly * 0.94, 0, 360, 0, 80) : torsoPts(x, 506, 204, 256);
      const sx = belly ? belly * 0.66 : 82,
        sy = belly ? by - belly * 0.62 : 566;
      for (const [s, k] of o.kepala
        ? []
        : [
            [-1, L],
            [1, R],
          ]) {
        let dpn = false;
        const mp_ = (z) => (Array.isArray(z) ? z : MP[z]),
          m = mp_(k)
            .slice(0, 4)
            .map(
              (c, n) => c + (mp_((s < 0 ? o.L2 : o.R2) || k)[n] - c) * ((s < 0 ? o.lk : o.rk) || 0)
            );
        if (k === 'clap') {
          m[2] += 44 * (o.ck || 0);
          m[0] += 10 * (o.ck || 0);
        }
        m[3] += (o.sw || 0) * s + (s > 0 ? o.wa || 0 : o.wb || 0);
        m[2] += (s > 0 ? o.wa || 0 : o.wb || 0) * 0.4;
        m[1] += (o.sw || 0) * s * 0.4;
        const arm = () => {
          const H = [x + s * (sx + m[2]), sy + m[3]];
          const pdk_ = o.lengan === 'pendek',
            SKH = [[x + s * sx, sy], [x + s * (sx + m[0]), sy + m[1]], H];
          if (dpn) lenganDepan(p, ...SKH, sl, skin, s, pdk_, pdk_ ? null : LENGAN[o.bx]);
          else if (pdk_) lenganPendek(p, curve(...SKH, 24), sl, skin);
          else limb(p, ...SKH, 34, sl, 9);
          if (!dpn && !pdk_ && LENGAN[o.bx])
            LENGAN[o.bx](p, curve([x + s * sx, sy], [x + s * (sx + m[0]), sy + m[1]], H, 24));
          if (o.phone && s > 0) {
            p.poly(rrect(H[0] - 25, H[1] - 74, H[0] + 25, H[1] + 6, 8), '#2b2440', 8);
            if (back) p.poly(rrect(H[0] - 17, H[1] - 66, H[0] + 17, H[1] - 6, 4), '#bfeaff', 0);
            else p.ell(H[0] - 9, H[1] - 58, 6, 6, '#8fa3c4', 0);
          }
          const it = s > 0 ? o.hr : o.hl;
          if (it) HOOK[it](p, H[0], H[1], s, o);
          hand(p, H[0], H[1], o.glove || skin, 20);
          if (k === 'point')
            p.stroke(
              [
                [H[0], H[1]],
                [H[0] + s * 34, H[1] - 8],
              ],
              11,
              INK
            );
        };
        if (
          k[4] ||
          k === 'corong' ||
          k === 'suapS' ||
          (o.late && s > 0) ||
          k === 'gantung' ||
          k === 'clap' ||
          k === 'hold' ||
          k === 'fwd' ||
          k === 'push' ||
          belly
        )
          late.push(() => {
            dpn = true;
            arm();
          });
        else arm();
      }
      if (hat === 'hijab')
        p.poly(
          blobPts(x, 560, {
            a: 118,
            b: 74,
            nTop: 2.2,
            nBot: 2,
            egg: 0,
            asym: 0,
            rot: 0,
            noise: 0.006,
            seed: 5,
          }),
          null,
          0
        );
      if (!o.kepala)
        if (belly) {
          p.shadedFill(tp, sl, mul(sl, [0.6, 0.62, 0.74]), light, belly, 0.4, 0.98, 1.38);
          p.clip(tp, () =>
            p.ell(
              x - belly * 0.42,
              by - belly * 0.5,
              belly * 0.2,
              belly * 0.12,
              'rgba(255,255,255,.35)',
              0,
              0,
              360,
              -28
            )
          );
        } else p.gradFill(tp, sl, mul(sl, [0.62, 0.62, 0.74]), light);
      if (!o.kepala)
        p.clip(tp, () => {
          if (o.bx) HOOK[o.bx](p, x, o);
          drawTopStyle(p, x, ty_, tw, th_, o);
          drawShirtPattern(p, x, ty_, tw, th_, o);
          if (!back) {
            if (o.coat) {
              const w = belly ? belly * 0.34 : 34;
              p.poly(
                [
                  [x - w, 440],
                  [x + w, 440],
                  [x + (belly ? w : 12), 900],
                  [x - (belly ? w : 12), 900],
                ],
                cloth,
                7
              );
            }
            if (o.apron) {
              p.poly(
                [
                  [x - 54, 520],
                  [x + 54, 520],
                  [x + 78, 800],
                  [x - 78, 800],
                ],
                o.apron,
                7
              );
              p.poly(rrect(x - 40, 650, x + 40, 706, 8), mul(o.apron, [0.9, 0.88, 0.84]), 5);
            }
          }
          torsoVolumeOverlay(p, x, ty_, tw, th_);
        });
      if (!o.kepala) p.inkRing(tp, 12, th);
      if (!back && (o.tie || o.coat)) {
        const ny = belly ? by - belly * 0.9 : 510;
        if (o.tie)
          p.poly(
            [
              [x - 11, ny + 10],
              [x + 11, ny + 10],
              [x + 20, ny + 108],
              [x, ny + 134],
              [x - 20, ny + 108],
            ],
            o.tie,
            7
          );
        for (const s of [-1, 1])
          p.poly(
            [
              [x, ny + 12],
              [x + s * 56, ny - 12],
              [x + s * 48, ny + 34],
            ],
            '#ffffff',
            7
          );
      }
      if (!o.kepala) {
        drawShoulderTowelKit(p, x, ty_, tw, th_, o);
        drawBodyAccessoriesKit(p, x, ty_, tw, th_, o);
      }
      if (belly) {
        btn2D(p, x, by + belly * 0.3, 20, 20);
      }
      if (o.steth) {
        p.stroke(curve([x - 40, 512], [x - 60, 640], [x + 10, 650], 10), 12);
        p.stroke(curve([x + 40, 512], [x + 66, 620], [x + 150, 610], 10), 12);
      }
      const ny = belly ? by - belly * 0.94 : 520;
      withT(p, x, ny, headTilt, 1, 1, () => {
        const hc = ny - 106,
          H = headBlob(seed, 118, facing),
          hp = blobPts(x, hc, H);
        if (hat === 'hijab') {
          const hb = blobPts(x, hc + 6, { ...H, a: 138, b: 136 }),
            dr = blobPts(x, hc + 120, {
              a: 124,
              b: 66,
              nTop: 2,
              nBot: 2.4,
              egg: 0.08,
              asym: 0,
              rot: 0,
              noise: 0.01,
              seed: 6,
            });
          p.gradFill(dr, o.scarf, mul(o.scarf, [0.7, 0.64, 0.78]), light);
          p.inkRing(dr, 11, th);
          p.shadedFill(hb, o.scarf, mul(o.scarf, [0.7, 0.64, 0.78]), light, 138);
          p.inkRing(hb, 13, th);
          if (!back) {
            const fp = blobPts(x + facing * 12, hc + 10, { ...H, a: 98, b: 96 });
            p.shadedFill(fp, skin, mul(skin, [0.88, 0.72, 0.74]), light, 98);
            p.poly(fp, null, 8);
            const lp = mul(o.scarf, [0.7, 0.62, 0.74]),
              kl = mix(o.scarf, '#ffffff', 0.32),
              X = x + facing * 6,
              y = hc + 8;
            p.clip(hb, () => {
              p.arc(X, y, 119, 117, 188, 262, 5, kl);
              p.arc(X + 3, y, 122, 120, 288, 372, 5, lp);
              p.arc(X, y, 113, 113, 288, 340, 4, lp);
              p.arc(X - 2, y, 121, 119, 104, 168, 5, lp);
            });
            p.clip(dr, () => {
              p.stroke(
                curve([X - 112, hc + 104], [X - 40, hc + 186], [X + 118, hc + 128], 14),
                5,
                lp
              );
              p.stroke(
                curve([X - 60, hc + 128], [X + 10, hc + 168], [X + 112, hc + 104], 14),
                5,
                lp
              );
              p.stroke(
                curve([X - 98, hc + 116], [X - 44, hc + 166], [X + 20, hc + 170], 12),
                4,
                kl
              );
            });
          } else
            p.stroke(
              curve([x - 60, hc + 60], [x, hc + 96], [x + 60, hc + 58], 8),
              5,
              mul(o.scarf, [0.6, 0.55, 0.7])
            );
        } else {
          if (hat === 'bun') {
            p.ell(x + 8, hc - 138, 46, 42, hair, 11);
          }
          if (o.h0) HOOK[o.h0](p, x, hc, o);
          if (o.kuping !== 0)
            for (const s of [-1, 1]) {
              p.ell(x + s * 116, hc + 14, 17, 24, skin, 9);
              if (!back)
                p.arc(
                  x + s * 118,
                  hc + 15,
                  8,
                  13,
                  s > 0 ? 200 : -60,
                  s > 0 ? 400 : 140,
                  4,
                  mul(skin, [0.74, 0.6, 0.58])
                );
            }
          const c =
            back && hat !== 'bald' && hat !== 'none' ? (hat === 'cap' ? o.cap : hair) : skin;
          p.shadedFill(hp, c, mul(c, [0.84, 0.7, 0.76]), light, 118);
          if (!back) p.clip(hp, () => headVolumeOverlay(p, x, hc, 118, 118));
          p.inkRing(hp, 13, th);
          if (back) {
            if (hat === 'cap') {
              const q = hp.filter(([, y]) => y > hc + 34);
              p.clip(hp, () => {
                p.poly(
                  [
                    [x - 140, hc + 40],
                    [x + 140, hc + 40],
                    [x + 140, hc + 160],
                    [x - 140, hc + 160],
                  ],
                  hair,
                  8
                );
              });
              p.poly(hp, null, 11);
            } else if (hat !== 'none')
              p.stroke(
                curve([x - 56, hc - 60], [x - 20, hc - 92], [x + 20, hc - 88], 7),
                7,
                hat === 'bald' ? 'rgba(255,255,255,.5)' : '#7b6a86'
              );
          } else if (hat === 'hair' || hat === 'bun')
            hatOn(
              p,
              { hat: 'hair', hair, jacket: cloth },
              hp,
              H,
              x,
              hc,
              light,
              seed,
              facing,
              false
            );
          else if (hat === 'cap')
            hatOn(
              p,
              { hat: 'cap', cap: o.cap, jacket: cloth },
              hp,
              H,
              x,
              hc,
              light,
              seed,
              facing,
              false
            );
          if (hat === 'bald') botakG(p, x, hc, o);
        }
        if (back) {
          if (o.hb) HOOK[o.hb](p, x, hc, o);
          return;
        }
        if (o.f0 && !HOOK[o.f0].atas) HOOK[o.f0](p, x + facing * 14, hc, o);
        if (o.beard) {
          const bd = blobPts(x + facing * 10, hc + 104, {
            a: 74,
            b: 62,
            nTop: 2.4,
            nBot: 1.7,
            egg: -0.3,
            asym: 0,
            rot: 0,
            noise: 0.02,
            seed: 7,
          });
          p.shadedFill(bd, o.beard, mul(o.beard, [0.84, 0.86, 0.94]), light, 80);
          p.poly(bd, null, 9);
        }
        const nd = o.nd || 0;
        if (o.open !== undefined)
          mouthO(
            p,
            x + facing * 14,
            nd + hc + (hat === 'hijab' ? 54 : 62),
            30 * (1 + (o.mw || 0)),
            10 + 32 * o.open * (1 - 0.5 * (o.mw || 0)),
            o.open
          );
        faceFront(
          p,
          x,
          nd + hc + (hat === 'hijab' ? 20 : 27),
          hat === 'hijab' ? 190 : 206,
          o.open !== undefined ? expr + '_' : expr,
          facing,
          look,
          blink,
          false,
          skin,
          o.beard || o.stache
        );
        if ((o.expr || '').startsWith('nangis'))
          airMata(p, x, hc + (hat === 'hijab' ? -4 : /^topi/.test(o.h1 || '') ? 8 : 0), o);
        if (o.h1) HOOK[o.h1](p, x, hc, o);
        else if (hat === 'none' && o.kuping !== 0) for (const e of [-1, 1]) telinga(p, x, hc, e, o);
        if (o.f0 && HOOK[o.f0].atas)
          HOOK[o.f0](p, x + (HOOK[o.f0].atas > 1 ? facing * 14 : 0), hc, o);
        if (o.specs) {
          for (const s of [-1, 1]) {
            p.arc(x + facing * 14.4 + s * 27, hc + 24, 25, 25, 0, 360, 7);
            p.arc(x + facing * 14.4 + s * 27, hc + 24, 18, 18, 205, 260, 5, '#ffffff');
          }
          p.stroke(
            [
              [x + facing * 14.4 - 4, hc + 22],
              [x + facing * 14.4 + 4, hc + 22],
            ],
            7
          );
        }
        if (o.btn) {
          btn2D(p, x + 6, hc - 66, 40, 18);
          for (const [a, r0, r1] of [
            [-150, 62, 92],
            [-90, 62, 100],
            [-30, 62, 92],
          ])
            p.stroke(
              [
                [x + 6 + r0 * Math.cos(R2(a)), hc - 66 + r0 * Math.sin(R2(a))],
                [x + 6 + r1 * Math.cos(R2(a)), hc - 66 + r1 * Math.sin(R2(a))],
              ],
              9,
              '#ffe27a'
            );
        }
        if (o.sweat)
          p.poly([[x + 104, hc - 50], ...ellPts(x + 104, hc - 24, 10, 13, -20, 200)], '#9fdcff', 5);
      });
      if (o.pdk) pundakB(p, x, o);
      late.forEach((f) => f());
    },
    0,
    o.sit ? 0 : o.cr || 0
  );
};
export const bill2D = (p, x, y, s, rot) =>
  withT(p, x, y, rot, s, s, () => {
    p.poly(rrect(x - 90, y - 44, x + 90, y + 44, 8), '#7fcf86', 9);
    p.stroke(rrect(x - 74, y - 30, x + 74, y + 30, 4).concat([[x + 74, y - 30]]), 4, '#3f8f57');
    p.ell(x, y, 25, 25, '#d9f5cf', 6);
    p.g.font = '40px Lilita';
    p.g.textAlign = 'center';
    p.g.textBaseline = 'middle';
    p.g.fillStyle = '#2f7a48';
    p.g.fillText('$', x, y + 2);
  });
export const goat = (p, o = {}) => {
  const W_ = '#fff6e6',
    light = DEF_LIGHT,
    sh = [0.84, 0.76, 0.84],
    hx = 690,
    hy = 430;
  for (const lx of [300, 380, 540, 610]) {
    limb(p, [lx, 740], null, [lx, 940], 36, lx % 3 ? W_ : '#efe2cf', 10);
    p.poly(rrect(lx - 24, 936, lx + 24, 975, 8), '#5c4a52', 8);
  }
  withT(p, 290, 620, 16 * (o.tl || 0), 1, 1, () =>
    p.poly(
      [
        ...curve([270, 640], [190, 600], [186, 520], 7),
        ...curve([186, 520], [250, 540], [300, 600], 7),
      ],
      W_,
      10
    )
  );
  const bd = blobPts(450, 670, {
    a: 205,
    b: 118,
    nTop: 2.3,
    nBot: 2.2,
    egg: 0,
    asym: 0,
    rot: -0.05,
    noise: 0.012,
    seed: 4,
  });
  p.gradFill(bd, W_, mul(W_, sh), light);
  p.inkRing(bd, 13, thickAngle(light));
  p.clip(bd, () => {
    for (const [a, b] of [
      [360, 640],
      [430, 700],
      [500, 630],
      [330, 710],
    ])
      p.arc(a, b, 26, 14, 20, 160, 5, '#d9c8b4');
  });
  p.poly(
    [
      [570, 630],
      [630, 680],
      [652, 660],
      [732, 530],
      [650, 480],
    ],
    W_,
    0
  );
  p.stroke(
    [
      [596, 588],
      [648, 500],
    ],
    12
  );
  p.stroke(
    [
      [650, 664],
      [728, 545],
    ],
    12
  );
  withT(p, 640, 560, o.hd || 0, 1, 1, () => {
    for (const [s, c] of [
      [-1, 0],
      [1, 0],
    ]) {
      const h = curve(
        [hx + s * 34, hy - 84],
        [hx + s * 40, hy - 190],
        [hx - 40 + s * 46, hy - 250],
        12
      );
      p.stroke(h, 42);
      p.stroke(h, 24, '#c79a63');
      p.stroke(h.slice(2, 9), 5, '#e9c795');
    }
    for (const s of [-1, 1]) {
      const e = ellPts(hx + s * 124, hy - 14, 62, 27, 0, 360, s * 22 + 14 * (o.er || 0));
      p.poly(e, W_, 10);
      p.ell(hx + s * 124, hy - 12, 38, 13, '#f3b9a6', 0, 0, 360, s * 22);
    }
    const h = blobPts(hx, hy, {
      a: 82,
      b: 118,
      nTop: 2.2,
      nBot: 2,
      egg: -0.2,
      asym: 0,
      rot: 0,
      noise: 0.004,
      seed: 2,
    });
    p.shadedFill(h, W_, mul(W_, sh), light, 118);
    p.inkRing(h, 13, thickAngle(light));
    p.poly(
      [
        [hx - 22, hy + 112],
        [hx + 2, hy + 190],
        [hx + 26, hy + 110],
      ],
      '#e6d6c0',
      9
    );
    p.poly(
      blobPts(hx, hy - 104, {
        a: 40,
        b: 26,
        nTop: 2,
        nBot: 2,
        egg: 0,
        asym: 0,
        rot: 0,
        noise: 0.08,
        seed: 9,
      }),
      '#efe2cf',
      9
    );
    for (const s of [-1, 1]) {
      p.ell(hx + s * 38, hy - 20, 23, 25, '#ffe07a', 8);
      p.stroke(
        [
          [hx + s * 38 - 10, hy - 18],
          [hx + s * 38 + 10, hy - 18],
        ],
        9
      );
      p.poly(
        [
          ...ellPts(hx + s * 38, hy - 22, 26, 27, 180, 360),
          [hx + s * 38 + 26, hy - 26],
          [hx + s * 38 - 26, hy - 26],
        ],
        '#efe2cf',
        7
      );
    }
    p.ell(hx - 14, hy + 56, 6, 4, INK, 0);
    p.ell(hx + 14, hy + 56, 6, 4, INK, 0);
    p.stroke(curve([hx - 24, hy + 80], [hx, hy + 92], [hx + 30, hy + 78], 8), 9);
    if (o.bill !== false) bill2D(p, hx + 96, hy + 92 + 5 * (o.ch || 0), 0.95, 16 + 9 * (o.ch || 0));
  });
};
export const cat = (p, o = {}) => {
  const tw = 60 * (o.tl || 0);
  const c = '#4a4058';
  p.stroke(curve([600, 930], [760 + tw * 0.3, 900], [720 + tw, 740], 12), 62);
  p.stroke(curve([600, 930], [760 + tw * 0.3, 900], [720 + tw, 740], 12), 42, c);
  const b = blobPts(500, 830, {
    a: 120,
    b: 145,
    nTop: 2,
    nBot: 3,
    egg: 0.2,
    asym: 0,
    rot: 0,
    noise: 0.004,
    seed: 3,
  });
  p.shadedFill(b, c, mul(c, [0.6, 0.6, 0.7]), DEF_LIGHT, 140);
  p.poly(b, null, 13);
  for (const s of [-1, 1])
    p.poly(
      [
        [500 + s * 100, 600],
        [500 + s * 112, 440],
        [500 + s * 20, 520],
      ],
      c,
      13
    );
  const h = headBlob(3, 118, 0),
    hp = blobPts(500, 600, h);
  p.shadedFill(hp, c, mul(c, [0.6, 0.6, 0.7]), DEF_LIGHT, 118);
  p.poly(hp, null, 13);
  for (const s of [-1, 1]) {
    p.ell(500 + s * 46, 596, 30, 34, '#ffe45c', 8);
    p.ell(500 + s * 46, 584, 9, 24, INK, 0);
    for (const d of [-8, 14])
      p.stroke(
        [
          [500 + s * 60, 650 + d * 0.4],
          [500 + s * 140, 640 + d],
        ],
        5,
        '#d9cfe6'
      );
  }
  p.poly(
    [
      [488, 636],
      [512, 636],
      [500, 650],
    ],
    '#f08aa0',
    5
  );
};
/** bulan lama: wajah pejabat mengantuk dari kawah dan debu */
export const moon = (p, o = {}) => {
  const { face = 0, lx = 0, open = 0, btns = 1, lid = 0.45 } = o,
    C = '#f6e6b2',
    D = '#caa968',
    R_ = 440,
    c = 500,
    ls = R2(-140);
  const tp = ellPts(c, c, R_, R_, 0, 360, 0, 120);
  p.shadedFill(tp, C, '#c79f63', ls, R_, 0.36, 0.95, 1.42);
  p.clip(tp, () => {
    for (const [a, b, r] of [
      [-0.62, 0.36, 70],
      [0.6, -0.5, 78],
      [-0.5, -0.66, 48],
      [0.72, 0.3, 54],
      [0.12, -0.84, 40],
      [-0.84, -0.1, 34],
      [0.44, 0.74, 44],
    ]) {
      p.ell(c + a * R_, c + b * R_, r, r * 0.8, '#e0c485', 0);
      p.arc(c + a * R_, c + b * R_, r, r * 0.8, 150, 330, 9, '#b38d50');
      p.arc(c + a * R_, c + b * R_, r, r * 0.8, 340, 500, 7, '#fff6d4');
    }
    for (let i = 0; i < 46; i++)
      p.dot(
        c + (rnd(3, i) - 0.5) * 860,
        c + (rnd(6, i) - 0.5) * 860,
        3 + rnd(9, i) * 5,
        'rgba(170,132,74,.45)'
      );
  });
  p.inkRing(tp, 20, thickAngle(ls));
  if (face) {
    const y = c - 70;
    for (const s of [-1, 1]) {
      const ex = c + s * 132,
        e = ellPts(ex, y, 78, 64);
      p.arc(ex, y + 40, 82, 60, 25, 155, 9, '#a9834a');
      p.arc(ex, y + 62, 70, 50, 35, 145, 7, '#a9834a');
      p.poly(e, '#fffdf2', 0);
      p.clip(e, () => {
        p.dot(ex + lx * 34, y + 10, 26);
        p.dot(ex + lx * 34 - 9, y + 2, 8, '#fff');
        p.poly(
          [
            [ex - 90, y - 90],
            [ex + 90, y - 90],
            [ex + 90, y - 66 + 132 * lid],
            [ex - 90, y - 66 + 132 * lid],
          ],
          '#e3c98c',
          0
        );
      });
      p.poly(e, null, 13);
      const ly = y - 66 + 132 * lid;
      p.stroke(
        [
          [ex - 78, ly],
          [ex + 78, ly],
        ],
        13
      );
      const br = curve(
        [ex - s * 74, y - 84 + (open ? 14 : 0)],
        [ex, y - 128],
        [ex + s * 92, y - 86],
        10
      );
      p.stroke(br, 50);
      p.stroke(br, 30, '#fffaf0');
    }
    p.poly(
      [
        ...curve([c - 26, y + 4], [c - 56, y + 96], [c - 40, y + 132], 8),
        ...curve([c - 26, y + 150], [c + 16, y + 158], [c + 44, y + 130], 8),
        ...curve([c + 50, y + 96], [c + 34, y + 60], [c + 20, y + 4], 8),
      ],
      '#ecd08f',
      12
    );
    if (open) {
      const m = blobPts(c + 4, y + 240 + 26 * open, {
        a: 80,
        b: 16 + 44 * open,
        nTop: 2.4,
        nBot: 2,
        egg: 0,
        asym: 0,
        rot: 0,
        noise: 0,
        seed: 1,
      });
      p.poly(m, '#5a1e28', 12);
      p.clip(m, () => {
        p.poly(rrect(c - 40, y + 200, c - 4, y + 246, 6), '#fffdf0', 7);
        p.ell(c + 8, y + 316, 50, 26, '#e86e78', 0);
      });
    } else p.stroke(curve([c - 60, y + 262], [c, y + 238], [c + 62, y + 262], 10), 13);
    for (const s of [-1, 1])
      p.poly(
        [
          [c, y + 176],
          ...curve([c + s * 6, y + 168], [c + s * 90, y + 150], [c + s * 172, y + 214], 10),
          ...curve([c + s * 166, y + 222], [c + s * 80, y + 236], [c, y + 206], 10),
        ],
        '#fffaf0',
        11
      );
  }
  if (btns) {
    btn2D(p, c, c + (face ? 292 : 190), 44, 12);
    btn2D(p, c, c + 388, 36, -20);
  }
};
export const xray = (p) => {
  const g = p.g,
    B = '#0d4d68';
  g.fillStyle = B;
  g.fillRect(0, 0, 1000, 1000);
  const gr = g.createRadialGradient(500, 600, 60, 500, 600, 520);
  gr.addColorStop(0, '#3aa9c9');
  gr.addColorStop(1, B);
  g.fillStyle = gr;
  g.fillRect(0, 0, 1000, 1000);
  p.ell(500, 620, 330, 330, 'rgba(150,230,250,.28)', 0);
  const W_ = '#dcfaff';
  p.arc(500, 620, 330, 330, 0, 360, 10, W_);
  p.stroke(
    [
      [500, 300],
      [500, 160],
    ],
    26,
    W_
  );
  for (let i = 0; i < 4; i++)
    for (const s of [-1, 1])
      p.stroke(
        curve(
          [500, 340 + i * 44],
          [500 + s * 130, 318 + i * 44],
          [500 + s * (190 + i * 18), 390 + i * 44],
          10
        ),
        15,
        W_
      );
  p.poly(
    blobPts(500, 92, {
      a: 62,
      b: 78,
      nTop: 2,
      nBot: 2.2,
      egg: -0.1,
      asym: 0,
      rot: 0,
      noise: 0,
      seed: 1,
    }),
    W_,
    0
  );
  for (const s of [-1, 1]) p.ell(500 + s * 24, 88, 15, 19, B, 0);
  p.stroke(
    [
      [478, 138],
      [522, 138],
    ],
    6,
    B
  );
  for (const s of [-1, 1])
    p.stroke(
      [
        [500 + s * 80, 930],
        [500 + s * 84, 1000],
      ],
      24,
      W_
    );
  p.stroke(
    [
      [330, 890],
      [330, 500],
    ],
    30,
    W_
  );
  for (const [y, w] of [
    [540, 110],
    [600, 84],
  ])
    p.stroke(
      [
        [330 - w, y],
        [330 + w, y],
      ],
      20,
      W_
    );
  for (const [a, b, r] of [
    [330, 480, -90],
    [330, 480, -40],
    [330, 480, -140],
    [445, 536, -20],
    [215, 536, 200],
    [420, 604, 14],
    [240, 604, 166],
    [336, 690, -24],
    [324, 740, 200],
    [336, 800, -20],
  ])
    withT(p, a, b, r, 1, 1, () =>
      p.poly(
        [
          [a, b],
          ...curve([a + 10, b], [a + 40, b - 26], [a + 78, b - 4], 8),
          ...curve([a + 78, b - 4], [a + 44, b + 24], [a, b], 8),
        ],
        '#a9f0c4',
        0
      )
    );
  withT(p, 590, 760, 0, 0.42, 0.42, () => {
    p.g.globalAlpha = 0.95;
    withT(p, 500, 500, 0, 1, 1, () => goat(p, {}), 80, 60);
    p.g.globalAlpha = 1;
  });
};
export const num = (p) => {
  p.g.font = '250px Lilita';
  p.g.textAlign = 'center';
  p.g.textBaseline = 'middle';
  p.g.lineJoin = 'round';
  withT(p, 500, 500, -5, 1, 1, () => {
    p.g.lineWidth = 62;
    p.g.strokeStyle = INK;
    p.g.strokeText('99,9%', 500, 500);
    p.g.lineWidth = 34;
    p.g.strokeStyle = '#ffb52e';
    p.g.strokeText('99,9%', 500, 500);
    p.g.fillStyle = '#ffe45c';
    p.g.fillText('99,9%', 500, 500);
    p.g.globalAlpha = 0.6;
    p.g.fillStyle = '#fff';
    for (let i = 0; i < 4; i++)
      p.ell(218 + i * 158, 428, 24, 9, 'rgba(255,255,255,.8)', 0, 0, 360, -30);
    p.g.globalAlpha = 1;
  });
};
export const fxSmoke2 = (p) => {
  for (let i = 0; i < 6; i++)
    p.ell(
      500 + 40 * Math.sin(i * 1.3),
      930 - i * 120,
      44 + i * 13,
      40 + i * 10,
      `rgba(110,104,128,${0.95 - i * 0.12})`,
      10 - i
    );
};
export const fxMove = (p) => {
  for (const [x, y, l] of [
    [300, 700, 160],
    [240, 800, 220],
    [330, 900, 180],
  ])
    p.stroke(
      [
        [x, y],
        [x + l, y],
      ],
      13,
      '#ffffff'
    );
};
export const moonArm = (p) => {
  limb(p, [330, 560], [560, 700], [720, 520], 74, '#f6e6b2', 13);
  p.ell(730, 512, 62, 56, '#f6e6b2', 13);
  for (const [a, b] of [
    [700, 470],
    [736, 462],
    [768, 484],
  ])
    p.arc(a, b + 30, 14, 18, 200, 340, 7);
};
