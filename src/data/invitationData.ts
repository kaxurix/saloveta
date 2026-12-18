const recipient = "Nara";
const sender = "Raka";

export const data = {
  recipient,
  sender,
  id: "nara-ulang-tahun-01",
  title: "Sepucuk surat untuk " + recipient,
  audio: "/melodi.wav",
  play: "Putar musik",
  pause: "Jeda musik",
  unavailable: "Musiknya lagi istirahat.",
  steps: [
    "Paket masuk",
    "Pengakuan",
    "Kuis kecil",
    "Album kita",
    "Tiup lilin",
    "Isi hati",
    "Hadiah",
  ],
  gate: {
    label: "Pos kilat ulang tahun",
    greeting: "Psst, ",
    line: "Ada paket!",
    pet: "Elus Oyen",
    meows: [
      "Meong!",
      "Eh, enak…",
      "Prrr…",
      "Bonus elus?",
      "Aku ikut pulang, ya?",
    ],
    from: "Kurir Oyen • titipan " + sender,
    hint: "Nyalain suara, ada musiknya",
    prompts: [
      [
        "Katanya isinya bikin salting. Aku mau intip, tapi nggak punya jempol.",
        "Buka paket",
      ],
      [
        "Bentar. Bukti penerimaan paketnya kurang satu senyum.",
        "Nih, udah senyum!",
      ],
      [
        "Yah, " + sender + " bener. Kalau senyum kamu bahaya juga.",
        "Oyen, sini paketnya!",
      ],
    ],
  },
  dodge: {
    title: "Hari ini kamu mau dimanja, kan?",
    hint: "Oyen ditugasin buat memastikan kamu bilang iya.",
    reactions: [
      "Lho. Kok malah ngejar yang itu?",
      "Oyen mulai mempertanyakan kariernya.",
      "Gajiku satu ikan. Jangan dipersulit.",
      "Kita bisa selesai sebelum makan siang, kan?",
    ],
    yes: "Ya, mau!",
    no: ["Nggak", "Eh, kabur", "Nggak dulu", "Nyaris!", "Capek…"],
  },
  quizLabel: "Bukti",
  next: "Lanjut",
  quiz: [
    {
      q: "Aku bilang “nggak lapar”. Lima menit kemudian…",
      options: [
        "Aku tetap konsisten",
        "Kentangmu tinggal tiga",
        "Aku pesan salad",
      ],
      answer: 1,
      feedback: [
        "Konsisten kok. Konsisten nyolong kentangmu.",
        "Benar. Tiga itu sengaja kusisain. Aku romantis.",
        "Salad kentang. Tanpa sayur. Digoreng. Punya kamu.",
      ],
    },
    {
      q: "Jam 00.47, aku kirim “kamu udah tidur?” Artinya?",
      options: [
        "Ada video kucing yang wajib ditonton",
        "Aku mau bahas masa depan",
        "Cuma survei jam tidur",
      ],
      answer: 0,
      feedback: [
        "Iya. Kucingnya bersin terus kaget sendiri. Penting banget.",
        "Masa depan kita jelas. Nonton video kucing sampai jam dua.",
        "Surveinya batal. Ada kucing bersin. Buka chat aku.",
      ],
    },
  ],
  album: "Arsip gagal kalem",
  flip: "Ketuk fotonya. Ada pengakuan di baliknya.",
  back: "Ketuk untuk balik lagi",
  prevPhoto: "Foto sebelumnya",
  nextPhoto: "Foto berikutnya",
  read: "Lanjut ke kejutan",
  wish: {
    title: "Pikirin satu doa.",
    hint: "Rahasiain, ya. Bahkan dari Oyen. Ketuk tiap lilin buat meniupnya.",
    candle: "Tiup lilin",
    done: "Semoga kejadian!",
    result: "Oyen sudah ikut mengaminkan. Sekarang giliran " + sender + ".",
    read: "Buka suratku",
  },
  memories: [
    {
      src: "/kopi.webp",
      title: "Kopi pertama kita",
      note: "Kata baristanya, “Kak, namanya siapa?” Aku malah jawab nama kamu. Padahal kamu belum datang.",
    },
    {
      src: "/jalan.webp",
      title: "Jalan jauh berdua",
      note: "Waktu itu aku sengaja pilih jalan yang lebih panjang. Rasanya masih terlalu pagi buat pulang.",
    },
    {
      src: "/langit.webp",
      title: "Menunggu senja",
      note: "Di galeri ada 18 foto langit dan 46 foto kamu lagi motret langit. Kelihatan ya, siapa yang paling aku suka?",
    },
  ],
  letter: {
    heading: "Selamat ulang tahun, " + recipient + "!",
    body: [
      "Aku pernah mikir, kapan tepatnya aku jatuh cinta sama kamu? Kayaknya waktu kamu nyisihin bagian ayam yang paling renyah buat aku.",
      "Sejak itu, hari biasa punya sesuatu yang selalu aku tunggu. Ceritamu di ujung hari, lengkap dengan “eh, satu lagi” sampai tiga kali.",
      "Di umur yang baru ini, semoga kamu punya banyak waktu buat hal yang kamu suka. Kalau harimu berat, sini, bagi dua. Aku kebagian yang berat juga nggak apa-apa.",
    ],
    sign: "Yang nyisain tiga kentang buatmu,",
    cta: "Ada hadiah juga",
  },
  gifts: "Dompetku pasrah.",
  instructions:
    "Klaim sesukamu. Kirim tangkapan layar kodenya ke " +
    sender +
    " buat ditukar.",
  claim: "Klaim",
  claimed: "Terklaim",
  invoice: {
    copy: "Salin tagihan buat " + sender,
    intro: "Halo " + sender + ", ini Oyen dari bagian penagihan. 🐾",
    outro: "Kapan bisa dicairkan? " + recipient + " sudah siap dimanja.",
    copied: "Tersalin! Tempel di chat " + sender + ". Oyen siap jadi saksi.",
    manual: "Salin tagihan ini buat dikirim lewat chat.",
  },
  restart: "Baca dari awal",
  vouchers: [
    {
      id: "MAKAN",
      title: "Traktir makan favorit",
      note: "Kamu pilih tempat, aku yang gesek.",
    },
    {
      id: "DAMAI",
      title: "Menang debat",
      note: "Sekali pakai, kamu langsung benar.",
    },
    {
      id: "KOPI",
      title: "Ngopi berdua",
      note: "Termasuk sesi gosip dan isi ulang pelukan.",
    },
  ],
};

