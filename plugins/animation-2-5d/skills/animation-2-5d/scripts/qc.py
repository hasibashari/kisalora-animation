#!/usr/bin/env python3
"""Gerbang mutu. Jalankan dari folder proyek sesudah semua adegan selesai, dan ulangi setiap habis mengubah kode:
  python3 tools/qc.py              periksa semua frame (build, pose, tabrakan 2D/3D, benda 3D)
  python3 tools/qc.py --fast       sama, tapi tabrakan memakai langkah 2 agar lebih cepat saat bekerja
  python3 tools/qc.py --status     lihat apa yang masih kurang
Urutannya: build -> pose (qc-static.mjs) -> tabrakan 2D/3D (collide.mjs) -> low poly / benda kotak. pack.py menolak membungkus sebelum semuanya lolos.
Temuan yang memang wajar ditulis alasannya di qc.json, misalnya {"tabrak": {"3B:kursiA": "duduk di kursi"}, "diam": {"5A": "waktu berhenti"}, "kotak": {"lemari": "lemari kayu memang kotak"}}."""

import hashlib
import json
import subprocess
import sys
import time
from pathlib import Path

C = Path('check')
Q = C / 'qc.json'


def sidik():
    h = hashlib.sha1()
    for p in sorted(Path('web').rglob('*.js')) + [Path('film.json')]:
        if p.exists() and p.name != 'three.module.js':
            h.update(p.name.encode() + p.read_bytes())
    return h.hexdigest()[:12]


def baca():
    return json.loads(Q.read_text(encoding='utf-8')) if Q.exists() else {}


def kurang():
    """daftar hal yang belum beres. Kosong = boleh dibungkus"""
    q = baca()
    if not q:
        return ['QC belum pernah dijalankan: python3 tools/qc.py']
    if q.get('sidik') != sidik():
        return ['Kode berubah sesudah QC terakhir. Jalankan lagi: python3 tools/qc.py']
    return [f'{n}: {v}' for n, v in q['otomatis'].items() if v != 'lolos']


def main():
    if '--status' in sys.argv:
        L = kurang()
        print('\n'.join('✗ ' + x for x in L) if L else '✓ QC lolos, boleh dibungkus')
        sys.exit(1 if L else 0)

    def jalan(nama, a, tolak=()):
        r = subprocess.run(a, capture_output=True, text=True)
        t = (r.stdout + r.stderr).strip()
        baik = r.returncode == 0 and not any(x in t for x in tolak)
        print(
            f'\n== {nama}\n'
            + '\n'.join(
                l
                for l in t.splitlines()
                if l.strip() and 'fps' not in l and not l.startswith(('Chrome', 'GPU'))
            )[-3500:]
        )
        return 'lolos' if baik else 'ada temuan'

    C.mkdir(exist_ok=True)
    O = {}
    O['build'] = jalan('Rakit', ['node', 'tools/build.mjs'])
    if O['build'] != 'lolos':
        sys.exit(1)
    O['pose'] = jalan('Pose', ['node', 'tools/qc-static.mjs'])
    O['tabrakan'] = jalan(
        'Tabrakan 2D dan 3D, semua frame',
        ['node', 'tools/collide.mjs', '2' if '--fast' in sys.argv else '1'],
    )
    O['3d'] = jalan(
        'Benda 3D', ['node', 'tools/render.mjs', '--check-3d'], ('LOW POLY', 'BENDA KOTAK')
    )
    P = json.loads((C / 'qc-static.json').read_text(encoding='utf-8'))
    Q.write_text(
        json.dumps(
            {
                'sidik': sidik(),
                'waktu': time.strftime('%Y-%m-%d %H:%M'),
                'otomatis': O,
                'shot': list(P['lihat']),
            },
            ensure_ascii=False,
            indent=1,
        ),
        encoding='utf-8',
    )
    b = [n for n, v in O.items() if v != 'lolos']
    print(
        '\n'
        + (
            '✗ Belum lolos: '
            + ', '.join(b)
            + '. Perbaiki sebabnya, bukan gejalanya, lalu cari cacat yang sama di SEMUA shot.'
            if b
            else '✓ Pemeriksaan otomatis lolos.'
        )
    )
    sys.exit(1 if b else 0)


if __name__ == '__main__':
    main()
