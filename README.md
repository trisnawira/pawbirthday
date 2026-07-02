# 💌 Birthday Surprise Website

Website kado ulang tahun interaktif — alur: tebak PIN → "siap buka?" → reveal →
pesan → foto kenangan → "our song" → embed Spotify → surat penutup dengan
hati/bintang melayang.

## Cara pakai di VSCode

1. Buka folder ini di VSCode.
2. Install extension **Live Server** (opsional tapi enak buat preview).
3. Klik kanan `index.html` → **Open with Live Server**, atau langsung buka
   filenya di browser.

## Yang perlu kamu edit

Semua kustomisasi utama ada di **`script.js`**, bagian paling atas `CONFIG`:

```js
const CONFIG = {
  pin: "1234",                 // ganti ke tanggal lahir dia, misal "1508"
  clueText: "tanggal lahirmu (DDMM)",
  revealTitle: "today, this pretty girl turns 18!",
  photoCaption: "thank you for being part of my days...",
  ...
};
```

### Ganti foto
Taruh foto kenangan kalian di `assets/photo.jpg` (nama file harus persis sama,
atau ubah path-nya di `index.html` pada tag `<img id="memoryPhoto">`).

### Ganti pesan surat terakhir
Edit langsung teksnya di `index.html`, di dalam `<div class="letter-text">`
pada bagian `SCREEN 7 — FINAL LETTER`.

### Ganti lagu Spotify
1. Buka lagunya di Spotify (app/web).
2. Klik `...` → **Share** → **Embed track**.
3. Copy kode `src="https://open.spotify.com/embed/track/..."` dan tempel ke
   `<iframe id="spotifyFrame">` di `index.html`.

### Ganti warna / tema
Semua warna ada di `style.css` paling atas, di dalam `:root { ... }`.

## Struktur file

```
birthday-surprise/
├── index.html      → semua konten & urutan layar
├── style.css        → tampilan (warna, font, animasi)
├── script.js         → logic PIN, navigasi antar layar, animasi hati
├── assets/
│   └── photo.jpg     → taruh foto kamu di sini
└── README.md
```

## Deploy gratis (biar bisa dikirim via link)

Paling gampang pakai **Netlify Drop**: buka https://app.netlify.com/drop,
drag-and-drop folder ini, langsung dapat link untuk dikirim ke dia.
