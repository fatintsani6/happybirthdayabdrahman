/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║           OCEAN BIRTHDAY — SEMUA PENGATURAN DI SINI         ║
 * ║  Kamu HANYA perlu edit file ini. Tidak perlu buka file lain. ║
 * ╚══════════════════════════════════════════════════════════════╝
 *
 *  Cara pakai:
 *  1. Baca setiap bagian (1–7)
 *  2. Ganti nilai yang ada tanda  ← GANTI INI
 *  3. Simpan file → refresh browser
 */

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   1. PIN MASUK
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   PIN 4–6 angka yang harus diketik tamu untuk membuka website.  */
const WEBSITE_PIN = "260626";            // ← GANTI PIN

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   2. NAMA PENERIMA
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Nama yang muncul di halaman utama (hero).                      */
const RECIPIENT_NAME = "Abd Rahman A R";   // ← GANTI NAMA


/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   3. MUSIK
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   FILE MUSIK  → taruh di:  assets/music/song1.mp3
   FOTO COVER  → taruh di:  assets/music/song1.jpeg  (rasio 3:4)
   Lalu ganti judul dan nama artis di bawah ini.                  */
const MUSIC_TRACKS = [
  {
    title:  "Masa Ini, Nanti & Masa Indah Lainnya",             // ← GANTI JUDUL LAGU
    artist: "Sal Priadi",                   // ← GANTI NAMA ARTIS
    src:    "assets/music/song1.mp3",    //   (nama file mp3 — jangan diubah kecuali nama filenya beda)
    cover:  "assets/music/song1.jpeg",   //   (nama file cover — jangan diubah kecuali nama filenya beda)
    startTime: 0,                           // ← MULAI DARI DETIK KE BERAPA
  },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   4. FOTO GALERI
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Taruh foto di:  assets/images/
   Nama file harus:  img1.jpeg  img2.jpeg  … img8.jpeg
   Ganti caption (keterangan foto) di setiap baris.               */
const GALLERY_PHOTOS = [
  { file: "img1.jpeg", caption: "" },
  { file: "img2.jpeg", caption: "Senyum terindah yang selalu membuat hatiku tenang." },
  { file: "img3.jpeg", caption: "Setiap detik bersamamu selalu jadi favoritku." },
  { file: "img4.jpeg", caption: "Aku dulu mencari kebahagiaan, lalu aku menemukannya dalam dirimu." },
  { file: "img5.jpeg", caption: "Kamu mengubah hari-hari biasa menjadi sesuatu yang indah." },
  { file: "img6.jpeg", caption: "Hatiku selalu merasa paling aman ketika bersamamu." },
  { file: "img7.jpeg", caption: "Kalau bisa mengulang satu momen, aku akan selalu memilih kita." },
  { file: "img8.jpeg", caption: "Tetap jadi orang favoritku, sekarang dan selamanya." },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   5. ISI SURAT
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Setiap string adalah satu paragraf.
   Bisa ditambah atau dikurangi paragrafnya.                       */
const LETTER_PARAGRAPHS = [
  "Hari ini bukan cuma tentang bertambahnya usiamu, tapi tentang merayakan kehadiranmu di dunia ini—orang yang membuat hari-hariku terasa jauh lebih hangat dan bermakna. Terima kasih sudah menjadi sosok yang sangat luar biasa, selalu sabar, dan tak pernah lelah melengkapi kekuranganku.",
  "Walaupun saat ini ada jarak yang memisahkan kita, percaya deh, rasa sayang dan doaku untukmu enggak pernah terhalang oleh kilometer apa pun. Setiap detik yang kita lalui bersama, bahkan lewat layar ponsel sekalipun, selalu jadi cerita favorit yang pengen aku ulang terus-terusan.",
  "Di usiamu yang baru ini, aku berdoa semoga kamu selalu dilimpahi kebahagiaan yang tak terbatas, kesehatan yang prima, dan kemudahan dalam meraih semua mimpi-mimpimu. Semoga kamu selalu dikelilingi hal-hal baik dan orang-orang yang mencintaimu. Tetaplah jadi diri sendiri yang hangat dan mengagumkan seperti yang aku kenal.",
  "Selamat ulang tahun, cintaku. Aku sangat bersyukur bisa berjalan menyusuri waktu dan bertumbuh bersamamu.",
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   6. KENANGAN (TIMELINE)
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   depth  = kedalaman yang ditampilkan (label saja)
   year   = judul bab
   title  = judul kenangan
   text   = isi cerita                                             */
const MEMORIES = [
  {
    depth: "2m",
    year:  "Bab Pertama",
    title: "Saat Semua Dimulai",
    text:  "Satu momen sederhana yang membuat segalanya terasa tepat pada tempatnya.",
  },
  {
    depth: "8m",
    year:  "Bab Kedua",
    title: "Hari-Hari yang Tenang",
    text:  "Kamu dan aku, ditemani momen-momen sederhana yang ternyata berarti segalanya.",
  },
  {
    depth: "16m",
    year:  "Bab Ketiga",
    title: "Melalui Badai Bersama",
    text:  "Ada hari-hari sulit, tetapi kita selalu menemukan jalan kembali satu sama lain.",
  },
  {
    depth: "24m",
    year:  "Bab Keempat",
    title: "Menemukan Cahaya",
    text:  "Kamu adalah bagian paling terang dalam perjalananku, bahkan di tengah laut terdalam sekalipun.",
  },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   7. UCAPAN ULANG TAHUN
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   icon: wave | shell | star | compass | anchor | heart
   text: isi ucapannya                                            */
const WISHES = [
  { icon: "wave",    text: "Semoga tahun ini membawamu ketenangan seperti laut dan kedalaman hati yang penuh kebaikan." },
  { icon: "shell",   text: "Semoga harimu seterang matahari di atas air dan malammu seteduh ombak yang mulai surut." },
  { icon: "star",    text: "Semoga setiap harapan kecilmu terwujud tepat saat kamu paling membutuhkannya." },
  { icon: "compass", text: "Ke mana pun tahun ini membawamu, semoga kamu selalu kembali kepada orang-orang yang menyayangimu." },
  { icon: "anchor",  text: "Tetaplah rendah hati, bersyukur, dan selalu jadi dirimu yang luar biasa." },
  { icon: "heart",   text: "Selamat ulang tahun—untuk satu tahun lagi yang penuh kenangan indah untuk disimpan." },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   JANGAN EDIT DI BAWAH INI
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
(function (window) {
  window.WEBSITE_PIN = String(WEBSITE_PIN);
  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   8. WHATSAPP REPLY BUTTON
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Nomor WA untuk membalas pesan setelah lilin ditiup.
   Gunakan format internasional tanpa tanda + (contoh: 62812...) */
const WHATSAPP_NUMBER = "6281234567890";   // ← GANTI NOMOR WA YANG ORDER
const WHATSAPP_MESSAGE = "Aku baru saja membuka suratnya. Terima kasih sudah membuat hariku istimewa! ✨"; // ← GANTI PESAN OTOMATIS

window.OCEAN_SETTINGS = {
    recipientName:    String(RECIPIENT_NAME),
    galleryPhotos:    GALLERY_PHOTOS,
    musicTracks:      MUSIC_TRACKS,
    letterParagraphs: LETTER_PARAGRAPHS,
    memories:         MEMORIES,
    wishes:           WISHES,
    whatsappNumber:   WHATSAPP_NUMBER,
    whatsappMessage:  WHATSAPP_MESSAGE
  };
})(window);
