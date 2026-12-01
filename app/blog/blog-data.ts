export type BlogCategory = "Akademik" | "Prestasi" | "Kegiatan";

export const blogCategories = [
  "Semua",
  "Akademik",
  "Prestasi",
  "Kegiatan",
] as const;

export type BlogFilterCategory = (typeof blogCategories)[number];

export type BlogPost = {
  slug: string;
  category: BlogCategory;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  detailDate?: string;
  body?: string[];
};

export type BlogPostSummary = Omit<BlogPost, "body" | "detailDate">;

export const posts: BlogPost[] = [
  {
    slug: "kolaborasi-literasi-dzaizza",
    category: "Akademik",
    date: "April 2026",
    title: "Tingkatkan Kualitas Perpustakaan, Dza'Izza Perkuat Kolaborasi Literasi",
    excerpt:
      "Program literasi baru untuk meningkatkan budaya membaca dan riset di kalangan santri DQ3.",
    image: "/images/BP3A1179.webp",
    detailDate: "15 April 2026",
    body: [
      "Pondok Pesantren Daar el-Qolam 3 Kampus Dza'Izza meresmikan program kolaborasi literasi baru bersama beberapa lembaga pendidikan tinggi. Program ini dirancang untuk meningkatkan kualitas perpustakaan dan budaya membaca di kalangan santri.",
      "Kolaborasi mencakup penambahan koleksi buku referensi, pelatihan literasi digital, dan akses jurnal akademik internasional. Para santri kini dapat mengakses lebih dari 5.000 judul buku elektronik dan ribuan jurnal melalui sistem perpustakaan digital terbaru.",
      "Kepala Perpustakaan menjelaskan bahwa program ini bertujuan menumbuhkan minat riset sejak dini. \"Kami ingin santri tidak hanya menjadi pembaca yang baik, tetapi juga peneliti yang kritis dan produktif,\" ungkapnya.",
      "Selain penambahan koleksi, perpustakaan juga melakukan renovasi ruang baca dan menambah fasilitas pendukung seperti ruang diskusi, area kerja kolaboratif, dan koneksi internet kecepatan tinggi. Renovasi diharapkan rampung pada Mei 2026.",
    ],
  },
  {
    slug: "seleksi-paskibraka-tangerang",
    category: "Prestasi",
    date: "Maret 2026",
    title: "Santri DQ3 Mengikuti Seleksi Paskibraka Kabupaten Tangerang",
    excerpt:
      "Santri Daar el-Qolam 3 berhasil lolos seleksi tingkat kecamatan dan mewakili di tingkat kabupaten.",
    image: "/images/BP3A1242.webp",
    detailDate: "22 Maret 2026",
    body: [
      "Tiga santri Pondok Pesantren Daar el-Qolam 3 berhasil lolos seleksi Paskibraka tingkat kecamatan dan akan mewakili di tingkat Kabupaten Tangerang pada tahun ini. Prestasi ini menjadi kebanggaan bagi seluruh keluarga besar pesantren.",
      "Seleksi tingkat kecamatan diikuti oleh ratusan peserta dari berbagai sekolah, dan ketiga santri DQ3 berhasil melewati tahapan ujian fisik, baris-berbaris, wawancara, serta pengetahuan kebangsaan dengan nilai sangat memuaskan.",
      "Pembina ekstrakurikuler Paskibra mengungkapkan rasa bangga atas pencapaian ini. \"Kerja keras dan disiplin santri selama ini terbayar lunas. Mereka membawa nama baik pesantren di tingkat regional,\" ujarnya.",
      "Pada tingkat kabupaten, santri akan menjalani seleksi lanjutan selama dua minggu. Jika berhasil lolos, mereka berkesempatan menjadi anggota Paskibraka resmi pada upacara peringatan HUT RI ke-81 mendatang.",
    ],
  },
  {
    slug: "seleksi-nasional-opsi-2026",
    category: "Prestasi",
    date: "Februari 2026",
    title: "Dua Santriwati Tembus Seleksi Nasional OPSI 2026",
    excerpt:
      "Pencapaian membanggakan dari santriwati DQ3 dalam Olimpiade Penelitian Siswa Indonesia.",
    image: "/images/BP3A1252.webp",
    detailDate: "10 Februari 2026",
    body: [
      "Dua santriwati Pondok Pesantren Daar el-Qolam 3 Kampus Dza'Izza berhasil tembus seleksi nasional Olimpiade Penelitian Siswa Indonesia (OPSI) 2026. Penelitian mereka berhasil bersaing dengan ribuan karya dari seluruh Indonesia.",
      "Penelitian pertama berjudul \"Pemanfaatan Limbah Pertanian sebagai Bahan Baku Bioenergi Terbarukan\", sebuah studi inovatif yang mengeksplorasi potensi lokal pesantren. Penelitian kedua berfokus pada \"Penerapan Etika Islami dalam Penggunaan Kecerdasan Buatan di Kalangan Pelajar\".",
      "Kedua karya ilmiah ini telah melalui proses penelitian selama lebih dari enam bulan dengan bimbingan intensif dari guru pembimbing. Para santriwati menggunakan metodologi penelitian campuran untuk memastikan validitas dan relevansi hasil.",
      "Final OPSI 2026 akan dilaksanakan di Jakarta pada Mei mendatang. Para santriwati akan mempresentasikan penelitian mereka di hadapan dewan juri yang terdiri dari akademisi dan peneliti senior dari berbagai perguruan tinggi negeri.",
    ],
  },
  {
    slug: "juara-pertama-kti-its-2026",
    category: "Prestasi",
    date: "November 2026",
    title:
      "Dari Karya Tulis Ilmiah ke Panggung Nasional, Santri Dza'Izza Raih Juara Pertama di ITS",
    excerpt:
      "Alvin Fairuz Adya Kumada dan Prama Daffa Nararya meraih Juara Pertama dan Best Exhibition pada Injection EPW 2026 di ITS Surabaya.",
    image: "/images/BP3A8921.webp",
    detailDate: "17 November 2026",
    body: [
      "Dua santri Pondok Pesantren Daar el-Qolam 3 Kampus Dza'Izza kelas 3 SMAWI A, Alvin Fairuz Adya Kumada dan Prama Daffa Nararya, berhasil meraih Juara Pertama sekaligus penghargaan Best Exhibition dalam kompetisi nasional Injection EPW 2026 yang diselenggarakan Departemen Teknik Fisika Institut Teknologi Sepuluh Nopember (ITS), Surabaya.",
      "Keberhasilan tersebut berawal dari lolosnya makalah Karya Tulis Ilmiah (KTI) mereka ke jajaran lima besar nasional, bersaing dengan peserta dari berbagai daerah seperti Kendari, Semarang, Banjarmasin, dan Surabaya. Dalam proses penyusunan karya ilmiah, keduanya dibimbing oleh Ustazah Dzikroh, M.Pd. dan didampingi oleh Ustaz Ade Rumaedi, S.Pd.",
      "Persiapan menuju babak final dan pameran dilakukan intensif selama hampir dua pekan, dikoordinasikan oleh Ustaz Tarmin dari Bagian Ekstrakurikuler bersama Ustaz Cucu Sudiana, S.Pd. Tim menyiapkan maket karya, materi presentasi, serta poster pameran dengan pendampingan teknik presentasi dari Ustaz Dr. Abdul Latief serta dukungan rekan sesama santri.",
      "Ustaz Ade Rumaedi berharap program KTI tahunan terus menumbuhkan budaya literasi, nalar kritis, dan inovasi di kalangan santri maupun guru. Menurutnya, karya tulis ilmiah menjadi gerbang awal bagi santri untuk melatih analisis dan menyalurkan gagasan kreatif hingga tingkat nasional.",
    ],
  },
  {
    slug: "minat-riset-ilmiah-santri-dq3",
    category: "Akademik",
    date: "November 2026",
    title: "Meningkatnya Minat Riset Ilmiah Santri Daar el-Qolam 3",
    excerpt:
      "Budaya literasi dan Sidang KTI Terbaik mendorong minat riset eksperimen santri DQ3 hingga berprestasi di tingkat provinsi dan nasional.",
    image: "/images/DJI_0866 (2)-2.webp",
    detailDate: "12 November 2026",
    body: [
      "Minat terhadap penelitian ilmiah terus bertumbuh di kalangan santri Pondok Pesantren Daar el-Qolam 3 Kampus Dza'Izza, terutama melalui eksplorasi riset berbasis eksperimen. Perkembangan ini terlihat jelas setelah pelaksanaan Sidang KTI Terbaik dan Pameran KTI Terbaik yang memberi ruang bagi santri mempresentasikan hasil kajian mereka.",
      "Pembimbing penelitian ilmiah Ustaz Jaka Sudira, S.Pd. menjelaskan bahwa penelitian eksperimen selalu berangkat dari rasa ingin tahu, pengamatan masalah sehari-hari, serta kajian literatur yang kuat sebelum masuk ke tahap pengujian laboratorium atau lapangan.",
      "Salah satu contoh nyata adalah riset Alyssa Javiera, santriwati kelas 2 SMAWI A, yang meneliti pemanfaatan kulit jeruk bali sebagai bahan deodoran alami. Setelah menerima evaluasi pada Sidang KTI Terbaik di pesantren, Alyssa berhasil meraih Juara Kedua pada lomba karya ilmiah yang diselenggarakan Jurusan Kimia Universitas Sultan Ageng Tirtayasa (Untirta).",
      "Melalui dukungan pimpinan, bidang keilmuan, bidang KTI, serta bidang literasi pesantren, tradisi meneliti diharapkan menjadi kebiasaan berpikir berbasis bukti bagi para santri, sehingga karya mereka tidak hanya bermanfaat di ruang kelas tetapi juga memberi kontribusi luas bagi masyarakat.",
    ],
  },
  {
    slug: "kegiatan-apel-santri",
    category: "Kegiatan",
    date: "Juli 2026",
    title: "Apel Tahunan PPKA 2026: Menguatkan Silaturahmi dan Karakter Ahlul 'Izzah",
    excerpt:
      "Apel Pekan Perkenalan Khutbatul 'Arsy meneguhkan disiplin, kebersamaan, dan tiga pilar karakter santri Daar el-Qolam.",
    image: "/images/BP3A1185.webp",
    detailDate: "25 Juli 2026",
    body: [
      "Ribuan santri memenuhi lapangan dalam upacara pembukaan Pekan Perkenalan Khutbatul 'Arsy (PPKA) Tahun 2026 yang mengusung tema \"Memperkokoh Silaturahmi, Meraih Keberkahan, Memantapkan Langkah Menuju Masa Depan.\" Kegiatan tahunan ini dihadiri pimpinan pesantren, majelis khidmah, dewan guru, serta seluruh santri baru dan lama.",
      "Dalam amanatnya, Mudir al-Ma'had Pondok Pesantren Daar el-Qolam 3 Kampus Dza'Izza K.H. Zahid Purna Wibawa, S.T. menegaskan bahwa PPKA bukan sekadar orientasi biasa, melainkan pintu masuk untuk mengenali ruh pondok pesantren, panca jiwa, dan visi pendidikan pesantren.",
      "Beliau menguraikan tiga pilar generasi Ahlul 'Izzah yang harus dipegang setiap santri, yaitu Ahlu Ziyadah (selalu bertambah ilmu dan kebaikan tanpa stagnasi), Ahlu Qiyadah (mampu memimpin diri sendiri sebelum memimpin orang lain), dan Ahlu Riyadah (berlatih menjadi pelopor kebaikan dalam keseharian asrama dan masjid).",
      "Menutup amanat, Kiai Zahid mengajak para santri menjadikan doa orang tua dan ketekunan belajar sebagai sumber kekuatan dalam menempuh pendidikan pesantren, sehingga kelak tumbuh menjadi generasi berilmu, berakhlak mulia, dan bermanfaat bagi umat.",
    ],
  },
  {
    slug: "upacara-hari-pahlawan",
    category: "Kegiatan",
    date: "November 2025",
    title:
      "Hari Pahlawan 10 November: Perjuangan Santri Mempertahankan Kemerdekaan Indonesia",
    excerpt:
      "Refleksi Hari Pahlawan di Daar el-Qolam meneguhkan semangat cinta tanah air, persatuan ulama dan santri, serta kontribusi melalui ilmu.",
    image: "/images/upacaradq2.webp",
    detailDate: "10 November 2025",
    body: [
      "Peringatan Hari Pahlawan setiap 10 November di lingkungan Pondok Pesantren Daar el-Qolam menjadi momentum penting untuk mengenang peran besar ulama, santri, dan rakyat Surabaya dalam mempertahankan kemerdekaan Indonesia pada peristiwa heroik 10 November 1945.",
      "Dalam refleksi sejarah pesantren, guru sejarah Daar el-Qolam 3 Ustaz Ade Rumaidi, S.Pd. menjelaskan bahwa pertempuran Surabaya melawan pasukan Sekutu merupakan simbol keteguhan bangsa yang tidak gentar menghadapi keterbatasan persenjataan demi menjaga kedaulatan negara.",
      "Seruan Resolusi Jihad yang dicetuskan K.H. Hasyim Asy'ari pada 22 Oktober 1945 bersama gerakan perlawanan tokoh-tokoh bangsa membuktikan kuatnya peran pesantren dan kaum santri dalam barisan pertahanan rakyat Indonesia.",
      "Bagi santri masa kini, makna Hari Pahlawan diteruskan melalui kesungguhan menuntut ilmu, menjaga persatuan, dan berkarya secara bermartabat agar semangat pengorbanan para pahlawan tetap menyala di setiap generasi.",
    ],
  },
];
