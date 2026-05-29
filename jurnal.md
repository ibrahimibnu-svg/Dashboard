# Jurnal Vibecoding & Rekayasa Perangkat Lunak

**Nama:** [IBRAHIM IBNU ABBAS]

**Kelas:** [11]

**Nama Proyek:** Dashboard Aplikasi Cuaca (Weather Dashboard)

**Link Vercel:** [Tautan Live Vercel]

---

## 🏗️ 1. Definisi Stack & Arsitektur

*Jelaskan perencanaan tingkat tinggi (high-level planning) dari aplikasimu sebelum mulai menulis kode. Seorang arsitek perangkat lunak harus tahu alat apa yang dipakai dan di mana meletakkannya.*

- **Lingkungan Pengembangan:** ReactJS dengan Vite
- **Routing:** Tidak digunakan — aplikasi ini single page, seluruh konten tampil di satu halaman dashboard
- **Styling:** CSS Modules (`.module.css`) — setiap komponen memiliki file CSS-nya sendiri agar style terisolasi dan tidak saling menimpa antar komponen
- **Manajemen State:** `useState` (React Hook) — untuk menyimpan preferensi satuan suhu (Celsius / Fahrenheit)
- **Data:** Objek dan Array of Objects lokal di folder `src/data/` — tanpa fetching API eksternal
- **AI Code Editor / LLM Assistant:** Claude (Anthropic)

---

**Alasan Pemisahan Komponen:**

*Tuliskan alasan logismu mengapa kamu membagi komponen seperti Header, Footer, atau Card. Bagaimana struktur folder `src/components` milikmu?*

> Saya membagi dashboard menjadi beberapa komponen dengan alasan berikut:
>
> **Navbar.jsx** — Dipisah karena bertanggung jawab atas satu hal saja: menampilkan judul aplikasi dan menyediakan tombol toggle satuan suhu (°C / °F). Dengan dipisah, komponen lain tidak perlu tahu tentang navigasi — mereka hanya menerima nilai `isCelsius` sebagai props.
>
> **HeroCard.jsx** — Dipisah karena merupakan elemen visual paling dominan di dashboard. Komponen ini menampilkan cuaca utama hari ini (kota, suhu, kondisi, ikon). Memisahkannya memudahkan pengaturan layout dan styling-nya secara mandiri tanpa mengganggu komponen lain.
>
> **StatGrid.jsx dan StatItem.jsx** — `StatGrid` adalah wrapper grid untuk detail cuaca (kelembapan, angin, tekanan, dll), sedangkan `StatItem` adalah komponen reusable untuk satu item detail. Dengan memisahkan `StatItem`, saya cukup mendefinisikan satu tampilan lalu merender banyak item menggunakan `.map()` — tidak perlu menulis HTML yang sama berulang-ulang.
>
> **HourlyForecast.jsx** — Dipisah karena memiliki layout scroll horizontal yang unik dan berbeda dari bagian lain dashboard. Mengisolasinya ke komponen sendiri membuat CSS Modules-nya tidak bocor ke komponen lain.
>
> **DailyForecast.jsx** — Dipisah karena data prakiraan 5 hari di-render dengan `.map()` dari array terpisah (`forecastData.js`). Memisahkan komponen ini membuat alur data lebih jelas: data masuk dari props, diproses dengan `.map()`, keluar sebagai deretan card hari.
>
> **CityPanel.jsx** — Dipisah karena berfungsi sebagai panel perbandingan kota lain yang independen. Data dan logika tampilannya tidak ada hubungannya dengan cuaca utama, sehingga lebih bersih jika dikelola di komponen tersendiri.

**Struktur folder `src/components`:**

```
src/
├── data/
│   ├── weatherData.js        ← Object cuaca utama hari ini
│   ├── forecastData.js       ← Array prakiraan 5 hari ke depan
│   ├── hourlyData.js         ← Array prakiraan per jam (6 slot)
│   └── citiesData.js         ← Array 3 kota perbandingan
├── components/
│   ├── Navbar/
│   │   ├── Navbar.jsx        ← Judul app + toggle °C/°F
│   │   └── Navbar.module.css
│   ├── HeroCard/
│   │   ├── HeroCard.jsx      ← Cuaca utama hari ini
│   │   └── HeroCard.module.css
│   ├── StatGrid/
│   │   ├── StatGrid.jsx      ← Grid wrapper detail cuaca
│   │   ├── StatGrid.module.css
│   │   ├── StatItem.jsx      ← Satu item detail (reusable)
│   │   └── StatItem.module.css
│   ├── HourlyForecast/
│   │   ├── HourlyForecast.jsx
│   │   └── HourlyForecast.module.css
│   ├── DailyForecast/
│   │   ├── DailyForecast.jsx
│   │   └── DailyForecast.module.css
│   └── CityPanel/
│       ├── CityPanel.jsx
│       └── CityPanel.module.css
├── App.jsx                   ← State utama + import semua data
├── App.module.css
└── main.jsx
```

