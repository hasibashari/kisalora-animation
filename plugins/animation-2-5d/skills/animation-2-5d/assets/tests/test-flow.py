#!/usr/bin/env python3
"""Uji pengatur alur. Jalankan setiap habis mengubah tools/flow.py atau alat yang memanggilnya:  python3 assets/tests/test-flow.py
Hasil render dan QC ditiru dengan berkas palsu, jadi tidak ada gambar yang dirender. Beberapa detik saja."""

import json, os, re, shutil, subprocess, sys, tempfile
from pathlib import Path

D = Path(__file__).resolve().parent
S = D.parent.parent
T = Path(tempfile.mkdtemp(prefix='uji-flow-'))
P = T / 'film'
gagal = []


def cek(n, b, t=''):
    print(('✓ ' if b else '✗ ') + n)
    b or (gagal.append(n), print(t[-1500:]))


def jalan(*a):
    r = subprocess.run(a, cwd=P, capture_output=True, text=True, encoding='utf-8')
    return r.returncode, r.stdout + r.stderr


def flow(*a):
    return jalan(sys.executable, 'tools/flow.py', *a)


def tolak(n, kata, *a):
    k, t = flow(*a)
    cek(n, k != 0 and kata in t, t)


def lolos(n, kata, *a):
    k, t = flow(*a)
    cek(n, k == 0 and kata in t, t)


def tulis(p, x):
    p = P / p
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(x if isinstance(x, str) else json.dumps(x), encoding='utf-8')


def bunyi(p, d):
    subprocess.run(
        ['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', f'sine=d={d}', str(P / p)], check=True
    )


def kode():
    return jalan(
        sys.executable,
        '-c',
        "import sys; sys.path.insert(0,'tools'); from qc import sidik; print(sidik())",
    )[1].strip()


def qc(**x):
    tulis(
        'check/qc.json',
        {
            'sidik': kode(),
            'otomatis': {'build': 'lolos', 'pose': 'lolos', 'tabrakan': 'lolos', '3d': 'lolos'},
            'shot': ['X1'],
            'lembar': ['a.jpg'],
            **x,
        },
    )


subprocess.run(
    [sys.executable, str(S / 'scripts/start.py'), str(P), '--judul', 'Uji Alur'],
    check=True,
    stdout=subprocess.DEVNULL,
)
cek(
    'AGENTS.md dan GEMINI.md ada di proyek',
    (P / 'AGENTS.md').exists() and (P / 'GEMINI.md').exists(),
)
# tokoh utama
for n in (S / 'references/main-character.md', S.parent.parent.parent.parent / 'README.md'):
    if n.exists():
        sys.path.insert(0, str(S / 'scripts'))
        from flow import FORMULIR

        x = n.read_text(encoding='utf-8').replace('\n> ', '\n')
        cek(f'formulir di {n.name} sama dengan flow.py', FORMULIR in x)
k, t = flow()
cek('formulir karakter dicetak, alur berhenti', FORMULIR in t and 'BERHENTI' in t, t)
k, t = jalan('node', 'tools/build.mjs')
for n, x in (
    ('gambar cek', ('--cek', '30')),
    ('gambar adegan', ('--adegan', 'THUMB')),
    ('pratinjau', ('--pratinjau',)),
    ('render akhir', ()),
):
    k, t = jalan('node', 'tools/render.mjs', *x)
    cek(f'{n} terkunci sebelum ada karakter', k != 0 and '"Tokoh utama" belum lolos' in t, t)
k, t = jalan(sys.executable, 'tools/timing.py', 'voice.mp3', 'script.txt')
cek('timing.py terkunci sebelum ada karakter', k != 0 and 'belum lolos' in t, t)
k, t = jalan(sys.executable, 'tools/character.py')
cek('character.py menunggu jawaban formulir', k != 0 and 'belum dijawab' in t, t)
tolak('lanjut tanpa formulir ditolak', 'belum menjawab formulir', 'lanjut')
tolak('formulir yang diisi AI sendiri ditolak', 'belum mungkin dijawab', 'karakter', 'kucing oren')
tolak('formulir kosong ditolak', 'masih kosong', 'karakter', FORMULIR)


