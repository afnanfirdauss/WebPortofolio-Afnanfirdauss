# Peta Teks Portofolio Afnan

Dibuat: 2026-11-30.

Nomor baris di bawah **berlaku pada saat file ini dibuat**. Kalau Anda sudah mengubah file, nomor bisa bergeser. Cara paling aman tetap: **Ctrl+Shift+F → tempel potongan kalimat yang terlihat di web**.

---

## Aturan cepat

1. **Edit selalu di `src/`**, jangan di `dist/`.
   `dist/` adalah hasil `npm run build` dan akan ditimpa.
2. Sebagian besar teks UI ada di `src/i18n.js`.
3. Di `i18n.js` ada dua bahasa:
   - `id:` → baris **4–241**
   - `en:` → baris **243–480**
   - Saat ini: **baris EN = baris ID + 239**.
4. Kalau di komponen Anda melihat `{t.hero.intro}`, teks aslinya ada di `i18n.js` → key `hero.intro`.
5. Kalau di komponen Anda melihat `{lang === 'id' ? 'A' : 'B'}`, **dua-duanya** harus diganti di komponen itu.
6. Simpan dengan **UTF-8**. Karakter benar adalah `—` dan `©`.
   Jangan sampai berubah jadi `ΓÇö` atau `┬⌐`.
7. Setelah simpan:
   - `npm run dev` → web langsung berubah (hot reload).
   - `npm run build` → untuk versi production.

`App.jsx` baris **71** menjelaskan kenapa `{t.xxx}` bisa menampilkan teks:

```js
const t = translations[lang]
```

---

## 1. Teks utama di `src/i18n.js`

### Meta, nav, dan halaman

| Key | Baris ID | Baris EN | Isi / contoh |
|---|---:|---:|---|
| `meta.title` | 6 | 245 | `Afnan Firdaus \| Portofolio` |
| `meta.description` | 7–8 | 246–247 | `Portofolio Afnan Firdaus — full-stack developer ...` |
| `nav` | 10 | 249 | About, Project, Skill, Certificate, Process, FAQ, Contact |
| `pages.navAria` | 12 | 251 | Navigasi utama / Main navigation |
| `pages.loading` | 13 | 252 | MEMUAT HALAMAN / LOADING PAGE |
| `pages.home.crumb` | 15 | 254 | BERANDA / HOME |
| `pages.home.title` | 16 | 255 | Halo, saya Afnan. / Hello, I am Afnan. |
| `pages.home.lead` | 17 | 256 | Full-stack developer yang membangun ... |
| `pages.home.explore` | 18 | 257 | JELAJAHI / EXPLORE |
| `pages.home.exploreH2a` | 19 | 258 | Pilih satu / Pick a |
| `pages.home.exploreH2em` | 20 | 259 | halaman. / page. |
| `pages.home.exploreLead` | 21–22 | 260–261 | Setiap bagian punya halamannya sendiri ... |
| `pages.about.crumb` | 25 | 264 | TENTANG / ABOUT |
| `pages.about.title` | 26 | 265 | Developer yang berpikir desain. |
| `pages.about.lead` | 27 | 266 | Sedikit cerita tentang cara saya bekerja ... |
| `pages.projects.crumb` | 30 | 269 | PROYEK / PROJECTS |
| `pages.projects.title` | 31 | 270 | Ide menjadi antarmuka. / Ideas into interfaces. |
| `pages.projects.lead` | 32 | 271 | Jelajahi karya yang saya bangun ... |
| `pages.certificates.crumb` | 35 | 274 | SERTIFIKAT / CERTIFICATES |
| `pages.certificates.title` | 36 | 275 | Belajar yang terus berlanjut. / Always learning. |
| `pages.certificates.lead` | 37 | 276 | Sertifikat yang saya peroleh ... |
| `pages.services.crumb` | 40 | 279 | LAYANAN / SERVICES |
| `pages.services.title` | 41 | 280 | Dari ide menjadi produk. / From idea to product. |
| `pages.services.lead` | 42 | 281 | Riset, desain, dan kode produksi ... |
| `pages.skills.crumb` | 45 | 284 | KEAHLIAN / SKILLS |
| `pages.skills.title` | 46 | 285 | Tool yang saya pakai. / The tools I use. |
| `pages.skills.lead` | 47 | 286 | Teknologi yang saya pilih sesuai kebutuhan ... |
| `pages.process.crumb` | 50 | 289 | PROSES / PROCESS |
| `pages.process.title` | 51 | 290 | Cara saya bekerja. / How I work. |
| `pages.process.lead` | 52 | 291 | Empat langkah sederhana dari ide hingga produksi. |
| `pages.faq.crumb` | 55 | 294 | FAQ |
| `pages.faq.title` | 56 | 295 | Pertanyaan umum. / Common questions. |
| `pages.faq.lead` | 57 | 296 | Jawaban singkat sebelum kita mulai bekerja sama. |
| `pages.contact.crumb` | 60 | 299 | KONTAK / CONTACT |
| `pages.contact.title` | 61 | 300 | Mari kita bahas ide Anda. / Let us talk about your idea. |
| `pages.contact.lead` | 62 | 301 | Ceritakan kebutuhan proyek Anda — saya siap ... |
| `pages.notFound.crumb` | 65 | 304 | TIDAK DITEMUKAN / NOT FOUND |
| `pages.notFound.title` | 66 | 305 | Halaman tidak ditemukan. / Page not found. |
| `pages.notFound.lead` | 67 | 306 | Halaman yang Anda cari tidak tersedia ... |
| `pages.notFound.back` | 68 | 307 | Kembali ke beranda / Back to home |

