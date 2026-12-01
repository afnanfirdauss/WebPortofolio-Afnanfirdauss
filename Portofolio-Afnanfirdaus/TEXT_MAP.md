# Peta Teks Portofolio Afnan

Diperbarui: 2026-12-01 (setelah membersihkan teks yang tidak dipakai).

Nomor baris di bawah **berlaku pada saat file ini diperbarui**. Kalau Anda sudah mengubah file, nomor bisa bergeser. Cara paling aman tetap: **Ctrl+Shift+F → tempel potongan kalimat yang terlihat di web**.

---

## Aturan cepat

1. **Edit selalu di `src/`**, jangan di `dist/`.
   `dist/` adalah hasil `npm run build` dan akan ditimpa.
2. Sebagian besar teks UI ada di `src/i18n.js`.
3. Di `i18n.js` ada dua bahasa:
   - `id:` → baris **4–159**
   - `en:` → baris **161–316**
   - Saat ini: **baris EN = baris ID + 157**.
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

### Yang sudah dibuang

Teks berikut **sudah dihapus** karena tidak pernah tampil di web (jadi jangan dicari lagi):

- `pages.*` — tidak ada halaman/routing; semua section ada di satu halaman.
- `hero.h1a`, `hero.h1b`, `hero.h1em` (`presisi.` / `precision.`) — judul hero ditulis langsung di `HeroSection.jsx`.
- `ticker` — isi ticker berasal dari `src/stack.js`, bukan `i18n.js`.
- `preloader.right`, `preloader.preparing`, `preloader.ready` — yang dipakai hanya `preloader.loading`.
- `projects.skills`, `projects.back`, `contact.whatsapp`, `contact.cta`.
- `chat.*` — tombol chat memakai teks hardcode di `ChatWidget.jsx`.

---

## 1. Teks utama di `src/i18n.js`

### Meta dan navigasi

| Key | Baris ID | Baris EN | Isi / contoh |
|---|---:|---:|---|
| `meta.title` | 6 | 163 | `Afnan Firdaus \| Portofolio` |
| `meta.description` | 7–8 | 164–165 | `Portofolio Afnan Firdaus — full-stack developer ...` |
| `nav` | 10 | 167 | About, Project, Skill, Certificate, Process, FAQ, Contact (dipakai versi EN; versi ID hardcode di `Navbar.jsx`) |

### Preloader dan Hero

| Key | Baris ID | Baris EN | Isi / contoh |
|---|---:|---:|---|
| `preloader.loading` | 12 | 169 | MEMUAT PENGALAMAN / LOADING EXPERIENCE |
| `hero.available` | 15 | 172 | TERSEDIA UNTUK PELUANG / AVAILABLE FOR OPPORTUNITIES |
| `hero.intro` | 16–17 | 173–174 | `Halo, saya Afnan Firdaus — full-stack developer ...` |
| `hero.cta` | 18 | 175 | Lihat karya saya / Explore my work |
| `hero.talk` | 19 | 176 | Mari bicara / Let's talk |
| `hero.base` | 20 | 177 | BERDOMISILI DI INDONESIA / BASED IN INDONESIA |
| `hero.scroll` | 21 | 178 | GULIR UNTUK MENJELAJAH / SCROLL TO EXPLORE |
| `hero.rotatingPrefix` | 22 | 179 | Saya membangun / I build |
| `hero.rotatingWords` | 23 | 180 | antarmuka web., sistem yang rapi., pengalaman digital. |
| `hero.stats` | 24–29 | 181–186 | 04+, 03, 03, 100% + labelnya |

### About, Projects, Skills, Certificates