def ubah(f):
    C = json.loads((P / 'flow.json').read_text(encoding='utf-8'))
    f(C)
    tulis('flow.json', C)


PROMPT = 'cewek umur 20an penjaga warnet, rambut cokelat kemerahan dikuncir dua tapi tingginya beda, jaket kuning mustar banyak tambalan, ada plester di pipi, orangnya panikan'
ubah(lambda C: C.update(tanya=C['tanya'] - 60))
lolos('jawaban formulir tercatat', 'Permintaan pemilik film: cewek', 'karakter', PROMPT)
tolak('tokoh templat ditolak', 'main-character.js masih isi templat', 'lanjut')
RARA = (S / 'assets/characters/human.js').read_text(encoding='utf-8')
SENDIRI = RARA.replace('Rara', 'Uji').replace('RARA', 'UJI')


def tokoh(s, **x):
    tulis('main-character.js', s)
    tulis('output/character/a.jpg', 'x')
    tulis(
        'check/character.json',
        {
            'tokoh': jalan(
                sys.executable,
                '-c',
                "import sys; sys.path.insert(0,'tools'); from flow import sidik; print(sidik('main-character.js'))",
            )[1].strip(),
            'pilihan': 0,
            'lembar': 'output/character/a.jpg',
            **x,
        },
    )


tokoh(
    re.sub(r"(?:h0: 'kuncirUji'|f0: 'plesterUji'),\s*", '', SENDIRI.replace("rb: 'UJI'", "rb: 'B'"))
)
tolak('kepala dari pustaka ditolak', 'kepalanya masih dari pustaka', 'lanjut')
tokoh(SENDIRI.replace("bx: 'jaketUji'", "bx: 'mGaris'"))
tolak('baju dari pustaka ditolak', 'bajunya masih dari pustaka', 'lanjut')
tokoh(SENDIRI.replace("bx: 'jaketUji'", "bx: 'salinan'") + '\nHOOK.salinan = HOOK.mGaris;\n')
tolak('baju pustaka yang diganti nama ditolak', 'bajunya masih dari pustaka', 'lanjut')
tokoh(RARA)
tolak('contoh tokoh yang disalin ditolak', 'masih dari pustaka', 'lanjut')
tokoh(SENDIRI.replace('HOOK.jaketUji', 'HOOK.mGaris').replace("bx: 'jaketUji'", "bx: 'mGaris'"))
tolak('menimpa gambar pustaka ditolak', 'HOOK.mGaris sudah dipakai pustaka', 'lanjut')
tokoh(SENDIRI + '\nexport const PILIHAN = [UTAMA, UTAMA];\n')
tolak('pilihan yang belum dipilih ditolak', 'Masih berisi PILIHAN', 'lanjut')
tokoh(SENDIRI.replace('jaket kuning mustar banyak', 'jaket biru'))
tolak('permintaan yang diubah AI ditolak', 'harus sama persis', 'lanjut')
BEBAS = 'Nomor 2, 45 detik. Karakternya terserah'
ubah(lambda C: C['karakter'].update(jawaban=BEBAS))
T_ = SENDIRI.replace(PROMPT, BEBAS)
tokoh(T_)
tolak('"terserah" tanpa tiga pilihan ditolak', 'tiga PILIHAN dulu', 'lanjut')
ubah(lambda C: C['karakter'].update(jawaban=PROMPT))
tokoh(SENDIRI, tokoh='lama')
tolak('lembar tokoh basi ditolak', 'Lembar tokoh belum dibuat', 'lanjut')
tokoh(SENDIRI)
lolos('tokoh siap, alur berhenti', 'BERHENTI', 'lanjut')
tolak('persetujuan tokoh yang kilat ditolak', 'belum mungkin disetujui', 'setuju', 'cocok')
C = json.loads((P / 'flow.json').read_text())
C['siap']['jam'] -= 60
tulis('flow.json', C)
lolos('tokoh disetujui', '"Tokoh utama" lolos', 'setuju', 'cocok banget')
Q = T / 'film2'
r = subprocess.run(
    [
        sys.executable,
        str(S / 'scripts/start.py'),
        str(Q),
        '--judul',
        'Dua',
        '--tokoh',
        str(P / 'main-character.js'),
    ],
    capture_output=True,
    text=True,
)
t = subprocess.run(
    [sys.executable, 'tools/flow.py'], cwd=Q, capture_output=True, text=True, encoding='utf-8'
).stdout
cek('tokoh dari film sebelumnya langsung lolos', '✓ Tokoh utama > ● Naskah' in t, r.stderr + t)
# naskah
tolak('naskah templat ditolak', 'script.txt masih isi templat', 'lanjut')
k, t = jalan(sys.executable, 'tools/storyboard.py')
cek('storyboard.py terkunci sebelum naskah dan suara', k != 0 and 'belum lolos' in t, t)
tulis('script.txt', 'Satu dua tiga. (jeda) Empat lima.')
tolak('tanpa suara ditolak', 'BERHENTI menunggu suaranya', 'lanjut')
tulis(
    'web/story.js',
    (D / 'fixed-story.js').read_text(encoding='utf-8').replace('jaketRaka', 'jaketUji'),
)
jalan('node', 'tools/build.mjs')
F = json.loads((P / 'film.json').read_text())
dur = F['total'] / 30
bunyi('voice.mp3', dur)
W = [
    {'w': w, 's': i * dur / 5, 'e': (i + 1) * dur / 5}
    for i, w in enumerate('Satu dua tiga. Empat lima.'.split())
]
tulis('timing.json', {'dur': dur, 'frame': F['total'], 'kata': W[:3]})
tolak('timing.json yang tidak cocok ditolak', 'tidak cocok', 'lanjut')
tulis('timing.json', {'dur': dur, 'frame': F['total'], 'kata': W})
lolos('naskah lolos', '"Naskah dan suara" lolos', 'lanjut')
# storyboard
tulis('board.json', {'pemeran': [['A', 'A', 'A']], 'panel': []})
tolak('film tanpa tokoh utama ditolak', 'tidak dipakai', 'lanjut')
with open(P / 'web/story.js', 'a') as f:
    f.write("\nimport { UTAMA } from './toon.js'; export const TOKOH = UTAMA;\n")