### Preloader dan Hero

| Key | Baris ID | Baris EN | Isi / contoh |
|---|---:|---:|---|
| `preloader.right` | 72 | 311 | PORTFOLIO / 2026 |
| `preloader.loading` | 73 | 312 | MEMUAT PENGALAMAN / LOADING EXPERIENCE |
| `preloader.preparing` | 74 | 313 | MENYIAPKAN / PREPARING |
| `preloader.ready` | 75 | 314 | SIAP / READY |
| `hero.available` | 78 | 317 | TERSEDIA UNTUK PELUANG / AVAILABLE FOR OPPORTUNITIES |
| `hero.h1a` | 79 | 318 | Membangun pengalaman digital / Crafting digital |
| `hero.h1b` | 80 | 319 | dengan / experiences with |
| `hero.h1em` | 81 | 320 | presisi. / precision. |
| `hero.intro` | 82–83 | 321–322 | `Halo, saya Afnan Firdaus — full-stack developer ...` |
| `hero.cta` | 84 | 323 | Lihat karya saya / Explore my work |
| `hero.talk` | 85 | 324 | Mari bicara / Let's talk |
| `hero.base` | 86 | 325 | BERDOMISILI DI INDONESIA / BASED IN INDONESIA |
| `hero.scroll` | 87 | 326 | GULIR UNTUK MENJELAJAH / SCROLL TO EXPLORE |
| `hero.rotatingPrefix` | 88 | 327 | Saya membangun / I build |
| `hero.rotatingWords` | 89 | 328 | antarmuka web., sistem yang rapi., pengalaman digital. |
| `hero.stats` | 90–95 | 329–334 | 04+, 03, 03, 100% + labelnya |

### Ticker, About, Projects, Skills, Certificates