export const profile = {
  brand: "Saloveta",
  title: "Saloveta — Ucapan & Undangan Digital Interaktif",
  description:
    "Saloveta merangkai foto, musik, dan cerita kamu jadi ucapan atau undangan digital yang bisa dibuka dari satu tautan.",
  menu: "Menu",
  close: "Tutup menu",
  intro: "Ucapan & undangan digital",
  headline: "Satu tautan,",
  accent: "sejuta rasa.",
  lead: "Jadikan foto, lagu, dan cerita kalian hadiah digital yang bisa dibuka, dimainkan, dan dikenang.",
  photos: [
    {
      src: "/senja.webp",
      alt: "Dua tangan membentuk hati saat matahari terbenam",
      caption: "Untukmu",
    },
    {
      src: "/buket.webp",
      alt: "Pengantin membawa buket bunga di bawah sinar sore",
      caption: "Hari kita",
    },
  ],
  demo: "Coba demo",
  explore: "Lihat",
  designsLabel: "desain",
  collection: "Koleksi",
  collectionTitle: "Pilih momenmu",
  preview: "Buka demo",
  share: "Salin link demo",
  shared: "Link tersalin",
  pick: "Pilih desain ini",
  picked: "Desain pilihan",
  remove: "Hapus pilihan",
  hint: "Buka aku!",
  salutation: "Untukmu,",
  filters: [
    "Semua",
    "Ulang tahun",
    "Anniversary",
    "Pernikahan",
    "Untukmu",
    "Keluarga",
    "Wisuda",
  ],
  search: "Cari tema atau aktivitas",
  favorites: "Favorit",
  save: "Simpan",
  unsave: "Hapus dari favorit",
  empty: "Belum ada desain yang cocok.",
  emptySaved:
    "Ketuk hati di sampul untuk menyimpan favoritmu di perangkat ini.",
  clear: "Lihat semua",
  count: "demo interaktif",
  surprise: "Pilihkan untukku",
  prev: "Sorotan sebelumnya",
  next: "Sorotan berikutnya",

  faq: "Tanya jawab",
  questions: [
    [
      "Apa saja yang bisa aku ubah?",
      "Nama, isi surat, foto, dan lagu bisa kamu pilih sendiri. Kalau ada ide permainan atau tema khusus, ceritakan saat memesan supaya kami bisa cek dulu.",
    ],
    [
      "Berapa biaya dan lama pembuatannya?",
      "Biaya dan waktu pengerjaan mengikuti desain, fitur, dan tanggal yang kamu butuhkan. Sebutkan tenggatnya di pesan agar kami bisa memastikan jadwal dan memberi penawaran.",
    ],
    [
      "Bagaimana cara mengirim hadiahnya?",
      "Setelah kamu menyetujui pratinjau, bagikan tautannya lewat chat. Penerima cukup membuka tautan di browser HP tanpa memasang aplikasi.",
    ],
  ],
  order: "Mulai pesan",
  about: "Tentang Saloveta",
  aboutTitle: "Kecil di layar, lama di ingatan.",
  services: [
    {
      name: "Ucapan interaktif",
      text: "Buat yang ulang tahun, jadian, atau sekadar lagi kamu kangenin. Sisipkan kuis receh, foto berdua, dan voucher traktiran.",
    },
    {
      name: "Undangan digital",
      text: "Ajak orang terdekat merayakan hari spesialmu. Ceritakan rencana acara, pilihan warna, dan detail yang ingin kamu bagikan.",
    },
  ],
  how: "Cara pesan",
  steps: [
    [
      "Ceritakan momennya",
      "Pilih desain dan tulis ide singkatmu di formulir. Masih bingung mau mulai dari mana? Sebutkan saja acaranya.",
    ],
    [
      "Sepakati detailnya",
      "Bahas konsep, biaya, dan jadwal dengan Saloveta. Setelah cocok, siapkan foto, pesan, dan lagu pilihanmu.",
    ],
    [
      "Cek dulu, lalu bagikan",
      "Buka pratinjau di HP. Kalau semuanya sudah pas, kirim tautannya ke orang tersayang.",
    ],
  ],
  // Isi dengan nomor WhatsApp bisnis berformat internasional, tanpa tanda +.
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "",
  formTitle: "Mau bikin apa?",
  serviceLabel: "Pilihan layanan",
  noteLabel: "Ceritakan sedikit tentang acaramu",
  example:
    "Misalnya, ulang tahun sahabat tanggal 12 Mei. Aku mau tema piknik dan kuis lucu.",
  message: "Hai Saloveta, aku mau tanya biaya dan jadwal untuk",
  send: "Lanjut ke WhatsApp",
  copy: "Salin pesan",
  copied: "Tersalin! Tempel pesannya di obrolan dengan Saloveta.",
  manual: "Pilih teks di bawah dan salin secara manual.",
  draft: "Siapkan pesan untuk Saloveta. Menyalin pesan belum mengirim pesanan.",
  top: "Kembali ke atas",
};

