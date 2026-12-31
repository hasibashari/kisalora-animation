// main-character.js: tokoh utama milik channel ini. Satu berkas, bisa dibawa ke film berikutnya: start.py --actor main-character.js
// Isi di bawah hanya contoh cara menulis. Ganti seluruhnya sesuai prompt pemilik film (references/main-character.md), lalu lihat hasilnya: python3 tools/character.py
// Digabung di belakang pustaka, jadi semua alat gambar bisa dipakai langsung. story.js mengambilnya dengan: import { UTAMA } from './toon.js'

/** prompt = kata-kata pemilik film, tidak diubah. ciri = tiga sampai lima hal yang selalu ada di setiap shot */
export const PROFIL = {
  nama: 'Raka',
  prompt: '',
  sifat: 'Selalu siap sedia.',
  ciri: ['jaket biru beraksen kuning', 'syal oranye', 'sepatu bot cokelat'],
};

/** Baju: digambar di dalam siluet badan. o.back = tampak belakang */
HOOK.jaketRaka = (p, x, o) => {
  if (o.back) return;
  p.poly(rrect(x - 66, 650, x - 26, 696, 8), mul(o.cloth, [0.76, 0.76, 0.84]), 6);
  p.poly(rrect(x + 26, 650, x + 66, 696, 8), mul(o.cloth, [0.76, 0.76, 0.84]), 6);
};

/** Tokohnya. Dipakai di semua shot dengan { ...UTAMA, expr: 'kepo' } */
export const UTAMA = {
  cloth: '#2563eb',
  pant: '#1e3a5f',
  skin: '#e5a77b',
  hat: 'none',
  h1: 'rambut',
  hb: 'rambutB',
  rb: 'D',
  hair: '#1e2433',
  bx: 'jaketRaka',
  topStyle: 'jacket',
  bottomStyle: 'pants',
  footwear: 'boots',
  shoe: '#2c2220',
  accent: '#f59e0b',
  scarfColor: '#ea580c',
  accessories: ['scarf'],
};