| Key | Baris ID | Baris EN | Isi / contoh |
|---|---:|---:|---|
| `ticker` | 97–103 | 336–342 | PENGEMBANGAN FRONTEND, BERPIKIR UI / UX, ... |
| `about.kicker` | 105 | 344 | TENTANG / ABOUT |
| `about.h2a` | 106 | 345 | Developer yang berpikir desain. |
| `about.h2em` | 107 | 346 | Detail yang jadi kebiasaan. |
| `about.p1` | 108 | 347 | Saya suka mengubah ide menjadi produk digital ... |
| `about.p2` | 109 | 348 | Toolkit saya mencakup React, Tailwind CSS, ... |
| `about.link` | 110 | 349 | Mari berkolaborasi / Let's collaborate |
| `about.stats` | 111–115 | 350–354 | 03+, 06+, 100% + labelnya |
| `projects.kicker` | 118 | 357 | PROYEK / PROJECT |
| `projects.h2a` | 119 | 358 | Ide menjadi / Ideas into |
| `projects.h2em` | 120 | 359 | antarmuka. / interfaces. |
| `projects.desc` | 121 | 360 | Beberapa karya yang saya bangun ... |
| `projects.filters.*` | 122–127 | 361–366 | Semua, Web App, Landing Page, Sistem |
| `projects.open` | 128 | 367 | Buka detail proyek / Open project detail |
| `projects.detail` | 129 | 368 | Lihat detail / View detail |
| `projects.close` | 130 | 369 | Tutup / Close |
| `projects.challenge` | 131 | 370 | Tantangan / Challenge |
| `projects.solution` | 132 | 371 | Solusi / Solution |
| `projects.result` | 133 | 372 | Hasil / Result |
| `projects.year` | 134 | 373 | Tahun / Year |
| `projects.role` | 135 | 374 | Peran / Role |
| `projects.stack` | 136 | 375 | Stack |
| `projects.search` | 137 | 376 | Cari proyek... / Search projects... |
| `projects.empty` | 138 | 377 | Tidak ada proyek yang cocok ... |
| `projects.skills` | 139 | 378 | Keahlian / Skills |
| `projects.highlights` | 140 | 379 | Sorotan / Highlights |
| `projects.gallery` | 141 | 380 | Tampilan / Views |
| `projects.back` | 142 | 381 | Kembali ke proyek / Back to projects |
| `projects.prev` | 143 | 382 | Sebelumnya / Previous |
| `projects.next` | 144 | 383 | Berikutnya / Next |
| `skills.kicker` | 147 | 386 | KEAHLIAN / SKILLS |
| `skills.h2a` | 148 | 387 | Tool yang saya / Tools I work |
| `skills.h2em` | 149 | 388 | gunakan. / with. |
| `skills.stack` | 150 | 389 | STACK / TEKNOLOGI |
| `certificates.kicker` | 153 | 392 | SERTIFIKAT / CERTIFICATE |
| `certificates.h2a` | 154 | 393 | Bukti / Proof of |
| `certificates.h2em` | 155 | 394 | belajar. / learning. |
| `certificates.desc` | 156 | 395 | Kursus dan sertifikat yang membentuk ... |
| `certificates.completion` | 157 | 396 | SERTIFIKAT PENYELESAIAN / CERTIFICATE OF COMPLETION |

### Process, FAQ, Contact, Footer, Chat

| Key | Baris ID | Baris EN | Isi / contoh |
|---|---:|---:|---|
| `process.kicker` | 160 | 399 | PROSES KERJA / HOW I WORK |
| `process.h2a` | 161 | 400 | Cara saya / A simple |
| `process.h2em` | 162 | 401 | bekerja. / process. |
| `process.desc` | 163 | 402 | Empat langkah sederhana dari ide hingga produksi. |
| `process.steps` | 164–181 | 403–420 | Bicarakan, Rencanakan, Bangun, Rilis + penjelasannya |
| `faq.kicker` | 184 | 423 | PERTANYAAN UMUM / FAQ |
| `faq.h2a` | 185 | 424 | Yang sering / Questions I |
| `faq.h2em` | 186 | 425 | ditanyakan. / often get. |
| `faq.desc` | 187 | 426 | Jawaban singkat sebelum kita mulai bekerja sama. |
| `faq.items` | 188–205 | 427–444 | 4 pertanyaan + jawaban (termasuk baris 195 / 434) |
| `contact.kicker` | 208 | 447 | HUBUNGI SAYA / GET IN TOUCH |
| `contact.overline` | 209 | 448 | ADA PROYEK DALAM PIKIR? / HAVE A PROJECT IN MIND? |
| `contact.h2a` | 210 | 449 | Mari buat / Let's make |
| `contact.h2em` | 211 | 450 | sesuatu yang hebat. / something great. |
| `contact.email` | 212 | 451 | Kirim email / Send email |
| `contact.whatsapp` | 213 | 452 | Chat WhatsApp / Chat on WhatsApp |
| `contact.downloadCv` | 214 | 453 | Unduh CV / Download CV |
| `contact.cta` | 215 | 454 | Mulai percakapan / Start a conversation |
| `contact.form.title` | 217 | 456 | Ceritakan proyek Anda / Tell me about your project |
| `contact.form.name` | 218 | 457 | Nama / Name |
| `contact.form.namePlaceholder` | 219 | 458 | Nama Anda / Your name |
| `contact.form.message` | 220 | 459 | Pesan singkat / Short message |
| `contact.form.messagePlaceholder` | 221 | 460 | Ceritakan kebutuhan, target, dan perkiraan ... |
| `contact.form.submit` | 222 | 461 | Kirim via WhatsApp / Send via WhatsApp |
| `contact.form.note` | 223 | 462 | Form ini membuka WhatsApp dengan pesan ... |
| `contact.form.template` | 224–225 | 463–464 | `Halo Afnan, saya {name}. ...` |
| `contact.bottom1` | 227 | 466 | `AFNAN FIRDAUS © 2026` |
| `contact.bottom2` | 228 | 467 | DIBUAT DENGAN RASA PENASARAN DI INDONESIA |
| `footer.back` | 230 | 469 | KEMBALI KE ATAS / BACK TO TOP |
| `chat.open` | 232 | 471 | Buka chat / Open chat |
| `chat.close` | 233 | 472 | Tutup chat / Close chat |
| `chat.title` | 234 | 473 | Mari ngobrol / Let's chat |
| `chat.status` | 235 | 474 | Biasanya membalas dalam beberapa jam ... |
| `chat.intro` | 236 | 475 | Punya pertanyaan atau ide proyek? ... |
| `chat.placeholder` | 237 | 476 | Tulis pesan singkat ... / Write a short message ... |
| `chat.send` | 238 | 477 | Kirim / Send |
| `chat.quickReplies` | 239 | 478 | Diskusi proyek, Tanya harga, Cek ketersediaan |