---

## 🗣️ 2. Strategi Prompting

*Vibecoding membutuhkan kemampuan komunikasi yang jelas dengan AI. Tuliskan 1 atau 2 prompt andalan yang kamu gunakan untuk membangun fitur kompleks.*

**Prompt 1 (Fokus pada Logika / State — Toggle Satuan Suhu):**

> "Di App.jsx saya punya state `isCelsius` (boolean, default true) dari useState. Buatkan logika konversi suhu yang diteruskan ke semua komponen anak sebagai props.
>
> Aturannya:
> - Jika `isCelsius` true, tampilkan suhu apa adanya (dalam °C)
> - Jika `isCelsius` false, konversi ke Fahrenheit dengan rumus: °F = (°C × 9/5) + 32
> - Fungsi konversi dibuat di file `src/utils/hitungSuhu.js` dan diimport di App.jsx
> - Semua komponen yang menampilkan angka suhu (HeroCard, DailyForecast, HourlyForecast, CityPanel) menerima nilai suhu yang sudah dikonversi via props — bukan melakukan konversi sendiri
>
> Sertakan juga tombol toggle di Navbar yang mengubah nilai isCelsius saat diklik, dan tampilkan label satuan yang aktif (°C atau °F)."

**Prompt 2 (Fokus pada UI / CSS Modules):**

> "Buatkan komponen HeroCard.jsx untuk menampilkan cuaca utama hari ini. Komponen ini menerima props: kota, negara, suhu, kondisi, ikon, dan isCelsius.
>
> Tampilan yang diinginkan:
> - Background gelap (navy/biru tua) dengan teks putih
> - Suhu ditampilkan besar di tengah (font size minimal 4rem)
> - Kondisi cuaca (misal: Berawan) di bawah angka suhu
> - Nama kota dan negara di bagian atas
> - Ikon cuaca menggunakan emoji (☀️ 🌥️ 🌧️ ❄️) berdasarkan nilai props `ikon`
> - Border radius besar dan padding luas agar terlihat seperti card modern
>
> Gunakan CSS Modules. Semua class name menggunakan camelCase. Tidak ada styling inline maupun CSS global di dalam komponen ini."

---

**Hasil Evaluasi Prompt:**

*Apakah AI langsung memberikan kode yang benar? Atau kamu harus mengoreksi prompt tersebut? Jelaskan.*

> **Prompt 1** perlu 1 kali iterasi. Pada percobaan pertama, AI meletakkan fungsi konversi langsung di dalam masing-masing komponen anak — bukan di `utils/hitungSuhu.js` seperti yang saya minta. Setelah saya tegaskan bahwa konversi harus terpusat di satu tempat dan nilai yang sudah dikonversi diteruskan via props, AI merevisi strukturnya dengan benar. Pelajaran: constraint tentang "di mana logika diletakkan" harus disebutkan secara eksplisit.
>
> **Prompt 2** langsung menghasilkan kode yang mendekati sempurna. Karena saya menyebutkan detail visual secara spesifik (warna background, ukuran font, border radius), AI tidak perlu menebak-nebak desain yang saya inginkan. Penyesuaian kecil hanya dilakukan pada warna teks agar kontras lebih baik di layar mobile.
>
> **Kesimpulan:** Untuk prompt yang menyangkut UI, semakin detail deskripsi visual yang diberikan, semakin akurat hasilnya. Untuk prompt yang menyangkut logika/arsitektur, harus eksplisit tentang di mana kode diletakkan dan bagaimana data mengalir antar komponen.

---

## 🐛 3. Log Problem Solving

*Programmer sejati belajar dari error warna merah. Ceritakan minimal 1 masalah/bug paling menantang yang kamu temui selama satu pekan ini.*

- **Deskripsi Error / Bug:**

    > Setelah mengklik tombol toggle °C/°F di Navbar, angka suhu di **HeroCard** berubah dengan benar, namun angka suhu di **DailyForecast** dan **HourlyForecast** tidak ikut berubah — tetap menampilkan nilai Celsius meski sudah beralih ke Fahrenheit. Ada komponen yang tidak reaktif terhadap perubahan state `isCelsius`.