shutil.copy(S / 'assets/template/board.json', P / 'board.json')
tolak('papan templat ditolak', 'board.json masih isi templat', 'lanjut')
tolak('persetujuan sebelum storyboard jadi ditolak', 'belum lolos', 'setuju', 'lanjut')
tulis(
    'board.json',
    {'pemeran': [['A', 'A', 'A']], 'panel': [[s['id'], '', '', '', '', ''] for s in F['shot'][1:]]},
)
tolak('shot tanpa panel ditolak', 'belum punya panel', 'lanjut')
tulis(
    'board.json',
    {'pemeran': [['A', 'A', 'A']], 'panel': [[s['id'], '', '', '', '', ''] for s in F['shot']]},
)
tolak('lembar yang belum dirender ditolak', 'Lembar storyboard belum dibuat', 'lanjut')


def papan():
    return jalan(
        sys.executable,
        '-c',
        "import sys; sys.path.insert(0,'tools'); from flow import sidik; print(sidik('board.json'))",
    )[1].strip()


tulis('output/storyboard/a.jpg', 'x')
tulis('check/board/sidik.json', {'kode': kode(), 'papan': papan()})
pose = lambda j: tulis(
    'check/qc-static.json', {'temuan': [{'jenis': j, 'shot': 'X1', 'ket': 'uji'}]}
)
qc(otomatis={'build': 'lolos', 'pose': 'ada temuan', 'tabrakan': 'lolos', '3d': 'lolos'})
pose('siku')
tolak('temuan pose ditolak', 'X1 siku', 'lanjut')
pose('diam')
lolos('temuan diam boleh menunggu, alur berhenti', 'BERHENTI', 'lanjut')
tolak('persetujuan kilat ditolak', 'belum mungkin disetujui', 'setuju', 'lanjut')
C = json.loads((P / 'flow.json').read_text())
C['siap']['jam'] -= 60
tulis('flow.json', C)
lolos('storyboard disetujui', '"Storyboard" lolos', 'setuju', 'oke lanjut')
# animasi
tolak('storyboard yang belum dianimasikan ditolak', 'belum dianimasikan', 'lanjut')
with open(P / 'web/story.js', 'a') as f:
    f.write('\n// gerak\n')
