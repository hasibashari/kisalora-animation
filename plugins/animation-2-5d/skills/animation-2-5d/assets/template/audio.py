"""Musik + efek film mini "Payung". Jalankan dari folder proyek: python3 audio.py && python3 tools/mix.py
P(suara, detik, keras) menaruh efek; bas/drum/riff/pad/sting menaruh musik; cut(a, b) menghentikan musik. Daftar bunyi: tools/sounds.py"""

from sounds import *
import sounds
import sys

sys.path.insert(0, 'tools')
sounds.mulai(9.0)
# ================= MUSIK =================
# satu langkah JL(s) = 0,491 dtk; musik jalan dibuat seirama langkahnya
b = np.pi / 6.4
bas(0, 3.38, [45, 52, 49, 52], b / 1, 0.18)
riff(0, 3.38, b / 2, [69, 0, 73, 76, 0, 73, 71, 0], 0.13)
riff(b / 2, 3.38, b, [64, 69], 0.07)
sting(0.95, (57, 61, 64, 69), 0.16)
bas(3.45, 5.1, [40, 45, 39, 44], 0.24, 0.18)
riff(3.45, 5.1, 0.24, [57, 60, 58, 57], 0.12)
cut(5.12, 5.2, 0.02)
place(M, pad([45, 51, 57, 60], 1.2, 700), 5.2, 0.26)
[place(M, tuba(m, 0.3), t, 0.2) for m, t in ((40, 5.4), (39, 5.8), (38, 6.1))]
cut(6.33, 6.6, 0.02)
mars(6.62, 8.6, 0.245, (33, 40, 36, 40))
riff(6.62, 8.6, 0.245, G_, 0.14)
stab([(8.3, (57, 61, 64, 69), 0.3)], 0.2)
# ================= EFEK =================
[whip(f / 30, 0.4) for f in (48, 102, 156, 259)]
whip(198 / 30, 0.34)
snap(0.95, 0.5)
P(whoosh(1.0, 200, 1800), 7.6, 0.2)
P(ting(93, 0.8), 0.98, 0.3)
P(bird(3100), 1.9, 0.08)
P(bird(3500), 2.7, 0.06)
langkah(1.62, 3.35, 6.4, 0.34)
P(ting(88, 0.6), 3.78, 0.3)
P(hmm(0.5, 118), 4.0, 0.26)
P(poof(300, 0.18), 4.02, 0.26)
P(crowd(1.0, 900), 4.1, 0.1)
P(angin(1.3), 5.2, 0.34)
P(boom() * 1.4, 6.33, 0.9)
P(filt(noise(1.1), hi=420) * np.exp(-T(1.1) * 3), 6.34, 0.9)
P(deras(2.5), 6.45, 0.3)
[P(step(), 6.5 + i * 0.09, 0.3) for i in range(6)]
[P(hmm(0.35, f), t, 0.16) for t, f in ((7.2, 110), (7.5, 142), (7.9, 98))]
P(crowd(1.6, 900), 7.0, 0.14)
simpan([0, 3.4, 5.12, 6.6, 9.0], {0: 0.8, 5.12: 0.8})
