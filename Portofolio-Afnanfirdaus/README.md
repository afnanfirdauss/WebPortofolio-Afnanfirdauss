# Portofolio Afnan Firdaus

Website portofolio pribadi berbasis React + Vite + Tailwind CSS, dengan konten bilingual (Indonesia / Inggris), proyek, sertifikat, dan formulir kontak.

## Struktur

- `src/App.jsx` — halaman utama dan susunan section.
- `src/components/` — komponen UI (navbar, preloader, modal proyek, chat widget, dll.).
- `src/data.js` — data proyek dan sertifikat.
- `src/i18n.js` — terjemahan Indonesia / Inggris.
- `src/index.css` — gaya global dan responsif.
- `public/` — aset statis: favicon, CV, screenshot proyek, `robots.txt`, `sitemap.xml`, dan `llms.txt`.

## Menjalankan

```bash
npm install
npm run dev
```

Perintah lain: `npm run build`, `npm run preview`, dan `npm run lint`.

Dari root repository, `npm run build` akan membangun aplikasi di folder ini lalu menyalin hasilnya ke `dist/` pada root untuk kebutuhan deploy.