| Key | Baris ID | Baris EN | Isi / contoh |
|---|---:|---:|---|
| `about.kicker` | 32 | 189 | TENTANG / ABOUT |
| `about.h2a` | 33 | 190 | Developer yang berpikir desain. |
| `about.h2em` | 34 | 191 | Detail yang jadi kebiasaan. |
| `about.p1` | 35 | 192 | Saya suka mengubah ide menjadi produk digital ... |
| `about.p2` | 36 | 193 | Toolkit saya mencakup React, Tailwind CSS, ... |
| `about.link` | 37 | 194 | Mari berkolaborasi / Let's collaborate |
| `about.stats` | 38–42 | 195–199 | 03+, 06+, 100% + labelnya |
| `projects.kicker` | 45 | 202 | PROYEK / PROJECT |
| `projects.h2a` | 46 | 203 | Ide menjadi / Ideas into |
| `projects.h2em` | 47 | 204 | antarmuka. / interfaces. |
| `projects.desc` | 48 | 205 | Beberapa karya yang saya bangun ... |
| `projects.filters.*` | 49–54 | 206–211 | Semua, Web App, Landing Page, Sistem |
| `projects.open` | 55 | 212 | Buka detail proyek / Open project detail |
| `projects.detail` | 56 | 213 | Lihat detail / View detail |
| `projects.close` | 57 | 214 | Tutup / Close |
| `projects.challenge` | 58 | 215 | Tantangan / Challenge |
| `projects.solution` | 59 | 216 | Solusi / Solution |
| `projects.result` | 60 | 217 | Hasil / Result |
| `projects.year` | 61 | 218 | Tahun / Year |
| `projects.role` | 62 | 219 | Peran / Role |
| `projects.stack` | 63 | 220 | Stack |
| `projects.search` | 64 | 221 | Cari proyek... / Search projects... |
| `projects.empty` | 65 | 222 | Tidak ada proyek yang cocok ... |
| `projects.highlights` | 66 | 223 | Sorotan / Highlights |
| `projects.gallery` | 67 | 224 | Tampilan / Views |
| `projects.prev` | 68 | 225 | Sebelumnya / Previous |
| `projects.next` | 69 | 226 | Berikutnya / Next |
| `skills.kicker` | 72 | 229 | KEAHLIAN / SKILLS |
| `skills.h2a` | 73 | 230 | Tool yang saya / Tools I work |
| `skills.h2em` | 74 | 231 | gunakan. / with. |
| `skills.stack` | 75 | 232 | STACK / TEKNOLOGI (juga dipakai sebagai aria-label ticker) |
| `certificates.kicker` | 78 | 235 | SERTIFIKAT / CERTIFICATE |
| `certificates.h2a` | 79 | 236 | Bukti / Proof of |
| `certificates.h2em` | 80 | 237 | belajar. / learning. |
| `certificates.desc` | 81 | 238 | Kursus dan sertifikat yang membentuk ... |
| `certificates.completion` | 82 | 239 | SERTIFIKAT PENYELESAIAN / CERTIFICATE OF COMPLETION |

### Process, FAQ, Contact, Footer