---

## 2. Teks yang ditulis langsung di komponen

Ini **tidak** ada di `i18n.js`. Edit di file ini.

| File | Baris | Teks ID | Teks EN / catatan |
|---|---:|---|---|
| `src/components/Navbar.jsx` | 3 | `Tentang, Proyek, Keahlian, Sertifikat, Proses, FAQ, Kontak` | Label nav bahasa ID. Untuk EN lihat `i18n.js` `nav`. |
| `src/components/Navbar.jsx` | 62 | `AFNAN/DEV` | Brand. Juga muncul di `Preloader.jsx:111`. |
| `src/components/Navbar.jsx` | 81, 89 | `ID`, `EN` | Tombol bahasa. |
| `src/components/Navbar.jsx` | 97 | `Switch to light theme` / `Switch to dark theme` | aria-label tombol tema. |
| `src/components/Navbar.jsx` | 103, 126 | `Mulai Proyek` | `Start a project` (muncul 2×: desktop & mobile). |
| `src/components/HeroSection.jsx` | 39–41 | `Muhamad`, `Afnan`, `Firdaus` | Judul besar hero. |
| `src/components/HeroSection.jsx` | 60 | `AF / {tahun}` | Tahun otomatis dari `new Date()`. |
| `src/components/HeroSection.jsx` | 65–68 | `React`, `JavaScript`, `Laravel`, `Tailwind CSS` | Tag di samping foto. |
| `src/components/HeroSection.jsx` | 87 | `{t.hero.base}` | Dari `i18n.js`. |
| `src/components/HeroSection.jsx` | 92 | `BERDOMISILI DI INDONESIA` | `BASED IN INDONESIA`. **Duplikat** dengan `hero.base`. |
| `src/components/AboutSection.jsx` | 3–7 | `FOKUS / Frontend & full-stack development`, `LOKASI / Indonesia — remote worldwide`, `SAAT INI / Menerima proyek & kolaborasi` | Fakta singkat ID. |
| `src/components/AboutSection.jsx` | 9–12 | `FOCUS`, `LOCATION`, `NOW`, `Open to projects & collaborations` | Fakta singkat EN. |
| `src/components/AboutSection.jsx` | 28 | `AF / {tahun}` | Tahun otomatis. |
| `src/components/AboutSection.jsx` | 41 | `FAKTA SINGKAT` | `QUICK FACTS`. |
| `src/components/ServicesSection.jsx` | 11–48 | `UX & UI`, `Web & Mobile App`, `Design & Creative`, `Development` + deskripsi ID/EN | Kartu layanan. |
| `src/components/ServicesSection.jsx` | 54 | `LAYANAN` | `SERVICES`. Duplikat dengan `pages.services.crumb`. |
| `src/components/ServicesSection.jsx` | 60–61 | `Berkolaborasi untuk hasil yang berdampak.` | `Collaborating for impactful results.` |
| `src/components/ServicesSection.jsx` | 65–66 | `Dari riset dan desain hingga kode produksi — satu alur kerja yang jelas.` | `From research and design to production code — one clear workflow.` |
| `src/components/SkillsSection.jsx` | 11 | `Dekatkan kursor ke skill` | `Hover a skill`. |
| `src/components/SkillsSection.jsx` | 12 | `Ketuk skill untuk mencoba` | `Tap a skill to try`. |
| `src/components/SkillsSection.jsx` | 93 | `04 /` | Angka urutan bagian, ditulis manual. |
| `src/components/CertificatesSection.jsx` | 66 | `Close` | aria-label tombol tutup lightbox. |
| `src/components/CertificatesSection.jsx` | 74 | `Buka gambar` | `Open image`. |
| `src/components/ProjectsSection.jsx` | 53 | `Filter proyek` | `Filter projects` (aria-label). |
| `src/components/ProjectsSection.jsx` | 79 | `{n} proyek ditampilkan` | `{n} projects shown`. |
| `src/components/ProjectsSection.jsx` | 88 | `Lihat` | `View` (data-cur saat hover). |
| `src/components/ProjectsSection.jsx` | 100 | `Lihat Detail` | `View detail`. |
| `src/components/ProjectModal.jsx` | 101–102 | Caption gambar dari `data.js` | `shot.id` / `shot.en`. |
| `src/components/ProjectModal.jsx` | 112 | `Lihat Repositori` | `View repository`. |
| `src/components/ContactSection.jsx` | 61 | `WA` | Badge ikon. |
| `src/components/ContactSection.jsx` | 65 | `BALAS CEPAT VIA WHATSAPP` | `QUICK REPLY ON WHATSAPP`. |
| `src/components/ContactSection.jsx` | 84 | `AF / CONTACT` | Label dekoratif. |
| `src/components/ContactSection.jsx` | 119 | `Email disalin` | `Email copied`. |
| `src/components/ChatWidget.jsx` | 5–7 | `Halo Afnan, saya ingin mendiskusikan sebuah proyek.` | `Hi Afnan, I would like to discuss a project.` |
| `src/components/ChatWidget.jsx` | 15–16 | `Chat WhatsApp` | `Chat on WhatsApp` (aria-label & title). |
| `src/components/ChatWidget.jsx` | 18 | `WA` | Teks di tombol chat mengambang. |
| `src/components/Preloader.jsx` | 111 | `AFNAN/DEV` | Brand saat loading. |
| `src/components/Icons.jsx` | 117, 125, 145, 153, 161–162 | `National`, `motherbird`, `Adobe`, `SUBWAY`, `[c]`, `codecademy` | Nama badge pada ilustrasi sertifikat. |
| `src/components/Footer.jsx` | 10 | `Muhamad Afnan Firdaus` | Nama di footer. |
| `src/components/Footer.jsx` | 12–14 | `Membangun pengalaman web yang rapi, cepat, dan bermakna.` | `Building web experiences that are polished, fast, and meaningful.` |
| `src/components/Footer.jsx` | 19–31 | `GitHub`, `Email`, `WhatsApp` | Label tautan. |
| `src/components/Footer.jsx` | 35 | `KEMBALI KE ATAS` | `BACK TO TOP`. **Duplikat** dengan `footer.back`. |
| `src/components/Footer.jsx` | 40 | `© {tahun} Muhamad Afnan Firdaus` | Tahun otomatis. |
| `src/components/Footer.jsx` | 41 | `DIBUAT DENGAN REACT & TAILWIND` | `BUILT WITH REACT & TAILWIND`. |

