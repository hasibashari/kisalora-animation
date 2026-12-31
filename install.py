#!/usr/bin/env python3
"""Pasang atau perbarui skill untuk Codex, Gemini CLI, Antigravity, dan OpenCode:  python3 install.py
Semuanya membaca folder ~/.agents/skills. Untuk Claude, pakai cara di README."""

import shutil
import sys
from pathlib import Path

for s in (sys.stdout, sys.stderr):
    s.reconfigure(encoding='utf-8', errors='replace')
NAMA = 'animation-2-5d'
ASAL = Path(__file__).resolve().parent / 'plugins' / NAMA / 'skills' / NAMA
TUJUAN = Path.home() / '.agents' / 'skills' / NAMA
BARU = TUJUAN.with_name('.' + NAMA + '-baru')
if not (ASAL / 'SKILL.md').is_file():
    sys.exit(f'Folder skill tidak lengkap: {ASAL}')
if TUJUAN.is_symlink() or (TUJUAN.exists() and not (TUJUAN / 'scripts' / 'start.py').is_file()):
    sys.exit(f'{TUJUAN} sudah ada dan bukan pasangan dari skill ini. Pindahkan dulu, lalu ulangi.')
TUJUAN.parent.mkdir(parents=True, exist_ok=True)
shutil.rmtree(BARU, ignore_errors=True)
shutil.copytree(
    ASAL, BARU, ignore=shutil.ignore_patterns('__pycache__', '.DS_Store')
)  # salin dulu sampai utuh, baru ganti yang lama
if TUJUAN.exists():
    shutil.rmtree(TUJUAN)
BARU.rename(TUJUAN)
print(f'✓ Terpasang di {TUJUAN}\nBuka ulang aplikasi AI-mu, lalu tulis: Buatkan short animasi 2.5D')