| Key | Baris ID | Baris EN | Isi / contoh |
|---|---:|---:|---|
| `process.kicker` | 85 | 242 | PROSES KERJA / HOW I WORK |
| `process.h2a` | 86 | 243 | Cara saya / A simple |
| `process.h2em` | 87 | 244 | bekerja. / process. |
| `process.desc` | 88 | 245 | Empat langkah sederhana dari ide hingga produksi. |
| `process.steps` | 89–106 | 246–263 | Bicarakan, Rencanakan, Bangun, Rilis + penjelasannya |
| `faq.kicker` | 109 | 266 | PERTANYAAN UMUM / FAQ |
| `faq.h2a` | 110 | 267 | Yang sering / Questions I |
| `faq.h2em` | 111 | 268 | ditanyakan. / often get. |
| `faq.desc` | 112 | 269 | Jawaban singkat sebelum kita mulai bekerja sama. |
| `faq.items` | 113–130 | 270–287 | 4 pertanyaan + jawaban |
| `contact.kicker` | 133 | 290 | HUBUNGI SAYA / GET IN TOUCH |
| `contact.overline` | 134 | 291 | ADA PROYEK DALAM PIKIR? / HAVE A PROJECT IN MIND? |
| `contact.h2a` | 135 | 292 | Mari buat / Let's make |
| `contact.h2em` | 136 | 293 | sesuatu yang hebat. / something great. |
| `contact.email` | 137 | 294 | Kirim email / Send email |
| `contact.downloadCv` | 138 | 295 | Unduh CV / Download CV |
| `contact.form.title` | 140 | 297 | Ceritakan proyek Anda / Tell me about your project |
| `contact.form.name` | 141 | 298 | Nama / Name |
| `contact.form.namePlaceholder` | 142 | 299 | Nama Anda / Your name |
| `contact.form.message` | 143 | 300 | Pesan singkat / Short message |
| `contact.form.messagePlaceholder` | 144 | 301 | Ceritakan kebutuhan, target, dan perkiraan ... |
| `contact.form.submit` | 145 | 302 | Kirim via WhatsApp / Send via WhatsApp |
| `contact.form.note` | 146 | 303 | Form ini membuka WhatsApp dengan pesan ... |
| `contact.form.template` | 147–148 | 304–305 | `Halo Afnan, saya {name}. ...` |
| `contact.bottom1` | 150 | 307 | `AFNAN FIRDAUS © 2026` |
| `contact.bottom2` | 151 | 308 | DIBUAT DENGAN RASA PENASARAN DI INDONESIA |
| `footer.tagline` | 154 | 311 | Membangun pengalaman web yang rapi, cepat, dan bermakna. / Building web experiences that are polished, fast, and meaningful. |
| `footer.back` | 155 | 312 | KEMBALI KE ATAS / BACK TO TOP |
| `footer.copyright` | 156 | 313 | `© {year} Muhamad Afnan Firdaus` |
| `footer.built` | 157 | 314 | DIBUAT DENGAN REACT & VITE / BUILT WITH REACT & VITE |

---

## 2. Teks yang ditulis langsung di komponen

Ini **tidak** ada di `i18n.js`. Edit di file ini.