---

## 3. Teks proyek, skill, dan sertifikat di `src/data.js`

| Baris | Isi |
|---:|---|
| 3 | Nama file CV: `CV-Muhamad-Afnan-Firdaus.pdf` |
| 7–8 | `01`, `GoWisata`, `TRAVEL / WEB APP` |
| 11–14 | Deskripsi GoWisata ID/EN |
| 19 | Role GoWisata |
| 21–32 | Sorotan GoWisata ID/EN |
| 33–37 | Caption galeri GoWisata: Katalog destinasi, Form pemesanan, Tiket saya |
| 38–55 | Tantangan / Solusi / Hasil GoWisata ID/EN |
| 58–61 | `02`, `Jelajah Nusantara`, `TRAVEL / LANDING PAGE` |
| 62–65 | Deskripsi Jelajah Nusantara ID/EN |
| 70 | Role Jelajah Nusantara |
| 72–83 | Sorotan Jelajah Nusantara ID/EN |
| 84–88 | Caption galeri: Halaman utama, Daftar destinasi, Detail destinasi |
| 89–106 | Tantangan / Solusi / Hasil Jelajah Nusantara ID/EN |
| 109–112 | `03`, `MediQueue`, `HEALTHCARE / WEB APP` |
| 113–116 | Deskripsi MediQueue ID/EN |
| 121 | Role MediQueue |
| 123–134 | Sorotan MediQueue ID/EN |
| 135–139 | Caption galeri: Dasbor utama, Panel antrean, Laporan harian |
| 140–157 | Tantangan / Solusi / Hasil MediQueue ID/EN |
| 161–186 | Nama skill & level: React, JavaScript, Tailwind CSS, PHP / Laravel, MySQL, REST API, UI Design, Responsive Layout, Motion Detail |
| 189–198 | Sertifikat: `Frontend Development`, `SERTIFIKAT`, `2025`, `SERTIFIKAT` |
| 201 | `WHATSAPP_NUMBER` — **nomor WA masih placeholder** |
| 202 | `EMAIL` |

