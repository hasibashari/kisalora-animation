# Kisalora Animation 2.5D

Plugin skill AI untuk membuat animasi kartun pendek format vertikal: tokoh 2D bergaris tebal di dunia 3D. Kamu membawa ide dan suaranya, AI menulis naskah lalu mengerjakan animasinya sampai siap diunggah ke Shorts, Reels, atau TikTok.

Dibuat untuk Claude, dan bisa juga dipakai di Codex (ChatGPT), Gemini CLI, Antigravity, dan OpenCode.

![Enam potongan film contoh](images/cover.jpg)

Film contoh "Galian", 57 detik: [video](examples/sample-result.mp4) · [storyboard](examples/storyboard.pdf) · [thumbnail](examples/thumbnail.jpg)

## Pasang

**Claude di web atau desktop.** Buka [claude.ai/plugins](https://claude.ai/plugins), pilih **Add › Add marketplace**, tempel link di bawah, lalu tambahkan **animasi-2-5d**.

```
https://github.com/fxrnands/kisalora-animation
```

Kalau Claude bilang tidak bisa menjalankan kode, nyalakan **Code execution and file creation** di Settings › Capabilities.

**Claude Code.**

```
/plugin install animasi-2-5d --marketplace fxrnands/kisalora-animation
```

**Codex, Gemini CLI, Antigravity, OpenCode.** Tempel ini di chat, AI-nya yang mengambil dan menyiapkan sendiri:

```
Clone https://github.com/fxrnands/kisalora-animation, baca AGENTS.md di dalamnya, lalu bantu aku membuat short animasi 2.5D.
```

Kalau sering dipakai, pasang sekali supaya tidak perlu menempel link lagi. Butuh [Git](https://git-scm.com) dan [Python](https://www.python.org). Jalankan di Terminal, lalu buka ulang aplikasinya:

```
git clone https://github.com/fxrnands/kisalora-animation
cd kisalora-animation
python3 install.py
```

Di Windows, tulis `python` sebagai ganti `python3`.

ChatGPT dan Gemini versi chat di web tidak didukung. Skill ini perlu menjalankan program dan melihat hasil gambarnya di komputermu, jadi pakai Codex atau Gemini CLI.

## Membuat film

Buka chat baru dan tulis:

```
Buatkan short animasi 2.5D
```

1. Claude memberi delapan ide dan formulir singkat untuk karaktermu. Pilih idenya, isi formulirnya.
2. Claude menggambar karaktermu dan mengirim lembarnya. Minta diubah sampai cocok.
3. Claude menulis dua versi naskah. Pilih satu, lalu buat suaranya di ElevenLabs atau rekam sendiri, dan kirim berkasnya.
4. Claude mengirim storyboard. Periksa baik-baik di sini, karena mengubah cerita sesudah dianimasikan jauh lebih lama. Balas "lanjut" kalau sudah cocok.
5. Sesudah itu Claude mengerjakan animasi, musik, efek suara, dan subtitle, lalu mengirim ZIP untuk dirender, thumbnail, pilihan judul, dan caption.

![Satu halaman storyboard film contoh](images/storyboard.jpg)

### Karaktermu sendiri

Tokoh utamanya dibuat dari permintaanmu, bukan dipilih dari yang sudah ada. Salin, isi, lalu kirim. Yang kosong akan diusulkan Claude.

```
Karakter: (siapa dia? orang, hewan, robot, atau benda hidup)
Nama:
Rambut / kepala:
Baju:
Ciri khas: (satu hal yang membuat orang langsung ingat)
Warna utama:
Sifat:
```

Boleh juga ditulis satu kalimat, melampirkan sketsa, atau menjawab "terserah" untuk melihat tiga pilihan.

![Tiga karakter yang dibuat dari permintaan berbeda](images/custom-characters.jpg)

Karaktermu disimpan di `main-character.js`. Lampirkan berkas itu di film berikutnya supaya tokohnya tetap sama. Tinggi, bentuk badan, dan kepala bulatnya mengikuti gaya animasi ini, jadi pembedanya ada di kepala, baju, warna, dan ciri khasnya.

Satu film menghabiskan banyak jatah pemakaian Claude, jadi sebaiknya pakai paket berbayar dan model terkuat di akunmu.

### Kalau memakai AI selain Claude

Langkahnya sama. Urutannya dijaga oleh `flow.py`: karaktermu harus kamu setujui dulu, storyboard baru bisa dibuat sesudah suaramu ada, animasi menunggu persetujuanmu, dan video akhir terkunci sampai lolos cek mutu. Kalau AI-nya mulai melompat atau lupa urutan, tulis:

```
Jalankan python3 tools/flow.py di folder proyek, lalu kerjakan hanya tahap yang ditampilkan.
```

Pilih model terkuat yang bisa melihat gambar. `flow.py` menjaga urutan dan syaratnya, tetapi selera gambar dan leluconnya tetap bergantung pada modelnya.

## Render

Di Claude Code, Codex, Gemini CLI, Antigravity, dan OpenCode, videonya dirender langsung di komputermu. Dari chat Claude biasa, kamu merender sendiri dari ZIP yang dikirim.

Siapkan laptopnya sekali saja. Pasang [Google Chrome](https://www.google.com/chrome/), lalu di Terminal:

```
# Mac, butuh Homebrew dari https://brew.sh
brew install node ffmpeg

# Windows, buka Terminal baru setelah selesai
winget install OpenJS.NodeJS.LTS
winget install Gyan.FFmpeg
```

Setiap ada film baru, ekstrak ZIP-nya, buka Terminal di folder itu, dan jalankan:

```
node render.mjs
```

Videonya ada di folder `output`, tanpa watermark. Kalau laptopmu lambat, pakai `node render.mjs --ringan`: kira-kira dua kali lebih cepat, gambarnya sedikit kurang tajam.

![Matahari terbenam, hujan, dan malam](images/special-shots.jpg)

Shot dengan lantai basah atau lampu malam seperti di atas butuh waktu render kira-kira dua kali lebih lama.

## Memperbarui

Di web atau desktop, buka marketplace `kisalora` di halaman Plugins dan pilih **Check for updates**. Di Claude Code, jalankan `/plugin marketplace update kisalora`. Di AI lain, buka folder `kisalora-animation`, lalu jalankan `git pull` dan `python3 install.py`.

Versi baru dipakai mulai chat berikutnya. Film yang sudah telanjur dibuat tetap memakai versi lamanya.

## Lisensi

Videonya milikmu. Boleh dipakai untuk apa saja, termasuk iklan, pesanan klien, dan konten yang dimonetisasi, tanpa royalti dan tanpa wajib menyebut Kisalora.

Skill-nya tetap milik Kisalora. Boleh dipakai gratis dan diubah untuk filmmu sendiri, tetapi **tidak boleh diperjualbelikan**, termasuk versi ubahannya atau sebagai bagian dari kelas, paket, dan layanan berbayar. Kalau mau membagikannya, kirim saja link repo ini.

Tokoh dan film contoh di sini milik channel Kisalora, jadi buat tokoh utamamu sendiri. Aturan lengkapnya ada di [LICENSE](LICENSE), dan lisensi mesin 3D serta hurufnya di [LICENSES.txt](LICENSES.txt).

Asisten AI yang membaca repo ini: clone dulu seluruh repo, jangan hanya membaca halaman ini, lalu ikuti [AGENTS.md](AGENTS.md).