- **Langkah Investigasi:**

    > Langkah pertama saya adalah menambahkan `console.log("isCelsius:", isCelsius)` di dalam fungsi render setiap komponen yang bermasalah untuk memastikan apakah props `isCelsius` benar-benar diterima.
    >
    > Dari log, ternyata `DailyForecast` dan `HourlyForecast` tidak mencetak apapun — artinya props `isCelsius` tidak sampai ke komponen tersebut. Saya lalu menelusuri ke `App.jsx` dan menemukan bahwa saya lupa meneruskan props `isCelsius` ke kedua komponen itu. Props hanya diteruskan ke `HeroCard` dan `CityPanel`, sementara `DailyForecast` dan `HourlyForecast` dipanggil tanpa props apapun.

- **Kolaborasi dengan AI:**

    > Saya memberikan prompt berikut ke AI:
    >
    > *"Saya punya bug di React. State `isCelsius` ada di App.jsx dan sudah diteruskan ke HeroCard dan CityPanel, tapi saya lupa meneruskannya ke DailyForecast dan HourlyForecast. Akibatnya dua komponen itu tidak reaktif saat toggle diklik.*
    >
    > *Tolong tunjukkan cara yang benar untuk meneruskan props `isCelsius` dan fungsi konversi suhu ke seluruh komponen yang membutuhkannya di App.jsx, dan jelaskan pola props drilling yang digunakan."*
    >
    > AI menjelaskan pola props drilling dengan jelas dan menunjukkan letak yang tepat di JSX `App.jsx` untuk menambahkan props yang hilang.

- **Solusi Akhir:**

    > Masalahnya murni human error — props `isCelsius` tidak diteruskan ke semua komponen yang membutuhkannya. Solusinya sederhana: tambahkan `isCelsius={isCelsius}` pada pemanggilan `<DailyForecast>` dan `<HourlyForecast>` di `App.jsx`.
    >
    > Pelajaran yang lebih dalam: dalam React, state tidak "menyebar" secara otomatis ke semua komponen — ia harus secara eksplisit diteruskan sebagai props ke setiap komponen anak yang membutuhkannya. Ini adalah konsep **props drilling** yang wajib dipahami. Jika banyak komponen membutuhkan state yang sama, solusi yang lebih baik ke depannya adalah menggunakan Context API — tapi untuk skala proyek ini, props drilling sudah cukup.

---

## 🎯 4. Refleksi Pribadi

*Setelah 1 pekan mengerjakan proyek ini dengan metode Vibecoding, pelajaran berharga apa yang kamu dapatkan tentang peran manusia sebagai 'Arsitek' dibandingkan AI sebagai 'Asisten Pengetik'?*

> Mini Project 3 ini jauh lebih kompleks dari proyek sebelumnya — ada banyak komponen, banyak file data, dan satu state (`isCelsius`) yang harus mengalir ke hampir semua bagian dashboard. Di sinilah saya benar-benar merasakan perbedaan antara menjadi arsitek versus sekadar pengguna AI.
>
> Ketika saya langsung meminta AI untuk "buatkan dashboard cuaca" tanpa perencanaan, hasilnya adalah kode yang jalan tapi strukturnya berantakan — semua logika tumpah di `App.jsx`, tidak ada pemisahan komponen, dan CSS ditulis sebagai inline style. Itu tidak bisa diterima.
>
> Saya kemudian mundur, merancang arsitektur terlebih dahulu: komponen apa saja yang dibutuhkan, data apa yang ada di mana, state siapa yang pegang, dan bagaimana alur props dari atas ke bawah. Setelah cetak biru itu jelas di kepala saya, barulah saya memberi instruksi ke AI — satu komponen dalam satu waktu, dengan constraint yang spesifik.
>
> Hasilnya jauh berbeda: setiap komponen bersih, setiap file CSS Modules terisolasi, dan alur data dari `App.jsx` ke komponen anak terasa logis dan mudah dibaca.
>
> Satu hal lagi yang saya pelajari: **CSS Modules bukan sekadar cara styling — ini adalah cara berpikir tentang kepemilikan**. Setiap komponen "memiliki" style-nya sendiri. Tidak ada yang bisa mengintervensi dari luar. Ini membuat debugging jauh lebih mudah karena ketika ada masalah tampilan, saya tahu persis di file mana harus mencarinya.
>
> Kesimpulan: peran saya sebagai arsitek adalah merancang sistem sebelum meminta AI menulis kodenya. Semakin matang rancangan saya, semakin sedikit waktu yang terbuang untuk memperbaiki hasil AI yang tidak sesuai ekspektasi.