"""Asal semua tekstur film: dibuat dari rumus, bisa diulang tanpa sambungan, warna (nama.jpg) + normal map (nama_n.jpg), 1024 px.
  python3 tools/textures.py FOLDER     (butuh numpy, scipy, opencv)
Untuk tekstur baru: salin satu blok, ubah, simpan dengan save('nama', warna, tinggi, kuatNormal), taruh hasilnya di web/tex/,
lalu tambahkan namaBahan: 'nama' ke daftar N di web/world-tools.js milik proyek. Tekstur asli di web/tex jangan ditimpa."""

from scipy.fft import irfft2, rfft2
from scipy.spatial import cKDTree
import sys
import numpy as np
import cv2
from pathlib import Path

if len(sys.argv) < 2:
    sys.exit(__doc__)
OUT = Path(sys.argv[1])
OUT.mkdir(parents=True, exist_ok=True)
N = 1024
rs = np.random.RandomState(7)
Y, X = np.mgrid[0:N, 0:N].astype(np.float32)
G = np.stack([X.ravel(), Y.ravel()], 1) / N
fx = np.fft.rfftfreq(N) * N
fy = np.fft.fftfreq(N) * N
FR = np.hypot(fx[None, :], fy[:, None])
FR[0, 0] = 1


def fbm(b=2.0, lo=1, hi=512, sx=1, sy=1):
    f = np.hypot(fx[None, :] * sx, fy[:, None] * sy)
    f[0, 0] = 1
    s = (f ** (-b / 2)) * ((f >= lo) & (f <= hi))
    x = irfft2(rfft2(rs.randn(N, N)) * s, s=(N, N))
    x -= x.mean()
    return (x / x.std()).astype(np.float32)


def u(x):
    return np.clip(x, 0, 1)


def vor(n, k=2, jit=True):
    if jit:
        p = rs.rand(n, 2)
    d, i = cKDTree(p, boxsize=1).query(G, k=k, workers=-1)
    return (d.reshape(N, N, k) * N).astype(np.float32), i.reshape(N, N, k)


def nrm(h, s):
    dx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * s
    dy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * s
    n = np.stack([-dx, dy, np.ones_like(h)], 2)
    n /= np.linalg.norm(n, axis=2, keepdims=True)
    return n * 0.5 + 0.5


def save(nm, c, h, s, r=None, q=90):
    c = np.repeat(c[..., None], 3, 2) if c.ndim == 2 else c
    cv2.imwrite(str(OUT / f'{nm}.jpg'), (u(c)[..., ::-1] * 255).astype(np.uint8), [1, q])
    cv2.imwrite(str(OUT / f'{nm}_n.jpg'), (nrm(h, s)[..., ::-1] * 255).astype(np.uint8), [1, 96])
    if r is not None:
        cv2.imwrite(str(OUT / f'{nm}_r.jpg'), (u(r) * 255).astype(np.uint8), [1, q])


rgb = lambda *a: np.array(a, np.float32) / 255


def mixc(a, b, t):
    return a * (1 - t[..., None]) + b * t[..., None]


