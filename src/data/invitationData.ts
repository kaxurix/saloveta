const recipient = "Nara";
const sender = "Raka";
const photo = (id: string) =>
  "https://images.unsplash.com/photo-" +
  id +
  "?auto=format&fit=crop&w=800&h=800&q=85";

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
    "Surat masuk",
    "Pengakuan",
    "Kuis kecil",
    "Album kita",
    "Isi hati",
    "Hadiah",
  ],
  gate: {
    label: "Kiriman spesial",
    greeting: "Hai, ",
    line: "Ada surat buatmu.",
    from: "Dari",
    hint: "Pakai earphone biar makin manis",
    prompts: [
      [
        "Katanya, yang boleh buka cuma orang paling manis hari ini.",
        "Buka surat",
      ],
      [
        "Sebentar… ini beneran " + recipient + " atau yang minjem HP-nya?",
        "Ini aku, kok!",
      ],
      [
        "Kalau nanti senyum sendiri, aku boleh ikut senang, kan?",
        "Boleh, buka sekarang",
      ],
    ],
  },
  dodge: {
    title: "Kamu kangen aku, kan?",
    hint: "Jawab jujur. Tombolnya juga punya perasaan.",
    yes: "Ya",
    no: ["Nggak", "Yakin?", "Coba lagi", "Eh, meleset", "Nyerah?"],
  },
  quizLabel: "Pertanyaan",
  next: "Lanjut",
  quiz: [
    {
      q: "Kalau aku bilang “nggak lapar”, apa yang harus kamu amankan?",
      options: ["Dompet kamu", "Kentang goreng kamu", "Kunci motor"],
      answer: 1,
      hit: "Betul. Satu kentang itu satu genggam.",
      miss: "Kentangmu, Sayang. Aku cuma mau satu… genggam.",
    },
    {
      q: "Kalau kamu bilang “lima menit lagi”, aku sempat apa?",
      options: [
        "Bikin mi, makan, lalu cuci piring",
        "Kedip sekali",
        "Tarik napas",
      ],
      answer: 0,
      hit: "Pas banget. Kadang masih sempat bikin teh.",
      miss: "Aku biasanya sudah selesai makan mi dan cuci piring, lho.",
    },
  ],
  album: "Kita, waktu itu",
  flip: "Ketuk foto untuk baca rahasianya",
  back: "Ketuk untuk lihat fotonya",
  prevPhoto: "Foto sebelumnya",
  nextPhoto: "Foto berikutnya",
  read: "Baca suratku",
  memories: [
    {
      src: photo("1509042239860-f550ce710b93"),
      title: "Kopi pertama kita",
      note: "Kopiku dingin karena aku sibuk menghafal cara kamu ketawa. Sampai sekarang masih hafal.",
    },
    {
      src: photo("1476514525535-07fb3b4ae5f1"),
      title: "Jalan jauh berdua",
      note: "Waktu itu aku sengaja pilih jalan yang lebih panjang. Rasanya masih terlalu pagi buat pulang.",
    },
    {
      src: photo("1473116763249-2faaef81ccda"),
      title: "Menunggu senja",
      note: "Kamu sibuk motret langit. Aku sibuk bersyukur bisa berdiri di sebelahmu.",
    },
  ],
  letter: {
    heading: "Selamat ulang tahun, " + recipient + "!",
    body: [
      "Aku pernah mikir, kapan tepatnya aku jatuh cinta sama kamu? Kayaknya waktu kamu nyisihin bagian ayam yang paling renyah buat aku.",
      "Sejak itu, hari biasa punya sesuatu yang selalu aku tunggu. Ceritamu di ujung hari, lengkap dengan “eh, satu lagi” sampai tiga kali.",
      "Di umur yang baru ini, semoga kamu punya banyak waktu buat hal yang kamu suka. Kalau harimu berat, sini, bagi dua. Aku kebagian yang berat juga nggak apa-apa.",
    ],
    sign: "Yang masih suka nyolong kentangmu,",
    cta: "Ada hadiah juga",
  },
  gifts: "Jatah dimanja",
  instructions:
    "Klaim sesukamu. Kirim tangkapan layar kodenya ke " +
    sender +
    " buat ditukar.",
  claim: "Klaim",
  claimed: "Terklaim",
  restart: "Baca dari awal",
  vouchers: [
    {
      id: "MAKAN",
      title: "Traktir makan favorit",
      note: "Kamu pilih tempat, aku yang gesek.",
    },
    {
      id: "DAMAI",
      title: "Kartu bebas debat",
      note: "Sekali pakai, kamu langsung benar.",
    },
    { id: "KOPI", title: "Ngopi berdua", note: "Sudah termasuk teman curhat." },
  ],
};

export const profile = {
  brand: "Saloveta",
  title: "Saloveta — Ucapan & Undangan Digital Interaktif",
  description: "Saloveta merangkai foto, musik, dan cerita kamu jadi ucapan atau undangan digital yang bisa dibuka dari satu tautan.",
  menu: "Menu",
  close: "Tutup menu",
  intro: "Ucapan & undangan digital",
  headline: "Satu tautan,",
  accent: "sejuta rasa.",
  lead: "Ubah foto, lagu, dan cerita kalian jadi ucapan atau undangan interaktif yang terasa personal.",
  photos: [
    { src: "/senja.webp", alt: "Dua tangan membentuk hati saat matahari terbenam", caption: "Untukmu" },
    { src: "/buket.webp", alt: "Pengantin membawa buket bunga di bawah sinar sore", caption: "Hari kita" },
  ],
  demo: "Coba contoh ucapan",
  order: "Mulai pesan",
  about: "Tentang Saloveta",
  aboutTitle: "Kecil di layar, lama di ingatan.",
  services: [
    { name: "Ucapan interaktif", text: "Buat yang ulang tahun, jadian, atau sekadar lagi kamu kangenin. Sisipkan kuis receh, foto berdua, dan voucher traktiran." },
    { name: "Undangan digital", text: "Ajak orang terdekat merayakan hari spesialmu. Ceritakan rencana acara, pilihan warna, dan detail yang ingin kamu bagikan." },
  ],
  how: "Cara pesan",
  steps: [
    ["Ceritakan momennya", "Pilih layanan dan tulis ide singkatmu di bawah. Masih bingung mau mulai dari mana? Sebutkan saja acaranya."],
    ["Sepakati detailnya", "Bahas konsep, biaya, dan jadwal dengan Saloveta. Setelah cocok, siapkan foto, pesan, dan lagu pilihanmu."],
    ["Cek dulu, lalu bagikan", "Buka pratinjau di HP. Kalau semuanya sudah pas, kirim tautannya ke orang tersayang."],
  ],
  // Isi dengan nomor WhatsApp bisnis berformat internasional, tanpa tanda +.
  whatsapp: "",
  formTitle: "Mau bikin apa?",
  serviceLabel: "Pilihan layanan",
  noteLabel: "Ceritakan sedikit tentang acaramu",
  example: "Misalnya, ulang tahun sahabat tanggal 12 Mei. Aku mau tema piknik dan kuis lucu.",
  message: "Hai Saloveta, aku mau tanya biaya dan jadwal untuk",
  send: "Lanjut ke WhatsApp",
  copy: "Salin pesan",
  copied: "Tersalin! Tempel pesannya di obrolan dengan Saloveta.",
  manual: "Pilih teks di bawah dan salin secara manual.",
  draft: "Siapkan pesan untuk Saloveta. Menyalin pesan belum mengirim pesanan.",
  top: "Kembali ke atas",
};