tolak('QC basi ditolak', 'untuk kode yang sekarang', 'lanjut')
jalan('node', 'tools/build.mjs')
qc()
lolos('animasi lolos', '"Animasi" lolos', 'lanjut')
# suara
tolak('audio templat ditolak', 'audio.py masih isi templat', 'lanjut')
with open(P / 'audio.py', 'a') as f:
    f.write('\n# film ini\n')
bunyi('final.wav', dur)
tulis('subs.txt', f'0.10-{dur - 0.1:.2f} | SATU DUA / *TIGA*\n')
tolak('subtitle yang belum dipasang ditolak', 'Subtitle belum dipasang', 'lanjut')
k, t = jalan(sys.executable, 'tools/subs.py')
lolos('suara lolos', 'subtitle" lolos', 'lanjut')
# cek
k, t = jalan('node', 'tools/render.mjs')
cek('render akhir terkunci sebelum cek mutu', k != 0 and 'belum lolos' in t, t)
k, t = jalan(sys.executable, 'tools/pack.py')
cek(
    'pack.py terkunci sebelum cek mutu',
    k != 0 and 'Belum boleh dibungkus' in t and 'belum lolos' in t,
    t,
)
tolak('gambar yang belum dilihat ditolak', 'X1 belum dilihat', 'lanjut')
tulis('check/review.md', '| X1 | 0.1 | ok: tangan menyambung, muka jelas, kaki napak |\n')
tulis('thumb.json', {'baris': []})
tulis('output/uji-alur-thumbnail.png', 'x')
lolos('cek mutu lolos', 'thumbnail" lolos', 'lanjut')
k, t = flow('butuh', 'cek')
cek('render akhir terbuka', k == 0, t)
tolak('belum ada video', 'Belum ada video', 'lanjut')
tulis('output/uji-alur.mp4', 'x')
lolos('selesai', '✓ Selesai', 'lanjut')
# perubahan membuka lagi tahapnya
with open(P / 'web/story.js', 'a') as f:
    f.write('// ubah\n')
k, t = flow('butuh', 'cek')
cek('kode berubah: cek mutu terbuka lagi', k != 0, t)
tulis('script.txt', 'Naskah lain.')
k, t = flow()
cek('naskah berubah: kembali ke tahap naskah', '● Naskah' in t, t)
(P / 'flow.json').unlink()
k, t = flow('butuh', 'tokoh')
cek('menghapus flow.json tidak membuka kunci', k != 0 and 'flow.json hilang' in t, t)
tulis('project.json', {'judul': 'a', 'nama': 'a'})
k, t = flow('butuh', 'cek')
cek('proyek lama tidak dibatasi', k == 0, t)
Q = T / 'contoh'
subprocess.run(
    [sys.executable, str(S / 'scripts/start.py'), str(Q), '--dari', 'excavation'],
    stdout=subprocess.DEVNULL,
)
c = lambda: subprocess.run([sys.executable, 'tools/flow.py', 'butuh', 'cek'], cwd=Q).returncode
cek('film contoh boleh dirender', c() == 0)
(Q / 'web/story.js').open('a').write('// film baru\n')
cek('film baru dari salinan contoh ditolak', c() != 0)
shutil.rmtree(T, ignore_errors=True)
print('\n✗ Gagal: ' + ', '.join(gagal) if gagal else '\n✓ Pengatur alur bekerja')
sys.exit(1 if gagal else 0)