export const play = {
  start: "Buka cerita",
  repeat: "Main lagi",
  finish: "Buka surat",
  onward: "Demo berikutnya",
  next: "Lanjut",
  gift: "Untukmu",
  shake: "Ambil pesan",
  collected: "Terkumpul",
  hold: "Tekan dan tahan",
  filled: "Terisi",
  wrong: "Belum pas, coba lagi.",
  mix: "Racik minuman",
  develop: "Cetak foto",
  card: "Kartu",
  bottles: [
    [
      "Hari 01",
      "Masih ada satu tiket parkir di kantongku. Di belakangnya kamu menulis alamat barumu.",
    ],
    [
      "Hari 12",
      "Aku salah mengatur jam. Di tempatmu sudah makan siang ketika aku menelepon untuk mengucapkan selamat pagi.",
    ],
    [
      "Hari 39",
      "Hujan pertama di sini. Aku hampir mengingatkanmu untuk bawa payung, lalu ingat kita beda kota.",
    ],
    [
      "Hari 72",
      "Kamu tertidur saat menelepon. Aku menunggu sebentar, membiarkan suara kipas anginmu memenuhi kamarku.",
    ],
    [
      "Hari 118",
      "Warung ikan dekat pelabuhan sudah buka lagi. Bapak penjualnya masih hafal pesanan kita.",
    ],
    [
      "Hari 183",
      "Aku baru membeli tiket pulang. Kalau semua lancar, Jumat depan kita melihat senja dari sisi laut yang sama.",
    ],
  ],
  reasons: [
    "Berani memulai lagi",
    "Selalu menyisakan waktu",
    "Mau mendengar sampai selesai",
    "Tetap tenang di hari yang sibuk",
    "Setia pada janji kecil",
  ],
  pulseNotes: [
    "Hari pertama",
    "Satu payung",
    "Dua lembar foto",
    "Tiga kali salah jalan",
    "Empat tahun bersama",
  ],
  seek: "Posisi lagu",
  paper: "Gulungan",
  found: "Pasangan",
  name: "Nama panggilan",
  print: "Buka piagam",
  directions: ["Atas", "Kiri", "Kanan", "Bawah"],
  listen: "Putar urutan nada",
  stars: "Bintang",
  tune: ["Do", "Mi", "Sol", "Si"],
  colors: ["#f56783", "#ffa83d", "#b590e1", "#fff6dc", "#ed353c"],
  blossoms: ["Peony", "Marigold", "Aster", "Daisy", "Mawar"],
  toppings: ["Stroberi", "Jeruk", "Anggur", "Krim", "Ceri"],
  drinks: ["Matcha", "Ubi ungu", "Kopi"],
  milks: ["Susu oat", "Susu kelapa", "Susu segar"],
  treats: ["Piknik berdua", "Nonton pilihanmu", "Es krim dua rasa"],
  dad: ["Bekal pagi", "Jemputan hujan", "Telepon malam"],
  notes: [
    "Ayah selalu bilang kebetulan masak banyak. Padahal telur dadarnya selalu persis bentuk kesukaanku.",
    "Jas hujan kebesaran itu masih kusimpan. Aku ingat Ayah pulang dengan pundak basah supaya aku tetap kering.",
    "Pertanyaan pendek Ayah, “Sudah makan?”, selalu membuat kos yang sepi ini terasa seperti rumah.",
  ],
  letter: "Salam sayang",
  score: "Nada benar",
  level: "Tingkat",
  route: "Gerakkan roket ke hati. Hindari batu angkasa.",
  chosen: "Pilihanmu",
  rhythm: [0, 1, 2, 1, 3],
  pairs: ["🌙", "🍬", "🎃", "🦇"],
};
export const specials = [
  {
    slug: "botol",
    name: "Surat Ombak",
    category: 4,
    bg: "#9edee7",
    tone: "#116078",
    detail:
      "Tiga foto dari pesisir, enam titipan dalam botol, dan tiket untuk bertemu lagi.",
    action:
      "Buka gulungan di dalam botol. Ada enam pesan yang kutulis selama kita berjauhan.",
    title: "Dari seberang sini",
    letter:
      "Aku menitipkan peluk ke ombak. Kalau nanti kamu ke pantai dan ujung sepatumu basah, anggap saja pesanku sudah sampai.",
  },
  {
    slug: "buket",
    name: "Taman Rindu",
    category: 2,
    bg: "#f9cedd",
    tone: "#993451",
    detail:
      "Buka album tiga tahun perjalanan dan rangkai buket bermakna untuk hari jadi.",
    action: "Pilih tiga tangkai. Bunga yang sama boleh dipilih lagi.",
    title: "Tiga hal kecil",
    letter:
      "Caramu menyisakan gigitan terakhir, mengingat lagu favoritku, dan selalu berjalan di sisi jalan yang ramai. Itu tiga dari ribuan alasan aku masih jatuh cinta.",
  },
  {
    slug: "bulan",
    name: "Langit Nara",
    category: 1,
    bg: "#242458",
    tone: "#3f3789",
    detail:
      "Susun rasi berbentuk hati dan rayakan ulang tahun di bawah bintang.",
    action: "Ketuk bintang dari angka terkecil sampai terbentuk rasi.",
    title: "Untuk bintangku",
    letter:
      "Selamat ulang tahun, Nara. Semoga tahun ini ada lebih banyak malam untuk menatap langit tanpa terburu-buru dan lebih banyak pagi yang kamu tunggu.",
  },
  {
    slug: "kafe",
    name: "Kafe Sore",
    category: 4,
    bg: "#c4dfae",
    tone: "#38573b",
    detail:
      "Kembali ke kedai dekat kampus. Racik minuman dan tentukan tempat reuni.",
    action: "Pilih rasa, lalu tambahkan susu kesukaanmu.",
    title: "Satu meja untuk dua",
    letter:
      "Pesananmu sudah siap. Meja dekat jendela sengaja kukosongkan untuk cerita panjangmu. Hari ini, aku yang traktir.",
  },
  {
    slug: "piringan",
    name: "Nada Berdua",
    category: 2,
    bg: "#ffb181",
    tone: "#783044",
    detail:
      "Putar tiga lagu, mainkan melodi pendek, lalu buat tiket untuk malam berdua.",
    action: "Ikuti urutan tuts yang menyala. Salah nada? Ulangi nada itu saja.",
    title: "Lagu di perjalanan",
    letter:
      "Lagu pertama yang kita nyanyikan bersama terdengar berantakan. Kamu lupa liriknya, aku salah nada. Sejak itu, lagu itu jadi favoritku.",
  },
  {
    slug: "detak",
    name: "Detak Cinta",
    category: 2,
    bg: "#f994a7",
    tone: "#a01448",
    detail:
      "Buka foto yang tersembunyi di balik detak, lalu rencanakan kencan hari jadi.",
    action:
      "Tekan dan tahan sampai penuh. Kamu juga bisa mengetuk berkali-kali.",
    title: "Masih berdebar",
    letter:
      "Setelah sekian banyak janji temu, aku masih merapikan rambut di kaca spion sebelum menjemputmu. Selamat hari jadi, kesayanganku.",
  },
  {
    slug: "kamera",
    name: "Kamera Saku",
    category: 4,
    bg: "#f5d47e",
    tone: "#784127",
    detail:
      "Ikuti perjalanan lewat rol film. Cetak foto dan tentukan tujuan berikutnya.",
    action: "Ketuk tombol cetak untuk mengeluarkan foto satu per satu.",
    title: "Di luar bingkai",
    letter:
      "Bagian terbaik dari foto-foto ini ada di belakang kamera. Kamu, aku, dan hitungan ketiga yang selalu berakhir dengan tawa.",
  },
  {
    slug: "kue",
    name: "Toko Manis",
    category: 1,
    bg: "#ffd8ca",
    tone: "#9d2d3b",
    detail:
      "Dari buku resep Ibu ke perayaan usia 18. Hias kue dan pilih acara keluarga.",
    action: "Pilih lima topping untuk menghias kue ulang tahunmu.",
    title: "Satu potong lagi",
    letter:
      "Selamat bertambah usia! Semoga setiap hal yang kamu tunggu datang tepat waktu. Potongan dengan buah paling banyak sudah kusisihkan untukmu.",
  },
  {
    slug: "labu",
    name: "Pesta Labu",
    category: 4,
    bg: "#432956",
    tone: "#623178",
    detail:
      "Cari tiket yang hilang lewat permainan ingatan, lalu pilih film malam ini.",
    action: "Balik dua kartu sekaligus. Temukan semua pasangannya.",
    title: "Kejutan tengah malam",
    letter:
      "Rahasia kecilku? Sejak kita bertemu, film seram terasa kurang seram. Mungkin karena kamu selalu lebih dulu berteriak. Ayo nonton lagi!",
  },
  {
    slug: "ayah",
    name: "Pos untuk Ayah",
    category: 5,
    bg: "#b6d1e4",
    tone: "#294c6c",
    detail:
      "Buka arsip foto keluarga, baca tiga kartu pos, dan sediakan waktu untuk Ayah.",
    action: "Pilih satu kenangan untuk dibaca. Kunjungi ketiganya.",
    title: "Untuk Ayah",
    letter:
      "Dulu aku kira semua ayah tahu cara membetulkan apa saja. Sekarang aku tahu, Ayah belajar satu per satu demi aku. Terima kasih, Yah.",
  },
  {
    slug: "wisuda",
    name: "Topi Terbang",
    category: 6,
    bg: "#e9d2fb",
    tone: "#563d85",
    detail:
      "Kenang masa kuliah. Buat piagam bernama dan pilih perayaan setelah wisuda.",
    action: "Nama siapa yang pantas dirayakan hari ini?",
    title: "Selamat wisuda",
    letter:
      "Untuk semua malam panjang, revisi yang tak terhitung, dan keberanian mencoba lagi. Hari ini namamu dipanggil. Aku ikut bangga!",
  },
  {
    slug: "roket",
    name: "Misi Orbit",
    category: 1,
    bg: "#193659",
    tone: "#22588d",
    detail:
      "Baca catatan tim kendali, lewati asteroid, lalu tentukan misi ulang tahunmu.",
    action: "Antar hadiah melewati asteroid dengan tombol arah.",
    title: "Misi berhasil!",
    letter:
      "Satu putaran lagi mengelilingi matahari. Selamat ulang tahun, Kapten! Semoga orbit barumu penuh kejutan dan teman seperjalanan yang baik.",
  },
  {
    slug: "kado",
    name: "Kotak Rahasia",
    category: 5,
    bg: "#b3e3d6",
    tone: "#216052",
    detail:
      "Pilih hadiah untuk orang rumah dan susun agenda akhir pekan bersama.",
    action: "Ada tiga kotak. Pilih satu untuk menentukan acara Minggu kita.",
    title: "Kupon hari Minggu",
    letter:
      "Tunjukkan kupon ini saat sarapan. Hari Minggu kali ini kita kosongkan jadwal, simpan ponsel, lalu nikmati waktu bersama.",
  },
] as const;
export type Special = (typeof specials)[number];

