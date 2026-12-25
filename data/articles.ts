export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  /** Foto tambahan; bila diisi, foto utama tampil sebagai galeri yang bisa digeser. */
  gallery?: string[];
  author: string;
  /** Tanggal terbit (WIB), format YYYY-MM-DD. Tanggal di masa depan = artikel terjadwal. */
  publishedAt: string;
  /** Jam terbit (WIB), format HH:MM. Kosong = 00:00. */
  publishedTime?: string;
  /** Diisi bila artikel direvisi besar, format YYYY-MM-DD. */
  updatedAt?: string;
  category: string;
  /** 3–5 tag huruf kecil, pilih dari docs/RENCANA_ARTIKEL.md */
  tags: string[];
}

export const articles: Article[] = [
  {
    id: '1',
    title: 'Santri Boleh Melek Teknologi, Asal Ilmu Agamanya Kuat',
    slug: 'keseimbangan-ilmu-agama-dan-teknologi',
    excerpt: 'Teknologi bukan musuh santri. Yang perlu dijaga adalah urutannya: adab dan ilmu agama lebih dulu, baru keterampilan digital menyusul dengan arah yang jelas.',
    content: `
      <p>Saya cukup sering ditanya wali santri, kurang lebih begini: "Ustadz, di pesantren anak saya tidak pegang HP. Nanti dia ketinggalan zaman, tidak?"</p>
      <p>Pertanyaan yang wajar. Anak-anak kita tumbuh di masa ketika kecerdasan buatan, algoritma media sosial, dan internet sudah jadi bagian dari hidup sehari-hari. Orang tua tentu tidak mau anaknya gagap teknologi. Tetapi orang tua juga tidak mau anaknya lihai memakai gawai tanpa tahu batas.</p>
      <p>Menurut saya, teknologi bukan musuh yang harus dijauhi. Ia alat, atau dalam bahasa pesantren, <em>wasilah</em>. Masalahnya, alat secanggih apa pun bisa mencelakakan kalau yang memegangnya tidak punya pegangan.</p>
      <h3>Agama memberi arah, teknologi memberi kecepatan</h3>
      <p>Dunia digital itu cepat. Hoaks menyebar dalam hitungan menit, konten negatif datang tanpa diminta, dan banyak aplikasi memang dirancang supaya kita sulit berhenti menggulir layar. Kecepatan seperti ini butuh rem dan kemudi.</p>
      <p>Di situlah ilmu agama bekerja. Adab dan <em>akhlaqul karimah</em> membuat anak berpikir dua kali sebelum membagikan sesuatu, sebelum berkomentar, sebelum menonton yang tidak pantas. Jempol yang mengetik di layar pun kelak dimintai pertanggungjawaban.</p>
      <h3>Jalan baru untuk berdakwah</h3>
      <p>Dulu dakwah banyak terbatas di masjid dan majelis. Sekarang satu tulisan atau video yang baik bisa sampai ke orang yang tidak pernah kita temui. Kemampuan membuat website, mengelola data, atau memakai AI dengan bijak bisa menjadi jalan menyebarkan Islam yang <em>rahmatan lil 'alamin</em>.</p>
      <p>Di PTQ Amsa001, santri memang tidak membawa HP. Tetapi mereka tetap belajar di lab komputer dan memakai perpustakaan digital, di bawah pengawasan asatidz. Urutan itulah yang kami jaga: adab dulu, baru alat.</p>
      <h3>Dalil yang menjadi pegangan</h3>
      <p>Islam tidak memandang ilmu yang bermanfaat bagi manusia sebagai urusan yang boleh diabaikan. Allah berfirman:</p>
      <blockquote>"...Allah akan mengangkat (derajat) orang-orang yang beriman di antaramu dan orang-orang yang diberi ilmu beberapa derajat..." (QS. Al-Mujadilah: 11)</blockquote>
      <p>Ilmu dalam ayat ini tidak terbatas pada urusan ibadah ritual. Pengetahuan apa pun yang membawa manfaat bagi manusia termasuk di dalamnya, selama diniatkan dengan benar.</p>
      <p>Ada pula hadits tentang amal yang pahalanya tidak terputus:</p>
      <blockquote>"Apabila manusia itu meninggal dunia maka terputuslah amalnya kecuali tiga perkara: sedekah jariyah, ilmu yang bermanfaat, dan anak saleh yang mendoakan orang tuanya." (HR. Muslim)</blockquote>
      <p>Website, aplikasi belajar, atau konten yang membantu orang memahami agama bisa menjadi ilmu yang manfaatnya terus berjalan, bahkan setelah pembuatnya tiada.</p>
      <p>Syekh Muhammad Abduh pernah mengatakan: <em>"Al-Islam mahjubun bil muslimin."</em> Islam tertutup oleh perilaku orang Islam sendiri.</p>
      <p>Salah satu pelajarannya untuk kita: kalau umat Islam tertinggal dalam ilmu dan teknologi, keindahan Islam ikut tertutupi. Santri perlu unggul supaya martabat Islam ikut terjaga.</p>
      <h3>Santri yang kami harapkan</h3>
      <p>Ilmu agama menjaga hati tetap rendah dan takut kepada Allah. Teknologi memberi tangan yang lebih panjang untuk menolong sesama. Santri masa kini, menurut saya, adalah santri yang <strong>berdzikir seperti sufi dan berpikir seperti teknokrat</strong>.</p>
      <p>Kalau Ayah dan Bunda ingin tahu lebih jauh cara kami mendidik santri, silakan mampir ke halaman <a href="/tentang-pesantren">Tentang Pesantren</a>.</p>
    `,
    image: '/artikel/Artikel-1.jpeg',
    author: 'Bez',
    publishedAt: '2026-01-11',
    updatedAt: '2026-11-19',
    category: 'Pendidikan',
    tags: ['santri digital', 'pendidikan islam', 'adab menuntut ilmu']
  },
  {
    id: '2',
    title: 'Cara Menyiapkan Mental Anak Sebelum Mondok di Pesantren',
    slug: 'tips-menyiapkan-mental-anak-masuk-pesantren',
    excerpt: 'Melepas anak mondok itu campur aduk rasanya. Beberapa hal sederhana ini bisa Ayah dan Bunda lakukan di rumah agar anak berangkat dengan hati yang siap.',
    content: `
      <p>Melepas anak ke pesantren itu rasanya campur aduk. Ada bangga, ada haru, dan biasanya terselip sedikit cemas. Itu wajar. Yang membantu adalah persiapan yang dicicil sejak beberapa bulan sebelum berangkat.</p>
      <p>Anak yang mentalnya sudah disiapkan di rumah umumnya lebih mudah beradaptasi di asrama. Berikut beberapa hal yang bisa Ayah dan Bunda mulai dari sekarang.</p>
      <h3>Ceritakan pesantren dengan nada yang menyenangkan</h3>
      <p>Jangan pernah menjadikan pesantren sebagai ancaman, misalnya "Kalau nakal terus, nanti Ayah masukkan pondok!" Kalimat seperti itu membuat anak merasa dibuang. Ceritakan pesantren sebagai tempat menemukan sahabat, belajar Al-Qur'an dengan lebih tenang, dan mencoba banyak hal baru.</p>
      <p>Ajak anak melihat hal yang ia sukai. Kalau ia senang olahraga, ceritakan lapangan futsal dan basketnya. Kalau suka komputer, tunjukkan bahwa ada lab komputer. Hal kecil seperti ini membuat anak punya sesuatu yang ditunggu.</p>
      <h3>Latih kemandirian sedikit demi sedikit</h3>
      <p>Kaget di pekan pertama sering bukan karena pelajaran, tetapi karena urusan sehari-hari. Mulailah dari yang sederhana:</p>
      <ul>
      <li>mencuci pakaian dalam sendiri,</li>
      <li>merapikan tempat tidur begitu bangun,</li>
      <li>mengatur uang saku untuk seminggu,</li>
      <li>bangun sebelum Subuh tanpa harus dibangunkan berkali-kali.</li>
      </ul>
      <p>Tidak perlu langsung sempurna. Yang penting anak sudah pernah mencoba sebelum benar-benar harus melakukannya sendiri.</p>
      <h3>Jujur soal aturan dan jadwal jenguk</h3>
      <p>Ceritakan apa adanya hal yang akan ia hadapi: tidak membawa HP, jadwal yang padat, tidur bersama teman sekamar. Jangan menjanjikan sesuatu yang tidak sesuai aturan pondok, misalnya berjanji menjenguk setiap hari. Di PTQ Amsa001, penjengukan minimal dua minggu sekali, dan komunikasi dilakukan lewat telepon pesantren pada jadwal tertentu.</p>
      <p>Anak yang tahu sejak awal tidak akan merasa dibohongi. Kepercayaan itulah yang ia pegang saat rindu rumah di malam-malam pertama.</p>
      <h3>Titipkan kepada Allah</h3>
      <p>Tugas kita mengantarkan dan mendoakan. Selebihnya, Allah yang menjaga. Doa orang tua menembus dinding asrama mana pun, jadi jangan berhenti mendoakan, terutama di pekan-pekan awal.</p>
      <h3>Dalil yang menguatkan</h3>
      <p>Menyiapkan anak yang kuat iman dan mentalnya adalah bagian dari perintah Allah:</p>
      <blockquote>"Dan hendaklah takut (kepada Allah) orang-orang yang sekiranya mereka meninggalkan keturunan yang lemah di belakang mereka yang mereka khawatir terhadap (kesejahteraan)nya..." (QS. An-Nisa: 9)</blockquote>
      <p>Memondokkan anak adalah salah satu ikhtiar agar kita tidak meninggalkan generasi yang lemah iman dan mentalnya.</p>
      <p>Al-Qur'an juga merekam nasihat Luqman kepada anaknya:</p>
      <blockquote>"Dan (ingatlah) ketika Luqman berkata kepada anaknya, di waktu ia memberi pelajaran kepadanya: 'Hai anakku, janganlah kamu mempersekutukan Allah...'" (QS. Luqman: 13)</blockquote>
      <p>Luqman mendidik anaknya dengan penuh perhatian, dimulai dari tauhid. Mencarikan tempat belajar yang baik untuk anak lahir dari kasih sayang yang sama.</p>
      <p>Rasulullah ﷺ juga mengingatkan bahwa keluarga adalah amanah:</p>
      <blockquote>"Setiap kalian adalah pemimpin, dan setiap kalian akan dimintai pertanggungjawaban atas yang dipimpinnya... Seorang laki-laki adalah pemimpin bagi keluarganya dan ia akan dimintai pertanggungjawaban atas mereka. Seorang perempuan adalah pemimpin di rumah suaminya dan atas anak-anaknya, dan ia akan dimintai pertanggungjawaban atas mereka..." (HR. Bukhari dan Muslim)</blockquote>
      <p>Menyiapkan mental dan agama anak sebelum mondok termasuk amanah itu, dan kelak akan ditanyakan.</p>
      <p>Melepas anak memang berat di awal. Tetapi dengan persiapan yang baik, anak tidak merasa "dibuang". Ia merasa diutus untuk menuntut ilmu. Bila masih ada pertanyaan seputar kehidupan di pondok, beberapa jawabannya sudah kami kumpulkan di halaman <a href="/faq">FAQ</a>.</p>
    `,
    image: '/artikel/Artikel-2.jpg',
    author: 'Bez',
    publishedAt: '2026-01-21',
    updatedAt: '2026-11-19',
    category: 'Parenting',
    tags: ['persiapan mondok', 'tips orang tua', 'santri baru']
  },
  {
    id: '3',
    title: 'Hikmah di Balik Jadwal Harian Santri, dari Tahajud sampai Tidur',
    slug: 'hikmah-keseharian-santri-tahajud-hingga-tidur',
    excerpt: 'Jadwal santri sering dianggap kaku dan melelahkan. Padahal dari tahajud sampai tidur malam, setiap bagiannya melatih disiplin, adab, dan kedekatan dengan Allah.',
    content: `
      <p>Orang yang melihat dari luar sering mengira hidup di pesantren itu kaku dan melelahkan. Bangun sebelum Subuh, belajar sampai malam, semuanya serba terjadwal. Kesannya berat.</p>
      <p>Berat di awal, iya. Tetapi kalau diperhatikan lebih dekat, setiap bagian jadwal itu punya alasan. Ada hal-hal yang sulit diajarkan lewat nasihat saja, dan baru tertanam setelah dijalani setiap hari. Berikut gambaran umum hari seorang santri dan hikmah di baliknya.</p>
      <h3>Sepertiga malam: bangun untuk tahajud</h3>
      <p>Ketika kebanyakan orang masih tidur, santri sudah bangun. Bangun di sepertiga malam terakhir melatih disiplin yang tidak main-main, karena melawan kantuk adalah perjuangan tersendiri. Lebih dari itu, inilah waktu untuk mendekat kepada Allah (<em>taqarrub</em>), waktu ketika doa-doa dipanjatkan dengan harapan besar dikabulkan.</p>
      <h3>Selepas Subuh: waktu yang segar untuk ilmu</h3>
      <p>Setelah shalat Subuh berjamaah, santri langsung masuk ke kegiatan <em>tholabul 'ilmi</em>. Ada yang menyetor hafalan Al-Qur'an, ada yang mengaji, lalu berlanjut ke pelajaran umum. Pagi hari pikiran masih jernih, sehingga hafalan dan pelajaran lebih mudah masuk.</p>
      <p>Rasulullah ﷺ menjanjikan kemudahan bagi para penuntut ilmu:</p>
      <blockquote>"Barang siapa menempuh suatu jalan untuk mencari ilmu, Allah akan mudahkan baginya jalan menuju surga." (HR. Muslim)</blockquote>
      <h3>Siang dan sore: istirahat, olahraga, ekstrakurikuler</h3>
      <p>Santri bukan robot. Setelah makan siang dan istirahat sebentar, sore hari diisi olahraga dan ekstrakurikuler. Di PTQ Amsa001 misalnya ada pramuka, hadrah, beladiri, futsal, panahan, sampai khitobah. Badan bergerak, bakat tersalurkan, dan santri belajar membagi waktu antara kewajiban dan kesenangan.</p>
      <h3>Malam: Isya dan muhasabah</h3>
      <p>Malam diawali shalat Isya berjamaah dan makan malam bersama. Sebelum tidur, santri diajak <em>muhasabah</em>: mengingat kembali apa yang dipelajari hari itu, apa yang perlu diperbaiki, lalu berdoa. Kebiasaan kecil ini mengajarkan anak menutup hari dengan syukur dan hati yang bersih.</p>
      <p>Allah memuji orang-orang yang mengingat-Nya dalam setiap keadaan:</p>
      <blockquote>"...(yaitu) orang-orang yang mengingat Allah sambil berdiri, duduk, atau dalam keadaan berbaring..." (QS. Ali 'Imran: 191)</blockquote>
      <h3>Dari jadwal menjadi kebiasaan</h3>
      <p>Satu hari mungkin terasa biasa saja. Tetapi jadwal yang sama dijalani berbulan-bulan akan menjadi kebiasaan, dan kebiasaan itulah yang perlahan membentuk watak. Anak jadi lebih tangguh, lebih mandiri, peduli pada teman, dan tidak lepas dari Allah.</p>
      <p>Ayah dan Bunda yang ingin mengenal suasana pesantren kami lebih dekat bisa membaca halaman <a href="/tentang-pesantren">Tentang Pesantren</a>.</p>
    `,
    image: '/artikel/Artikel-3.jpg',
    author: 'Bez',
    publishedAt: '2026-01-30',
    updatedAt: '2026-11-19',
    category: 'Kehidupan Santri',
    tags: ['kehidupan santri', 'ibadah harian', 'adab menuntut ilmu']
  },
  {
    id: '4',
    title: 'Belajar Mandiri di Pesantren lewat Antre dan Kerja Bakti',
    slug: 'membangun-karakter-mandiri-budaya-antre-gotong-royong',
    excerpt: 'Di pesantren, pelajaran hidup sering datang dari antrean kamar mandi dan sapu lidi. Begini budaya antre dan gotong royong melatih kemandirian santri.',
    content: `
      <p>Tidak semua pelajaran di pesantren terjadi di kelas. Banyak yang justru datang dari antrean kamar mandi di pagi hari, atau dari sapu lidi saat kerja bakti di halaman asrama. Para pendidik menyebutnya <em>hidden curriculum</em>, kurikulum tersembunyi: pelajaran tentang kemandirian dan kepedulian sosial yang tidak tertulis di jadwal pelajaran.</p>
      <h3>Antre: sabar dan menghormati hak orang lain</h3>
      <p>Antre adalah latihan keadilan yang paling sederhana. Di asrama tidak ada jalur khusus. Anak pejabat, anak pedagang, anak petani, semuanya menunggu giliran yang sama.</p>
      <p>Dari situ santri belajar menahan ego. Ia belajar sabar dalam situasi yang tidak nyaman, dan belajar bahwa orang lain punya hak yang sama dengan dirinya. Kedengarannya sepele. Tetapi tidak sedikit orang dewasa yang belum lulus pelajaran ini.</p>
      <p>Para ulama sering berpesan, <em>"Al-Adabu Fauqal 'Ilmi"</em>, adab itu di atas ilmu. Mengantre dengan tertib adalah salah satu wujud adab yang paling nyata dalam bergaul dengan sesama.</p>
      <h3>Kerja bakti: beban berat jadi ringan kalau dipikul bersama</h3>
      <p>Kerja bakti membersihkan lingkungan pesantren, yang di sebagian pesantren disebut <em>roan</em>, adalah pemandangan rutin. Santri belajar bahwa kebersihan kamar, masjid, dan halaman adalah tanggung jawab bersama, bukan hanya urusan petugas kebersihan.</p>
      <p>Kebiasaan ini mengikis sikap individualis. Santri jadi lebih peka melihat apa yang perlu dibereskan, dan paham bahwa mandiri tidak sama dengan hidup sendiri-sendiri. Mandiri berarti mampu mengurus diri, lalu ikut menyumbang tenaga untuk kelompoknya.</p>
      <h3>Dalil tentang tolong-menolong</h3>
      <p>Saling membantu dalam kebaikan adalah perintah Allah:</p>
      <blockquote>"...Dan tolong-menolonglah kamu dalam (mengerjakan) kebajikan dan takwa, dan jangan tolong-menolong dalam berbuat dosa dan permusuhan..." (QS. Al-Ma'idah: 2)</blockquote>
      <p>Kerja bakti di pesantren adalah bentuk sederhana dari ayat ini: bekerja sama agar tempat tinggal dan tempat ibadah tetap bersih dan nyaman.</p>
      <p>Urusan kebersihan bahkan disebut sebagai bagian dari iman:</p>
      <blockquote>"Iman itu ada tujuh puluh sekian cabang... yang paling rendah adalah menyingkirkan gangguan dari jalanan." (HR. Muslim)</blockquote>
      <p>Jadi ketika santri menyapu halaman, ia sedang mengamalkan salah satu cabang iman.</p>
      <h3>Bekal untuk hidup bermasyarakat</h3>
      <p>Antre dan kerja bakti tidak masuk rapor, tetapi bekasnya terbawa sampai dewasa. Anak yang terbiasa antre belajar berlaku adil. Anak yang terbiasa kerja bakti tumbuh menjadi orang yang ringan tangan dan mau turun langsung ketika ada masalah di sekitarnya.</p>
      <p>Ayah dan Bunda bisa mulai melatihnya dari rumah: ajak anak menunggu giliran dengan sabar, dan libatkan ia dalam pekerjaan rumah tangga. Bekal kecil ini akan memudahkannya saat mulai mondok. Informasi tentang penerimaan santri baru ada di halaman <a href="/pendaftaran-santri-baru">Pendaftaran Santri Baru</a>.</p>
    `,
    image: '/artikel/Artikel-4.jpg',
    author: 'Bez',
    publishedAt: '2026-02-10',
    updatedAt: '2026-11-19',
    category: 'Kehidupan Santri',
    tags: ['kehidupan santri', 'kemandirian', 'pendidikan karakter']
  },
  {
    id: '5',
    title: 'Mondok di Pesantren sebagai Bekal Anak untuk Dunia dan Akhirat',
    slug: 'menuntut-ilmu-pesantren-investasi-dunia-akhirat',
    excerpt: 'Orang tua bekerja keras demi pendidikan anak. Pesantren memberi bekal akhlak dan kemandirian untuk dunia, sekaligus amal yang terus mengalir untuk akhirat.',
    content: `
      <p>Setiap orang tua ingin yang terbaik untuk masa depan anaknya. Kita bekerja dari pagi sampai malam supaya anak bisa sekolah di tempat yang layak. Tetapi ada satu pertanyaan yang jarang kita ajukan: apakah pendidikan yang kita pilih juga menyiapkan anak untuk akhirat, bukan hanya untuk dunia?</p>
      <p>Pesantren berusaha menyiapkan keduanya sekaligus.</p>
      <h3>Bekal dunia: karakter yang tahan banting</h3>
      <p>Kecerdasan saja tidak cukup. Dunia kerja dan usaha mencari orang yang jujur, bisa dipercaya, dan tidak mudah patah ketika menghadapi kesulitan.</p>
      <p>Di pesantren, anak dilatih mengurus dirinya sendiri sejak dini: bangun tepat waktu, menjaga barang, mengatur uang saku, hidup rukun dengan teman sekamar. Ia juga diajarkan bahwa adab didahulukan sebelum ilmu. Orang yang beradab akan dihargai di mana pun ia berada, di masyarakat maupun di tempat kerja.</p>
      <p>Pelajaran umum pun tetap berjalan. Di PTQ Amsa001, santri belajar dengan kurikulum Gontor dan Kurikulum Merdeka, mendapat pelajaran bahasa Arab dan Inggris, dan ijazah Mu'adalah Mu'allimien-nya diakui Kemenag.</p>
      <h3>Bekal akhirat: pahala yang terus mengalir</h3>
      <p>Bagian inilah yang nilainya tidak pernah habis. Anak yang saleh dan paham agama adalah harta orang tua yang paling berharga ketika mereka sudah tiada. Ayat yang ia hafal, shalat yang ia jaga, dan doa yang ia panjatkan untuk ayah ibunya menjadi cahaya baginya di alam barzakh.</p>
      <h3>Dalil yang menjadi pegangan</h3>
      <p>Allah memerintahkan orang beriman untuk menjaga keluarganya:</p>
      <blockquote>"Wahai orang-orang yang beriman! Peliharalah dirimu dan keluargamu dari api neraka..." (QS. At-Tahrim: 6)</blockquote>
      <p>Memilihkan pendidikan agama yang baik adalah salah satu cara orang tua menjalankan perintah ini, menjaga anak dari bahaya di dunia maupun di akhirat.</p>
      <p>Anak saleh juga disebut sebagai salah satu amal yang tidak terputus:</p>
      <blockquote>"Jika seseorang meninggal dunia, maka terputuslah amalannya kecuali tiga perkara: sedekah jariyah, ilmu yang bermanfaat, dan anak shalih yang mendoakan orang tuanya." (HR. Muslim)</blockquote>
      <p>Pesantren adalah salah satu tempat terbaik untuk menumbuhkan anak saleh yang doanya terus sampai kepada orang tuanya.</p>
      <p>Allah pun menjanjikan berkumpulnya kembali keluarga yang beriman:</p>
      <blockquote>"Dan orang-orang yang beriman, dan yang anak cucu mereka mengikuti mereka dalam keimanan, Kami hubungkan anak cucu mereka dengan mereka..." (QS. At-Tur: 21)</blockquote>
      <p>Harapan kita, iman yang ditanam di pesantren kelak mempertemukan kembali orang tua dan anak di surga.</p>
      <h3>Hitungan yang berbeda</h3>
      <p>Harta bisa habis, emas bisa hilang. Pendidikan agama anak lain ceritanya: hasilnya kita rasakan sampai di hadapan Allah nanti.</p>
      <p>Informasi pendaftaran bisa Ayah dan Bunda lihat di halaman <a href="/pendaftaran-santri-baru">Pendaftaran Santri Baru</a>. Untuk anak yatim dan dhuafa, tersedia <a href="/beasiswa">beasiswa</a> berupa potongan SPP 50% dan bebas wakaf pembangunan.</p>
    `,
    image: '/artikel/Artikel-5.jpg',
    author: 'Bez',
    publishedAt: '2026-02-20',
    updatedAt: '2026-11-19',
    category: 'Parenting',
    tags: ['tips orang tua', 'adab menuntut ilmu', 'pendidikan islam']
  },
  {
    id: '6',
    title: 'Beda Tahfidz dan Tadabbur, dan Kenapa Santri Butuh Keduanya',
    slug: 'beda-tahfidz-dan-tadabbur',
    excerpt: 'Tahfidz menjaga lafaz Al-Qur\'an dalam ingatan, tadabbur menghadirkan maknanya dalam perilaku. Begini bedanya dan cara santri menjalani keduanya.',
    content: `
      <p>Salah satu pertanyaan yang sering kami terima dari orang tua calon santri: sebaiknya anak fokus menghafal Al-Qur'an, atau fokus memahami isinya? Pertanyaan yang wajar, karena dua kata ini sama-sama sering muncul di brosur pesantren. Jawaban kami, tidak perlu memilih. Tahfidz dan tadabbur saling menguatkan, dan santri paling beruntung bila menjalani keduanya.</p>
      <h3>Tahfidz: menjaga lafaz di dalam dada</h3>
      <p><em>Tahfidz</em> berasal dari kata Arab <em>hafizha</em>, artinya menjaga atau menghafal. Di pesantren, tahfidz berarti menghafal ayat demi ayat secara bertahap dengan bacaan yang benar sesuai kaidah tajwid, lalu menyetorkannya kepada guru.</p>
      <p>Lewat hafalan, Allah menjaga kitab-Nya di dalam dada hamba-hamba-Nya:</p>
      <blockquote>"Sebenarnya, (Al-Qur'an) itu adalah ayat-ayat yang jelas di dalam dada orang-orang yang berilmu." (QS. Al-'Ankabut: 49)</blockquote>
      <p>Hafalan yang kuat tidak cukup dibangun dengan terus menambah ayat baru. Ia butuh murajaah, yaitu mengulang hafalan lama secara rutin supaya tidak lepas. Karena itu santri penghafal Al-Qur'an terbiasa membagi waktu: ada saat menambah, ada saat mengulang.</p>
      <h3>Tadabbur: dari makna ke perbuatan</h3>
      <p><em>Tadabbur</em> berarti merenungkan makna ayat sampai pesannya masuk ke hati dan menggerakkan perbuatan. Membaca terjemahan baru langkah awal. Tadabbur melangkah lebih jauh dengan bertanya: <em>apa yang Allah inginkan dariku lewat ayat ini?</em></p>
      <p>Menghayati ayat justru salah satu tujuan Al-Qur'an diturunkan:</p>
      <blockquote>"Kitab (Al-Qur'an) yang Kami turunkan kepadamu penuh berkah agar mereka menghayati ayat-ayatnya dan agar orang-orang yang berakal sehat mendapat pelajaran." (QS. Shad: 29)</blockquote>
      <p>Allah bahkan menegur orang yang enggan merenungkannya:</p>
      <blockquote>"Maka tidakkah mereka menghayati Al-Qur'an ataukah hati mereka sudah terkunci?" (QS. Muhammad: 24)</blockquote>
      <h3>Perbedaannya secara singkat</h3>
      <ul>
      <li>Tahfidz menjaga lafaz ayat di dalam ingatan. Tadabbur menghayati maknanya di dalam hati.</li>
      <li>Tahfidz butuh bacaan yang benar (tahsin dan tajwid) serta pengulangan. Tadabbur butuh bekal bahasa Arab, penjelasan tafsir dari guru, dan waktu untuk merenung.</li>
      <li>Hasil tahfidz terlihat dari banyak dan lancarnya hafalan, bisa dihitung per juz. Buah tadabbur lebih sulit diukur, tetapi terasa pada akhlak, cara berpikir, dan cara anak menyikapi masalah.</li>
      </ul>
      <h3>Hafalan dan pemahaman saling menolong</h3>
      <p>Ayat yang sudah dihafal bisa direnungkan kapan saja: di dalam shalat, saat berjalan, atau saat menghadapi masalah. Anak yang hafal ayat tentang sabar akan lebih cepat teringat ayat itu ketika sedang diuji.</p>
      <p>Sebaliknya, ayat yang dipahami maknanya lebih mudah diingat. Anak tahu alur kisahnya, siapa yang berbicara, dan apa pesannya. Hafalan pun lebih melekat dibanding hanya menghafal bunyi.</p>
      <p>Begitu pula cara generasi awal belajar. Abu Abdurrahman As-Sulami, seorang tabi'in, menuturkan bahwa para sahabat yang mengajarinya Al-Qur'an dahulu mengambil sepuluh ayat dari Rasulullah ﷺ, dan tidak beranjak ke sepuluh ayat berikutnya sampai mereka mempelajari ilmu dan amal yang terkandung di dalamnya. Mereka berkata, <em>"Maka kami mempelajari ilmu dan amal sekaligus."</em> (Diriwayatkan oleh Imam Ahmad dalam <em>Al-Musnad</em>)</p>
      <p>Ujungnya adalah akhlak. Ketika Aisyah radhiyallahu 'anha ditanya tentang akhlak Rasulullah ﷺ, beliau menjawab, <em>"Akhlak beliau adalah Al-Qur'an."</em> (HR. Muslim). Hafalan menjaga Al-Qur'an di dalam dada, tadabbur membuatnya tampak dalam perilaku.</p>
      <h3>Langkah sederhana untuk menyeimbangkannya</h3>
      <p>Anak tidak harus menjadi ahli tafsir. Beberapa kebiasaan kecil sudah cukup sebagai awal:</p>
      <ol>
      <li>Perbaiki bacaan lebih dulu. Tahsin yang baik adalah pintu hafalan yang benar.</li>
      <li>Sebelum menghafal, baca terjemahan ayatnya dan tanyakan kepada guru bila ada yang belum dipahami. Pelan-pelan, kenali juga kosakata bahasa Arab yang sering muncul di Al-Qur'an.</li>
      <li>Saat murajaah, sesekali berhenti di satu ayat dan bertanya: apa pelajaran dari ayat ini untukku hari ini?</li>
      <li>Amalkan satu pelajaran kecil. Misalnya, setelah merenungkan ayat tentang berbakti kepada orang tua, anak berlatih berbicara lebih santun kepada ayah dan ibunya.</li>
      </ol>
      <p>Allah sendiri menjanjikan kemudahan bagi siapa saja yang mau mempelajari kitab-Nya:</p>
      <blockquote>"Dan sungguh, telah Kami mudahkan Al-Qur'an untuk peringatan, maka adakah orang yang mau mengambil pelajaran?" (QS. Al-Qamar: 17)</blockquote>
      <h3>Satu pertanyaan kecil dari rumah</h3>
      <p>Wajar bila Ayah dan Bunda bangga saat hafalan anak bertambah. Sesekali, coba tanyakan juga, <em>"Ayat yang kamu hafal hari ini tentang apa, Nak?"</em> Pertanyaan sederhana ini membiasakan anak mencari makna dari ayat yang ia hafal.</p>
      <p>Rasulullah ﷺ bersabda, <em>"Sebaik-baik kalian adalah orang yang belajar Al-Qur'an dan mengajarkannya."</em> (HR. Bukhari). Belajar Al-Qur'an mencakup membacanya dengan benar, menghafalnya, memahami maknanya, dan mengamalkannya.</p>
      <h3>Tahfidz dan tadabbur di PTQ Amsa001</h3>
      <p>Kata "tadabbur" memang ada di nama kami: Pesantren Tadabbur Al-Qur'an (PTQ) Amsa001 di Gadog, Megamendung, Bogor. Kami mengutamakan kualitas hafalan dan pemahaman makna, bukan banyaknya juz. Target hafalan santri 1 juz per tahun. Setiap hari santri menyetorkan hafalan kepada ustadz/ustadzah pembimbing, mengikuti murajaah terjadwal bersama musyrif/musyrifah, dan belajar bahasa Arab sebagai bekal memahami Al-Qur'an.</p>
      <p>Bila Ayah dan Bunda ingin melihat langsung suasana belajarnya, silakan jadwalkan kunjungan atau baca informasinya di halaman <a href="/pendaftaran-santri-baru">Pendaftaran Santri Baru</a>. Semoga Allah menjadikan anak-anak kita ahli Al-Qur'an: hafal lafaznya, paham maknanya, dan indah akhlaknya.</p>
      <p><em>Foto: Pok Rie / Pexels</em></p>
    `,
    image: '/artikel/Artikel-6.jpg',
    author: 'Raihan',
    publishedAt: '2026-11-09',
    updatedAt: '2026-11-19',
    category: 'Tahfidz & Tadabbur',
    tags: ['tahfidz', 'tadabbur', 'murajaah', 'bahasa arab', 'pendidikan islam']
  },
  {
    id: '7',
    title: 'Santri Baru Menangis Minta Pulang, Orang Tua Harus Bagaimana?',
    slug: 'anak-menangis-ingin-pulang-dari-pondok',
    excerpt: 'Telepon dari pondok isinya tangis minta dijemput? Rindu rumah itu wajar pada santri baru. Begini cara menyikapinya tanpa ikut panik.',
    content: `
      <p>Telepon dari pesantren akhirnya tersambung. Yang terdengar bukan cerita seru, tapi isak tangis: <em>"Ummi, Abi, aku mau pulang..."</em> Banyak orang tua santri baru pernah mengalami momen ini. Rasanya campur aduk. Iba, merasa bersalah, dan ingin langsung berangkat menjemput saat itu juga.</p>

      <p>Saya cukup sering ditanya wali santri soal ini, dan jawaban saya hampir selalu sama: tahan dulu. Rindu rumah, atau <em>homesick</em>, wajar dialami santri baru. Yang lebih menentukan adalah sikap orang tua ketika menerimanya.</p>

      <h3>Wajar kalau anak rindu rumah</h3>
      <p>Anak yang menangis minta pulang tidak berarti lemah, dan tidak berarti Ayah dan Bunda salah memilih pesantren. Dalam hitungan hari ia harus tidur di kamar baru, bangun lebih pagi, makan bersama banyak teman, dan mengurus semuanya sendiri. Perubahan sebanyak itu pasti terasa, apalagi di pekan-pekan pertama.</p>

      <p>Para sahabat Nabi pun pernah merasakannya. Setelah hijrah ke Madinah, Abu Bakar dan Bilal jatuh sakit, dan Bilal melantunkan syair kerinduannya kepada Makkah. Rasulullah ﷺ tidak mencela perasaan itu. Beliau justru berdoa:</p>

      <blockquote>"Ya Allah, jadikanlah kami mencintai Madinah sebagaimana kami mencintai Makkah, atau lebih dari itu." (HR. Bukhari dan Muslim)</blockquote>

      <p>Rindu tidak perlu dimarahi. Cukup didampingi dan didoakan, sampai hati anak pelan-pelan mencintai tempat barunya.</p>

      <h3>Saat telepon itu datang</h3>
      <p>Hal pertama justru soal diri kita sendiri. Anak peka dengan nada suara orang tuanya. Kalau Ayah atau Bunda ikut panik, apalagi ikut menangis, anak menangkap pesan bahwa keadaannya memang gawat. Tarik napas dulu, lalu bicara dengan suara yang tenang dan hangat.</p>

      <p>Setelah itu, dengarkan. Biarkan ia bercerita sampai selesai sebelum memberi nasihat. Akui perasaannya, misalnya: <em>"Ummi tahu kamu kangen rumah. Ummi juga kangen kamu."</em> Anak yang merasa didengar biasanya lebih cepat reda daripada anak yang langsung diceramahi.</p>

      <p>Satu hal yang perlu ditahan: <strong>jangan menjanjikan jemputan.</strong> Kalimat <em>"Ya sudah, besok Abi jemput"</em> memang menenangkan sesaat. Tapi setelah itu anak sibuk menunggu dan berhenti berusaha menyesuaikan diri. Kalau janji itu tidak ditepati, ia juga bisa kehilangan kepercayaan.</p>

      <p>Ajak anak mengingat lagi kenapa ia mondok: belajar Al-Qur'an, menjadi anak saleh, membahagiakan orang tuanya. Setiap langkahnya menuntut ilmu bernilai di sisi Allah. Rasulullah ﷺ bersabda, <em>"Barang siapa menempuh suatu jalan untuk mencari ilmu, Allah akan mudahkan baginya jalan menuju surga."</em> (HR. Muslim)</p>

      <p>Pertanyaan ringan juga membantu. Siapa teman sekamarnya? Menu apa yang ia suka? Kegiatan apa yang membuatnya tertawa minggu ini? Pelan-pelan perhatiannya bergeser dari rasa sedih ke hal-hal baik yang sebenarnya ia alami.</p>

      <p>Ingatkan juga untuk berdoa dan berdzikir, terutama sebelum tidur. Allah berfirman: <em>"Ingatlah, hanya dengan mengingat Allah hati menjadi tenteram."</em> (QS. Ar-Ra'd: 28). Rasa rindunya boleh ia titipkan kepada Allah.</p>

      <h3>Tanyakan juga kepada musyrif/musyrifah</h3>
      <p>Musyrif dan musyrifah melihat keseharian anak secara langsung. Sering kali anak yang menangis di telepon ternyata sudah bercanda dengan temannya beberapa jam kemudian. Kabar dari mereka membantu Ayah dan Bunda melihat keadaan dengan lebih utuh, tidak hanya dari satu percakapan yang emosional.</p>

      <p>Dan tentu, terus doakan. Saat anak jauh dari pandangan, doa orang tua adalah penjagaan terbaik untuknya.</p>

      <h3>Yang sebaiknya ditahan</h3>
      <ul>
      <li>Mengejek atau membandingkan, seperti <em>"Kamu cengeng, lihat temanmu saja betah."</em> Kalimat seperti ini melukai hati anak.</li>
      <li>Menjenguk di luar jadwal. Kunjungan yang terlalu sering bisa membuat adaptasi anak mulai lagi dari awal.</li>
      <li>Menampakkan keraguan di depan anak. Kalau orang tua terlihat ragu dengan pilihan pesantren, anak ikut ragu. Kekhawatiran itu lebih baik dibicarakan dengan pihak pesantren.</li>
      <li>Menuruti semua permintaan karena tidak tega. Rasa iba itu wajar, tetapi keputusan tetap perlu diambil dengan kepala dingin.</li>
      </ul>

      <h3>Kapan perlu lebih waspada?</h3>
      <p>Biasanya rasa rindu mereda dengan sendirinya, seiring anak punya sahabat dan terbiasa dengan jadwal harian. Tapi segera hubungi pihak pesantren bila:</p>
      <ul>
      <li>anak mengeluh sakit yang tidak kunjung membaik, atau sulit makan dan tidur dalam waktu lama;</li>
      <li>anak bercerita tentang perlakuan tidak baik dari orang lain;</li>
      <li>kesedihannya tidak berkurang setelah berminggu-minggu, malah makin berat.</li>
      </ul>
      <p>Untuk hal-hal seperti ini, jangan menunggu. Sampaikan kepada musyrif/musyrifah atau wali kelas supaya jalan keluarnya dicari bersama.</p>

      <h3>Masa ini akan lewat</h3>
      <p>Allah SWT berfirman, <em>"Maka sesungguhnya beserta kesulitan ada kemudahan. Sesungguhnya beserta kesulitan ada kemudahan."</em> (QS. Al-Insyirah: 5–6). Tidak sedikit santri yang di bulan pertama menangis minta pulang, lalu di akhir tahun justru berat berpisah dengan teman dan gurunya. Bagian yang berat ini termasuk proses anak belajar mandiri.</p>

      <h3>Pendampingan santri baru di PTQ Amsa001</h3>
      <p>Di PTQ Amsa001, santri baru didampingi musyrif/musyrifah dan kakak kelas selama masa adaptasi. Para asatidz dan asatidzah tinggal di lingkungan pesantren, jadi santri diawasi selama 24 jam. Orang tua bisa berbicara dengan anak lewat telepon pesantren pada jadwal yang sudah ditentukan, bertemu langsung pada hari penjengukan, dan mengikuti kabar kegiatan di grup WhatsApp walisantri.</p>

      <p>Ada pertanyaan lain soal kehidupan santri? Mungkin jawabannya sudah ada di halaman <a href="/faq">FAQ</a>. Kalau belum, Ayah dan Bunda bisa bertanya langsung ke admin kami. Semoga Allah menenangkan hati anak-anak kita dan membuat mereka betah menuntut ilmu.</p>

      <p><em>Foto: Timur Weber / Pexels</em></p>
    `,
    image: '/artikel/Artikel-7.jpg',
    author: 'HB',
    publishedAt: '2026-11-16',
    updatedAt: '2026-11-19',
    category: 'Parenting',
    tags: ['santri baru', 'tips orang tua', 'kehidupan santri', 'kemandirian']
  },
  {
    id: '8',
    title: 'Daftar Barang Bawaan Santri Baru Saat Pertama Mondok',
    slug: 'checklist-barang-bawaan-santri-baru',
    excerpt: 'Apa saja yang perlu dibawa saat anak pertama mondok? Ini daftar barang bawaan santri baru, termasuk barang yang lebih baik ditinggal di rumah.',
    content: `
      <p>Menjelang hari pertama mondok, pertanyaan yang paling sering saya dengar dari orang tua adalah: apa saja yang perlu dibawa? Takut ada yang ketinggalan, tapi juga tidak mau koper anak penuh barang yang akhirnya tidak pernah dipakai.</p>

      <p>Daftar di bawah ini bisa jadi pegangan. Kalau panitia penerimaan santri baru sudah memberi daftar resmi, ikuti daftar itu lebih dulu, karena aturan dan fasilitas tiap pesantren berbeda.</p>

      <h3>Perlengkapan ibadah</h3>
      <ul>
      <li>Mushaf Al-Qur'an dengan cetakan yang jelas dan nyaman dibaca</li>
      <li>Sarung (santri putra) atau mukena (santri putri)</li>
      <li>Peci (santri putra)</li>
      <li>Sajadah</li>
      <li>Buku doa dan dzikir harian</li>
      </ul>
      <p>Soal mushaf, tanyakan dulu ke panitia jenis yang dipakai untuk hafalan. Banyak pesantren tahfidz memakai mushaf standar 15 baris (mushaf pojok), supaya letak ayat di tiap halaman selalu sama dan lebih mudah diingat.</p>

      <h3>Pakaian</h3>
      <ul>
      <li>Baju koko atau gamis untuk kegiatan harian dan shalat (santri putra)</li>
      <li>Gamis dan jilbab secukupnya (santri putri)</li>
      <li>Seragam sesuai ketentuan pesantren</li>
      <li>Pakaian olahraga dan pakaian tidur</li>
      <li>Pakaian dalam dan kaus kaki</li>
      <li>Jaket atau sweter, terutama kalau udaranya sejuk</li>
      <li>Sandal dan sepatu</li>
      </ul>
      <p>Bawa secukupnya saja. Baju yang terlalu banyak malah membuat anak kerepotan merapikan lemarinya sendiri.</p>

      <h3>Perlengkapan mandi dan kebersihan</h3>
      <ul>
      <li>Sabun, sampo, sikat gigi, dan pasta gigi</li>
      <li>Handuk, lebih baik dua supaya bisa bergantian</li>
      <li>Gunting kuku dan sisir</li>
      <li>Tempat sabun atau pouch alat mandi</li>
      <li>Gantungan baju dan jepitan jemuran</li>
      </ul>
      <p>Rasulullah ﷺ bersabda, <em>"Bersuci itu sebagian dari iman."</em> (HR. Muslim). Dengan alat mandi yang lengkap, anak bisa menjaga kebersihan dirinya sejak hari pertama.</p>

      <h3>Alat belajar</h3>
      <ul>
      <li>Pulpen, pensil, penghapus, dan penggaris</li>
      <li>Buku tulis secukupnya</li>
      <li>Map untuk menyimpan kertas dan catatan</li>
      <li>Tas kecil untuk membawa buku ke kelas atau masjid</li>
      </ul>

      <h3>Obat dan catatan kesehatan</h3>
      <ul>
      <li>Obat pribadi, terutama bila anak punya asma, alergi, atau kondisi khusus lain</li>
      <li>Catatan riwayat kesehatan dan alergi anak</li>
      <li>Minyak kayu putih atau balsam</li>
      </ul>
      <p>Kalau anak harus minum obat rutin, <strong>sampaikan kepada pengurus atau musyrif/musyrifah sejak hari pertama</strong>, lengkap dengan aturan pakainya. Jangan menunggu anak sendiri yang bercerita.</p>

      <h3>Barang kecil yang sering terlupa</h3>
      <ul>
      <li>Botol minum</li>
      <li>Gembok kecil untuk lemari</li>
      <li>Kantong untuk pakaian kotor</li>
      <li>Uang saku sesuai ketentuan pesantren</li>
      <li>Berkas yang diminta panitia, kalau masih ada yang belum diserahkan</li>
      </ul>

      <h3>Koper yang sanggup dibawa anak sendiri</h3>
      <p>Pilih koper beroda atau tas yang ukurannya sesuai tenaga anak. Di asrama, dialah yang akan membongkar, merapikan, dan nanti mengemas lagi barangnya. Satu koper sedang ditambah satu tas kecil biasanya cukup. Kalau barangnya tidak muat, yang perlu dikurangi daftar bawaannya, bukan kopernya yang ditambah.</p>

      <h3>Tulis nama di semua barang</h3>
      <p>Ini sering terlewat. Tulis nama anak di baju, handuk, sandal, sampai botol minum. Di asrama banyak barang yang mirip, dan label nama mencegah barang tertukar atau hilang. Anak juga belajar bertanggung jawab atas miliknya sendiri.</p>

      <h3>Yang lebih baik ditinggal di rumah</h3>
      <ul>
      <li>Perhiasan dan barang mewah. Mudah hilang, dan bisa menimbulkan rasa iri di antara santri.</li>
      <li>Uang tunai dalam jumlah besar. Ikuti saja aturan uang saku dari pesantren.</li>
      <li>Makanan berlebihan. Camilan secukupnya boleh, tapi makanan yang mudah basi mengundang semut dan penyakit.</li>
      <li>HP dan barang elektronik bila pesantren tidak mengizinkan. Tanyakan sejak awal supaya anak tidak kecewa di hari pertama.</li>
      </ul>

      <h3>Berkemas bersama anak</h3>
      <p>Sebaiknya jangan dikemas sendirian oleh orang tua. Ajak anak menyusun koper, mencentang daftar satu per satu, dan melipat bajunya sendiri. Ini latihan kemandirian pertamanya sebelum benar-benar tinggal di asrama. Ia juga jadi tahu letak barang-barangnya, jadi tidak bingung saat membongkar koper nanti.</p>

      <p>Isi koper memang perlu disiapkan, tapi bekal yang lebih penting adalah niat yang lurus dan hati yang siap. Allah SWT berfirman, <em>"...Bawalah bekal, karena sesungguhnya sebaik-baik bekal adalah takwa..."</em> (QS. Al-Baqarah: 197). Lepas anak dengan doa dan restu.</p>

      <h3>Catatan untuk calon santri PTQ Amsa001</h3>
      <p>Kalau ananda akan mondok di PTQ Amsa001, beberapa hal ini bisa membuat koper lebih ringan:</p>
      <ul>
      <li>Lemari, kasur, bantal, selimut, dan sprei sudah disediakan pesantren lewat biaya perlengkapan, jadi tidak perlu dibawa dari rumah.</li>
      <li>Santri makan tiga kali sehari dan ada layanan laundry, jadi tidak perlu membawa makanan atau baju terlalu banyak.</li>
      <li><strong>Santri tidak boleh membawa HP dan gadget.</strong> Aturan ini supaya santri fokus belajar. Komunikasi dengan orang tua lewat telepon pesantren sesuai jadwal.</li>
      <li>Pesantren ada di Gadog, Megamendung, Bogor, yang udaranya sejuk. Jaket atau sweter pasti terpakai.</li>
      </ul>

      <p>Persyaratan dan dokumen pendaftaran bisa dilihat di halaman <a href="/pendaftaran-santri-baru">Pendaftaran Santri Baru</a>, atau tanyakan langsung ke admin kami. Semoga persiapan ini memudahkan langkah pertama ananda menuntut ilmu.</p>

      <p><em>Foto: GR Stocks / Pexels</em></p>
    `,
    image: '/artikel/Artikel-8.jpg',
    author: 'HB',
    publishedAt: '2026-11-23',
    category: 'Info PSB',
    tags: ['persiapan mondok', 'santri baru', 'kemandirian', 'tips orang tua', 'psb']
  },
  {
    id: '9',
    title: 'Menjaga Kesehatan Anak Selama Mondok di Asrama Pesantren',
    slug: 'menjaga-kesehatan-santri-di-asrama',
    excerpt: 'Kurang tidur, pola makan berubah, dan gatal-gatal sering dialami santri baru. Kebiasaan sehat ini bisa dilatih orang tua sejak anak di rumah.',
    content: `
      <p>Salah satu hal yang paling dikhawatirkan orang tua saat anak mondok adalah kesehatannya. Di rumah, Ayah dan Bunda langsung tahu kalau anak kurang tidur, malas makan, atau mulai batuk. Di asrama, anak harus belajar menjaga dirinya sendiri, di tengah jadwal yang padat dan teman yang banyak.</p>

      <p>Untungnya, kebanyakan masalah kesehatan santri bisa dicegah dengan kebiasaan sederhana. Kebiasaan itu paling baik mulai dilatih di rumah, beberapa minggu sebelum anak berangkat.</p>

      <h3>Badan sehat, belajar dan ibadah lebih ringan</h3>
      <p>Rasulullah ﷺ bersabda:</p>

      <blockquote>"Mukmin yang kuat lebih baik dan lebih dicintai Allah daripada mukmin yang lemah, dan pada keduanya ada kebaikan." (HR. Muslim)</blockquote>

      <p>Para ulama menjelaskan, kekuatan yang dimaksud terutama kekuatan iman dan tekad dalam kebaikan. Tapi badan yang sehat jelas membantu tekad itu terwujud. Santri yang cukup tidur lebih segar saat menghafal, lebih fokus di kelas, dan lebih ringan bangun untuk Subuh berjamaah.</p>

      <h3>Masalah yang umum di asrama</h3>
      <p>Tinggal bersama banyak teman itu menyenangkan, tapi ada beberapa masalah kesehatan yang lazim muncul di asrama mana pun:</p>
      <ul>
      <li>Kurang tidur, karena belum terbiasa dengan jadwal yang dimulai sejak dini hari.</li>
      <li>Pola makan berubah. Anak pilih-pilih lauk atau malah kebanyakan jajan.</li>
      <li>Batuk, pilek, dan demam yang gampang menular.</li>
      <li>Gatal-gatal di kulit, yang sering berkaitan dengan kebersihan diri dan kebiasaan meminjam barang pribadi teman.</li>
      <li>Kelelahan, terutama di minggu-minggu awal adaptasi.</li>
      </ul>

      <h3>Kebiasaan yang perlu dibekalkan</h3>
      <p>Beberapa minggu sebelum mondok, biasakan anak tidur lebih awal dan bangun sebelum Subuh. Badannya tidak akan kaget dengan jadwal pesantren.</p>

      <p>Soal makan, latih anak menghabiskan apa yang tersedia, termasuk sayur. Jajan boleh sesekali, asal tidak menggantikan makan utama. Allah SWT berfirman, <em>"...makan dan minumlah, tetapi jangan berlebihan. Sungguh, Allah tidak menyukai orang yang berlebih-lebihan."</em> (QS. Al-A'raf: 31). Takarannya pun sudah diajarkan Rasulullah ﷺ: <em>"Tidaklah anak Adam memenuhi wadah yang lebih buruk daripada perutnya. Cukuplah bagi anak Adam beberapa suap yang menegakkan punggungnya. Jika harus lebih, maka sepertiga untuk makanannya, sepertiga untuk minumannya, dan sepertiga untuk napasnya."</em> (HR. Tirmidzi, ia berkata: hasan sahih)</p>

      <p>Ingatkan juga untuk rajin minum air putih, apalagi sehabis olahraga.</p>

      <p>Kebersihan diri adalah pertahanan pertama dari penyakit: mandi teratur, ganti pakaian, potong kuku, cuci tangan sebelum makan. Satu hal lagi yang sering dianggap sepele, <strong>handuk, pakaian, sisir, dan alat mandi sebaiknya tidak dipinjamkan</strong>. Berbagi makanan itu baik, tapi barang pribadi bisa menjadi jalan penularan penyakit kulit.</p>

      <p>Anak juga perlu tetap bergerak. Olahraga membuat badan bugar, tidur lebih nyenyak, dan kepala lebih segar untuk menghafal.</p>

      <p>Satu hal yang sering terlupa: ajari anak berani bilang kalau sakit. Sebagian anak memilih diam karena malu atau takut merepotkan. Tegaskan bahwa melapor ke musyrif/musyrifah saat badan tidak enak itu tindakan yang benar, bukan tanda cengeng.</p>

      <h3>Peran orang tua</h3>
      <ul>
      <li>Beri tahu pesantren bila anak punya alergi, asma, atau kondisi lain yang perlu diperhatikan. Surat keterangan sehat dari dokter juga membantu.</li>
      <li>Bekali obat pribadi dengan aturan pakai yang jelas, dan titipkan ke pengurus bila anak harus minum obat rutin.</li>
      <li>Saat menjenguk, bawakan buah atau masakan rumah. Itu lebih baik daripada setumpuk jajanan manis.</li>
      <li>Saat menelepon, selipkan pertanyaan kecil seperti <em>"Tidurnya cukup? Makannya habis?"</em> Cara ini cukup untuk memantau tanpa membuat anak cemas.</li>
      <li>Tetap tenang kalau anak sakit ringan. Batuk atau pilek itu biasa. Komunikasikan dengan musyrif/musyrifah lalu percayakan penanganannya. Bila sakitnya berat atau tidak kunjung membaik, segera atur penanganan medis bersama pihak pesantren.</li>
      </ul>

      <h3>Ikhtiar, lalu tawakal</h3>
      <p>Menjaga kesehatan itu ikhtiar. Kesembuhan tetap datang dari Allah. Ajak anak mensyukuri nikmat sehat, karena nikmat ini sering baru terasa mahal ketika hilang.</p>

      <h3>Kesehatan santri di PTQ Amsa001</h3>
      <p>Di PTQ Amsa001, santri makan tiga kali sehari dan pakaiannya dicuci lewat layanan laundry, jadi urusan makan dan baju bersih lebih terjaga. Air minumnya air ber-pH 8 ke atas. Lingkungan pesantren di Gadog, Megamendung, sejuk dan asri, dengan fasilitas olahraga seperti gym, lapangan futsal, basket, voli, badminton, sepak takraw, dan tenis meja. Energi santri juga tersalurkan lewat ekstrakurikuler seperti beladiri, panahan, futsal, dan pramuka. Para asatidz tinggal di lingkungan pesantren dan mengawasi santri selama 24 jam.</p>

      <p>Mau tahu lebih banyak tentang fasilitas dan keseharian santri? Silakan baca halaman <a href="/faq">FAQ</a> atau jadwalkan kunjungan ke pesantren. Semoga Allah menjaga kesehatan anak-anak kita.</p>

      <p><em>Foto: Baarast Project / Pexels</em></p>
    `,
    image: '/artikel/Artikel-9.jpg',
    author: 'HB',
    publishedAt: '2026-11-05',
    updatedAt: '2026-11-19',
    category: 'Kehidupan Santri',
    tags: ['kesehatan santri', 'kehidupan santri', 'kemandirian', 'tips orang tua']
  },
  {
    id: '10',
    title: 'Usia Berapa Anak Siap Mondok? Ini Tanda-Tandanya',
    slug: 'usia-berapa-anak-siap-mondok',
    excerpt: 'Tidak ada usia pasti untuk mulai mondok, karena kesiapan anak lebih menentukan. Kenali tanda-tandanya dan cara menyiapkan anak secara bertahap.',
    content: `
      <p><em>"Anak saya baru lulus SD, sudah siap mondok belum, ya?"</em> Pertanyaan ini sering saya dengar, terutama menjelang musim pendaftaran santri baru. Ada keluarga yang memondokkan anak sejak SD, ada juga yang menunggu sampai SMP atau SMA.</p>

      <p>Usia memang perlu diperhatikan. Tapi dari yang saya lihat, kesiapan anak lebih menentukan daripada angka usianya. Dua anak yang sama-sama 12 tahun bisa berbeda jauh kesiapannya.</p>

      <h3>Islam mendidik anak secara bertahap</h3>
      <p>Rasulullah ﷺ bersabda:</p>

      <blockquote>"Perintahkanlah anak-anak kalian untuk shalat ketika mereka berusia tujuh tahun..." (HR. Abu Dawud, dinilai hasan oleh para ulama hadits)</blockquote>

      <p>Pembiasaan ibadah dimulai jauh sebelum anak baligh. Dalam hadits yang sama, Nabi ﷺ juga memerintahkan agar tempat tidur anak-anak dipisahkan ketika mereka berusia sepuluh tahun. Langkah demi langkah seperti ini yang nantinya menjadi bekal ketika anak mulai hidup lebih mandiri, termasuk saat mondok.</p>

      <h3>Tanda-tanda anak sudah siap</h3>
      <p>Yang paling awal: anak mau, atau setidaknya terbuka diajak bicara soal mondok. Ia tidak harus langsung bersemangat, asal tidak merasa dipaksa. Mondok yang dimulai dengan keterpaksaan biasanya lebih berat dijalani.</p>

      <p>Tanda-tanda lainnya bisa Ayah dan Bunda amati di rumah:</p>
      <ul>
      <li>Bisa mengurus diri sendiri: mandi, berpakaian, merapikan tempat tidur, dan menjaga barangnya tanpa terus dibantu.</li>
      <li>Shalat lima waktu sudah jadi kebiasaan, walau sesekali masih perlu diingatkan.</li>
      <li>Pernah berpisah sementara dari orang tua, misalnya menginap di rumah kakek-nenek, ikut perkemahan, atau pesantren kilat, dan bisa melewatinya dengan baik.</li>
      <li>Bisa bergaul: bermain bersama, menunggu giliran, dan menyelesaikan selisih kecil dengan teman.</li>
      <li>Bisa menyampaikan perasaannya. Anak yang terbiasa bercerita saat sedih atau sakit akan mencari bantuan ketika jauh dari orang tua.</li>
      <li>Sudah punya bekal bacaan Al-Qur'an. Untuk pesantren tahfidz, bacaan yang baik membuat anak lebih percaya diri sejak hari pertama.</li>
      </ul>

      <p>Tidak semuanya harus sempurna. Kalau sebagian besar sudah tampak, insya Allah sisanya tumbuh di pesantren dengan pendampingan yang baik.</p>

      <h3>Kalau anak masih perlu waktu</h3>
      <p>Ada beberapa keadaan yang menandakan anak perlu persiapan lebih lama. Misalnya anak menolak keras dan belum mau diajak bicara sama sekali, masih sangat bergantung pada orang tua untuk urusan sehari-hari, atau punya kondisi kesehatan khusus yang belum tertangani.</p>

      <p>Satu lagi yang perlu hati-hati: memilih mondok sebagai hukuman atas kenakalan anak. Anak yang merasa "dibuang" ke pesantren akan sulit menerima lingkungan barunya. Pesantren itu tempat menuntut ilmu, bukan tempat hukuman.</p>

      <h3>Menyiapkan anak pelan-pelan</h3>
      <ol>
      <li>Ajak anak berkunjung ke pesantren. Melihat langsung asrama, masjid, dan kegiatan santri membuat bayangannya lebih nyata dan tidak menakutkan.</li>
      <li>Latih kemandirian dari sekarang lewat tanggung jawab kecil di rumah, seperti menyiapkan bajunya sendiri dan merapikan kamar.</li>
      <li>Ceritakan hal-hal baik tentang pesantren: teman baru, ilmu yang bermanfaat, cita-cita menjadi penghafal Al-Qur'an.</li>
      <li>Libatkan anak dalam keputusan. Dengarkan kekhawatirannya dan jawab dengan jujur.</li>
      </ol>

      <p>Tips lebih lengkapnya ada di artikel <a href="/artikel/tips-menyiapkan-mental-anak-masuk-pesantren">Cara Menyiapkan Mental Anak Sebelum Mondok di Pesantren</a>.</p>

      <h3>Orang tua juga perlu siap</h3>
      <p>Sering kali yang paling berat justru orang tuanya. Melepas anak untuk menuntut ilmu butuh keikhlasan dan doa. Al-Qur'an mengabadikan doa Nabi Ibrahim 'alaihissalam ketika menempatkan keluarganya di dekat Baitullah:</p>

      <blockquote>"Ya Tuhan kami, sesungguhnya aku telah menempatkan sebagian keturunanku di lembah yang tidak mempunyai tanam-tanaman di dekat rumah-Mu (Baitullah) yang dihormati, ya Tuhan kami, (yang demikian itu) agar mereka melaksanakan salat..." (QS. Ibrahim: 37)</blockquote>

      <p>Nabi Ibrahim tidak sekadar melepas. Beliau juga mendoakan. Begitu pula orang tua santri: mengantar anak ke tempat ilmu, lalu menitipkannya kepada Allah di setiap doa.</p>

      <h3>Usia santri baru di PTQ Amsa001</h3>
      <p>PTQ Amsa001 menerima calon santri putra dan putri berusia 11–15 tahun, lulusan SD/MI atau SMP/MTs, yang mampu membaca Al-Qur'an dengan baik dan benar. Saat tes masuk, calon santri juga mengikuti tes <em>Multiple Intelligence</em> (MI) untuk mengenali bakat dan gaya belajarnya, supaya pendampingan di pesantren lebih tepat. Selama masa adaptasi, santri baru didampingi musyrif/musyrifah dan kakak kelas.</p>

      <p>Masih ragu apakah ananda sudah siap? Silakan berkunjung dan berbincang langsung dengan kami. Persyaratan lengkapnya ada di halaman <a href="/pendaftaran-santri-baru">Pendaftaran Santri Baru</a>.</p>

      <p><em>Foto: Tuti Isnawati / Pexels</em></p>
    `,
    image: '/artikel/Artikel-10.jpg',
    author: 'Bez',
    publishedAt: '2026-11-07',
    updatedAt: '2026-11-19',
    category: 'Parenting',
    tags: ['persiapan mondok', 'santri baru', 'tips orang tua', 'kemandirian']
  },
  {
    id: '11',
    title: 'Kenapa di Pesantren Adab Diajarkan Sebelum Ilmu?',
    slug: 'adab-sebelum-ilmu',
    excerpt: 'Santri diajari adab sebelum banyak menghafal dan membaca kitab. Dari mana tradisi ini, dan bagaimana orang tua menanamkannya di rumah?',
    content: `
      <p>Di pesantren ada ungkapan yang sering diulang: <em>al-adabu qablal 'ilmi</em>, adab sebelum ilmu. Ungkapan ini bukan hadits, melainkan ringkasan cara para ulama sejak dulu mendidik murid-muridnya. Sebelum banyak menghafal dan membaca kitab, seorang murid diajari dulu cara bersikap: kepada Allah, kepada guru, kepada orang tua, kepada sesama, bahkan kepada ilmu itu sendiri.</p>

      <p>Sebagian orang tua mungkin bertanya, bukankah anak dikirim ke pesantren supaya pintar? Kenapa yang didahulukan malah adab?</p>

      <h3>Yang dimaksud dengan adab</h3>
      <p>Adab adalah sikap dan perilaku yang pantas, yang lahir dari hati yang tahu menempatkan sesuatu pada tempatnya. Wujudnya macam-macam: cara berbicara, cara duduk di majelis ilmu, cara memperlakukan mushaf dan kitab, cara menghormati guru dan menyayangi teman.</p>

      <p>Akhlak yang mulia bahkan menjadi salah satu tujuan diutusnya Rasulullah ﷺ. Beliau bersabda:</p>

      <blockquote>"Sesungguhnya aku diutus untuk menyempurnakan akhlak yang baik." (HR. Ahmad dan Al-Bukhari dalam Al-Adab Al-Mufrad)</blockquote>

      <h3>Kenapa didahulukan</h3>
      <p>Ilmu lebih mudah masuk ke hati yang rendah hati. Murid yang menghormati gurunya mau mendengarkan sungguh-sungguh, mau dikoreksi, dan tidak merasa paling tahu. Di kelas, perbedaannya terasa sekali antara santri yang duduk menyimak dengan santri yang sibuk membantah.</p>

      <p>Sebaliknya, kepintaran tanpa adab mudah berubah menjadi sombong. Suka meremehkan orang, berdebat bukan untuk mencari kebenaran tapi untuk menang.</p>

      <p>Adab juga menjaga keberkahan ilmu. Ilmu yang berkah itu yang bermanfaat, diamalkan, dan membuat pemiliknya makin dekat kepada Allah. Abdullah bin Al-Mubarak, ulama besar generasi tabi'ut tabi'in, pernah berkata, <em>"Kita lebih membutuhkan sedikit adab daripada banyak ilmu."</em> (Dinukil oleh Ibnul Qayyim dalam <em>Madarij As-Salikin</em>)</p>

      <h3>Teladan dari Al-Qur'an, hadits, dan para ulama</h3>
      <p>Lihat bagaimana Nabi Musa 'alaihissalam meminta izin kepada Khidir. Seorang nabi yang mulia, ketika hendak belajar kepada hamba Allah yang saleh, tetap meminta dengan santun:</p>

      <blockquote>"Musa berkata kepadanya, 'Bolehkah aku mengikutimu agar engkau mengajarkan kepadaku (ilmu yang benar) yang telah diajarkan kepadamu (untuk menjadi) petunjuk?'" (QS. Al-Kahf: 66)</blockquote>

      <p>Ada juga kisah Malaikat Jibril di majelis Nabi ﷺ. Umar bin Khattab radhiyallahu 'anhu menceritakan seorang laki-laki berpakaian sangat putih yang datang, lalu duduk dekat di hadapan Nabi ﷺ dengan penuh hormat sebelum bertanya tentang Islam, iman, dan ihsan. Nabi ﷺ kemudian menjelaskan bahwa ia adalah Jibril yang datang untuk mengajarkan agama. (HR. Muslim). Para ulama mengambil pelajaran adab dari hadits ini: datang dengan rapi, duduk dengan sopan, bertanya dengan baik.</p>

      <p>Kisah yang paling sering saya ceritakan ke santri adalah pesan ibunda Imam Malik. Ketika Imam Malik masih kecil, ibunya memakaikan sorban di kepalanya lalu berpesan, <em>"Pergilah kepada Rabi'ah, pelajarilah adabnya sebelum ilmunya."</em> Rabi'ah adalah salah satu guru besar di Madinah pada masa itu. Kisah ini dicatat oleh Al-Qadhi 'Iyadh dalam <em>Tartib Al-Madarik</em>. Anak kecil itu kemudian tumbuh menjadi ulama besar Madinah, penulis <em>Al-Muwaththa'</em>, dan guru Imam Syafi'i.</p>

      <h3>Seperti apa adab santri sehari-hari?</h3>
      <ul>
      <li>Datang ke majelis ilmu tepat waktu, berpakaian rapi, dan dalam keadaan suci.</li>
      <li>Duduk dengan sopan dan menyimak saat guru menjelaskan, tanpa memotong pembicaraan.</li>
      <li>Bertanya dengan santun, pada waktu yang tepat.</li>
      <li>Memuliakan mushaf dan kitab: tidak menaruhnya di lantai dan tidak melangkahinya.</li>
      <li>Menghormati guru dan mendoakannya, di hadapannya maupun di belakangnya.</li>
      <li>Menyayangi teman, tidak mengejek, dan tidak mengambil hak orang lain.</li>
      <li>Menjaga kebersihan diri, kamar, dan lingkungan pesantren.</li>
      </ul>

      <h3>Adab dimulai dari rumah</h3>
      <p>Pesantren melanjutkan pendidikan adab, tapi bahannya pertama kali disiapkan di rumah. Anak lebih banyak meniru apa yang ia lihat daripada apa yang ia dengar, jadi teladan orang tua paling berpengaruh. Biasakan kata-kata baik di rumah: salam, tolong, maaf, terima kasih. Pujilah perilakunya, tidak hanya nilainya, misalnya saat ia jujur, sopan, atau mau mengalah.</p>

      <p>Ada satu hal yang ingin saya titipkan khusus. <strong>Jangan merendahkan guru di depan anak.</strong> Kalau ada keberatan terhadap pesantren atau guru, sampaikan langsung kepada pihak pesantren. Rasa hormat anak kepada gurunya ikut menentukan berkah ilmunya, dan rasa hormat itu mudah runtuh oleh satu komentar orang tua di meja makan.</p>

      <h3>Adab di PTQ Amsa001</h3>
      <p>Visi PTQ Amsa001 adalah mencetak generasi Qur'ani yang berakhlak mulia, berprestasi, dan bermanfaat bagi umat. Salah satu misinya membentuk karakter santri yang berakhlakul karimah sesuai tuntunan Al-Qur'an dan As-Sunnah. Nilai Qur'ani, akhlak mulia, disiplin, dan berprestasi menjadi pegangan santri sehari-hari, dari majelis ilmu sampai kehidupan di asrama.</p>

      <p>Visi dan misi lengkapnya ada di halaman <a href="/visi-misi">Visi dan Misi</a>. Soal adab dalam keseharian asrama, baca juga <a href="/artikel/membangun-karakter-mandiri-budaya-antre-gotong-royong">Belajar Mandiri di Pesantren lewat Antre dan Kerja Bakti</a>. Semoga Allah mengaruniakan kepada anak-anak kita ilmu yang bermanfaat dan adab yang indah.</p>

      <p><em>Foto: Wahyu / Pexels</em></p>
    `,
    image: '/artikel/Artikel-11.jpg',
    author: 'Raihan',
    publishedAt: '2026-11-12',
    updatedAt: '2026-11-19',
    category: 'Pendidikan',
    tags: ['adab menuntut ilmu', 'pendidikan karakter', 'kisah teladan', 'pendidikan islam']
  },
  {
    id: '12',
    title: 'Kenapa Anak Perlu Tahsin Dulu Sebelum Menghafal Al-Qur\'an?',
    slug: 'kenapa-tahsin-sebelum-menghafal-al-quran',
    excerpt: 'Hafalan merekam bacaan apa adanya, termasuk salahnya. Karena itu bacaan anak perlu dibetulkan lewat tahsin dulu. Ini alasan dan cara mendukungnya.',
    content: `
      <p>Banyak orang tua ingin anaknya cepat menambah hafalan. Itu wajar, karena menghafal Al-Qur'an cita-cita yang mulia. Tapi hampir semua guru Al-Qur'an akan memberi nasihat yang sama: <strong>betulkan bacaannya dulu, baru perbanyak hafalannya.</strong> Proses membetulkan bacaan inilah yang disebut <em>tahsin</em>.</p>

      <h3>Sekilas tentang tahsin</h3>
      <p><em>Tahsin</em> berasal dari bahasa Arab yang artinya memperbaiki atau memperindah. Dalam belajar Al-Qur'an, tahsin berarti memperbaiki bacaan supaya sesuai kaidah tajwid. Yang diperbaiki antara lain:</p>
      <ul>
      <li>makharijul huruf, yaitu tempat keluarnya huruf;</li>
      <li>sifat huruf, seperti tebal-tipis dan desis;</li>
      <li>hukum tajwid, seperti panjang-pendek (<em>mad</em>) dan dengung (<em>ghunnah</em>);</li>
      <li>waqaf dan ibtida', yaitu tempat berhenti dan memulai bacaan.</li>
      </ul>

      <p>Membaca Al-Qur'an dengan baik adalah perintah Allah:</p>

      <blockquote>"...dan bacalah Al-Qur'an itu dengan perlahan-lahan (tartil)." (QS. Al-Muzzammil: 4)</blockquote>

      <h3>Hafalan merekam bacaan apa adanya</h3>
      <p>Apa yang dihafal akan diulang ribuan kali, saat murajaah maupun saat shalat. Kalau bacaannya keliru sejak awal, kekeliruan itu ikut tertanam dan makin sulit dicabut. Dari pengalaman mengajar, membetulkan hafalan yang terlanjur salah sering lebih berat daripada belajar benar dari awal.</p>

      <p>Ada alasan yang lebih serius: salah ucap bisa mengubah makna. Dalam bahasa Arab, beda satu huruf bisa beda arti. <em>Qalb</em> (قلب) berarti hati, sedangkan <em>kalb</em> (كلب) berarti anjing. <em>'Aliim</em> (عليم) berarti Maha Mengetahui, sedangkan <em>aliim</em> (أليم) berarti pedih. Karena itu Imam Ibnul Jazari, dalam matan tajwidnya yang terkenal, menulis bahwa menerapkan tajwid adalah keharusan, dan siapa yang tidak memperbaiki bacaan Al-Qur'annya berdosa. Para ulama menjelaskan, yang paling wajib dihindari adalah kesalahan yang jelas dan dapat mengubah makna.</p>

      <p>Bacaan yang sudah benar juga memudahkan setoran. Guru bisa fokus menyimak kelancaran hafalan, tidak terus-menerus berhenti untuk membetulkan huruf. Anak pun lebih percaya diri. Dan anak yang bacaannya bagus biasanya lebih menikmati Al-Qur'an. Rasa nikmat itu yang membuatnya mau terus menghafal.</p>

      <h3>Kesalahan yang sering muncul pada anak</h3>
      <ul>
      <li>Huruf yang bunyinya mirip tertukar, misalnya ح dengan ه, ع dengan ء, ث dengan س, ذ dengan ز, serta ق dengan ك.</li>
      <li>Panjang-pendek tidak konsisten. Bacaan mad dipanjangkan di satu tempat, dipendekkan di tempat lain.</li>
      <li>Dengung terlewat, terutama pada hukum nun mati dan tanwin.</li>
      <li>Berhenti di sembarang tempat, sehingga kalimat terputus dan maknanya bisa berubah.</li>
      </ul>
      <p>Kesalahan seperti ini wajar saat belajar. Justru itu sebabnya tahsin didahulukan, supaya kesalahan ketahuan dan dibetulkan sebelum ikut terhafal.</p>

      <h3>Harus belajar langsung kepada guru</h3>
      <p>Al-Qur'an diajarkan dengan cara <em>talaqqi</em>: guru membaca, murid menirukan, guru membetulkan. Cara ini sudah berjalan sejak masa Nabi ﷺ. Pada setiap malam di bulan Ramadhan, Malaikat Jibril menemui Rasulullah ﷺ untuk bertadarus Al-Qur'an bersama beliau. (HR. Bukhari)</p>

      <p>Jadi tahsin tidak cukup dengan menonton video. Anak perlu guru yang menyimak bacaannya langsung dan menunjukkan di mana salahnya.</p>

      <h3>Apakah harus menunggu bacaan sempurna?</h3>
      <p>Tidak. Tahsin dan tahfidz bisa berjalan bersamaan. Anak yang masih memperbaiki bacaan tetap boleh menghafal surah-surah pendek, asal setiap hafalannya disimak dan dibetulkan guru. Yang perlu dihindari adalah mengejar jumlah hafalan sementara bacaan dasarnya belum benar.</p>

      <p>Untuk anak yang masih terbata-bata, ada kabar gembira dari Rasulullah ﷺ:</p>

      <blockquote>"Orang yang mahir membaca Al-Qur'an bersama para malaikat yang mulia lagi taat. Adapun orang yang membaca Al-Qur'an dengan terbata-bata dan merasa kesulitan, ia mendapat dua pahala." (HR. Muslim)</blockquote>

      <h3>Yang bisa dilakukan orang tua</h3>
      <ul>
      <li>Carikan guru yang mumpuni dan rutin menyimak bacaan anak.</li>
      <li>Perdengarkan murattal dari qari yang bacaannya baik dan tartil, supaya telinga anak terbiasa dengan bacaan yang benar.</li>
      <li>Latihan sebentar tapi rutin. Lima belas menit setiap hari lebih baik daripada lama tapi jarang.</li>
      <li>Ajari anak tidak malu dikoreksi. Guru yang mengoreksi itu guru yang peduli.</li>
      <li>Hargai kemajuan kecil, misalnya saat anak akhirnya bisa mengucapkan satu huruf yang tadinya sulit.</li>
      </ul>

      <h3>Tahsin dan tahfidz di PTQ Amsa001</h3>
      <p>Di PTQ Amsa001, bacaan Al-Qur'an calon santri diuji saat tes masuk, karena bacaan adalah dasar hafalan. Target hafalannya 1 juz per tahun, dengan fokus pada kualitas bacaan dan pemahaman makna, bukan kejar banyak. Setiap hari santri menyetorkan hafalan kepada ustadz/ustadzah, lalu mengulangnya dalam murajaah terjadwal bersama musyrif/musyrifah. Dengan begitu bacaan dan hafalannya terus disimak dan dibetulkan.</p>

      <p>Ingin tahu beda menghafal dan memahami Al-Qur'an? Baca juga <a href="/artikel/beda-tahfidz-dan-tadabbur">Beda Tahfidz dan Tadabbur, dan Kenapa Santri Butuh Keduanya</a>. Informasi pendaftaran ada di halaman <a href="/pendaftaran-santri-baru">Pendaftaran Santri Baru</a>.</p>

      <p><em>Foto: Qamar Rehman / Pexels</em></p>
    `,
    image: '/artikel/Artikel-12.jpg',
    author: 'Raihan',
    publishedAt: '2026-11-19',
    category: 'Tahfidz & Tadabbur',
    tags: ['tahsin', 'tahfidz', 'tips orang tua']
  },
  {
    id: '13',
    title: 'Ukhuwah Santri: Saat Teman di Pesantren Jadi Saudara',
    slug: 'ukhuwah-di-pesantren-sahabat-seperjuangan',
    excerpt: 'Di pesantren, teman sekamar ikut menyimak hafalan dan saling menguatkan. Begini ukhuwah tumbuh di antara santri, dan apa peran orang tua.',
    content: `
      <p>Kalau orang yang pernah mondok ditanya apa yang paling dirindukan dari pesantren, jawabannya sering sama: teman-temannya. Tidur di kamar yang sama, antre mandi bersama, makan dari menu yang sama, saling menyimak hafalan sebelum setoran. Lama-lama teman di pondok terasa seperti saudara sendiri.</p>

      <p>Dalam bahasa agama, ikatan seperti ini disebut <em>ukhuwah</em>, persaudaraan yang diikat oleh iman.</p>

      <h3>Persaudaraan yang disebut dalam Al-Qur'an</h3>
      <p>Allah SWT berfirman:</p>

      <blockquote>"Sesungguhnya orang-orang mukmin itu bersaudara, karena itu damaikanlah antara kedua saudaramu (yang berselisih) dan bertakwalah kepada Allah agar kamu mendapat rahmat." (QS. Al-Hujurat: 10)</blockquote>

      <p>Akrab saja belum tentu ukhuwah. Ukhuwah artinya peduli, menolong dalam kebaikan, dan menjaga saudaranya seperti menjaga diri sendiri. Rasulullah ﷺ bersabda, <em>"Tidak sempurna iman salah seorang di antara kalian hingga ia mencintai untuk saudaranya apa yang ia cintai untuk dirinya sendiri."</em> (HR. Bukhari dan Muslim)</p>

      <h3>Teman yang ikut menjaga hafalan</h3>
      <p>Di asrama, peran teman terasa sekali bagi santri yang sedang menghafal.</p>
      <ul>
      <li>Sebelum setoran ke ustadz, santri biasanya saling menyimak dan membetulkan hafalan temannya.</li>
      <li>Kalau satu orang mulai malas murajaah, temannya yang mengajak kembali.</li>
      <li>Saat jenuh atau rindu rumah, kata-kata teman sering lebih cepat menguatkan daripada nasihat panjang.</li>
      <li>Melihat teman rajin, santri ikut terdorong. Allah SWT berfirman, <em>"...Maka berlomba-lombalah kamu dalam kebaikan..."</em> (QS. Al-Baqarah: 148)</li>
      </ul>

      <h3>Lingkungan menentukan siapa teman anak</h3>
      <p>Teman ikut membentuk kepribadian. Rasulullah ﷺ memberi perumpamaan yang mudah dipahami anak-anak:</p>

      <blockquote>"Perumpamaan teman yang baik dan teman yang buruk adalah seperti penjual minyak wangi dan pandai besi. Penjual minyak wangi bisa memberimu minyak wangi, atau engkau membeli darinya, atau setidaknya engkau mendapat bau harum darinya. Adapun pandai besi bisa membakar pakaianmu, atau setidaknya engkau mendapat bau tidak sedap darinya." (HR. Bukhari dan Muslim)</blockquote>

      <p>Di pesantren, anak dikelilingi teman yang sama-sama belajar Al-Qur'an dan menjaga shalat. Bagi kami, ini salah satu nikmat terbesar dari mondok.</p>

      <h3>Belajar mengalah, memaafkan, dan berdamai</h3>
      <p>Hidup bersama mengajarkan hal-hal yang sulit didapat dari buku: berbagi, mengalah, memaafkan, menahan diri, dan peka pada kesulitan orang lain. Perselisihan kecil pasti ada. Justru di situ santri belajar menyelesaikan masalah dengan baik. Mendengarkan, meminta maaf, lalu berdamai.</p>

      <p>Tapi ukhuwah tidak berarti membiarkan perilaku buruk. Mengejek, mengucilkan, atau menyakiti teman bukan candaan biasa. Ajarkan anak untuk tidak melakukannya, dan untuk <strong>segera melapor kepada musyrif/musyrifah</strong> bila ia atau temannya diperlakukan seperti itu.</p>

      <h3>Kebiasaan kecil yang merawat persaudaraan</h3>
      <p>Ukhuwah tumbuh dari hal-hal kecil yang dilakukan terus-menerus. Sebagian diajarkan langsung oleh Rasulullah ﷺ.</p>

      <p>Salah satunya menebarkan salam. Rasulullah ﷺ bersabda, <em>"Maukah aku tunjukkan kepada kalian sesuatu yang jika kalian lakukan, kalian akan saling mencintai? Sebarkanlah salam di antara kalian."</em> (HR. Muslim)</p>

      <p>Ada juga kebiasaan mendoakan teman tanpa sepengetahuannya. Rasulullah ﷺ bersabda bahwa doa seorang muslim untuk saudaranya tanpa sepengetahuan saudaranya itu mustajab, dan malaikat yang ditugaskan di dekatnya berkata, <em>"Amin, dan bagimu juga seperti itu."</em> (HR. Muslim)</p>

      <p>Sisanya sederhana. Menjenguk teman yang sakit dan membantunya mengejar pelajaran yang tertinggal. Meminjamkan alat tulis. Berbagi camilan kiriman dari rumah.</p>

      <h3>Yang bisa dilakukan orang tua</h3>
      <p>Saat menelepon atau menjenguk, tanyakan tentang teman-temannya. Siapa yang paling dekat, apa yang mereka kerjakan bersama, siapa yang suka membantunya murajaah. Pertanyaan seperti ini sering membuka cerita yang tidak keluar kalau kita hanya bertanya soal pelajaran.</p>

      <p>Untuk perselisihan ringan, tidak perlu langsung turun tangan. Dengarkan ceritanya, lalu beri anak kesempatan menyelesaikannya sendiri. Lain halnya bila ia bercerita tentang perlakuan yang menyakitkan atau terjadi berulang kali. Yang seperti itu segera sampaikan kepada pihak pesantren.</p>

      <p>Satu lagi: kenali sesama walisantri. Persaudaraan anak-anak biasanya makin erat kalau orang tuanya juga saling kenal.</p>

      <h3>Persahabatan yang dinaungi Allah</h3>
      <p>Rasulullah ﷺ menyebutkan tujuh golongan yang akan dinaungi Allah pada hari ketika tidak ada naungan selain naungan-Nya. Salah satunya adalah <em>"dua orang yang saling mencintai karena Allah, mereka berkumpul karena-Nya dan berpisah karena-Nya."</em> (HR. Bukhari dan Muslim). Mudah-mudahan persahabatan anak-anak kita di pondok termasuk yang seperti itu.</p>

      <h3>Kebersamaan santri di PTQ Amsa001</h3>
      <p>Di PTQ Amsa001, santri baru didampingi musyrif/musyrifah dan kakak kelas sejak masa adaptasi. Kebersamaan juga tumbuh di lapangan dan di kegiatan ekstrakurikuler seperti pramuka, beladiri, futsal, panahan, dan khitobah. Lewat pramuka, santri kami pernah mewakili Indonesia di World Moslem Student Jamboree. Orang tua pun saling terhubung lewat grup WhatsApp walisantri.</p>

      <p>Kalau ananda masih belajar menyesuaikan diri dengan teman-teman barunya, tulisan kami tentang <a href="/artikel/anak-menangis-ingin-pulang-dari-pondok">anak yang menangis ingin pulang dari pondok</a> mungkin bisa membantu. Semoga Allah mengikat hati anak-anak kita dalam persaudaraan yang tulus.</p>

      <p><em>Foto: Chamus Kingkediri / Pexels</em></p>
    `,
    image: '/artikel/Artikel-13.jpg',
    author: 'HB',
    publishedAt: '2026-11-26',
    category: 'Kehidupan Santri',
    tags: ['kehidupan santri', 'pendidikan karakter', 'tahfidz']
  },
  {
    id: '14',
    title: 'Cara Daftar Santri Baru PTQ Amsa001 Tahun Ajaran 2027/2028',
    slug: 'panduan-pendaftaran-santri-baru-2027-2028',
    excerpt: 'Jadwal tiga gelombang, syarat, dokumen, alur pendaftaran, materi tes, dan rincian biaya santri baru PTQ Amsa001 tahun ajaran 2027/2028.',
    content: `
      <p>Penerimaan santri baru Pesantren Tadabbur Al-Qur'an (PTQ) Amsa001 untuk Tahun Ajaran 2027–2028 M / 1449–1450 H dibuka dalam tiga gelombang, mulai bulan Desember. Di halaman ini kami kumpulkan hal-hal yang biasa ditanyakan wali santri saat mendaftar: syarat, dokumen, alur, tes masuk, sampai biaya.</p>

      <h3>Sekilas tentang PTQ Amsa001</h3>
      <p>PTQ Amsa001 berdiri tahun 2021 di Gadog, Megamendung, Kabupaten Bogor, dan menerima santri putra maupun putri. Saat ini ada sekitar 80 santri. Jenjangnya setingkat SMP/MTs sampai SMA/MA melalui program Mu'adalah Mu'allimien yang ijazahnya diakui Kementerian Agama. Kurikulumnya memadukan kurikulum Gontor dan Kurikulum Merdeka, ditambah program tahfidz dan tadabbur Al-Qur'an. Cerita lengkapnya ada di halaman <a href="/tentang-pesantren">Tentang Pesantren</a>.</p>

      <h3>Jadwal pendaftaran</h3>
      <ul>
      <li>Gelombang 1: Desember–Februari</li>
      <li>Gelombang 2: Maret–April</li>
      <li>Gelombang 3: Mei–Juni</li>
      </ul>

      <h3>Syarat pendaftaran</h3>
      <ul>
      <li>Muslim/muslimah, berusia 11–15 tahun</li>
      <li>Berijazah SD/MI atau SMP/MTs</li>
      <li>Mampu membaca Al-Qur'an dengan baik dan benar</li>
      <li>Memiliki latar belakang pribadi, keluarga, dan sosial yang baik</li>
      <li>Punya kemauan untuk menuntut ilmu, menghafal Al-Qur'an, dan belajar</li>
      </ul>

      <h3>Dokumen yang perlu disiapkan</h3>
      <ul>
      <li>Fotokopi Kartu Keluarga (KK)</li>
      <li>Fotokopi Akta Kelahiran</li>
      <li>Fotokopi Ijazah/SKHUN terakhir</li>
      <li>Pas foto 3×4 sebanyak 3 lembar</li>
      <li>Surat keterangan sehat dari dokter (opsional)</li>
      </ul>

      <h3>Alur pendaftaran</h3>
      <p>Ayah dan Bunda bisa mendaftar secara online atau datang langsung ke pesantren. Urutannya begini:</p>
      <ol>
      <li>Isi formulir pendaftaran, lewat <a href="/pendaftaran-santri-baru#formulir">formulir online PTQ Amsa001</a> atau langsung di pesantren.</li>
      <li>Bayar biaya pendaftaran Rp200.000, bisa transfer atau tunai di pesantren. Informasi pembayaran dikirim admin lewat WhatsApp.</li>
      <li>Tim pendaftaran memverifikasi data.</li>
      <li>Calon santri mengikuti tes masuk, bisa online maupun offline.</li>
      <li>Bila diterima, santri bersiap masuk pesantren. Daftar ulang tidak dipungut biaya.</li>
      </ol>

      <h3>Materi tes masuk</h3>
      <p>Tes masuk dipakai untuk mengenal kemampuan dan potensi calon santri. Materinya:</p>
      <ul>
      <li>Bacaan Al-Qur'an</li>
      <li>Fiqih dasar, seperti wudhu dan shalat</li>
      <li>Pengetahuan dasar agama Islam</li>
      <li>Akademik dasar</li>
      <li>Tes <em>Multiple Intelligence</em> (MI)</li>
      </ul>

      <p>Tes Bakat membantu kami mengenali jenis kecerdasan dan gaya belajar tiap anak, misalnya linguistik, logika-matematika, visual-spasial, kinestetik, atau interpersonal, supaya bimbingannya lebih pas. Penjelasannya ada di halaman <a href="/tes-bakat">Tes Bakat</a>.</p>

      <h3>Rincian biaya</h3>
      <p>Rincian di bawah ini berlaku saat artikel ini terbit.</p>

      <p>Biaya awal:</p>
      <ul>
      <li>Biaya pendaftaran: Rp200.000</li>
      <li>Perlengkapan (lemari, kasur, bantal, selimut, dan sprei): Rp1.000.000</li>
      <li>Wakaf pembangunan: Rp5.000.000 (bisa dicicil 2 kali)</li>
      </ul>

      <p>Iuran bulanan:</p>
      <ul>
      <li>SPP: Rp600.000</li>
      <li>Makan: Rp550.000</li>
      <li>Laundry: Rp200.000</li>
      <li><strong>Total iuran bulanan: Rp1.350.000</strong></li>
      </ul>

      <p>Daftar ulang bebas biaya. Untuk anak yatim dan dhuafa ada <a href="/beasiswa">program beasiswa</a> berupa potongan SPP 50% dan bebas wakaf pembangunan; detail persyaratannya bisa ditanyakan ke admin. Keringanan lain bisa dibicarakan langsung dengan kyai saat berkunjung ke pesantren. Rincian biaya terbaru selalu kami perbarui di halaman <a href="/faq">FAQ</a>.</p>

      <h3>Survei lokasi</h3>
      <p>Survei tidak wajib, tapi kami anjurkan. Ayah, Bunda, dan calon santri bisa melihat sendiri asrama, kelas, dan suasana pesantren sebelum memutuskan. Kunjungan dibuka setiap hari pada jam kerja. Hubungi admin dulu untuk mengatur jadwal.</p>

      <p><strong>Alamat:</strong> <a href="https://maps.app.goo.gl/wRXtbTF7QazFSKWH6" target="_blank" rel="noopener noreferrer">Jl. Cikopo Selatan (Pasirmuncang), Gg. Yulias, Desa Gadog, Kec. Megamendung, Kab. Bogor, Jawa Barat</a>. Dari Jakarta, keluar tol Puncak Gadog (Vimala Hills), lalu belok kanan ke arah jalur alternatif Taman Safari Cisarua.</p>

      <h3>Kontak pendaftaran</h3>
      <ul>
      <li>WhatsApp: <a href="https://wa.me/6285692253516" target="_blank" rel="noopener noreferrer">+62 856-9225-3516</a></li>
      <li>Email: <a href="mailto:pesantrentaddaburquran@gmail.com">pesantrentaddaburquran@gmail.com</a></li>
      </ul>

      <h3>Pertanyaan yang sering diajukan</h3>
      <p><em>Apakah ijazah PTQ Amsa001 diakui?</em> Ya. Program Mu'adalah Mu'allimien di PTQ Amsa001 setingkat SMP/MTs dan SMA/MA, dan ijazahnya diakui Kementerian Agama. Ijazah ini bisa dipakai untuk melanjutkan ke perguruan tinggi.</p>

      <p><em>Apakah santri boleh membawa HP?</em> Tidak. Santri tidak membawa HP atau gadget selama di pesantren supaya fokus belajar. Orang tua bisa berbicara dengan anak lewat telepon pesantren pada jadwal tertentu, dan kabar kegiatan dibagikan di grup WhatsApp walisantri.</p>

      <p><em>Kapan santri bisa dijenguk?</em> Penjengukan minimal dua minggu sekali, sesuai jadwal pesantren. Tersedia gazebo penjengukan khusus putra dan khusus putri.</p>

      <p><em>Bagaimana kalau anak belum betah?</em> Santri baru didampingi musyrif/musyrifah dan kakak kelas selama masa adaptasi, dan para asatidz tinggal di pesantren sehingga santri diawasi 24 jam. Orang tua juga bisa berkonsultasi langsung dengan musyrif/musyrifah.</p>

      <p>Pertanyaan lain bisa Ayah dan Bunda temukan di halaman <a href="/faq">FAQ</a>.</p>

      <h3>Supaya pendaftaran lancar</h3>
      <p>Siapkan dokumen sejak awal, terutama fotokopi ijazah atau SKHUN. Ajak juga anak berdiskusi dan ikut survei, karena keputusan yang diambil bersama membuat anak lebih siap. Soal kesiapan ini kami bahas di tulisan tentang <a href="/artikel/usia-berapa-anak-siap-mondok">usia dan tanda anak siap mondok</a>.</p>

      <p>Sebelum tes, latih bacaan Al-Qur'an anak. Alasannya ada di tulisan <a href="/artikel/kenapa-tahsin-sebelum-menghafal-al-quran">kenapa tahsin didahulukan sebelum menghafal</a>. Untuk perlengkapan, <a href="/artikel/checklist-barang-bawaan-santri-baru">checklist barang bawaan santri baru</a> bisa dijadikan pegangan.</p>

      <p>Semoga Allah memudahkan langkah ananda menuntut ilmu. Bila sudah mantap, pendaftaran bisa dilakukan di halaman <a href="/pendaftaran-santri-baru">Pendaftaran Santri Baru</a>.</p>

      <p><em>Foto: Dokumentasi PTQ Amsa001</em></p>
    `,
    image: '/artikel/Artikel-14.jpg',
    author: 'HB',
    publishedAt: '2026-11-30',
    category: 'Info PSB',
    tags: ['psb', 'santri baru', 'biaya pesantren', 'persiapan mondok']
  },
  {
    id: '15',
    title: 'Berapa Target Hafalan yang Realistis untuk Anak SD dan SMP?',
    slug: 'target-hafalan-realistis-anak-sd-smp',
    excerpt: 'Target hafalan yang baik adalah yang terjaga dan membuat anak tetap cinta Al-Qur\'an. Begini cara menimbangnya bersama guru, tanpa membandingkan anak.',
    content: `
      <p><em>"Anak teman saya sudah hafal lima juz, kok anak saya baru satu juz?"</em> Pertanyaan seperti ini cukup sering saya dengar dari wali santri. Wajar saja. Banyak program tahfidz memasang target besar, dan orang tua jadi ikut bertanya: sebenarnya berapa target yang masuk akal untuk anak?</p>

      <p>Jawabannya berbeda untuk tiap anak. Tapi ada satu pegangan yang dipakai banyak guru Al-Qur'an: hafalan yang baik adalah hafalan yang terjaga, walaupun jumlahnya belum banyak.</p>

      <h3>Menambah itu cepat, menjaga itu berat</h3>
      <p>Menambah hafalan baru relatif cepat. Yang berat justru menjaganya. Setiap halaman baru berarti tambahan murajaah setiap hari. Kalau target menambah dipasang terlalu tinggi, waktu murajaah habis, lalu hafalan lama lepas satu per satu.</p>

      <p>Jadi saat menghitung target, hitung juga beban murajaahnya.</p>

      <h3>Hal-hal yang memengaruhi target</h3>
      <p>Yang paling awal adalah kualitas bacaan. Anak yang bacaannya sudah benar biasanya lebih lancar menghafal. Anak yang masih belajar tahsin butuh waktu untuk memperbaiki bacaannya dulu.</p>

      <p>Usia juga berpengaruh. Anak SD umumnya cocok dengan porsi kecil tapi sering, sedangkan anak SMP biasanya sudah bisa fokus lebih lama.</p>

      <p>Lalu waktu yang tersedia. Santri yang juga menjalani pendidikan formal tentu punya waktu menghafal yang berbeda dengan santri program tahfidz penuh.</p>

      <p>Setoran yang rutin disimak guru membuat hafalan lebih kuat, dan murajaah yang konsisten menentukan apakah hafalan itu bertahan. Terakhir, motivasi. Anak yang menghafal karena cinta bertahan lebih lama daripada anak yang menghafal karena takut.</p>

      <h3>Ziyadah dan dua macam murajaah</h3>
      <p>Di banyak program tahfidz, waktu menghafal dibagi menjadi tiga bagian:</p>
      <ol>
      <li><em>Ziyadah</em>, yaitu menambah hafalan baru.</li>
      <li>Murajaah hafalan dekat, yaitu mengulang hafalan yang baru disetorkan beberapa hari terakhir supaya makin kuat.</li>
      <li>Murajaah hafalan jauh, yaitu mengulang hafalan lama secara bergiliran supaya tidak lepas.</li>
      </ol>
      <p>Target bisa disebut realistis kalau masih menyisakan waktu cukup untuk dua jenis murajaah itu. Kalau hampir semua waktu habis untuk ziyadah, itu tanda targetnya perlu diturunkan.</p>

      <h3>Sedikit, asal rutin</h3>
      <p>Rasulullah ﷺ bersabda:</p>

      <blockquote>"Amalan yang paling dicintai Allah adalah yang paling rutin dikerjakan, meskipun sedikit." (HR. Bukhari dan Muslim)</blockquote>

      <p>Lima baris yang dihafal dengan mantap setiap hari lebih bernilai daripada satu halaman yang dipaksakan lalu lupa. Allah pun tidak membebani hamba-Nya di luar kemampuan: <em>"Allah tidak membebani seseorang melainkan sesuai dengan kesanggupannya."</em> (QS. Al-Baqarah: 286)</p>

      <h3>Para sahabat pun tidak terburu-buru</h3>
      <p>Para sahabat Nabi ﷺ mempelajari Al-Qur'an sambil memahami dan mengamalkannya. Imam Malik dalam <em>Al-Muwaththa'</em> menyebutkan riwayat bahwa Abdullah bin Umar radhiyallahu 'anhuma menghabiskan delapan tahun untuk mempelajari surah Al-Baqarah. Yang beliau kejar adalah ilmu dan amal di dalamnya, bukan kecepatan.</p>

      <h3>Tanda target terlalu tinggi</h3>
      <ul>
      <li>Hafalan baru cepat hilang dan sering tersendat saat disimak.</li>
      <li>Bacaan jadi tergesa-gesa dan tidak lagi tartil.</li>
      <li>Anak tampak tertekan, mudah menangis, atau mulai menghindari Al-Qur'an.</li>
      <li>Waktu murajaah selalu terlewat karena habis untuk menambah hafalan baru.</li>
      </ul>

      <h3>Tanda target sudah pas</h3>
      <ul>
      <li>Anak lancar saat disimak, baik hafalan baru maupun hafalan lama.</li>
      <li>Anak bisa membaca hafalannya di dalam shalat.</li>
      <li>Anak tetap gembira dan menikmati waktunya bersama Al-Qur'an.</li>
      <li>Anak mulai mengenal makna ayat-ayat yang ia hafal.</li>
      </ul>

      <h3>Yang bisa Ayah dan Bunda lakukan</h3>
      <p>Hindari membandingkan anak dengan anak lain. Ini memang tidak mudah, tapi setiap anak punya kemampuan dan waktunya sendiri.</p>

      <p>Coba ubah sedikit pertanyaan saat menelepon anak. Daripada <em>"Sudah berapa juz?"</em>, tanyakan <em>"Hafalanmu sudah lancar?"</em> Yang diukur kelancarannya, bukan hanya jumlahnya.</p>

      <p>Kalau ragu soal target, bicarakan dengan guru. Ustadz atau ustadzah yang menyimak setiap hari paling tahu kemampuan anak. Dan setiap kali ada surah yang sudah lancar, syukuri bersama anak, karena itu juga pencapaian.</p>

      <h3>Target hafalan di PTQ Amsa001</h3>
      <p>Di PTQ Amsa001, target hafalan kami 1 juz per tahun. Kami lebih mementingkan kualitas hafalan dan pemahaman maknanya daripada jumlah. Setiap hari santri menyetorkan hafalan kepada ustadz/ustadzah, lalu mengikuti murajaah terjadwal bersama musyrif/musyrifah, sambil menjalani pendidikan formal setingkat SMP sampai SMA.</p>

      <p>Pendekatan ini sejalan dengan semangat tadabbur yang kami tulis di artikel <a href="/artikel/beda-tahfidz-dan-tadabbur">tentang beda tahfidz dan tadabbur</a>. Semoga Allah menjadikan hafalan anak-anak kita kuat, terjaga, dan membawa berkah.</p>

      <p><em>Foto: Şeyhmus Kino / Pexels</em></p>
    `,
    image: '/artikel/Artikel-15.jpg',
    author: 'Raihan',
    publishedAt: '2026-12-07',
    category: 'Tahfidz & Tadabbur',
    tags: ['tahfidz', 'murajaah', 'tips orang tua']
  },
  {
    id: '16',
    title: 'Cara Menjaga Hafalan Santri Selama Liburan di Rumah',
    slug: 'menjaga-hafalan-anak-selama-liburan',
    excerpt: 'Tanpa setoran harian, hafalan santri mudah melemah saat libur. Jadwal murajaah sederhana dan orang tua yang ikut menyimak bisa menjaganya.',
    content: `
      <p>Liburan selalu ditunggu santri. Pulang ke rumah, bertemu keluarga, makan masakan ibu. Tapi bagi santri yang menghafal Al-Qur'an, liburan juga ujian. Di rumah tidak ada jadwal setoran dan murajaah seperti di pondok, dan hafalan bisa pelan-pelan melemah.</p>

      <p>Rasulullah ﷺ mengingatkan:</p>

      <blockquote>"Sesungguhnya perumpamaan orang yang menghafal Al-Qur'an adalah seperti pemilik unta yang terikat. Jika ia terus menjaganya, ia akan tetap memegangnya. Namun jika ia melepaskannya, unta itu akan pergi." (HR. Bukhari dan Muslim)</blockquote>

      <p>Kabar baiknya, dengan sedikit rencana, liburan malah bisa jadi waktu yang menyenangkan untuk menguatkan hafalan bersama keluarga.</p>

      <h3>Sepakati rencananya di awal liburan</h3>
      <p>Ajak anak menyusun rencana murajaah sebelum pulang atau di hari pertama liburan. Kalau sempat, minta juga saran dari ustadz atau musyrif pembimbingnya.</p>

      <p>Fokusnya murajaah, bukan menambah hafalan baru. Yang sudah ada dijaga dulu. Target hariannya dibuat ringan dan jelas, misalnya beberapa halaman sehari sesuai jumlah hafalan anak. Waktunya juga tetap, misalnya setelah Subuh dan setelah Maghrib, supaya anak tidak perlu diingatkan terus.</p>

      <h3>Tips murajaah di rumah</h3>
      <ul>
      <li>Bawa ritme pondok ke rumah. Anak sudah biasa bangun pagi dan murajaah setelah shalat. Pertahankan kebiasaan itu, meski porsinya lebih santai.</li>
      <li>Orang tua bisa jadi penyimak. Ayah dan Bunda tidak harus hafal Al-Qur'an untuk menyimak. Cukup buka mushaf dan ikuti bacaan anak. Anak merasa dihargai, dan orang tua ikut mendapat kebaikan dari mendengarkan Al-Qur'an.</li>
      <li>Dorong anak membaca surah yang ia hafal di dalam shalat, baik shalat wajib maupun shalat sunnah seperti tahajud dan dhuha. Ini cara murajaah yang paling alami.</li>
      <li>Adakan "setoran keluarga" kecil setelah Maghrib. Anak membaca hafalannya, adik-adiknya ikut mendengarkan atau membaca surah pendek yang mereka hafal.</li>
      <li>Sediakan buku kecil untuk mencatat halaman yang sudah dimurajaah setiap hari. Catatan ini bisa ditunjukkan kepada guru saat kembali ke pondok.</li>
      <li>Jadikan waktu murajaah sebagai waktu tanpa televisi dan gawai.</li>
      <li>Pujian, pelukan, atau hadiah kecil saat target tercapai jauh lebih manjur daripada omelan.</li>
      </ul>

      <h3>Contoh jadwal murajaah liburan</h3>
      <p>Setiap keluarga bisa menyesuaikan. Sebagai gambaran saja:</p>
      <ul>
      <li>Setelah Subuh, 20–30 menit: murajaah hafalan lama secara bergiliran.</li>
      <li>Dalam shalat wajib dan sunnah: membaca surah-surah yang sudah dihafal.</li>
      <li>Setelah Maghrib, 15–20 menit: setoran keluarga, anak membaca dan orang tua menyimak.</li>
      <li>Siang dan sore: bebas untuk istirahat, bermain, membantu orang tua, dan bersilaturahmi.</li>
      </ul>
      <p>Jadwal sederhana yang menyenangkan lebih awet dijalani berminggu-minggu daripada jadwal padat yang cuma bertahan beberapa hari.</p>

      <h3>Rumah yang hidup dengan Al-Qur'an</h3>
      <p>Rasulullah ﷺ bersabda:</p>

      <blockquote>"Janganlah kalian jadikan rumah-rumah kalian seperti kuburan. Sesungguhnya setan lari dari rumah yang di dalamnya dibacakan surah Al-Baqarah." (HR. Muslim)</blockquote>

      <p>Anak yang pulang membawa hafalan adalah kesempatan untuk menghidupkan rumah dengan bacaan Al-Qur'an. Suara murajaahnya bisa jadi pengingat bagi seisi rumah untuk ikut membaca.</p>

      <h3>Tetap sisakan waktu untuk istirahat</h3>
      <p>Menjaga hafalan tidak berarti liburan penuh target yang menekan. Anak juga perlu istirahat, bermain, mengunjungi kerabat, dan membantu di rumah. Dengan begitu ia kembali ke pondok dengan hati segar dan hafalan yang tetap terjaga.</p>

      <h3>Kalau hafalan terlanjur melemah</h3>
      <p>Jangan panik, apalagi memarahi anak. Mulai lagi dari surah atau juz yang paling sering ia baca, sedikit demi sedikit. Setelah kembali ke pondok, sampaikan kondisinya kepada musyrif atau ustadz pembimbing supaya anak bisa dibantu.</p>

      <h3>Ritme murajaah di PTQ Amsa001</h3>
      <p>Di PTQ Amsa001, santri terbiasa setoran setiap hari kepada ustadz/ustadzah dan murajaah terjadwal bersama musyrif/musyrifah. Selama liburan, giliran orang tua yang ikut menjaga ritme itu di rumah. Kabar dan informasi dari pesantren tetap bisa diikuti lewat grup WhatsApp walisantri.</p>

      <p>Ingin tahu target hafalan yang sehat untuk anak? Silakan baca tulisan kami tentang <a href="/artikel/target-hafalan-realistis-anak-sd-smp">target hafalan yang realistis untuk anak SD dan SMP</a>. Selamat berlibur bersama keluarga.</p>

      <p><em>Foto: Andry Sasongko / Pexels</em></p>
    `,
    image: '/artikel/Artikel-16.jpg',
    author: 'Raihan',
    publishedAt: '2026-12-14',
    category: 'Parenting',
    tags: ['murajaah', 'tahfidz', 'tips orang tua']
  },
  {
    id: '17',
    title: 'Mengatur HP Anak Pesantren Saat Liburan di Rumah',
    slug: 'gadget-saat-liburan-panduan-orang-tua-santri',
    excerpt: 'Berbulan-bulan tanpa HP di pondok, lalu liburan tiba dan anak lupa waktu di depan layar. Begini cara mengatur gadget santri di rumah tanpa ribut.',
    content: `
      <p>Di banyak pesantren, santri hidup tanpa HP. Hari-harinya diisi belajar, menghafal, ibadah, dan bermain bersama teman. Lalu liburan datang. Di rumah, HP, tablet, dan televisi tersedia kapan saja, dan tidak sedikit orang tua yang kaget melihat anaknya berjam-jam di depan layar sejak hari pertama.</p>

      <p>Gadget bukan musuh. Tapi tanpa aturan, ia bisa menghapus kebiasaan baik yang sudah susah payah dibangun di pondok.</p>

      <h3>Kenapa perlu ada aturan</h3>
      <p>Yang paling cepat terasa biasanya rutinitas ibadah dan murajaah. Waktu yang di pondok dipakai untuk murajaah, di rumah tergeser oleh tontonan dan permainan. Begadang di depan layar juga membuat anak susah bangun Subuh.</p>

      <p>Lalu soal konten. Tanpa pendampingan, anak bisa melihat tontonan yang tidak pantas. Dan semakin bebas gadget selama liburan, semakin berat masa peralihan saat anak kembali mondok.</p>

      <p>Rasulullah ﷺ bersabda, <em>"Dua nikmat yang banyak manusia tertipu di dalamnya: kesehatan dan waktu luang."</em> (HR. Bukhari). Liburan adalah waktu luang yang berharga. Sayang kalau habis begitu saja di depan layar.</p>

      <h3>Langkah yang bisa dicoba di rumah</h3>
      <ol>
      <li>Buat kesepakatan di awal liburan. Bicarakan bersama anak berapa lama, kapan, dan untuk apa gadget dipakai. Aturan yang disepakati bersama lebih mudah dijalankan daripada larangan mendadak.</li>
      <li>Tentukan waktu dan tempat bebas gadget: saat makan bersama, menjelang tidur, waktu shalat, dan waktu murajaah. Malam hari, gadget disimpan di luar kamar tidur.</li>
      <li>Siapkan kegiatan pengganti. Anak yang tidak punya kegiatan akan kembali ke layar. Ajak berolahraga, berkebun, memasak, membaca buku, berkunjung ke kerabat, atau belajar keterampilan baru.</li>
      <li>Dampingi dan kenali kontennya. Pakai gadget di ruang keluarga, aktifkan fitur kontrol orang tua, dan sesekali ikut menonton atau bermain bersama anak.</li>
      <li>Arahkan ke hal yang bermanfaat, seperti mendengarkan murattal, belajar bahasa Arab, menyimak kajian, atau membuat karya. Rasulullah ﷺ bersabda, <em>"Di antara tanda baiknya keislaman seseorang adalah meninggalkan hal yang tidak bermanfaat baginya."</em> (HR. Tirmidzi, dinilai hasan oleh Imam An-Nawawi)</li>
      <li>Beri contoh. Anak sulit diminta meletakkan HP kalau orang tuanya sendiri tidak pernah lepas dari HP. Saat bersama anak, Ayah dan Bunda juga perlu menahan diri.</li>
      <li>Kurangi bertahap menjelang kembali ke pondok. Beberapa hari sebelum liburan selesai, kurangi waktu layar pelan-pelan supaya anak tidak kaget.</li>
      </ol>

      <h3>Contoh kesepakatan gadget keluarga</h3>
      <p>Kesepakatan ini bisa ditulis bersama anak lalu ditempel di tempat yang mudah terlihat. Misalnya:</p>
      <ul>
      <li>Gadget dipakai setelah shalat dan murajaah hari itu selesai.</li>
      <li>Waktu layar dibatasi sesuai kesepakatan, misalnya satu sampai dua jam sehari.</li>
      <li>Gadget tidak dibawa ke kamar tidur dan tidak dipakai saat makan bersama.</li>
      <li>Gadget dipakai di ruang keluarga, bukan di tempat tersembunyi.</li>
      <li>Kalau menemukan tontonan atau pesan yang membuat tidak nyaman, anak bercerita kepada orang tua tanpa takut dimarahi.</li>
      </ul>
      <p>Libatkan anak saat menulisnya. Aturan yang ikut ia tulis akan terasa sebagai miliknya sendiri.</p>

      <h3>Pendengaran dan penglihatan itu amanah</h3>
      <p>Allah SWT berfirman:</p>

      <blockquote>"Dan janganlah kamu mengikuti sesuatu yang tidak kamu ketahui. Karena pendengaran, penglihatan, dan hati nurani, semua itu akan diminta pertanggungjawabannya." (QS. Al-Isra': 36)</blockquote>

      <p>Ayat ini bisa jadi bahan obrolan yang menyentuh dengan anak: apa yang kita tonton dan dengar kelak dimintai pertanggungjawaban. Harapannya, anak belajar mengatur dirinya sendiri, tidak hanya patuh karena dilarang.</p>

      <h3>Kalau anak sulit lepas dari gadget</h3>
      <p>Bila anak marah berlebihan saat dibatasi, diam-diam menyembunyikan aktivitasnya, atau terus begadang, ajak bicara dengan tenang tanpa menghakimi. Cari tahu apa yang membuatnya begitu tertarik, lalu susun kesepakatan baru bersama. Kalau kekhawatiran berlanjut, jangan ragu berkonsultasi dengan pihak pesantren atau tenaga profesional.</p>

      <h3>Santri dan teknologi di PTQ Amsa001</h3>
      <p>Di PTQ Amsa001, santri tidak membawa HP atau gadget supaya fokus belajar dan terhindar dari gangguan dunia maya. Para asatidz tinggal di pesantren dan mengawasi santri 24 jam. Meski begitu, santri tidak dijauhkan dari teknologi. Ada lab komputer dan perpustakaan digital yang dipakai untuk belajar di bawah pengawasan guru.</p>

      <p>Tentang keseimbangan ilmu agama dan teknologi, Ayah dan Bunda bisa membaca <a href="/artikel/keseimbangan-ilmu-agama-dan-teknologi">tulisan kami tentang ilmu agama dan teknologi</a>. Untuk urusan hafalan selama di rumah, ada juga <a href="/artikel/menjaga-hafalan-anak-selama-liburan">panduan menjaga hafalan anak selama liburan</a>. Selamat menikmati liburan bersama keluarga.</p>

      <p><em>Foto: Sóc Năng Động / Pexels</em></p>
    `,
    image: '/artikel/Artikel-17.jpg',
    author: 'HB',
    publishedAt: '2026-12-21',
    category: 'Parenting',
    tags: ['santri digital', 'tips orang tua', 'pendidikan karakter']
  },
  {
    id: '18',
    title: 'Kisah Imam Syafi\'i Hafal Al-Qur\'an di Usia Tujuh Tahun',
    slug: 'kisah-imam-syafii-menghafal-al-quran',
    excerpt: 'Yatim, miskin, dan menulis pelajaran di atas tulang, Imam Syafi\'i hafal Al-Qur\'an di usia tujuh tahun. Apa yang bisa dipetik orang tua dan santri?',
    content: `
      <p>Sebagian besar muslim di Indonesia mengikuti mazhab fikih Imam Syafi'i. Cara kita berwudhu, shalat, dan berpuasa banyak dipengaruhi ilmu beliau. Yang jarang diceritakan, ulama sebesar ini tumbuh sebagai anak yatim yang hidup serba kekurangan, dan sudah hafal Al-Qur'an ketika masih kecil.</p>

      <h3>Yatim dan miskin di Makkah</h3>
      <p>Nama lengkap beliau Muhammad bin Idris Asy-Syafi'i. Beliau lahir di Gaza, Palestina, pada tahun 150 Hijriah, tahun yang sama dengan wafatnya Imam Abu Hanifah. Ayahnya wafat ketika beliau masih kecil, dan ibunya membesarkannya seorang diri. Saat beliau berumur sekitar dua tahun, sang ibu membawanya pindah ke Makkah, kota asal keluarga besar ayahnya. Di kota itulah beliau tumbuh dekat dengan para ulama.</p>

      <p>Keluarga mereka miskin sekali. Imam Syafi'i pernah bercerita bahwa ibunya tidak punya apa-apa untuk membayar guru. Gurunya akhirnya mau mengajar karena Syafi'i kecil sering menggantikannya mengajar anak-anak lain saat sang guru berhalangan. Kertas pun tak terbeli, jadi beliau menulis pelajaran di atas tulang dan bahan seadanya.</p>

      <h3>Hafal Al-Qur'an di usia tujuh tahun</h3>
      <p>Dalam riwayat yang masyhur, Imam Syafi'i berkata, <em>"Aku telah hafal Al-Qur'an ketika berusia tujuh tahun, dan hafal Al-Muwaththa' ketika berusia sepuluh tahun."</em> <em>Al-Muwaththa'</em> adalah kitab hadits karya Imam Malik bin Anas, ulama besar Madinah.</p>

      <p>Selain menghafal, beliau serius mempelajari bahasa Arab yang fasih. Cukup lama beliau tinggal bersama suku Hudzail di pedalaman, suku yang terkenal dengan kefasihan bahasanya, untuk mempelajari syair dan bahasa mereka. Di sana pula beliau berlatih memanah sampai mahir. Beliau pernah berkata bahwa cita-citanya ada pada dua hal: memanah dan menuntut ilmu.</p>

      <h3>Nasihat Imam Malik</h3>
      <p>Setelah belajar kepada para ulama Makkah, di antaranya Muslim bin Khalid Az-Zanji, beliau berangkat ke Madinah untuk berguru langsung kepada Imam Malik. Imam Malik terkesan dengan kecerdasan murid mudanya ini, lalu berpesan:</p>

      <blockquote>"Sesungguhnya aku melihat Allah telah meletakkan cahaya di hatimu, maka janganlah engkau padamkan cahaya itu dengan gelapnya maksiat."</blockquote>

      <p>Kisah ini dinukil oleh Ibnul Qayyim dalam kitab <em>Al-Jawab Al-Kafi</em>. Kelak, Imam Syafi'i menjadi salah satu imam mazhab yang ilmunya tersebar ke seluruh dunia. Beliau wafat di Mesir pada tahun 204 Hijriah.</p>

      <h3>Hafalan dan hati yang bersih</h3>
      <p>Dalam syair terkenal yang dinisbatkan kepadanya, Imam Syafi'i bercerita:</p>

      <blockquote>"Aku mengadu kepada Waki' tentang buruknya hafalanku, maka ia menasihatiku agar meninggalkan maksiat. Ia mengabarkan kepadaku bahwa ilmu adalah cahaya, dan cahaya Allah tidak diberikan kepada pelaku maksiat."</blockquote>

      <p>Waki' bin Al-Jarrah adalah ulama hadits besar pada masanya. Pesannya mudah ditangkap: kuat lemahnya hafalan ikut dipengaruhi bersih tidaknya hati.</p>

      <h3>Yang bisa kita petik</h3>
      <p>Di balik Imam Syafi'i ada seorang ibu yang berjuang sendirian, rela pindah kota, dan memastikan anaknya dekat dengan ilmu dan ulama. Bagi kita para orang tua, bagian kisah ini mungkin yang paling menyentuh.</p>

      <p>Keterbatasan juga tidak menghalangi beliau. Yatim dan miskin, tapi kesungguhan dan lingkungan yang baik membawanya jauh. Imam Malik memuji kecerdasannya sekaligus menasihatinya menjaga hati, tanda bahwa ilmu dan adab memang harus berjalan bersama. Hidupnya pun seimbang: menghafal Al-Qur'an, mendalami bahasa Arab, dan mahir memanah.</p>

      <p>Satu catatan untuk orang tua: jadikan kisah ini inspirasi, jangan jadi tekanan untuk anak. Tidak semua anak harus hafal Al-Qur'an di usia tujuh tahun. Imam Syafi'i memang sosok yang luar biasa. Ambil semangat dan kesungguhannya, lalu sesuaikan target dengan kemampuan anak.</p>

      <p>Rasulullah ﷺ bersabda, <em>"Barang siapa yang Allah kehendaki kebaikan baginya, Allah akan memahamkannya dalam urusan agama."</em> (HR. Bukhari dan Muslim). Semoga anak-anak kita termasuk orang yang Allah kehendaki kebaikan itu.</p>

      <h3>Semangat yang sama di PTQ Amsa001</h3>
      <p>Di PTQ Amsa001, santri menghafal Al-Qur'an dengan target yang terukur, belajar memahami maknanya, belajar bahasa Arab, dan menyalurkan energinya lewat berbagai kegiatan, termasuk panahan. Kami berharap mereka tumbuh dengan semangat yang dicontohkan Imam Syafi'i: cinta Al-Qur'an, haus ilmu, dan indah adabnya.</p>

      <p>Untuk menentukan target hafalan yang sehat bagi anak, silakan baca <a href="/artikel/target-hafalan-realistis-anak-sd-smp">tulisan kami tentang target hafalan yang realistis</a>.</p>

      <p><em>Foto: burcubyzt_85 / Pexels</em></p>
    `,
    image: '/artikel/Artikel-18.jpg',
    author: 'Raihan',
    publishedAt: '2026-12-28',
    category: 'Pendidikan',
    tags: ['kisah teladan', 'tahfidz', 'adab menuntut ilmu', 'pendidikan islam']
  },
  {
    id: '19',
    title: 'Daftar Pesantren di Gelombang 1, Apa Untungnya?',
    slug: 'daftar-pesantren-lebih-awal-gelombang-1',
    excerpt: 'Desember biasanya jadi bulan orang tua mulai mencari pesantren. Mendaftar di gelombang pertama memberi anak dan keluarga waktu bersiap yang lebih longgar.',
    content: `
      <p>Setiap Desember, setelah pembagian rapor, pertanyaan yang sama mulai ramai di grup WhatsApp orang tua: <em>"Anaknya nanti lanjut ke mana?"</em> Untuk keluarga yang anaknya duduk di kelas 6 SD atau kelas 9 SMP, pertanyaan itu memang tidak bisa ditunda lama.</p>

      <p>Tahun ajaran baru baru dimulai Juli. Tapi kebanyakan pesantren sudah membuka pendaftaran jauh sebelumnya. Jadi kalau Ayah dan Bunda mulai mencari sekarang, waktunya justru pas.</p>

      <h3>Memilih tempat belajar termasuk menjaga keluarga</h3>
      <p>Allah Ta'ala berfirman:</p>

      <blockquote>"Wahai orang-orang yang beriman! Peliharalah dirimu dan keluargamu dari api neraka..." (QS. At-Tahrim: 6)</blockquote>

      <p>Menjaga anak salah satunya dengan memastikan ia tumbuh dekat dengan Al-Qur'an, dengan ilmu, dan dengan orang-orang saleh. Karena itu, memilih pesantren tidak bisa disamakan dengan urusan administrasi biasa. Ia bagian dari amanah yang kelak dimintai pertanggungjawaban.</p>

      <h3>Apa bedanya daftar Desember dengan daftar Mei?</h3>
      <p>Saya cukup sering ditanya wali santri soal ini. Bisa jadi kursinya masih ada di bulan Mei. Bedanya terletak pada waktu yang dimiliki anak dan keluarga untuk bersiap.</p>

      <ul>
      <li>Dari Desember ke Juli ada kira-kira tujuh bulan. Cukup untuk memperbaiki bacaan Al-Qur'an, membiasakan shalat tepat waktu, dan melatih kemandirian pelan-pelan, tanpa terburu-buru.</li>
      <li>Kamar dan kelas di setiap pesantren terbatas. Daftar di awal berarti tidak perlu was-was kehabisan tempat di pesantren yang sudah dipilih.</li>
      <li>Ada waktu untuk berkunjung, bertanya, dan berbicara dengan anak tanpa dikejar tenggat. Keputusan yang diambil dengan tenang biasanya lebih mantap.</li>
      <li>Biaya bisa disiapkan bertahap karena rinciannya sudah diketahui sejak awal, bukan dicari mendadak menjelang hari masuk.</li>
      </ul>

      <p>Ada satu lagi yang sering terlupa, yaitu hasil tes masuk. Kalau dari tes ternyata bacaan Al-Qur'an anak masih perlu dibenahi, masih ada beberapa bulan untuk belajar sebelum mulai mondok. Kelonggaran seperti ini tidak dimiliki pendaftar di gelombang terakhir.</p>

      <h3>Daftar awal tetap dengan musyawarah</h3>
      <p>Mendaftar lebih awal tidak sama dengan terburu-buru. Musyawarah dengan anak dan istikharah tetap perlu. Sahabat Jabir bin Abdillah radhiyallahu 'anhu berkata:</p>

      <blockquote>"Rasulullah ﷺ mengajarkan kepada kami istikharah dalam segala urusan, sebagaimana beliau mengajarkan surah dari Al-Qur'an." (HR. Bukhari)</blockquote>

      <p>Ajak anak bicara. Tanyakan apa harapannya, dan apa yang ia khawatirkan. Anak yang dilibatkan sejak awal biasanya lebih siap menjalani hari-harinya di pondok. Kalau Ayah dan Bunda masih ragu soal kesiapan anak, tulisan tentang <a href="/artikel/usia-berapa-anak-siap-mondok">usia yang pas untuk mulai mondok</a> bisa jadi bahan pertimbangan.</p>

      <h3>Jadwal pendaftaran PTQ Amsa001</h3>
      <p>Pendaftaran santri baru PTQ Amsa001 tahun ajaran 2027/2028 dibuka dalam tiga gelombang:</p>
      <ul>
      <li>Gelombang 1: Desember sampai Februari</li>
      <li>Gelombang 2: Maret sampai April</li>
      <li>Gelombang 3: Mei sampai Juni</li>
      </ul>

      <p>Caranya tidak rumit. Isi formulir singkat secara online, lalu bayar biaya pendaftaran Rp200.000 lewat transfer atau langsung di pesantren. Setelah itu admin akan menghubungi lewat WhatsApp dan mengirim tautan untuk melengkapi data dan dokumen. Berikutnya calon santri mengikuti tes masuk, bisa online atau offline. Yang diujikan bacaan Al-Qur'an, fiqih dasar, pengetahuan agama, tes akademik, dan tes <em>Multiple Intelligence</em>.</p>

      <p>Langkah lengkap beserta rincian biayanya ada di <a href="/artikel/panduan-pendaftaran-santri-baru-2027-2028">panduan pendaftaran santri baru 2027/2028</a>.</p>

      <p>Ayah dan Bunda juga boleh datang dulu melihat pesantren sebelum memutuskan. Kalau sudah mantap, formulirnya ada di halaman <a href="/pendaftaran-santri-baru">Pendaftaran Santri Baru</a>. Semoga Allah mudahkan langkah Ayah dan Bunda mencari tempat terbaik untuk ananda.</p>

      <p><em>Foto: Timur Weber / Pexels</em></p>
    `,
    image: '/artikel/Artikel-19.jpg',
    author: 'Raihan',
    publishedAt: '2026-12-03',
    category: 'Info PSB',
    tags: ['psb', 'santri baru', 'persiapan mondok', 'tips orang tua']
  },
  {
    id: '20',
    title: 'Pertanyaan yang Perlu Diajukan Sebelum Memilih Pesantren',
    slug: 'pertanyaan-penting-sebelum-memilih-pesantren',
    excerpt: 'Brosur dan media sosial pesantren hanya memberi gambaran awal. Ini hal-hal yang sebaiknya Ayah dan Bunda tanyakan langsung sebelum memilih tempat mondok.',
    content: `
      <p>Mencari pesantren sekarang jauh lebih mudah dibanding sepuluh tahun lalu. Buka media sosial, puluhan pilihan langsung muncul, lengkap dengan foto gedung dan video kegiatan. Masalahnya, justru karena pilihannya banyak, orang tua sering bingung harus mulai dari mana.</p>

      <p>Foto dan brosur hanya menunjukkan sisi yang ingin ditampilkan. Untuk benar-benar mengenal sebuah pesantren, Ayah dan Bunda tetap perlu bertanya langsung.</p>

      <h3>Lingkungan ikut membentuk anak</h3>
      <p>Rasulullah ﷺ memberi perumpamaan yang jelas tentang pengaruh teman:</p>

      <blockquote>"Perumpamaan teman yang saleh dan teman yang buruk seperti penjual minyak wangi dan pandai besi. Penjual minyak wangi mungkin memberimu minyak wangi, atau engkau membeli darinya, atau setidaknya engkau mencium bau harum darinya. Adapun pandai besi, mungkin ia membakar pakaianmu, atau engkau mencium bau tidak sedap darinya." (HR. Bukhari dan Muslim)</blockquote>

      <p>Di pesantren, hampir seluruh waktu anak dihabiskan bersama teman dan gurunya. Jadi saat memilih pesantren, sebenarnya Ayah dan Bunda sedang memilih lingkungan yang ikut membentuk akhlaknya.</p>

      <h3>Daftar pertanyaan untuk dibawa saat survei</h3>
      <p>Tidak harus ditanyakan semuanya dalam satu kali kunjungan. Tapi sebaiknya semua sudah terjawab sebelum Ayah dan Bunda memutuskan.</p>
      <ol>
      <li>Siapa kyai pengasuh dan para ustadznya? Seperti apa latar belakang keilmuan mereka, dan apakah para guru tinggal di pesantren bersama santri?</li>
      <li>Kurikulum apa yang dipakai, dan apakah ijazahnya diakui? Ini menentukan ke mana anak bisa melanjutkan sekolah nanti. Tanyakan juga pelajaran umum apa saja yang diajarkan.</li>
      <li>Seperti apa program Al-Qur'annya? Berapa target hafalan per tahun, bagaimana setoran dan murajaahnya, dan apakah santri diajak memahami makna ayat yang dihafal.</li>
      <li>Siapa yang mendampingi santri di asrama, terutama malam hari? Apa yang dilakukan pesantren kalau santri sakit atau sedang punya masalah?</li>
      <li>Boleh membawa HP atau tidak? Kalau tidak, bagaimana anak bisa berkomunikasi dengan orang tua?</li>
      <li>Kapan jadwal penjengukan dan libur? Lebih baik tahu dari awal supaya orang tua dan anak sama-sama siap.</li>
      <li>Bagaimana urusan makan, cucian, dan kesehatan sehari-hari?</li>
      <li>Berapa rincian biaya lengkapnya? Jangan berhenti di biaya masuk. Tanyakan iuran bulanan dan biaya lain yang mungkin muncul, supaya tidak ada kejutan belakangan.</li>
      </ol>

      <p>Ada satu pertanyaan lagi, dan yang ini untuk anak sendiri: apakah ia merasa cocok? Ajak ia melihat langsung, lalu dengarkan pendapatnya. Anak yang ikut memilih biasanya lebih mudah betah.</p>

      <p>Catat jawaban dari setiap pesantren yang dikunjungi. Dengan catatan, membandingkan beberapa pilihan jadi lebih mudah dan tidak hanya mengandalkan kesan.</p>

      <h3>Kalau pertanyaan itu diajukan ke kami</h3>
      <p>Sebagai guru di PTQ Amsa001, saya cukup sering mendengar pertanyaan-pertanyaan di atas dari calon wali santri. Ringkasnya, begini jawaban kami:</p>
      <ul>
      <li>Kurikulum: Mu'adalah Mu'allimien yang ijazahnya diakui Kementerian Agama, memadukan kurikulum Gontor dengan Kurikulum Merdeka. Ada pelajaran umum seperti Matematika, Biologi, Fisika, dan Geografi, juga bahasa Arab dan Inggris, dengan sistem pembelajaran berbasis proyek.</li>
      <li>Al-Qur'an: target hafalan 1 juz per tahun. Santri setoran setiap hari kepada ustadz atau ustadzah, lalu murajaah terjadwal bersama musyrif atau musyrifah. Kami lebih mementingkan kualitas hafalan dan pemahaman makna daripada banyaknya juz.</li>
      <li>Pengawasan: santri didampingi 24 jam oleh asatidz dan asatidzah yang tinggal di dalam pesantren.</li>
      <li>Gadget: santri tidak membawa HP. Orang tua bisa berkomunikasi lewat telepon pesantren sesuai jadwal, mengikuti kabar di grup WhatsApp walisantri, atau bertemu langsung saat hari penjengukan.</li>
      <li>Kebutuhan harian: makan tiga kali sehari dan layanan laundry.</li>
      </ul>

      <p>Jadwal penjengukan, rincian biaya, dan jawaban untuk pertanyaan lainnya bisa dibaca di halaman <a href="/faq">Tanya Jawab (FAQ)</a>.</p>

      <h3>Setelah bertanya, bermusyawarahlah</h3>
      <p>Kalau informasinya sudah terkumpul, duduklah bersama pasangan dan anak. Timbang pelan-pelan, lalu serahkan keputusannya kepada Allah lewat shalat istikharah. Bagi yang baru mulai mencari, ada juga tulisan tentang <a href="/artikel/daftar-pesantren-lebih-awal-gelombang-1">untungnya mendaftar pesantren lebih awal</a>.</p>

      <p>Silakan tanyakan apa saja kepada kami, lewat WhatsApp atau saat berkunjung langsung ke PTQ Amsa001 di Gadog, Bogor.</p>

      <p><em>Foto: August de Richelieu / Pexels</em></p>
    `,
    image: '/artikel/Artikel-20.jpg',
    author: 'Bez',
    publishedAt: '2026-12-10',
    category: 'Parenting',
    tags: ['tips orang tua', 'persiapan mondok', 'pendidikan islam', 'psb']
  },
  {
    id: '21',
    title: 'Tips Survei Pesantren Bersama Anak Saat Libur Sekolah',
    slug: 'survei-pesantren-saat-libur-sekolah',
    excerpt: 'Libur akhir tahun pas untuk mengunjungi calon pesantren bersama anak. Ini yang perlu disiapkan dan diperhatikan supaya survei tidak sekadar jalan-jalan.',
    content: `
      <p>Libur sekolah akhir tahun biasanya dipakai keluarga untuk berlibur. Bagi yang sedang mencari pesantren, libur ini juga kesempatan bagus untuk survei. Anak sedang tidak sekolah, jadi ia bisa ikut melihat calon tempat belajarnya.</p>

      <p>Hanya saja, survei yang berguna butuh sedikit persiapan. Datang, berkeliling sebentar, lalu pulang biasanya tidak memberi banyak bahan untuk memutuskan.</p>

      <h3>Sebelum berangkat</h3>
      <p>Hubungi admin pesantren dan sampaikan rencana kunjungan. Dengan begitu ada yang siap menemani dan menjawab pertanyaan. Datang dengan membuat janji juga bagian dari adab bertamu. Allah Ta'ala berfirman:</p>

      <blockquote>"Wahai orang-orang yang beriman! Janganlah kamu memasuki rumah yang bukan rumahmu sebelum meminta izin dan memberi salam kepada penghuninya..." (QS. An-Nur: 27)</blockquote>

      <p>Tanyakan juga apakah santri sedang ada di pondok. Pesantren punya jadwal libur sendiri. Kalau bisa, pilih hari ketika santri sedang beraktivitas, supaya Ayah dan Bunda merasakan suasana yang sebenarnya, bukan asrama yang sepi.</p>

      <p>Siapkan daftar pertanyaan dari rumah. Contohnya bisa diambil dari tulisan kami tentang <a href="/artikel/pertanyaan-penting-sebelum-memilih-pesantren">pertanyaan yang perlu diajukan sebelum memilih pesantren</a>.</p>

      <p>Satu lagi, siapkan hati anak. Jelaskan bahwa kunjungan ini untuk melihat-lihat, bukan untuk langsung ditinggal. Anak yang tidak merasa tertekan akan lebih jujur menilai.</p>

      <h3>Yang perlu diperhatikan di lokasi</h3>
      <ul>
      <li>Suasana ibadah. Kalau sempat, ikut shalat berjamaah. Lihat apakah santri datang tepat waktu dan bagaimana suasana selepas shalat.</li>
      <li>Kamar dan kamar mandi. Di sinilah anak menghabiskan banyak waktunya. Perhatikan kerapian, kebersihan, dan tempat menyimpan barang pribadi.</li>
      <li>Dapur dan ruang makan. Kebersihannya menunjukkan seberapa jauh pesantren memperhatikan kesehatan santri.</li>
      <li>Cara guru berbicara dengan santri. Hubungan yang hangat dan saling menghormati membuat anak betah belajar.</li>
      <li>Wajah para santri. Santri yang betah biasanya terlihat ceria dan ramah. Kalau diizinkan, ajak satu atau dua santri mengobrol soal keseharian mereka.</li>
      <li>Kegiatan Al-Qur'an. Lihat bagaimana setoran hafalan dan murajaah berjalan, dan bagaimana santri dibimbing.</li>
      <li>Lingkungan dan jarak. Perhatikan keamanan sekitar pesantren dan berapa lama perjalanan dari rumah, karena Ayah dan Bunda akan rutin datang menjenguk.</li>
      </ul>

      <p>Sebagai guru, saya bisa bilang wajah santri dan cara guru menyapa mereka sering lebih jujur daripada brosur mana pun.</p>

      <h3>Setelah pulang</h3>
      <p>Di perjalanan pulang, tanyakan kepada anak apa yang ia suka dan apa yang membuatnya ragu. Jangan buru-buru menyimpulkan. Catat kesan Ayah dan Bunda selagi masih segar, lalu bandingkan dengan pesantren lain yang dikunjungi. Setelah itu musyawarahkan bersama dan mohon petunjuk kepada Allah lewat shalat istikharah.</p>

      <h3>Berkunjung ke PTQ Amsa001</h3>
      <p>Kami menerima kunjungan calon wali santri setiap hari pada jam kerja. Hubungi admin lewat WhatsApp di +62 856-9225-3516 lebih dulu untuk mengatur jadwal. Saat berkunjung, Ayah dan Bunda bisa melihat asrama putra dan putri, lab komputer, perpustakaan digital, lapangan olahraga, sampai gazebo tempat penjengukan.</p>

      <p>Lokasi kami di Jl. Cikopo Selatan, Gg. Yulias, Desa Gadog, Kecamatan Megamendung, Kabupaten Bogor. Dari Jakarta, keluar di gerbang tol Gadog (Vimala Hills), lalu belok kanan ke jalur alternatif menuju Taman Safari Cisarua. Udaranya sejuk, jadi tidak ada salahnya membawa jaket tipis.</p>

      <p>Sebelum datang, ananda bisa mencoba <a href="/tes-bakat">Tes Bakat Multiple Intelligence</a> secara gratis untuk mengenali kecerdasan dominannya. Hasilnya bisa jadi bahan obrolan yang menarik saat survei nanti.</p>

      <p><em>Foto: apyfz / Pexels</em></p>
    `,
    image: '/artikel/Artikel-21.jpg',
    author: 'HB',
    publishedAt: '2026-12-17',
    category: 'Info PSB',
    tags: ['psb', 'persiapan mondok', 'tips orang tua', 'santri baru']
  },
  {
    id: '22',
    title: 'Apakah Ijazah Pesantren Mu\'adalah Bisa Dipakai Kuliah?',
    slug: 'ijazah-pesantren-muadalah-diakui-negara',
    excerpt: 'Banyak orang tua bertanya apakah ijazah pesantren Mu\'adalah bisa dipakai untuk kuliah. Begini penjelasan singkat soal pengakuan dan dasar hukumnya.',
    content: `
      <p><em>"Kalau anak saya mondok, ijazahnya nanti bisa dipakai kuliah atau tidak?"</em> Hampir setiap kali menemui calon wali santri, saya mendengar pertanyaan ini. Wajar saja. Orang tua ingin agama anaknya kuat, tapi tidak mau jalannya untuk sekolah lebih tinggi tertutup.</p>

      <p>Saat mencari pesantren, Ayah dan Bunda mungkin sering menemukan istilah Mu'adalah. Apa artinya, dan bagaimana status ijazahnya?</p>

      <h3>Arti pendidikan Mu'adalah</h3>
      <p>Kata <em>mu'adalah</em> berasal dari bahasa Arab yang artinya "penyetaraan". Pendidikan Mu'adalah adalah pendidikan formal yang diselenggarakan pesantren dengan kurikulum khasnya sendiri, misalnya kajian kitab dan ilmu-ilmu keislaman, dengan pola <em>mu'allimin</em> yang berjenjang. Pelajaran umum tetap ada, sehingga lulusannya setara dengan lulusan sekolah formal di jenjang yang sama.</p>

      <p>Pola ini sudah lama dikenal di Indonesia. Banyak pesantren besar memakai sistem <em>Kulliyatul Mu'allimin</em> yang menggabungkan ilmu agama, bahasa Arab dan Inggris, serta pelajaran umum dalam satu kurikulum untuk jenjang setara SMP sampai SMA.</p>

      <h3>Dasar hukumnya</h3>
      <p>Pengakuan terhadap pendidikan pesantren makin kuat sejak terbitnya Undang-Undang Nomor 18 Tahun 2019 tentang Pesantren. Undang-undang ini menempatkan pendidikan Mu'adalah sebagai bagian dari jalur pendidikan formal, dan lulusannya memiliki kesetaraan dengan lulusan pendidikan formal lainnya. Ketentuan pelaksanaannya diatur lebih lanjut dalam Peraturan Menteri Agama Nomor 31 Tahun 2020 tentang Pendidikan Pesantren.</p>

      <p>Jadi, ijazah dari pesantren Mu'adalah yang sudah diakui Kementerian Agama bisa dipakai untuk melanjutkan ke jenjang berikutnya, baik ke perguruan tinggi umum maupun perguruan tinggi keagamaan.</p>

      <h3>Kenapa banyak keluarga memilih jalur ini</h3>
      <p>Alasan yang paling sering saya dengar: anak tidak perlu memilih antara ilmu agama dan ilmu umum, karena keduanya dipelajari bersamaan. Bahasa juga menjadi bekal. Bahasa Arab membuka jalan untuk memahami Al-Qur'an dan kitab, bahasa Inggris membuka pintu ke ilmu yang lebih luas.</p>

      <p>Kehidupan asrama melatih disiplin, tanggung jawab, dan kepedulian kepada teman. Dan karena ijazahnya setara, pilihan untuk kuliah tetap terbuka, di dalam maupun luar negeri.</p>

      <p>Semangat memperdalam ilmu agama ini sejalan dengan firman Allah:</p>

      <blockquote>"...Mengapa tidak pergi dari setiap golongan di antara mereka beberapa orang untuk memperdalam pengetahuan agama mereka dan untuk memberi peringatan kepada kaumnya apabila mereka telah kembali kepadanya, supaya mereka itu dapat menjaga dirinya." (QS. At-Taubah: 122)</blockquote>

      <h3>Yang perlu ditanyakan ke pesantren</h3>
      <ol>
      <li>Apakah pesantren sudah memiliki izin dan pengakuan dari Kementerian Agama?</li>
      <li>Pelajaran umum apa saja yang diajarkan, dan berapa porsinya?</li>
      <li>Berapa lama masa belajar untuk lulusan SD, dan bagaimana untuk lulusan SMP?</li>
      <li>Bagaimana kalau suatu saat anak perlu pindah sekolah di tengah jalan?</li>
      </ol>

      <p>Untuk pertanyaan terakhir, jawabannya bisa berbeda di setiap kasus. Sebaiknya dibicarakan langsung dengan pihak pesantren.</p>

      <h3>Mu'adalah di PTQ Amsa001</h3>
      <p>PTQ Amsa001 memakai Kurikulum Mu'adalah Mu'allimien setingkat SMP/MTs sampai SMA/MA yang ijazahnya diakui Kementerian Agama. Kurikulumnya memadukan pola Gontor dengan Kurikulum Merdeka. Santri belajar bahasa Arab dan Inggris, ilmu-ilmu keislaman, dan pelajaran umum seperti Matematika, Biologi, Fisika, dan Geografi dengan pembelajaran berbasis proyek. Setiap hari mereka juga menghafal dan mentadabburi Al-Qur'an.</p>

      <p>Angkatan pertama kami memang belum lulus. Tapi karena ijazahnya setara, santri kami nantinya bisa melanjutkan ke perguruan tinggi umum maupun keagamaan, di dalam maupun luar negeri.</p>

      <p>Masih ada pertanyaan soal kurikulum dan ijazah? Silakan buka halaman <a href="/faq">Tanya Jawab (FAQ)</a> atau hubungi admin kami lewat WhatsApp.</p>

      <p><em>Foto: fotobi / Pexels</em></p>
    `,
    image: '/artikel/Artikel-22.jpg',
    author: 'Raihan',
    publishedAt: '2026-12-24',
    category: 'Pendidikan',
    tags: ['pendidikan islam', 'psb', 'tips orang tua', 'bahasa arab']
  },
  {
    id: '23',
    title: 'Persiapan Mondok Enam Bulan, dari Januari sampai Juni',
    slug: 'persiapan-enam-bulan-sebelum-mondok',
    excerpt: 'Tahun ajaran baru dimulai Juli. Masih ada enam bulan untuk menyiapkan anak pelan-pelan: bacaan Al-Qur\'an, ibadah, kemandirian, dan kesiapan hatinya.',
    content: `
      <p>Hari ini hari terakhir tahun 2026. Untuk keluarga yang sudah mantap memondokkan anak tahun depan, ini saat yang pas untuk membuka kalender. Dari Januari ke Juli, tersisa kira-kira enam bulan sebelum ananda resmi menjadi santri.</p>

      <p>Enam bulan kedengarannya lama. Kenyataannya cepat sekali habis. Persiapan yang dikebut di bulan terakhir membuat anak dan orang tua sama-sama tegang, sedangkan yang dicicil sedikit demi sedikit terasa lebih ringan dan lebih melekat.</p>

      <blockquote>"Amalan yang paling dicintai Allah adalah yang paling terus-menerus dikerjakan, meskipun sedikit." (HR. Bukhari dan Muslim)</blockquote>

      <p>Berikut urutan yang biasa kami sarankan kepada calon wali santri. Tidak harus persis, sesuaikan saja dengan kondisi anak.</p>

      <h3>Januari: benahi bacaan Al-Qur'an</h3>
      <p>Mulai dari dasar. Ajak anak membaca Al-Qur'an setiap hari di depan guru ngaji atau orang tua yang bacaannya baik. Yang dikejar makhraj huruf dan tajwid dasar, bukan jumlah halaman. Bacaan yang benar akan jauh memudahkan saat anak mulai menghafal nanti. Alasannya kami tulis di artikel <a href="/artikel/kenapa-tahsin-sebelum-menghafal-al-quran">kenapa tahsin didahulukan sebelum menghafal</a>.</p>

      <h3>Februari: shalat tepat waktu dan bangun sebelum Subuh</h3>
      <p>Di pesantren, hari dimulai sebelum fajar. Biasakan anak tidur lebih awal supaya bisa bangun sebelum subuh tanpa drama. Insya Allah Ramadhan tahun depan jatuh sekitar Februari sampai Maret 2027. Sahur, tarawih, dan tadarus bersama keluarga bisa jadi latihan yang alami.</p>

      <h3>Maret: latih kemandirian</h3>
      <p>Beri tanggung jawab kecil yang rutin. Mencuci pakaian dalamnya sendiri, merapikan tempat tidur, menyiapkan baju, mengatur uang jajan mingguan.</p>

      <p>Biarkan ia sesekali keliru, lalu bimbing untuk memperbaikinya. Anak belajar mandiri karena diberi kesempatan mencoba.</p>

      <h3>April: mulai menghafal surah pendek</h3>
      <p>Pilih surah-surah pendek di juz 30 dan hafalkan bersama. Tidak usah memasang target besar. Lebih baik anak merasakan senangnya menghafal dan terbiasa mengulang hafalannya. Kalau ingin tahu target yang wajar, ada tulisan tentang <a href="/artikel/target-hafalan-realistis-anak-sd-smp">target hafalan yang realistis untuk anak SD dan SMP</a>.</p>

      <h3>Mei: kurangi gadget pelan-pelan</h3>
      <p>Di PTQ Amsa001, seperti di banyak pesantren lain, santri tidak boleh membawa HP. Supaya anak tidak kaget, kurangi waktu layar sedikit demi sedikit dan ganti dengan kegiatan lain: membaca buku, berolahraga, atau membantu pekerjaan rumah. Tipsnya ada di <a href="/artikel/gadget-saat-liburan-panduan-orang-tua-santri">panduan gadget saat liburan untuk orang tua santri</a>.</p>

      <h3>Juni: kesehatan, perlengkapan, dan hati</h3>
      <ul>
      <li>Periksakan kesehatan anak, termasuk gigi dan mata, supaya ia memulai mondok dalam kondisi sehat.</li>
      <li>Siapkan perlengkapan bersama anak. Biarkan ia ikut memilih dan menandai barangnya sendiri. Daftarnya ada di <a href="/artikel/checklist-barang-bawaan-santri-baru">checklist barang bawaan santri baru</a>.</li>
      <li>Ajak bicara soal perasaannya. Gugup menjelang hari pertama itu wajar. Dengarkan, tenangkan, dan doakan. Ada juga tulisan tentang <a href="/artikel/tips-menyiapkan-mental-anak-masuk-pesantren">menyiapkan mental anak sebelum masuk pesantren</a>.</li>
      </ul>

      <h3>Orang tua juga perlu bersiap</h3>
      <p>Yang bersiap bukan hanya anak. Ayah dan Bunda perlu menyiapkan hati untuk melepas, merencanakan jadwal menjenguk, dan mengatur keuangan. Lalu jangan lupa doa. Anak yang berangkat dengan doa dan restu orang tuanya insya Allah lebih kuat menjalani minggu-minggu pertama di pondok.</p>

      <h3>Pendaftaran masih dibuka</h3>
      <p>Persiapan di atas juga nyambung dengan tes masuk PTQ Amsa001, yang meliputi bacaan Al-Qur'an, fiqih dasar seperti wudhu dan shalat, pengetahuan dasar agama, tes akademik, dan tes <em>Multiple Intelligence</em>. Gelombang 1 masih dibuka sampai Februari, lalu disusul Gelombang 2 (Maret sampai April) dan Gelombang 3 (Mei sampai Juni). Formulirnya ada di halaman <a href="/pendaftaran-santri-baru">Pendaftaran Santri Baru</a>, atau tanyakan dulu ke admin kami lewat WhatsApp.</p>

      <p><em>Foto: Al Hoque / Pexels</em></p>
    `,
    image: '/artikel/Artikel-23.jpg',
    author: 'Bez',
    publishedAt: '2026-12-31',
    category: 'Parenting',
    tags: ['persiapan mondok', 'santri baru', 'kemandirian', 'tips orang tua', 'tahsin']
  },
  {
    id: '24',
    title: 'Dua Santri PTQ Amsa001 Juara Kejuaraan Pencak Silat Nasional',
    slug: 'santri-ptq-amsa-juara-pencak-silat-nasional-depok',
    excerpt: 'Irpan Aidil Faizin meraih juara 2 dan Fayyadh Aghil juara 3 di Indonesia Pencak Silat ON Championship 2, kejuaraan tingkat nasional di GOR Kota Depok.',
    content: `
      <p>Kabar ini sebenarnya sudah agak lama, tapi baru sekarang kami tuliskan di website. Pada 19–20 Oktober 2024, dua santri PTQ Amsa001 ikut bertanding di Indonesia Pencak Silat ON Championship 2, kejuaraan pencak silat tingkat nasional yang digelar di GOR Kota Depok. Keduanya pulang membawa medali.</p>

      <h3>Juara 2 dan juara 3 di kelas yang sama</h3>
      <p>Irpan Aidil Faizin, santri asal Cisarua, Bogor, meraih juara 2 kategori Tanding Pra Remaja Putra Kelas G. Di kategori dan kelas yang sama, Fayyadh Aghil, santri asal Jakarta Selatan, meraih juara 3.</p>
      <p>Waktu itu keduanya duduk di kelas 3 reguler. Sekarang mereka sudah di kelas 5 reguler dan masih aktif berlatih silat di pesantren.</p>
      <p>Di kejuaraan ini mereka bertanding atas nama kontingen Perguruan Silat Macan Putih. Ini memang perguruan yang dipakai di PTQ Amsa001, karena pelatih silat kami berasal dari sana. Latihannya berjalan sebagai bagian dari ekstrakurikuler beladiri di pesantren.</p>

      <h3>Tentang kejuaraannya</h3>
      <p>Nama lengkap acaranya Indonesia Pencak Silat ON Championship 2, disingkat IPSOC-II, dan tercatat sebagai kejuaraan pencak silat tingkat nasional. Sertifikat prestasi yang diterima santri ditandatangani tiga orang: Menteri Pemuda dan Olahraga RI, Ario Bimo Nandito Ariotedjo; Ketua Umum IPSI Kota Depok, H. Hasanuddin; dan Ketua Panitia, Suyitno.</p>
      <p>Di bagian atas sertifikat ada deretan logo, di antaranya lambang Pemerintah Kota Depok, Ikatan Pencak Silat Indonesia (IPSI), dan Kementerian Pemuda dan Olahraga, serta logo KASIL yang tampil sebagai pihak penyelenggara.</p>

      <h3>Silat di pesantren</h3>
      <p>Pencak silat lahir dan tumbuh di Nusantara. Sejak 2019, UNESCO mencatatnya sebagai Warisan Budaya Takbenda. Di banyak pesantren, silat sudah lama diajarkan berdampingan dengan mengaji.</p>
      <p>Bagi santri, latihan silat melatih fisik sekaligus kesabaran. Ada jadwal latihan yang harus ditepati, gerakan yang diulang sampai benar, dan aturan pertandingan yang harus dihormati, termasuk menghormati lawan. Hal-hal ini sejalan dengan adab yang diajarkan di asrama dan di kelas.</p>
      <p>Rasulullah ﷺ bersabda:</p>
      <blockquote>"Mukmin yang kuat lebih baik dan lebih dicintai Allah daripada mukmin yang lemah, dan pada keduanya ada kebaikan." (HR. Muslim)</blockquote>
      <p>Para ulama menjelaskan, kekuatan yang dimaksud terutama kekuatan iman dan tekad dalam kebaikan. Badan yang terlatih membantu santri menjalankan tekad itu, baik saat bangun malam, saat belajar seharian, maupun saat bertanding.</p>

      <h3>Ekstrakurikuler di PTQ Amsa001</h3>
      <p>Selain beladiri, santri PTQ Amsa001 bisa memilih pramuka, hadrah, futsal, panahan, dan khitobah. Lewat pramuka, santri kami juga pernah mewakili Indonesia di World Moslem Student Jamboree. Kegiatan sore seperti ini membuat santri tetap bugar, dan sesekali membawa pulang prestasi seperti yang diraih Irpan dan Fayyadh.</p>
      <p>Selamat untuk Irpan dan Fayyadh. Semoga prestasi ini menambah semangat kalian menghafal Al-Qur'an dan menuntut ilmu. Ayah dan Bunda yang ingin tahu lebih banyak tentang kegiatan santri bisa membaca halaman <a href="/tentang-pesantren">Tentang Pesantren</a> atau <a href="/pendaftaran-santri-baru">Pendaftaran Santri Baru</a>.</p>

      <p><em>Foto: Dokumentasi PTQ Amsa001</em></p>
    `,
    image: '/artikel/Artikel-24.jpg',
    author: 'Bez',
    publishedAt: '2026-11-27',
    category: 'Kegiatan',
    tags: ['prestasi santri', 'kegiatan pesantren', 'kehidupan santri', 'pendidikan karakter']
  },
  {
    id: '25',
    title: 'Delapan Santri PTQ Amsa001 Ikut Arabic Festival 2026 di UAI',
    slug: 'santri-ptq-amsa-arabic-festival-2026-uai',
    excerpt: 'Delapan santri PTQ Amsa001 ikut lomba ghina arabi, khitobah, kaligrafi kontemporer, dan qiroatul akhbar di Arabic Festival 2026, Universitas Al Azhar Indonesia.',
    content: `
      <p>Pada Kamis, 26 November 2026, delapan santri PTQ Amsa001, lima putra dan tiga putri, tampil di hari perlombaan Arabic Festival 2026. Acara ini diadakan Universitas Al Azhar Indonesia (UAI) di Auditorium UAI lantai 3, Jakarta, dan mempertemukan peserta dari berbagai sekolah, pesantren, dan lembaga lain. Santri putra berangkat didampingi satu ustadz dan satu pembimbing, sedangkan santri putri didampingi dua ustadzah.</p>

      <h3>Tentang Arabic Festival 2026</h3>
      <p>Arabic Festival, atau ARFEST, adalah rangkaian lomba dan kegiatan seputar bahasa dan budaya Arab. Tahun ini temanya <em>Al Athar Al-Arabi</em>, jejak bahasa dan budaya Arab. Rangkaiannya dibuka bersamaan dengan hari perlombaan, lalu ditutup dengan seminar pada 27 November. Menurut buku panduannya, festival ini ingin mengenalkan bahasa Arab kepada generasi muda dengan cara yang kreatif, karena jejak bahasa Arab di Indonesia ada di banyak tempat: pendidikan, dakwah, sastra, sampai tradisi masyarakat.</p>
      <p>Logo yang tertera di spanduk dan buku panduan acara adalah Direktorat Kemahasiswaan, Karir dan Alumni UAI, Himabara, ARFEST 2026, Yayasan Pesantren Islam Al Azhar, dan Universitas Al Azhar Indonesia.</p>

      <h3>Santri yang berangkat</h3>
      <p>Santri putra:</p>
      <ul>
      <li>Lukman Nur Hakim, kelas 3 reguler, asal Karawang, lomba ghina arabi</li>
      <li>Wildan Ahsan, kelas 2 reguler, asal Bogor, lomba ghina arabi</li>
      <li>Irpan Aidil Faizin, kelas 5 reguler, asal Bogor, lomba khitobah</li>
      <li>Jevski Fratama, kelas 1 reguler, asal Jakarta Selatan, lomba khitobah</li>
      <li>Abdul Rasyid Fayyadh, kelas 2 reguler, asal Bogor, lomba khitobah</li>
      </ul>
      <p>Santri putri:</p>
      <ul>
      <li>Siti Raisyara, kelas 3 reguler, asal Sukabumi, lomba kaligrafi kontemporer</li>
      <li>Syarah Busrha, kelas 3 reguler, asal Bogor, lomba khitobah</li>
      <li>Sahla Sahila Rahmadani, kelas 2 reguler, asal Bogor, lomba qiroatul akhbar</li>
      </ul>
      <p>Nama Irpan mungkin sudah tidak asing. Ia salah satu dari dua santri kami yang pernah <a href="/artikel/santri-ptq-amsa-juara-pencak-silat-nasional-depok">juara kejuaraan pencak silat tingkat nasional</a>. Kali ini ia naik panggung dengan pidato berbahasa Arab.</p>

      <h3>Empat cabang lomba yang diikuti</h3>
      <p>Ghina arabi adalah lomba menyanyikan lagu berbahasa Arab. Peserta dinilai dari suara, pelafalan, dan penghayatan lagunya. Khitobah adalah lomba pidato. Di cabang inilah santri kami paling banyak turun, empat orang sekaligus, putra dan putri.</p>
      <p>Kaligrafi kontemporer menggabungkan huruf Arab dengan gaya lukis yang lebih bebas, jadi selain rapi menulis, peserta juga harus pandai menata warna dan komposisi. Qiroatul akhbar adalah lomba membaca berita dalam bahasa Arab, yang menuntut bacaan lancar, intonasi tepat, dan pelafalan yang jelas seperti penyiar berita.</p>


      <h3>Yang dibawa pulang</h3>
      <p>Berlomba di luar pesantren memberi pengalaman yang tidak didapat di kelas. Santri belajar menyiapkan penampilan jauh hari, mengatasi gugup di depan juri dan penonton, lalu melihat sendiri bagaimana peserta dari sekolah lain tampil. Dari situ mereka tahu apa yang perlu dilatih lagi.</p>
      <p>Banyak dari mereka juga pulang dengan teman baru dari berbagai sekolah dan lembaga. Untuk santri yang sehari-hari tinggal di asrama, bertemu dan berkenalan dengan anak-anak dari tempat lain seperti ini cukup berkesan.</p>

      <h3>Bahasa Arab di PTQ Amsa001</h3>
      <p>Allah SWT berfirman:</p>
      <blockquote>"Sesungguhnya Kami menurunkannya berupa Al-Qur'an berbahasa Arab, agar kamu mengerti." (QS. Yusuf: 2)</blockquote>
      <p>Karena itu bahasa Arab mendapat tempat khusus di PTQ Amsa001. Santri mempelajarinya di kelas sebagai bekal memahami Al-Qur'an yang mereka hafal dan tadabburi, dan melatih kemampuan berbicara di depan umum lewat ekstrakurikuler khitobah. Lomba seperti Arabic Festival menjadi tempat mereka mencoba kemampuan itu di luar pesantren.</p>
      <p>Terima kasih kepada para asatidz yang membimbing persiapan lomba, dan kepada Universitas Al Azhar Indonesia yang sudah menyelenggarakan festival ini. Untuk para santri yang sudah tampil, semoga semangat belajarnya terus terjaga. Ayah dan Bunda yang ingin mengenal pendidikan bahasa Arab di pesantren kami bisa membaca tulisan tentang <a href="/artikel/beda-tahfidz-dan-tadabbur">beda tahfidz dan tadabbur</a> atau halaman <a href="/pendaftaran-santri-baru">Pendaftaran Santri Baru</a>.</p>

      <p><em>Foto: Dokumentasi PTQ Amsa001</em></p>
    `,
    image: '/artikel/Artikel-25.jpg',
    gallery: ['/artikel/Artikel-25-2.jpg'],
    author: 'Bez',
    publishedAt: '2026-12-01',
    category: 'Kegiatan',
    tags: ['kegiatan pesantren', 'bahasa arab', 'kehidupan santri', 'pendidikan karakter']
  },
  {
    id: '26',
    title: 'Guru PTQ Amsa001 Raih Best Delegate di IYLS 2026 Thailand',
    slug: 'guru-ptq-amsa-best-delegate-iyls-thailand-2026',
    excerpt: 'Ustadzah Yuni Permatasari mewakili PTQ Amsa001 di International Youth Leadership Summit 2026 di Bangkok dan pulang dengan gelar Best Delegate.',
    content: `
      <p>Pada 16–20 November 2026, salah satu guru kami, Ustadzah Yuni Permatasari, berangkat ke Bangkok, Thailand, sebagai delegasi PTQ Amsa001 di International Youth Leadership Summit (IYLS) 2026. Di akhir rangkaian acara, beliau terpilih sebagai Best Delegate dan menerima hadiah 1.000 baht.</p>

      <h3>Tentang IYLS 2026</h3>
      <p>IYLS 2026 diselenggarakan oleh Nusa Scholar dan tercatat sebagai International Youth Leadership Summit pertama untuk chapter Thailand. Pesertanya 18 orang dari berbagai daerah di Indonesia, sebagian besar mahasiswa. Ada yang berasal dari Universitas Indonesia, Universitas Diponegoro, Universitas Malikussaleh, Universitas Sriwijaya, Universitas Bosowa Makassar, dan kampus lainnya. Ustadzah Yuni tergabung di Grup 1 bersama Muhammad Alfin Kamil dari SMAIT Al Multazam 2 dan Laila Mahmudah dari UIN Sultan Maulana Hasanuddin Banten, dengan mentor Shima Maharani Onesis dari Nusa Scholar.</p>

      <h3>Apa saja kegiatannya</h3>
      <p>Rangkaian acara dibuka dengan presentasi proyek internasional dari para peserta. Setelah itu delegasi berkunjung dan berdiskusi di beberapa kampus di Thailand, di antaranya Halal Science Center Chulalongkorn University yang saat itu sedang memperingati ulang tahunnya yang ke-23. Peserta juga berkunjung ke Kedutaan Besar Republik Indonesia di Bangkok.</p>
      <p>Pada 19 November, delegasi mengikuti pertukaran budaya dan diskusi bersama pelajar Thailand di Santichon School, Bangkok. Kata Ustadzah Yuni, kegiatan ini mempererat silaturahmi antara pemuda Indonesia dan Thailand.</p>

      <h3>Saling mengenal lintas bangsa</h3>
      <p>Allah SWT berfirman:</p>
      <blockquote>"Wahai manusia! Sungguh, Kami telah menciptakan kamu dari seorang laki-laki dan seorang perempuan, kemudian Kami jadikan kamu berbangsa-bangsa dan bersuku-suku agar kamu saling mengenal. Sesungguhnya yang paling mulia di antara kamu di sisi Allah ialah orang yang paling bertakwa..." (QS. Al-Hujurat: 13)</blockquote>
      <p>Bertemu pemuda dari negara lain, belajar budayanya, dan berdiskusi tentang masa depan bersama adalah salah satu bentuk saling mengenal yang disebut dalam ayat ini.</p>

      <h3>Harapan untuk santri</h3>
      <p>Sepulang dari Thailand, Ustadzah Yuni berharap pengalaman ini bisa menginspirasi santri dan santriwati PTQ Amsa001 untuk suatu saat ikut menjadi delegasi Indonesia di acara serupa. Beliau juga berpesan kepada para orang tua agar mendukung penuh ananda bila ada kegiatan positif seperti ini yang bisa membuat mereka berkembang.</p>
      <p>Kami di PTQ Amsa001 ikut bangga. Guru yang terus belajar dan berani tampil di forum internasional memberi contoh langsung kepada santri bahwa menuntut ilmu tidak berhenti di ruang kelas. Selamat untuk Ustadzah Yuni, dan terima kasih kepada Nusa Scholar yang sudah membuka kesempatan ini.</p>
      <p>Kabar kegiatan santri lainnya bisa Ayah dan Bunda baca di tulisan tentang <a href="/artikel/santri-ptq-amsa-juara-pencak-silat-nasional-depok">dua santri kami yang juara pencak silat tingkat nasional</a>.</p>

      <p><em>Foto: Dokumentasi IYLS 2026</em></p>
    `,
    image: '/artikel/Artikel-26.jpg',
    gallery: ['/artikel/Artikel-26-2.jpg'],
    author: 'Bez',
    publishedAt: '2026-11-28',
    category: 'Kegiatan',
    tags: ['kegiatan pesantren', 'pendidikan karakter', 'pendidikan islam']
  },
  {
    id: '27',
    title: 'Spiritual Motivation di PTQ Amsa001 bersama Coach Heppy',
    slug: 'spiritual-motivation-coach-heppy-chandrayana-ptq-amsa',
    excerpt: 'PTQ Amsa001 mengadakan Spiritual Motivation bersama Coach Heppy Chandrayana pada 22 Desember 2026 untuk menguatkan motivasi dan karakter santri.',
    content: `
      <p>Pada Selasa, 22 Desember 2026, PTQ Amsa001 akan mengadakan program penguatan motivasi dan karakter santri bertajuk Spiritual Motivation. Temanya "Pesona Generasi Qur'ani Hiasi Langit Nusantara".</p>

      <h3>Jadwal dan tempat</h3>
      <ul>
        <li>Hari dan tanggal: Selasa, 22 Desember 2026</li>
        <li>Waktu: pukul 19.30 WIB sampai selesai</li>
        <li>Tempat: Aula PTQ Amsa001</li>
        <li>Pemateri: Coach Heppy Chandrayana, M.I.Kom.</li>
      </ul>
      <p>Kegiatan ini bersifat internal, diikuti oleh santri PTQ Amsa001.</p>

      <h3>Mengapa santri perlu penguatan motivasi</h3>
      <p>Menghafal dan memahami Al-Qur'an butuh waktu yang panjang. Ada hari ketika semangat sedang tinggi, ada juga hari ketika santri merasa lelah atau ragu dengan kemampuannya sendiri. Karena itu, selain halaqah dan murajaah harian, pesantren rutin mengadakan pembinaan untuk menumbuhkan kepercayaan diri, etos belajar, dan kecintaan santri terhadap Al-Qur'an. Spiritual Motivation termasuk dalam rangkaian pembinaan tersebut.</p>

      <h3>Mengenal Coach Heppy Chandrayana</h3>
      <p>Coach Heppy Chandrayana, M.I.Kom., dikenal sebagai MC Istana Negara, pengisi suara untuk siaran televisi (TV voice over), dan motivator nasional. Di akun Instagram <a href="https://www.instagram.com/heppy_chandrayana/" target="_blank" rel="noopener noreferrer">@heppy_chandrayana</a>, beliau menuliskan bidangnya: motivasi dan inspirasi, pelatihan public speaking dan MC, spiritual parenting, serta voice over.</p>
      <p>Per 14 Desember 2026, akun tersebut diikuti sekitar 16,6 ribu orang dan memuat 770 unggahan. Bagi santri yang sedang belajar percaya diri berbicara di depan orang banyak, pengalaman seorang MC dan pelatih public speaking tentu menarik untuk didengarkan.</p>

      <h3>Tentang temanya</h3>
      <p>"Pesona Generasi Qur'ani Hiasi Langit Nusantara" mengajak santri membayangkan dirinya sebagai bagian dari generasi yang dekat dengan Al-Qur'an dan kelak membawa manfaat bagi bangsanya. Kami berharap sesi malam itu menambah semangat santri untuk menjaga hafalan, rajin belajar, dan berani mengejar cita-citanya.</p>
      <p>Mohon doa dari Ayah dan Bunda agar acara berjalan lancar dan bermanfaat bagi para santri. Kabar kegiatan santri lainnya bisa dibaca di tulisan tentang <a href="/artikel/guru-ptq-amsa-best-delegate-iyls-thailand-2026">guru kami yang meraih Best Delegate di IYLS 2026 Thailand</a>.</p>

      <p><em>Gambar: poster kegiatan PTQ Amsa001</em></p>
    `,
    image: '/artikel/Artikel-27.jpg',
    author: 'Bez',
    publishedAt: '2026-12-15',
    publishedTime: '08:00',
    category: 'Kegiatan',
    tags: ['kegiatan pesantren', 'pendidikan karakter', 'kehidupan santri', 'tahfidz']
  },
  {
    id: '28',
    title: 'Ust. Naqib Hashief, Guru PTQ Amsa001, Wisuda Sarjana IBIK',
    slug: 'ust-naqib-hashief-wisuda-sarjana-ibik',
    excerpt: 'Ust. Naqib Hashief, guru PTQ Amsa001, diwisuda sebagai sarjana Akuntansi Digital di IBIK Bogor pada 28 November 2026. Kami ikut bersyukur.',
    content: `
      <p>Alhamdulillah, salah satu guru kami, Ust. Naqib Hashief, S.Tr.Ak., CAAT., CTT., resmi menyandang gelar sarjana setelah mengikuti wisuda Institut Bisnis dan Informatika Kesatuan (IBIK) Bogor pada Sabtu, 28 November 2026.</p>

      <h3>Wisuda di IBIK Bogor</h3>
      <p>Ust. Naqib mengikuti wisuda program sarjana dan pascasarjana IBIK tahun 2026. Beliau menempuh studi di jurusan Akuntansi Digital dan lulus dengan gelar S.Tr.Ak. Di belakang namanya juga tercantum CAAT. dan CTT., sebagaimana tertulis pada ucapan selamat dari pesantren.</p>
      <p>Ust. Naqib adalah putra dari KH. Drs. Zubaidi, MM., Kepala Sekolah PTQ Amsa001 (profil lengkap beliau ada di halaman <a href="/majelis-kyai">Majelis Kyai</a>).</p>
      <p>Seluruh keluarga besar PTQ Amsa001 ikut bersyukur atas pencapaian ini. Ucapan selamat juga sudah kami bagikan di <a href="https://www.instagram.com/p/DgTfqXgTDgv/" target="_blank" rel="noopener noreferrer">unggahan Instagram PTQ Amsa001</a>, dan sejumlah pengikut akun kami menuliskan doa untuk beliau di kolom komentar.</p>

      <h3>Guru yang terus belajar</h3>
      <p>Para santri belajar dari ustadz dan ustadzah setiap hari, bukan hanya lewat pelajaran di kelas, tetapi juga lewat teladan yang mereka lihat. Seorang guru yang tetap menyempatkan diri belajar sambil mengajar menunjukkan kepada santri bahwa menuntut ilmu berlangsung seumur hidup. Kisah serupa bisa Ayah dan Bunda baca pada tulisan tentang <a href="/artikel/guru-ptq-amsa-best-delegate-iyls-thailand-2026">guru kami yang meraih Best Delegate di IYLS 2026 Thailand</a>.</p>

      <h3>Doa untuk Ust. Naqib</h3>
      <p>Kami mendoakan agar ilmu yang beliau peroleh bermanfaat bagi pesantren, umat, dan bangsa. Dalam bahasa Arab:</p>
      <blockquote>بارك الله في علمه وعمله</blockquote>
      <p>Artinya, semoga Allah memberkahi ilmu dan amal beliau. Selamat, Ustadz!</p>

      <p><em>Foto: Dokumentasi PTQ Amsa001</em></p>
    `,
    image: '/artikel/Artikel-28.jpg',
    author: 'Bez',
    publishedAt: '2026-12-19',
    publishedTime: '08:00',
    category: 'Kegiatan',
    tags: ['kegiatan pesantren', 'adab menuntut ilmu', 'pendidikan karakter']
  },
  {
    id: '29',
    title: 'PTQ Amsa001 Bahagia, Dr. Lamya Hayatina Raih Gelar Doktor',
    slug: 'dr-lamya-hayatina-doktor-manajemen-pendidikan-islam-umj',
    excerpt: 'PTQ Amsa001 ikut berbahagia atas wisuda doktor Dr. Lamya Hayatina, M.Pd., di program Manajemen Pendidikan Islam UMJ pada 29 November 2026.',
    content: `
      <p>Alhamdulillah, kabar gembira datang untuk keluarga besar PTQ Amsa001. Dr. Lamya Hayatina, M.Pd., diwisuda sebagai doktor pada Ahad, 29 November 2026.</p>

      <h3>Doktor Manajemen Pendidikan Islam</h3>
      <p>Beliau menempuh studi doktoral di program studi Manajemen Pendidikan Islam, Universitas Muhammadiyah Jakarta (UMJ). Gelar M.Pd. yang sebelumnya beliau sandang kini bertambah dengan gelar Doktor di depan namanya.</p>
      <p>PTQ Amsa001 ikut berbahagia atas pencapaian ini. Ucapan selamat dari pesantren juga sudah kami bagikan di <a href="https://www.instagram.com/p/DgTpV1JpnAB/" target="_blank" rel="noopener noreferrer">unggahan Instagram PTQ Amsa001</a>.</p>

      <h3>Ilmu yang bermanfaat untuk santri</h3>
      <p>Bagi para santri, kisah seperti ini menunjukkan bahwa belajar tidak berhenti setelah lulus. Seorang pendidik yang terus menimba ilmu sampai jenjang tertinggi memberi contoh nyata kepada mereka. Harapan kami, ilmu yang beliau peroleh menjadi keberkahan dan inspirasi bagi para santri serta masyarakat luas.</p>
      <p>Kabar pencapaian guru kami lainnya bisa dibaca di tulisan tentang <a href="/artikel/ust-naqib-hashief-wisuda-sarjana-ibik">Ust. Naqib Hashief yang diwisuda sebagai sarjana</a>.</p>

      <h3>Doa untuk Dr. Lamya</h3>
      <p>Semoga Allah SWT memberkahi ilmu dan amal beliau. Dalam bahasa Arab:</p>
      <blockquote>بارك الله في علمها وعملها</blockquote>
      <p>Selamat, Dr. Lamya Hayatina, M.Pd.!</p>

      <p><em>Foto: Dokumentasi PTQ Amsa001</em></p>
    `,
    image: '/artikel/Artikel-29.jpg',
    author: 'Bez',
    publishedAt: '2026-12-23',
    publishedTime: '08:00',
    category: 'Kegiatan',
    tags: ['kegiatan pesantren', 'adab menuntut ilmu', 'pendidikan islam']
  },
  {
    id: '30',
    title: 'PTQ Amsa001 Terima Silaturahmi Rombongan Al-Amien Prenduan',
    slug: 'silaturahmi-ikbal-bogor-raya-al-amien-prenduan-ptq-amsa',
    excerpt: 'Pada 15 November 2026, PTQ Amsa001 menerima silaturahmi IKBAL Bogor Raya bersama DR. KH. Ghozi Mubarok Idris dan rombongan Al-Amien Prenduan, Madura.',
    content: `
      <p>Alhamdulillah, pada Ahad, 15 November 2026, PTQ Amsa001 menerima kunjungan DR. KH. Ghozi Mubarok Idris, M.A., Wakil Pimpinan Pondok Pesantren Al-Amien Prenduan, dan Ny. Hj. Dra. Zahrotul Wardah, B.A., istri almarhum KH. Moh. Idris Djauhari, beserta rombongan dari Sumenep, Madura. Kunjungan ini merupakan bagian dari perjalanan beliau ke Bogor pada 14–17 November 2026, yang rinciannya kami tulis di artikel <a href="/artikel/agenda-kunjungan-wakil-pimpinan-al-amien-prenduan-bogor">Agenda Kunjungan Wakil Pimpinan Al-Amien Prenduan ke Bogor</a>.</p>

      <h3>Tentang acara</h3>
      <p>Kunjungan ini berlangsung dalam rangka Silaturahmi dan Serasehan bersama Ikatan Keluarga Besar Al-Amien (IKBAL) Bogor Raya.</p>
      <ul>
        <li>Hari dan tanggal: Ahad, 15 November 2026</li>
        <li>Waktu: pukul 13.00 WIB sampai selesai</li>
        <li>Tempat: PTQ Amsa001, Gadog, Megamendung, Bogor</li>
      </ul>

      <h3>Ikatan dengan Al-Amien Prenduan</h3>
      <p>Ketiga kyai yang membina PTQ Amsa001 merupakan alumni Pondok Pesantren Al-Amien Prenduan. Karena itu, kedatangan rombongan dari Madura ini menjadi kesempatan untuk bertemu kembali dengan keluarga besar Al-Amien di Bogor. Profil para kyai kami dapat dibaca di halaman <a href="/majelis-kyai">Majelis Kyai</a>.</p>
      <p>Dalam ucapan sambutan di <a href="https://www.instagram.com/p/DfyMGEeppCo/" target="_blank" rel="noopener noreferrer">unggahan Instagram PTQ Amsa001</a>, pesantren berharap pertemuan ini mempererat ukhuwah, menyambung tali persaudaraan, dan menghadirkan keberkahan bagi seluruh keluarga besar Al-Amien. Tema acaranya berbunyi "Merajut Silaturahmi, Menguatkan Ukhuwah, Menebar Keberkahan".</p>

      <h3>Terima kasih atas kehadirannya</h3>
      <p>Kami mengucapkan terima kasih kepada KH. Ghozi Mubarok Idris, Ny. Hj. Zahrotul Wardah, serta seluruh rombongan dan pengurus IKBAL Bogor Raya yang berkenan hadir ke pesantren kami. Semoga silaturahmi ini menjadi jalan keberkahan bagi semua pihak. Kabar kegiatan pesantren lainnya bisa Ayah dan Bunda baca di tulisan tentang <a href="/artikel/guru-ptq-amsa-best-delegate-iyls-thailand-2026">guru kami yang meraih Best Delegate di IYLS 2026 Thailand</a>.</p>

      <p><em>Gambar: poster kegiatan PTQ Amsa001</em></p>
    `,
    image: '/artikel/Artikel-30.jpg',
    author: 'Bez',
    publishedAt: '2026-12-18',
    publishedTime: '08:00',
    category: 'Kegiatan',
    tags: ['kegiatan pesantren', 'pendidikan islam', 'pendidikan karakter']
  },
  {
    id: '31',
    title: 'Agenda Kunjungan Wakil Pimpinan Al-Amien Prenduan ke Bogor',
    slug: 'agenda-kunjungan-wakil-pimpinan-al-amien-prenduan-bogor',
    excerpt: 'Agenda kunjungan Wakil Pimpinan Al-Amien Prenduan, KH. Ghozi Mubarok Idris, ke Bogor pada 14–17 November 2026, dari PTQ Amsa001 hingga Puncak.',
    content: `
      <p>Pada 14–17 November 2026, DR. KH. Ghozi Mubarok Idris, M.A., Wakil Pimpinan Pondok Pesantren Al-Amien Prenduan, dan Ny. Hj. Zahrotul Wardah, istri almarhum KH. Moh. Idris Djauhari, berkunjung ke Bogor. Silaturahmi dan Serasehan bersama Ikatan Keluarga Besar Al-Amien (IKBAL) Bogor Raya di PTQ Amsa001 sudah kami tulis di artikel <a href="/artikel/silaturahmi-ikbal-bogor-raya-al-amien-prenduan-ptq-amsa">PTQ Amsa001 Terima Silaturahmi Rombongan Al-Amien Prenduan</a>. Tulisan ini melengkapinya dengan agenda perjalanan selama empat hari, sesuai agenda yang kami publikasikan.</p>

      <h3>Rombongan dari Madura</h3>
      <p>Rombongan terdiri atas lima orang, ditemani dua sopir:</p>
      <ul>
        <li>Ny. Hj. Zahrotul Wardah (istri almarhum KH. Moh. Idris Djauhari)</li>
        <li>KH. Dr. Ghozi Mubarok, M.A.</li>
        <li>KH. Bagus Amirullah</li>
        <li>Ny. Hj. Faiqah Barirah</li>
        <li>Ny. Hj. Umniatul Istiqlaliyah</li>
      </ul>

      <h3>Sabtu, 14 November: berangkat dari Madura</h3>
      <p>Rombongan dijadwalkan berangkat dari Madura menuju Bogor sekitar pukul 16.00–17.00 WIB, dengan tujuan PTQ Amsa001.</p>

      <h3>Ahad, 15 November: silaturahmi di PTQ Amsa001</h3>
      <ul>
        <li>11.00–13.00: istirahat</li>
        <li>13.00–17.00: Silaturahmi dan Sarasehan bersama IKBAL Bogor Raya</li>
      </ul>
      <p>Dalam undangannya, pesantren mengajak keluarga besar IKBAL Bogor Raya hadir untuk silaturahmi, sarasehan, dan kumpul bersama. Untuk hidangan bersama, panitia menyiapkan 200 tusuk sate.</p>

      <h3>Senin, 16 November: silaturahmi ke beberapa pesantren</h3>
      <ul>
        <li>07.00–09.00: menuju Pondok Pesantren Al Madinah, Jonggol</li>
        <li>09.00–13.00: silaturahmi dan ziarah ke KH. Moh. Zaeni Zaenuddin di Ponpes Al Madinah, Jonggol, Bogor Timur</li>
        <li>13.00–14.00: menuju Ponpes Bayt Al Hannan, Cileungsi</li>
        <li>14.00–16.00: silaturahmi bersama pimpinan dan santri Bayt Al Hannan</li>
        <li>16.00–17.30: menuju Kota Bogor, ke kediaman kerabat KH. Ghozi</li>
        <li>17.30–19.00: silaturahmi</li>
        <li>19.00–20.00: kembali ke PTQ Amsa001</li>
      </ul>

      <h3>Selasa, 17 November: rihlah dan kunjungan ke Puncak</h3>
      <ul>
        <li>08.00–12.00: rihlah tanazuhiyyah di Kebun Teh Puncak Cafetaria</li>
        <li>13.00–22.00: kunjungan ke Pesantren Wadi Mubarok, Puncak, Bogor, dilanjutkan perjalanan pulang menuju Ponpes Al-Amien Prenduan</li>
      </ul>
      <p>Agenda mencatat bahwa waktu kegiatan hari Selasa dapat disesuaikan setelah lokasi kunjungan dan tempat rihlah terkonfirmasi.</p>

      <h3>Ikatan keluarga besar Al-Amien</h3>
      <p>Ketiga kyai yang membina PTQ Amsa001 merupakan alumni Pondok Pesantren Al-Amien Prenduan, sehingga kunjungan ini menjadi pertemuan yang berarti bagi keluarga besar Al-Amien di Bogor. Kami mengucapkan terima kasih kepada rombongan yang telah berkenan singgah, dan kepada seluruh pengurus serta anggota IKBAL Bogor Raya. Profil para kyai kami dapat dibaca di halaman <a href="/majelis-kyai">Majelis Kyai</a>.</p>

      <p><em>Gambar: poster kegiatan PTQ Amsa001</em></p>
    `,
    image: '/artikel/Artikel-31.jpg',
    author: 'Bez',
    publishedAt: '2026-12-20',
    publishedTime: '08:00',
    category: 'Kegiatan',
    tags: ['kegiatan pesantren', 'pendidikan islam', 'pendidikan karakter']
  },
  {
    id: '32',
    title: 'Hari Ibu dan Pesan Nabi: Ibumu, Ibumu, Ibumu, Lalu Ayahmu',
    slug: 'hari-ibu-hadits-ibumu-tiga-kali-lalu-ayahmu',
    excerpt: 'Saat ditanya siapa yang paling berhak dipergauli dengan baik, Nabi ﷺ menyebut ibu tiga kali sebelum ayah. Ini makna hadits itu bagi santri dan orang tua.',
    content: `
      <p>Setiap 22 Desember, Indonesia memperingati Hari Ibu. Tanggal itu merujuk pada Kongres Perempuan Indonesia pertama yang berlangsung pada 22–25 Desember 1928 di Yogyakarta, dan ditetapkan sebagai Hari Ibu melalui Keputusan Presiden Nomor 316 Tahun 1959. Bagi seorang muslim, penghormatan kepada ibu tidak menunggu tanggal tertentu. Rasulullah ﷺ sendiri sudah menegaskannya dalam sebuah jawaban yang sangat dikenal.</p>

      <h3>Hadits tentang ibu yang disebut tiga kali</h3>
      <p>Abu Hurairah radhiyallahu 'anhu menceritakan:</p>
      <blockquote>"Seorang laki-laki datang kepada Rasulullah ﷺ dan bertanya, 'Wahai Rasulullah, siapakah manusia yang paling berhak aku pergauli dengan baik?' Beliau menjawab, 'Ibumu.' Ia bertanya lagi, 'Kemudian siapa?' Beliau menjawab, 'Ibumu.' Ia bertanya lagi, 'Kemudian siapa?' Beliau menjawab, 'Ibumu.' Ia bertanya lagi, 'Kemudian siapa?' Beliau menjawab, 'Kemudian ayahmu.'" (HR. Bukhari dan Muslim)</blockquote>
      <p>Penanya mengajukan pertanyaan yang sama sampai empat kali. Tiga kali pertama dijawab dengan kata yang sama, ibu, dan baru pada yang keempat Nabi ﷺ menyebut ayah. Ayah tetap disebut, jadi hadits ini tidak merendahkan peran ayah. Ia menunjukkan urutan hak untuk dihormati, dan ibu berada di urutan pertama.</p>

      <h3>Mengapa ibu disebut tiga kali</h3>
      <p>Para ulama menjelaskan bahwa ibu menanggung tiga kesulitan yang tidak dialami ayah: mengandung, melahirkan, dan menyusui. Allah SWT juga mengingatkan hal ini dalam Al-Qur'an:</p>
      <blockquote>"Dan Kami perintahkan kepada manusia (agar berbuat baik) kepada kedua orang tuanya. Ibunya telah mengandungnya dalam keadaan lemah yang bertambah-tambah, dan menyapihnya dalam usia dua tahun. Bersyukurlah kepada-Ku dan kepada kedua orang tuamu. Hanya kepada Aku kembalimu." (QS. Luqman: 14)</blockquote>
      <p>Ayat ini memerintahkan berbuat baik kepada kedua orang tua, lalu menyebut secara khusus beratnya perjuangan seorang ibu.</p>

      <h3>Berbakti dari jauh: pelajaran untuk santri</h3>
      <p>Santri tinggal di asrama dan jarang bertemu ibunya setiap hari. Jarak itu tidak menghalangi mereka berbakti. Beberapa hal yang bisa dilakukan santri:</p>
      <ul>
        <li>Mendoakan ibu dan ayah setiap selesai shalat. Dalam hadits riwayat Muslim, anak saleh yang mendoakan orang tuanya termasuk amal yang pahalanya tidak terputus.</li>
        <li>Menghubungi orang tua pada waktu yang diizinkan pesantren, dan bercerita dengan jujur, termasuk saat sedang lelah atau rindu.</li>
        <li>Belajar dan menjaga hafalan dengan sungguh-sungguh, karena itu yang paling diharapkan orang tua saat melepas anaknya mondok.</li>
        <li>Menaati nasihat ibu dan menjaga tutur kata, baik lewat telepon maupun saat bertemu.</li>
        <li>Membantu pekerjaan rumah ketika pulang liburan. Cara menjaga hafalan di rumah bisa dibaca di tulisan <a href="/artikel/menjaga-hafalan-anak-selama-liburan">Cara Menjaga Hafalan Santri Selama Liburan di Rumah</a>.</li>
      </ul>

      <h3>Untuk para ibu</h3>
      <p>Melepas anak ke pesantren bukan keputusan yang ringan bagi seorang ibu. Ada rindu yang ditahan dan doa yang dipanjatkan tiap malam. Pada Hari Ibu ini, kami di PTQ Amsa001 mengucapkan terima kasih kepada para Bunda yang mempercayakan anak-anaknya untuk belajar Al-Qur'an bersama kami. Selamat Hari Ibu.</p>

      <p><em>Foto: Werner Pfennig / Pexels</em></p>
    `,
    image: '/artikel/Artikel-32.jpg',
    author: 'Raihan',
    publishedAt: '2026-12-22',
    publishedTime: '16:00',
    category: 'Parenting',
    tags: ['pendidikan karakter', 'tips orang tua', 'kehidupan santri', 'pendidikan islam']
  },
];
