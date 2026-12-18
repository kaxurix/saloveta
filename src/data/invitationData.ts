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
    meows: ["Meong!", "Eh, enak…", "Prrr…", "Bonus elus?", "Aku ikut pulang, ya?"],
    from: "Kurir Oyen • titipan " + sender,
    hint: "Nyalain suara, ada musiknya",
    prompts: [
      ["Katanya isinya bikin salting. Aku mau intip, tapi nggak punya jempol.", "Buka paket"],
      ["Bentar. Bukti penerimaan paketnya kurang satu senyum.", "Nih, udah senyum!"],
      ["Yah, " + sender + " bener. Kalau senyum kamu bahaya juga.", "Oyen, sini paketnya!"],
    ],
  },
  dodge: {
    title: "Hari ini kamu mau dimanja, kan?",
    hint: "Oyen ditugasin buat memastikan kamu bilang iya.",
    reactions: ["Lho. Kok malah ngejar yang itu?", "Oyen mulai mempertanyakan kariernya.", "Gajiku satu ikan. Jangan dipersulit.", "Kita bisa selesai sebelum makan siang, kan?"],
    yes: "Ya, mau!",
    no: ["Nggak", "Eh, kabur", "Nggak dulu", "Nyaris!", "Capek…"],
  },
  quizLabel: "Bukti",
  next: "Lanjut",
  quiz: [
    {
      q: "Aku bilang “nggak lapar”. Lima menit kemudian…",
      options: ["Aku tetap konsisten", "Kentangmu tinggal tiga", "Aku pesan salad"],
      answer: 1,
      feedback: [
        "Konsisten kok. Konsisten nyolong kentangmu.",
        "Benar. Tiga itu sengaja kusisain. Aku romantis.",
        "Salad kentang. Tanpa sayur. Digoreng. Punya kamu.",
      ],
    },
    {
      q: "Jam 00.47, aku kirim “kamu udah tidur?” Artinya?",
      options: ["Ada video kucing yang wajib ditonton", "Aku mau bahas masa depan", "Cuma survei jam tidur"],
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
    { id: "KOPI", title: "Ngopi berdua", note: "Termasuk sesi gosip dan isi ulang pelukan." },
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
  lead: "Jadikan foto, lagu, dan cerita kalian hadiah digital yang bisa dibuka, dimainkan, dan dikenang.",
  photos: [
    { src: "/senja.webp", alt: "Dua tangan membentuk hati saat matahari terbenam", caption: "Untukmu" },
    { src: "/buket.webp", alt: "Pengantin membawa buket bunga di bawah sinar sore", caption: "Hari kita" },
  ],
  demo: "Coba demo",
  explore: "Lihat koleksi",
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
  filters: ["Semua", "Ulang tahun", "Anniversary", "Pernikahan"],
  faq: "Tanya jawab",
  questions: [
    ["Apa saja yang bisa aku ubah?", "Nama, isi surat, foto, dan lagu bisa kamu pilih sendiri. Kalau ada ide permainan atau tema khusus, ceritakan saat memesan supaya kami bisa cek dulu."],
    ["Berapa biaya dan lama pembuatannya?", "Biaya dan waktu pengerjaan mengikuti desain, fitur, dan tanggal yang kamu butuhkan. Sebutkan tenggatnya di pesan agar kami bisa memastikan jadwal dan memberi penawaran."],
    ["Bagaimana cara mengirim hadiahnya?", "Setelah kamu menyetujui pratinjau, bagikan tautannya lewat chat. Penerima cukup membuka tautan di browser HP tanpa memasang aplikasi."],
  ],
  order: "Mulai pesan",
  about: "Tentang Saloveta",
  aboutTitle: "Kecil di layar, lama di ingatan.",
  services: [
    { name: "Ucapan interaktif", text: "Buat yang ulang tahun, jadian, atau sekadar lagi kamu kangenin. Sisipkan kuis receh, foto berdua, dan voucher traktiran." },
    { name: "Undangan digital", text: "Ajak orang terdekat merayakan hari spesialmu. Ceritakan rencana acara, pilihan warna, dan detail yang ingin kamu bagikan." },
  ],
  how: "Cara pesan",
  steps: [
    ["Ceritakan momennya", "Pilih desain dan tulis ide singkatmu di formulir. Masih bingung mau mulai dari mana? Sebutkan saja acaranya."],
    ["Sepakati detailnya", "Bahas konsep, biaya, dan jadwal dengan Saloveta. Setelah cocok, siapkan foto, pesan, dan lagu pilihanmu."],
    ["Cek dulu, lalu bagikan", "Buka pratinjau di HP. Kalau semuanya sudah pas, kirim tautannya ke orang tersayang."],
  ],
  // Isi dengan nomor WhatsApp bisnis berformat internasional, tanpa tanda +.
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "",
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

export const designs = [
  {
    name: "Paket dari Oyen", href: "/ucapan", service: 0,
    detail: "Elus Oyen, jawab kuis, lalu tiup lilin untuk membuka hadiah.",
  },
  {
    name: "Album Kita", href: "/anniversary", service: 0,
    detail: "Balik tiap foto dan temukan surat kecil di akhir album.",
  },
  {
    name: "Janji Senja", href: "/undangan", service: 1,
    detail: "Buka undangan, lihat jadwal akad dan resepsi, lalu coba RSVP.",
  },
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
  welcome: "Kami mengundangmu untuk hadir dan berbagi kebahagiaan di hari pernikahan kami.",
  events: [["Akad nikah", "09.00 WIB"], ["Resepsi", "11.00 – 14.00 WIB"]],
  rsvp: "Konfirmasi kehadiran",
  guest: "Nama tamu",
  answers: ["Hadir", "Berhalangan"],
  confirm: "Coba konfirmasi",
  notice: "Ini undangan contoh. Jawaban hanya tampil di layar ini.",
  thanks: "Terima kasih, ",
  edit: "Ubah jawaban",
};