export const designs = [
  {
    name: "Paket dari Oyen",
    href: "/ucapan",
    category: 1,
    service: 0,
    detail: "Elus Oyen, jawab kuis, lalu tiup lilin untuk membuka hadiah.",
  },
  {
    name: "Album Kita",
    href: "/anniversary",
    category: 2,
    service: 0,
    detail: "Balik tiap foto dan temukan surat kecil di akhir album.",
  },
  {
    name: "Janji Senja",
    href: "/undangan",
    category: 3,
    service: 1,
    detail: "Buka undangan, lihat jadwal akad dan resepsi, lalu coba RSVP.",
  },
  ...specials.map(({ slug, name, detail, category }) => ({
    href: "/demo/" + slug,
    name,
    detail,
    category,
    service: 0,
  })),
];

export const album = {
  title: "Setahun bersama",
  caption: "Nara & Raka",
  intro: "Ada tiga foto yang selalu bikin aku ingin mengulang hari itu.",
  open: "Buka album",
  flip: "Ketuk foto untuk membaca ceritanya",
  back: "Sebelumnya",
  read: "Buka surat",
  letter: "Untuk Nara,",
  body: "Satu tahun, tiga foto, dan entah berapa kali kita salah jalan. Aku paling suka bagian ketika kita malah tertawa, lalu berhenti untuk beli es krim. Kalau boleh memilih lagi, aku masih mau tersesat sama kamu.",
  sign: "Selalu, Raka",
  replay: "Lihat lagi",
};