Chip skill kecil ada di `src/stack.js` baris **2–10**:
`Python`, `React`, `JavaScript`, `Tailwind CSS`, `PHP`, `Laravel`, `MySQL`.

---

## 4. Teks di luar React

| File | Baris | Isi |
|---|---:|---|
| `index.html` | 34 | `<title>Afnan Firdaus \| Portofolio</title>` |
| `index.html` | 35 | Meta description. **Duplikat** dengan `i18n.js` `meta.description`. |
| `public/llms.txt` | 1–3 | Ringkasan untuk AI/crawler (judul + deskripsi singkat). |

---

## 5. Teks yang muncul di dua tempat (sering bikin bingung)

Kalau Anda ubah satu tapi web tidak berubah, cek pasangannya:

| Teks | Tempat 1 | Tempat 2 |
|---|---|---|
| `Afnan Firdaus \| Portofolio` | `index.html:34` | `i18n.js:6` / `245` |
| `Portofolio Afnan Firdaus — full-stack developer ...` | `index.html:35` | `i18n.js:7–8` / `246–247` |
| `BERDOMISILI DI INDONESIA` | `i18n.js:86` / `325` | `HeroSection.jsx:92` |
| `KEMBALI KE ATAS` | `i18n.js:230` / `469` | `Footer.jsx:35` |
| `LAYANAN` / `SERVICES` | `i18n.js:40` / `279` | `ServicesSection.jsx:54` |
| `AFNAN/DEV` | `Navbar.jsx:62` | `Preloader.jsx:111` |
| `Muhamad Afnan Firdaus` | `HeroSection.jsx:39–41` | `Footer.jsx:10` |

---

## 6. Contoh workflow mengedit

Misal mau mengubah kalimat hero:

1. Lihat di web: `Halo, saya Afnan Firdaus — full-stack developer ...`
2. Ctrl+Shift+F → cari `Halo, saya Afnan Firdaus`.
3. Hasil: `src/i18n.js:83` (dan `:322` untuk English).
4. Edit isi dalam tanda kutip:

   ```js
   intro:
     'Halo, saya Afnan Firdaus — full-stack developer yang membangun pengalaman web modern, rapi, dan berguna.',
   ```

5. Ubah juga baris **322** kalau mau versi English ikut berubah.
6. Simpan (UTF-8). Cek di browser.
7. Jalankan `npm run build` kalau mau publish.