| File | Baris | Teks ID | Teks EN / catatan |
|---|---:|---|---|
| `src/components/Navbar.jsx` | 3 | `Tentang, Proyek, Keahlian, Sertifikat, Proses, FAQ, Kontak` | Label nav bahasa ID. Untuk EN lihat `i18n.js` `nav`. |
| `src/components/Navbar.jsx` | 62 | `AFNAN/DEV` | Brand. Juga muncul di `Preloader.jsx:111` dan `Footer.jsx:11`. |
| `src/components/Navbar.jsx` | 81, 89 | `ID`, `EN` | Tombol bahasa. |
| `src/components/Navbar.jsx` | 97 | `Switch to light theme` / `Switch to dark theme` | aria-label tombol tema. |
| `src/components/Navbar.jsx` | 103, 126 | `Mulai Proyek` | `Start a project` (muncul 2×: desktop & mobile). |
| `src/components/HeroSection.jsx` | 39–41 | `Muhamad`, `Afnan`, `Firdaus` | Judul besar hero (pengganti `hero.h1a/h1b/h1em`). |
| `src/components/HeroSection.jsx` | 60 | `AF / {tahun}` | Tahun otomatis dari `new Date()`. |
| `src/components/HeroSection.jsx` | 65–68 | `React`, `JavaScript`, `Laravel`, `Tailwind CSS` | Tag di samping foto. |
| `src/components/HeroSection.jsx` | 87 | `{t.hero.base}` | Dari `i18n.js`. |
| `src/components/HeroSection.jsx` | 92 | `BERDOMISILI DI INDONESIA` | `BASED IN INDONESIA`. **Duplikat** dengan `hero.base`. |
| `src/components/AboutSection.jsx` | 3–7 | `FOKUS / Frontend & full-stack development`, `LOKASI / Indonesia — remote worldwide`, `SAAT INI / Menerima proyek & kolaborasi` | Fakta singkat ID. |
| `src/components/AboutSection.jsx` | 9–12 | `FOCUS`, `LOCATION`, `NOW`, `Open to projects & collaborations` | Fakta singkat EN. |
| `src/components/AboutSection.jsx` | 28 | `AF / {tahun}` | Tahun otomatis. |
| `src/components/AboutSection.jsx` | 41 | `FAKTA SINGKAT` | `QUICK FACTS`. |
| `src/components/ServicesSection.jsx` | 11–48 | `UX & UI`, `Web & Mobile App`, `Design & Creative`, `Development` + deskripsi ID/EN | Kartu layanan. |
| `src/components/ServicesSection.jsx` | 54 | `LAYANAN` | `SERVICES`. Teks hardcode, tidak ada di `i18n.js`. |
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
| `src/components/ContactSection.jsx` | 51–52 | `Ceritakan idemu. ...` | `Tell me your idea. ...` |
| `src/components/ContactSection.jsx` | 60 | `AF / CONTACT` | Label dekoratif. |
| `src/components/ContactSection.jsx` | 95 | `Email disalin` | `Email copied`. |
| `src/components/ChatWidget.jsx` | 5–7 | `Halo Afnan, saya ingin mendiskusikan sebuah proyek.` | `Hi Afnan, I would like to discuss a project.` |
| `src/components/ChatWidget.jsx` | 15–16 | `Chat WhatsApp` | `Chat on WhatsApp` (aria-label & title). |
| `src/components/ChatWidget.jsx` | 18 | `WA` | Teks di tombol chat mengambang. |
| `src/components/Preloader.jsx` | 111 | `AFNAN/DEV` | Brand saat loading. |
| `src/components/Icons.jsx` | 117, 125, 145, 153, 161–162 | `National`, `motherbird`, `Adobe`, `SUBWAY`, `[c]`, `codecademy` | Nama badge pada ilustrasi sertifikat. |
| `src/components/Footer.jsx` | 11 | Logo `AFNAN/DEV` | Mengikuti wordmark di navbar/preloader; semua teks footer memakai `t.footer.*`. |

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

Chip skill kecil ada di `src/stack.js` baris **3–11**:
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
| `Afnan Firdaus \| Portofolio` | `index.html:34` | `i18n.js:6` / `163` |
| `Portofolio Afnan Firdaus — full-stack developer ...` | `index.html:35` | `i18n.js:7–8` / `164–165` |
| `BERDOMISILI DI INDONESIA` | `i18n.js:20` / `177` | `HeroSection.jsx:92` |
| `AFNAN/DEV` | `Navbar.jsx:62` | `Preloader.jsx:111`, `Footer.jsx:11` |
| `Muhamad Afnan Firdaus` | `HeroSection.jsx:39–41` | `i18n.js:156` / `313` (`footer.copyright`) |

Catatan: `KEMBALI KE ATAS` dan `LAYANAN / SERVICES` sekarang hanya punya satu sumber masing-masing (`i18n.js:155`/`312` dan `ServicesSection.jsx:54`).

---

## 6. Contoh workflow mengedit

Misal mau mengubah kalimat hero:

1. Lihat di web: `Halo, saya Afnan Firdaus — full-stack developer ...`
2. Ctrl+Shift+F → cari `Halo, saya Afnan Firdaus`.
3. Hasil: `src/i18n.js:17` (dan `:174` untuk English).
4. Edit isi dalam tanda kutip:

   ```js
   intro:
     'Halo, saya Afnan Firdaus — full-stack developer yang membangun pengalaman web modern, rapi, dan berguna.',
   ```

5. Ubah juga baris **174** kalau mau versi English ikut berubah.
6. Simpan (UTF-8). Cek di browser.
7. Jalankan `npm run build` kalau mau publish.