export const wedding = {
  title: "Alya & Bima",
  intro: "Undangan pernikahan",
  date: "Minggu, 12 Desember 2027",
  venue: "Taman Melati, Bandung",
  open: "Buka undangan",
  welcome:
    "Kami mengundangmu untuk hadir dan berbagi kebahagiaan di hari pernikahan kami.",
  events: [
    ["Akad nikah", "09.00 WIB"],
    ["Resepsi", "11.00 – 14.00 WIB"],
  ],
  rsvp: "Konfirmasi kehadiran",
  guest: "Nama tamu",
  answers: ["Hadir", "Berhalangan"],
  confirm: "Coba konfirmasi",
  notice: "Ini undangan contoh. Jawaban hanya tampil di layar ini.",
  thanks: "Terima kasih, ",
  edit: "Ubah jawaban",
};
export const journey = {
  archive: "Arsip pribadi",
  begin: "Buka cerita",
  browse: "Lihat kenangan",
  play: "Lanjut ke kejutan",
  previous: "Sebelumnya",
  next: "Selanjutnya",
  reveal: "Buka catatan",
  read: "Baca surat",
  choose: "Pilih rencana",
  claim: "Terbitkan tiket",
  download: "Simpan tiket",
  replay: "Putar ulang",
  forward: "Tiket untuk dua",
  pass: "Berlaku sekali",
  tracks: "Musik",
  side: "Sisi",
  date: "Pilih waktunya",
  days: ["Sabtu pagi", "Sabtu sore", "Minggu sore"],
  fallback: "Simpan gambar di bawah dengan menekan lama.",
  stage: ["Prolog", "Kenangan", "Kejutan", "Surat", "Rencana", "Tiket"],
  playTrack: "Putar lagu",
  pause: "Jeda lagu",
  tunes: [
    ["Dermaga", "/dermaga.wav"],
    ["Lampu Kota", "/neon.wav"],
    ["Pagi di Taman", "/pagi.wav"],
  ],
  page: "Halaman",
  chapter: "Bab",
  back: "Kembali",
  more: "Baca lagi",
  song: "Pilih lagu",
  memory: "Kenangan",
  ticketNotice:
    "Tiket kenang-kenangan. Pilihanmu tersimpan di gambar, tanpa membuat reservasi.",
  scratch: "Pilih satu catatan untuk dibuka",
  schedule: "Kapan kita pergi?",
  from: "Dari",
  for: "Untuk",
  photos: {
    kopi: "/kopi.webp",
    senja: "/senja.webp",
    jalan: "/jalan.webp",
    langit: "/langit.webp",
  },
};

