#!/usr/bin/env python3
"""Uji pemeriksa mutu. Jalankan setiap habis mengubah mesin, pustaka tokoh, atau tools/qc*.py:  python3 assets/tests/test-qc.py
Film salah harus tertangkap semua, film benar harus bersih, dan pack.py harus menolak film yang belum diperiksa. Sekitar 3 menit."""

import json
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

D = Path(__file__).resolve().parent
S = D.parent.parent
T = Path(tempfile.mkdtemp(prefix='uji-qc-'))
gagal = []


def cek(n, b):
    print(('✓ ' if b else '✗ ') + n)
    b or gagal.append(n)


def jalan(p, *a):
    r = subprocess.run(a, cwd=p, capture_output=True, text=True)
    return r.returncode, r.stdout + r.stderr


for n in ('faulty', 'fixed'):
    p = T / n
    subprocess.run(
        [
            sys.executable,
            str(S / 'scripts/start.py'),
            str(p),
            '--title',
            'Uji QC',
            '--actor',
            str(S / 'assets/template/main-character.js'),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
    )
    shutil.copy(D / f'{n}-story.js', p / 'web/story.js')
    if n == 'faulty':
        w = p / 'web/world.js'
        w.write_text(
            w.read_text(encoding='utf-8').replace('properti(A);', 'properti(A); mobilKu(A);', 1)
            + """
function mobilKu(A) { const { cat, kaca, karet, add, bx, cy, gab, pr, PI } = A, g = pr('mobilKu'); add(bx(1.5, 0.5, 2.6), cat('#d8231c'), 0, 0.55, 0, g); add(bx(1.3, 0.5, 1.3), kaca, 0, 1.0, -0.1, g); for (const x of [-0.75, 0.75]) for (const z of [-0.8, 0.8]) add(cy(0.28, 0.28, 0.16), karet, x, 0.28, z, g, [0, 0, PI / 2]); gab(g); }
""",
            encoding='utf-8',
        )
    k, t = jalan(p, sys.executable, 'tools/qc.py', '--fast')
    if n == 'fixed':
        cek('film benar lolos tanpa temuan', k == 0)
        k == 0 or print(t[-2500:])
        k, t = jalan(p, sys.executable, 'tools/qc.py', '--status')
        cek('qc.py --status lolos tanpa lembar gambar atau review.md', k == 0 and 'QC lolos' in t)
        k, t = jalan(p, sys.executable, 'tools/pack.py')
        cek(
            'pack.py menolak film yang belum lulus tahap cek',
            k != 0 and 'Belum boleh dibungkus' in t,
        )
        continue
    for s, pola in {
        'X1': 'miring',
        'X2': 'mulut',
        'X3': 'siku',
        'X4': 'diam',
        'X5': 'tertembus "gerobak"',
        'X6': 'kamera berada di dalam',
        'X7': 'tertembus "latar"|terpotong lantai',
    }.items():
        cek(f'{s} tertangkap: {pola}', bool(re.search(rf'✗ {s}\b.*({pola})', t)))
    cek('mobil dari tumpukan kotak tertangkap', bool(re.search(r'BENDA KOTAK[\s\S]*mobilKu', t)))
    cek('properti bawaan tidak ikut dituduh', len(re.findall(r'% datar,', t)) == 1)
    cek('film salah ditolak', k != 0)
shutil.rmtree(T, ignore_errors=True)
print('\n✗ Gagal: ' + ', '.join(gagal) if gagal else '\n✓ Pemeriksa mutu bekerja')
sys.exit(1 if gagal else 0)