# aspal
d, i = vor(9000)
r = rs.rand(9000).astype(np.float32)
st = u(1 - d[..., 0] / 7.5) ** 0.6
edge = u((d[..., 1] - d[..., 0]) / 3.2)
tone = 0.21 + 0.24 * r[i[..., 0]] ** 1.6
a = 0.20 + (tone * 1.12 - 0.20) * edge * st**0.5 + 0.018 * fbm(1.2, 20)
a *= 1 + 0.09 * fbm(2.4, 1, 14)
c = mixc(
    a[..., None] * rgb(255, 250, 244),
    a[..., None] * rgb(255, 232, 205),
    u(0.35 + 0.35 * fbm(2.2, 1, 10)),
)
rd = np.abs(fbm(2.9, 2, 60) + 0.35 * fbm(2.0, 8, 120))
ck = u(1 - rd / 0.022) * u(fbm(3, 1, 5) * 1.3)
c = c * (1 - 0.62 * ck[..., None])
ol = u(fbm(3, 1, 6) - 1.25)
c = c * (1 - 0.35 * ol[..., None])
save(
    'asphalt',
    c,
    edge * st * (0.4 + 0.6 * r[i[..., 0]]) * 2.2 - ck * 3,
    0.8,
    u(0.88 - 0.43 * ol + 0.10 * ck),
)
# tanah berkerikil
d, i = vor(14000)
r = rs.rand(14000).astype(np.float32)
g = u(1 - d[..., 0] / 6.5)
d2, i2 = vor(520)
r2 = rs.rand(520, 3).astype(np.float32)
rad = 5 + 15 * r2[:, 0] ** 2.6
q = d2[..., 0] / rad[i2[..., 0]]
pb = (q < 1) & (r2[i2[..., 0], 1] > 0.55)
dm = np.sqrt(u(1 - q * q)) * pb
cl = fbm(2.3, 2, 40)
b = mixc(np.ones((N, N, 1), np.float32) * rgb(84, 58, 42), rgb(128, 92, 66), u(0.45 + 0.28 * cl))
b = (
    b
    * (0.66 + 0.5 * g[..., None] * (0.45 + 0.8 * r[i[..., 0]][..., None]))
    * (1 + 0.10 * fbm(1.4, 10)[..., None])
)
pc = np.stack([rgb(150, 116, 88), rgb(136, 86, 62), rgb(140, 128, 116), rgb(168, 138, 108)])[
    (r2[:, 2] * 3.99).astype(int)
][i2[..., 0]] * (0.72 + 0.42 * r2[i2[..., 0], 0][..., None])
sh = u(1 - q) * pb
c = np.where(
    pb[..., None], pc * (0.55 + 0.55 * dm[..., None]) * (1 + 0.07 * fbm(1, 30)[..., None]), b
)
hal = (q >= 1) & (q < 1.35) & (r2[i2[..., 0], 1] > 0.55)
c = np.where(hal[..., None], c * 0.62, c)
save('soil', c, dm * 5.5 + g * 1.5 * (~pb) + cl * 1.6, 0.75, u(0.96 - 0.24 * pb))
# paving conblock susun bata
bw, bh = 128, 64
ro = (Y // bh).astype(int)
xo = (X + (ro % 2) * bw / 2) % N
co = (xo // bw).astype(int)
ux = xo % bw
uy = Y % bh
e = np.minimum(np.minimum(ux, bw - 1 - ux), np.minimum(uy, bh - 1 - uy))
id_ = (ro * 37 + co * 101) % 997
rv = rs.rand(997).astype(np.float32)[id_]
rv2 = rs.rand(997).astype(np.float32)[(id_ * 7) % 997]
f = u(e / 6)
base = (
    mixc(np.ones((N, N, 1), np.float32) * rgb(168, 150, 138), rgb(196, 140, 116), rv2**1.5 * 0.9)
    * (0.78 + 0.34 * rv[..., None])
    * (1 + 0.07 * fbm(1.1, 30)[..., None])
    * (1 + 0.07 * fbm(2.4, 1, 10)[..., None])
)
mos = u(0.6 + 0.6 * fbm(2.4, 2, 20))
gap = mixc(np.ones((N, N, 1), np.float32) * rgb(70, 60, 52), rgb(92, 94, 66), mos)
c = gap * (1 - u((e - 2) / 3)[..., None]) + base * u((e - 2) / 3)[..., None] * (
    0.75 + 0.25 * f[..., None]
)
save(
    'paving',
    c,
    u((e - 1.5) / 7) ** 0.6 * 5 + 0.25 * fbm(1.2, 30) + rv * 1.2,
    0.7,
    u(0.95 - 0.17 * u((e - 2) / 3) + 0.08 * mos),
)
# plester kusam (netral, dikali warna cat)
v = 0.93 + 0.035 * fbm(2.2, 1, 40) + 0.02 * fbm(0.8, 40)
dr = u(fbm(2.4, 2, 200, 1, 9) * 0.5 - 0.05) * u(0.55 + 0.5 * fbm(2.6, 1, 6))
v = v * (1 - 0.30 * dr)
c = v[..., None] * rgb(255, 252, 246)
c = mixc(c, rgb(150, 128, 100), u(dr * 0.35))
fk = u(1 - np.abs(fbm(2.8, 2, 70)) / 0.012) * u(fbm(3, 1, 4) - 0.5)
c *= 1 - 0.4 * fk[..., None]
save(
    'plaster',
    c,
    0.5 * fbm(1.4, 12) + 0.9 * fbm(2.4, 2, 30) - fk * 2,
    0.55,
    u(0.84 + 0.12 * dr + 0.12 * fk),
)
# beton
v = 0.60 + 0.045 * fbm(2.1, 1, 60) + 0.03 * fbm(0.7, 60)
d, _ = vor(900, 1)
po = u(1 - d[..., 0] / 3.2)
v *= 1 - 0.5 * po
c = v[..., None] * rgb(255, 250, 240)
save('concrete', c, 0.6 * fbm(1.5, 14) - po * 3, 0.55, u(0.78 + 0.17 * po))
# genteng
tw, th = 64, 96
r0 = (Y // th).astype(int)
xs = (X + (r0 % 2) * 0) % N
tx = (xs // tw).astype(int)
uxx = (xs % tw) / tw
uyy = (Y % th) / th
wv = np.sin(uxx * 2 * np.pi - 0.6)
lay = uyy
rv = rs.rand(997).astype(np.float32)[(r0 * 53 + tx * 17) % 997]
c = (
    mixc(np.ones((N, N, 1), np.float32) * rgb(178, 84, 52), rgb(214, 120, 74), rv)
    * (1 + 0.08 * fbm(1.2, 20)[..., None])
    * (0.82 + 0.2 * wv[..., None])
)
c = mixc(c, rgb(70, 58, 48), u(0.32 * u(fbm(2.4, 2, 24) - 0.2) + u((0.10 - lay) / 0.10) * 0.75))
save('roof-tiles', c, wv * 5 + lay * 9, 0.5, u(0.78 + 0.17 * u((0.10 - lay) / 0.10)))
# seng gelombang (netral)
wv = np.sin(X / N * 2 * np.pi * 16)
v = 0.86 + 0.07 * wv + 0.03 * fbm(1.6, 6)
kr = u(fbm(2.2, 2, 90, 1, 2.6) * 0.6 - 0.62)
c = mixc(
    v[..., None] * rgb(255, 255, 255), rgb(136, 74, 40) * (1 + 0.2 * fbm(1, 20)[..., None]), kr
)
sb = np.abs((Y % 512) - 6) < 4
c = np.where(sb[..., None], c * 0.55, c)
save('corrugated-metal', c, wv * 5 + kr * 0.6 * fbm(1, 20), 0.6, u(0.38 + 0.50 * kr))
# kayu papan
pw = 128
k = (X // pw).astype(int)
ue = np.minimum(X % pw, pw - 1 - X % pw)
rv = rs.rand(8).astype(np.float32)[k]
gr = fbm(1.8, 3, 400, 0.6, 16)
rg = np.sin((X + gr * 9) * 0.32 + rv * 40)
c = mixc(
    np.ones((N, N, 1), np.float32) * rgb(146, 96, 58),
    rgb(188, 136, 88),
    u(0.5 + 0.25 * rg + 0.12 * gr),
) * (0.8 + 0.35 * rv[..., None])
c *= (0.35 + 0.65 * u(ue / 4))[..., None]
save('wood', c, u(ue / 5) * 4 + gr * 0.7 + rg * 0.3, 0.6, u(0.68 + 0.22 * u(1 - ue / 4)))
# rumput pendek
g = fbm(1.0, 30, 400, 1.6, 0.7)
c = mixc(
    np.ones((N, N, 1), np.float32) * rgb(66, 88, 42),
    rgb(120, 142, 72),
    u(0.5 + 0.24 * g + 0.16 * fbm(2.3, 2, 20)),
)
c = mixc(c, rgb(120, 92, 58), u(fbm(2.5, 1, 12) - 1.0))
save('grass', c, g * 2, 0.6, u(0.72 + 0.22 * u(1 - g)))
# kulit batang
g = fbm(1.9, 3, 300, 0.45, 3.2)
rg = u(1 - np.abs(g) / 0.5)
c = mixc(np.ones((N, N, 1), np.float32) * rgb(96, 74, 56), rgb(152, 126, 100), u(0.45 + 0.3 * g))
c *= (1 - 0.45 * rg)[..., None]
save('bark', c, -rg * 5, 0.6, u(0.82 + 0.16 * rg))
# awan: keabuan dipakai shader langit
a = fbm(2.7, 1, 200)
b = fbm(2.2, 3, 400)
cv2.imwrite(str(OUT / 'clouds.jpg'), (u(0.5 + 0.2 * a + 0.04 * b) * 255).astype(np.uint8), [1, 92])
print('selesai:', OUT)