export const stories = {
  botol: {
    by: "Arga",
    to: "Laras",
    issue: "Semarang  /  Makassar",
    style: "coast",
    score: 0,
    images: ["sea", "beach", "senja"],
    headline: "Hari ke-183 di dua kota.",
    intro:
      "Tadi sore aku ke dermaga lagi. Ada kapal berangkat jam lima, persis seperti waktu kamu pindah. Kali ini aku bawa tiga foto.",
    notes: [
      "17.05 · Kapal terakhir|Aku baru sadar kita sama-sama melambaikan tangan lama setelah wajah masing-masing tak kelihatan.",
      "Sepatu basah|Katanya cuma mau jalan sebentar. Dua jam kemudian kita pulang membawa setengah pantai di dalam sepatu.",
      "Sebelum pulang|Waktu itu kita sepakat, siapa pun yang lebih dulu melihat matahari tenggelam harus kirim foto.",
    ],
    close:
      "Kontrak kerjaku selesai bulan depan. Aku sudah cek jadwal kapal hari Jumat. Mau jemput aku, atau kita langsung ketemu di warung ikan langganan?",
    plans: ["Jalan di dermaga", "Makan ikan bakar", "Berburu senja"],
  },
  buket: {
    by: "Ari",
    to: "Rani",
    issue: "Tahun ketiga  /  21 Juni",
    style: "garden",
    score: 2,
    images: ["flowers", "rose", "picnic"],
    headline: "Tiga tahun, tiga bunga.",
    intro:
      "Bunga pertama yang kamu kasih masih ada di halaman 42 buku pinjamanmu. Maaf, bukunya belum kukembalikan.",
    notes: [
      "Juni pertama|Kita kehujanan di taman. Kamu melipat tiket masuk jadi payung kecil untuk bunga yang kupetik.",
      "Satu tahun kemudian|Mawar dari kios dekat halte. Kamu datang terlambat karena membantu ibu penjualnya menutup tenda.",
      "Minggu kemarin|Kita tertidur di tikar sampai sore. Aku suka hari yang tak punya rencana seperti ini.",
    ],
    close:
      "Aku ingin tahu bunga apa yang akan kamu pilih tahun ini. Mari selipkan satu lagi di halaman berikutnya.",
    plans: ["Merangkai bunga", "Piknik di taman", "Ke toko buku"],
  },
  bulan: {
    by: "Kak Nia",
    to: "Nara",
    issue: "Ulang tahun  /  22",
    style: "night",
    score: 0,
    images: ["sky", "saturn", "langit"],
    headline: "Langit pukul 00.01",
    intro:
      "Dulu kita rebutan tempat di dekat jendela supaya bisa menghitung bintang. Malam ini, satu rasi kusisakan untukmu.",
    notes: [
      "Lampu dipadamkan|Waktu listrik mati, kamu memindahkan dua bantal ke teras. Malam itu mendadak jadi acara menginap.",
      "Buku astronomi|Halaman tentang bulan sudah lecek karena kamu bawa ke mana-mana, termasuk ke meja makan.",
      "Ulang tahun ke-22|Sekarang kamu punya jendela sendiri. Dari kamarku, aku masih bisa melihat langit yang sama.",
    ],
    close:
      "Kapan pun kamu pulang, bantal di teras itu masih ada dua. Aku akan siapkan teh manis seperti dulu.",
    plans: ["Ke planetarium", "Berkemah", "Teh di teras"],
  },
  kafe: {
    by: "Dita",
    to: "Nadya",
    issue: "Meja 04  /  Jam pulang",
    style: "diner",
    score: 2,
    images: ["coffee", "kopi", "walk"],
    headline: "Masih ingat meja kita?",
    intro:
      "Kedai dekat kampus akan tutup akhir bulan ini. Sebelum papan namanya diturunkan, aku ingin mengajakmu kembali sekali lagi.",
    notes: [
      "Pesanan pertama|Kita salah tukar gelas. Kamu baru sadar setelah setengah matcha milikku habis.",
      "Dua kursi|Satu colokan, dua laptop. Barista sampai hafal kita selalu minta kabel sambungan.",
      "Setelah hujan|Jalan pulang sepuluh menit sering jadi satu jam kalau kita mulai membahas hidup.",
    ],
    close:
      "Banyak hal berubah sejak lulus. Satu yang tetap sama, aku masih ingin kamu jadi orang pertama yang tahu kabar baikku.",
    plans: ["Meja dekat jendela", "Bawa ke taman", "Keliling kota"],
  },
  piringan: {
    by: "Raka",
    to: "Sena",
    issue: "Volume 02  /  Stereo",
    style: "record",
    score: 1,
    images: ["vinyl", "stage", "city"],
    headline: "Rekaman perjalanan pulang",
    intro:
      "Ada tiga potong suara yang mengingatkanku padamu. Pakai earphone kalau ada. Kamu bisa memutar tiap lagu dari sampulnya.",
    notes: [
      "Suara jarum|Piringan pertama yang kita beli bekas. Ada satu goresan kecil tepat sebelum bagian favoritmu.",
      "Baris paling belakang|Kamu naik ke ujung sepatu supaya bisa melihat panggung. Aku justru ingat bagaimana kamu bernyanyi.",
      "Kereta terakhir|Kita berbagi satu earphone. Sampai sekarang kalau lagu ini diputar, aku masih mencari suaramu di sisi kanan.",
    ],
    close:
      "Aku menyimpan dua tiket konser kecil bulan depan. Kali ini kita datang lebih awal, aku mau kamu dapat barisan depan.",
    plans: ["Konser kecil", "Berburu rilisan lama", "Karaoke berdua"],
  },
  detak: {
    by: "Jati",
    to: "Mira",
    issue: "03 Oktober  /  Tahun keempat",
    style: "film",
    score: 1,
    images: ["walk", "film", "car"],
    headline: "Empat tahun setelah hujan itu.",
    intro:
      "Kamu mungkin lupa. Di pertemuan pertama, aku datang empat puluh menit lebih awal lalu pura-pura baru turun dari mobil.",
    notes: [
      "Peron dua|Kamu menawari payung. Aku bilang rumahku dekat, padahal harus ganti bus dua kali.",
      "Empat bingkai|Foto ketiga buram karena aku tertawa duluan. Kamu malah mencetaknya dua kali.",
      "Lampu merah|Kita pernah sengaja ambil jalan memutar supaya obrolan di mobil tak cepat selesai.",
    ],
    close:
      "Untuk pertemuan berikutnya, pilih tempatnya sendiri. Aku janji tidak lagi pura-pura datang tepat waktu.",
    plans: ["Foto berdua", "Nonton di kursi belakang", "Naik kereta kota"],
  },
  kamera: {
    by: "Tari",
    to: "Ana",
    issue: "Rol 07  /  Akhir pekan",
    style: "film",
    score: 2,
    images: ["film", "jalan", "beach"],
    headline: "Sisa tiga jepretan",
    intro:
      "Aku menemukan kamera saku kita di laci. Filmnya ternyata belum habis. Ada tiga bingkai dari perjalanan yang hampir kita batalkan.",
    notes: [
      "Stasiun|Empat pose dalam dua belas detik. Tentu saja kita baru siap di detik ketiga belas.",
      "Jalan memutar|Kamu bersikeras petanya terbalik. Ternyata kita memang salah naik bus, dan justru sampai di sini.",
      "Dua jam terakhir|Tak ada yang sempat memotret saat kita mengejar kereta. Mungkin itu bagian terbaiknya.",
    ],
    close:
      "Minggu depan aku bawa kamera yang sama. Giliran kamu yang menentukan kita turun di stasiun mana.",
    plans: ["Jalan foto pagi", "Naik kereta lokal", "Cuci film"],
  },
  kue: {
    by: "Ibu",
    to: "Alya",
    issue: "Dapur rumah  /  18 tahun",
    style: "diner",
    score: 2,
    images: ["cake", "picnic", "flowers"],
    headline: "Resep ulang tahunmu",
    intro:
      "Di buku resep Ibu, ada coretan tanganmu waktu umur enam tahun. Isinya permintaan supaya stroberinya jangan dihitung.",
    notes: [
      "Loyang pertama|Bagian tengahnya amblas. Kamu mengisinya dengan buah dan bilang kuenya jadi punya kolam.",
      "Pesta di halaman|Kita gelar tikar karena kursinya kurang. Sejak itu kamu selalu minta pesta di luar rumah.",
      "Pagi ini|Ibu lewat toko bunga dan ingat kamu pernah menghias kue pakai kelopak dari halaman.",
    ],
    close:
      "Sekarang giliranmu menghias kue. Apa pun pilihanmu, sisakan sedikit ruang untuk lilin angka delapan belas.",
    plans: ["Sarapan keluarga", "Piknik ulang tahun", "Kelas membuat kue"],
  },
  labu: {
    by: "Dara",
    to: "Jo",
    issue: "31 Oktober  /  Bioskop 02",
    style: "noir",
    score: 1,
    images: ["october", "city", "walk"],
    headline: "Pertunjukan tengah malam",
    intro:
      "Tiket bioskop kita hilang. Petunjuk terakhir ada di antara delapan kartu. Sebelum mulai, ada tiga foto dari malam kejadian.",
    notes: [
      "Pintu masuk|Kita sepakat datang berkostum. Cuma aku yang benar-benar melakukannya.",
      "Lampu padam|Kamu kira itu efek film. Ternyata listrik satu blok mati.",
      "Jalan kaki|Pulang lewat gang yang sama tiba-tiba butuh keberanian dua kali lipat.",
    ],
    close:
      "Aku sudah siapkan popcorn. Kamu boleh memilih filmnya, asal kali ini kita tidak membaca akhir ceritanya dulu.",
    plans: ["Film misteri", "Komedi gelap", "Maraton klasik"],
  },
  ayah: {
    by: "Anak sulungmu",
    to: "Ayah",
    issue: "Rumah  /  November",
    style: "coast",
    score: 0,
    images: ["family", "car", "kopi"],
    headline: "Tiga hal yang baru kupahami",
    intro:
      "Setelah tinggal sendiri, aku mulai sadar berapa banyak hal kecil yang dulu Ayah lakukan diam-diam.",
    notes: [
      "Langkah pendek|Di foto ini Ayah sedikit membungkuk. Baru sekarang aku sadar Ayah sedang menyesuaikan langkah denganku.",
      "Jam berangkat|Aku selalu tidur di perjalanan. Ayah sudah bangun dua jam sebelumnya untuk mengecek ban dan bensin.",
      "Kopi dingin|Kopimu sering tersisa setengah karena mengantarku ke sekolah. Besok biar aku yang menyeduh.",
    ],
    close:
      "Minggu ini tidak ada yang perlu diperbaiki. Aku hanya ingin duduk agak lama, mendengarkan cerita Ayah dari awal.",
    plans: ["Sarapan berdua", "Jalan pagi", "Kopi di rumah"],
  },
  wisuda: {
    by: "Teman sebangkumu",
    to: "Angkatan 2026",
    issue: "Arsip kampus  /  2026",
    style: "print",
    score: 2,
    images: ["graduate", "kopi", "city"],
    headline: "Sampai juga di sini.",
    intro:
      "Ada banyak hal yang tak tertulis di ijazah. Tiga di antaranya kusimpan di sini, sebelum kita sibuk dengan jadwal masing-masing.",
    notes: [
      "Hari ini|Dulu kita berkeliling kampus mencari ruang kelas. Hari ini kita mencari keluarga di antara ratusan toga.",
      "Bimbingan|Satu kopi untuk dua orang, karena sisa uangnya sudah jadi tumpukan fotokopi.",
      "Lampu perpustakaan|Kita keluar paling akhir. Satpam sampai hafal nama dan judul skripsimu.",
    ],
    close:
      "Semoga setelah semua tenggat ini, kamu sempat merayakan diri sendiri dengan tenang. Pilih satu acara, aku yang urus.",
    plans: ["Foto angkatan", "Makan bersama", "Libur sehari"],
  },
  roket: {
    by: "Tim kendali",
    to: "Kapten Rio",
    issue: "Misi 24  /  Orbit Bumi",
    style: "night",
    score: 1,
    images: ["saturn", "sky", "sea"],
    headline: "Panggilan dari Bumi",
    intro:
      "Ada satu kiriman ulang tahun yang belum sampai. Sebelum lepas landas, periksa tiga foto yang dikirim tim dari rumah.",
    notes: [
      "Orbit pertama|Dari sini, kota kita cuma satu titik. Di titik itu ada orang-orang yang menunggumu pulang.",
      "Navigasi|Ikuti cahaya paling terang di utara. Lewati asteroid dan cari tanda hati.",
      "Pendaratan|Titik temu kita di pantai tempat kamu pertama kali menerbangkan roket air.",
    ],
    close:
      "Kiriman sudah mendarat. Sekarang tentukan misi berikutnya. Untuk kali ini kita berangkat bersama.",
    plans: ["Observatorium", "Wisata sains", "Kemah pantai"],
  },
  kado: {
    by: "Kakak",
    to: "Orang rumah",
    issue: "Minggu  /  Keluarga",
    style: "garden",
    score: 2,
    images: ["picnic", "family", "cake"],
    headline: "Satu Minggu yang kosong",
    intro:
      "Akhirnya ada satu tanggal ketika semua orang bisa pulang. Aku menyimpan tiga rencana di dalam kotak. Kita biarkan satu orang memilih.",
    notes: [
      "Tikar biru|Masih muat untuk kita semua asal tasnya ditaruh di luar.",
      "Sebelum gelap|Dulu kita pulang saat lampu jalan menyala. Sekarang kita baru bisa bertemu setelahnya.",
      "Bagian terakhir|Aku masih ingat aturan rumah. Yang memotong kue harus memilih paling akhir.",
    ],
    close:
      "Siapa pun yang membuka kotak ini boleh memilih satu tambahan. Aku yang siapkan semuanya.",
    plans: ["Tambah bekal", "Bawa kamera", "Bawa permainan"],
  },
} as const;

export function scenePhoto(key: string) {
  const known: Record<string, string> = journey.photos;
  return known[key] ?? "/scenes/" + key + ".webp";
}
