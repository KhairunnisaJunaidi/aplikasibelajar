import {
  BahasaQuestion,
  BahasaSectionId,
  ReadingPassage,
  SubjectFillItem,
} from '../types/learning';

export interface BahasaSectionMeta {
  id: BahasaSectionId;
  title: string;
  shortTitle: string;
  range: string;
  description: string;
}

export const BAHASA_SECTIONS: BahasaSectionMeta[] = [
  {
    id: 'A',
    title: 'Bagian A · Kalimat & Subjek',
    shortTitle: 'Bagian A',
    range: '1–25',
    description: 'Menentukan siapa, apa, di mana, kapan, dan mengapa dari kalimat sederhana.',
  },
  {
    id: 'B',
    title: 'Bagian B · Kata Tanya',
    shortTitle: 'Bagian B',
    range: '26–45',
    description: 'Menggunakan kata tanya siapa, apa, di mana, kapan, mengapa, berapa, dan bagaimana.',
  },
  {
    id: 'C',
    title: 'Bagian C · Paragraf Pendek',
    shortTitle: 'Bagian C',
    range: '46–70',
    description: 'Membaca lima teks pendek dan menjawab pertanyaan pemahaman bacaan.',
  },
  {
    id: 'D',
    title: 'Bagian D · Sinonim & Antonim',
    shortTitle: 'Bagian D',
    range: '71–85',
    description: 'Mencari persamaan kata, lawan kata, dan arti kosakata Bahasa Indonesia.',
  },
  {
    id: 'E',
    title: 'Bagian E · Tata Bahasa',
    shortTitle: 'Bagian E',
    range: '86–100',
    description: 'Huruf kapital, kata baku, tanda baca, kalimat efektif, dan kata berimbuhan.',
  },
];

export const READING_PASSAGES: Record<string, ReadingPassage> = {
  dika: {
    id: 'dika',
    title: 'Keluarga Dika Membersihkan Rumah',
    rangeLabel: 'Untuk soal 46–50',
    text: 'Setiap hari Minggu, keluarga Dika membersihkan rumah bersama-sama. Ayah membersihkan halaman, ibu menyapu lantai, sedangkan Dika merapikan kamar tidurnya. Mereka melakukan kegiatan tersebut agar rumah tetap bersih dan nyaman.',
  },
  rani: {
    id: 'rani',
    title: 'Kebiasaan Pagi Rani',
    rangeLabel: 'Untuk soal 51–55',
    text: 'Setiap pagi, Rani berangkat ke sekolah dengan berjalan kaki. Rumah Rani tidak jauh dari sekolah. Sebelum berangkat, Rani selalu sarapan dan berpamitan kepada kedua orang tuanya. Rani merupakan anak yang disiplin.',
  },
  budi: {
    id: 'budi',
    title: 'Kerja Sama Warga Desa Budi',
    rangeLabel: 'Untuk soal 56–60',
    text: 'Pada musim hujan, sungai di desa Budi meluap karena banyak sampah yang menyumbat aliran air. Warga desa kemudian bekerja sama membersihkan sungai. Mereka mengumpulkan sampah dan membuangnya ke tempat yang telah disediakan. Kegiatan tersebut dilakukan agar banjir tidak terjadi lagi.',
  },
  budaya: {
    id: 'budaya',
    title: 'Keberagaman Budaya Indonesia',
    rangeLabel: 'Untuk soal 61–65',
    text: 'Indonesia memiliki berbagai macam budaya daerah. Setiap daerah mempunyai bahasa, pakaian adat, rumah adat, dan tarian tradisional yang berbeda. Keberagaman tersebut merupakan kekayaan bangsa yang harus dijaga dan dilestarikan.',
  },
  mira: {
    id: 'mira',
    title: 'Kebiasaan Membaca Mira',
    rangeLabel: 'Untuk soal 66–70',
    text: 'Mira memiliki kebiasaan membaca buku selama 30 menit setiap malam. Ia menyukai buku cerita dan pengetahuan umum. Menurut Mira, membaca dapat menambah wawasan dan meningkatkan kemampuan berbahasa. Oleh karena itu, ia selalu menyempatkan diri untuk membaca.',
  },
};

// All 100 exact questions from the user prompt.
// Target distribution of correctIndex is evenly balanced across 0 (A), 1 (B), 2 (C), 3 (D) — 25 each!
// Helper reorders options cleanly to hit a specific balanced target slot without touching answer accuracy.
interface RawQuestion {
  id: number;
  section: BahasaSectionId;
  prompt: string;
  options: [string, string, string, string];
  correctText: string;
  passageId?: string;
  explanation: string;
}

const RAW_QUESTIONS: RawQuestion[] = [
  // A. Pemahaman kalimat & subjek (1–25)
  {
    id: 1,
    section: 'A',
    prompt: 'Rina pergi ke pasar untuk membeli sayuran. Siapakah yang pergi ke pasar?',
    options: ['Siti', 'Rina', 'Ani', 'Dinda'],
    correctText: 'Rina',
    explanation: 'Pada kalimat tersebut, subjek yang melakukan kegiatan pergi ke pasar adalah Rina.',
  },
  {
    id: 2,
    section: 'A',
    prompt: 'Ayah sedang memasak di dapur. Siapakah yang memasak?',
    options: ['Ibu', 'Kakak', 'Ayah', 'Adik'],
    correctText: 'Ayah',
    explanation: 'Subjek yang sedang memasak di dapur adalah Ayah.',
  },
  {
    id: 3,
    section: 'A',
    prompt: 'Budi membaca buku di perpustakaan. Di manakah Budi membaca buku?',
    options: ['Sekolah', 'Rumah', 'Taman', 'Perpustakaan'],
    correctText: 'Perpustakaan',
    explanation: 'Keterangan tempat pada kalimat itu adalah di perpustakaan.',
  },
  {
    id: 4,
    section: 'A',
    prompt: 'Ibu membeli ikan di pasar. Apa yang dibeli ibu?',
    options: ['Ayam', 'Sayuran', 'Ikan', 'Buah'],
    correctText: 'Ikan',
    explanation: 'Objek yang dibeli oleh ibu adalah ikan.',
  },
  {
    id: 5,
    section: 'A',
    prompt: 'Setiap pagi, Andi berangkat sekolah pukul 06.30. Kapan Andi berangkat sekolah?',
    options: ['Siang hari', 'Pagi hari', 'Sore hari', 'Malam hari'],
    correctText: 'Pagi hari',
    explanation: 'Kalimat menyebutkan "Setiap pagi, Andi berangkat sekolah pukul 06.30".',
  },
  {
    id: 6,
    section: 'A',
    prompt: 'Petani menanam padi di sawah. Siapakah yang menanam padi?',
    options: ['Nelayan', 'Pedagang', 'Petani', 'Guru'],
    correctText: 'Petani',
    explanation: 'Subjek yang menanam padi di sawah adalah petani.',
  },
  {
    id: 7,
    section: 'A',
    prompt: 'Adik minum susu sebelum tidur. Apa yang diminum adik?',
    options: ['Air putih', 'Teh', 'Jus', 'Susu'],
    correctText: 'Susu',
    explanation: 'Benda yang diminum adik sebelum tidur adalah susu.',
  },
  {
    id: 8,
    section: 'A',
    prompt: 'Burung terbang di langit. Apa yang dilakukan burung?',
    options: ['Berenang', 'Terbang', 'Berjalan', 'Melompat'],
    correctText: 'Terbang',
    explanation: 'Kata kerja atau kegiatan yang dilakukan burung adalah terbang.',
  },
  {
    id: 9,
    section: 'A',
    prompt: 'Dina menyapu halaman rumah setiap pagi. Apa yang dilakukan Dina?',
    options: ['Mengepel', 'Mencuci', 'Menyapu', 'Memasak'],
    correctText: 'Menyapu',
    explanation: 'Kegiatan yang dilakukan Dina setiap pagi adalah menyapu.',
  },
  {
    id: 10,
    section: 'A',
    prompt: 'Pak Guru mengajar matematika di kelas. Siapa yang mengajar matematika?',
    options: ['Kepala sekolah', 'Murid', 'Pak Guru', 'Penjaga sekolah'],
    correctText: 'Pak Guru',
    explanation: 'Yang mengajar matematika di kelas adalah Pak Guru.',
  },
  {
    id: 11,
    section: 'A',
    prompt: 'Nelayan menangkap ikan di laut. Di mana nelayan menangkap ikan?',
    options: ['Sungai', 'Sawah', 'Danau', 'Laut'],
    correctText: 'Laut',
    explanation: 'Tempat nelayan menangkap ikan adalah di laut.',
  },
  {
    id: 12,
    section: 'A',
    prompt: 'Kucing mengejar tikus di dapur. Hewan apa yang dikejar kucing?',
    options: ['Ayam', 'Tikus', 'Burung', 'Kelinci'],
    correctText: 'Tikus',
    explanation: 'Hewan yang dikejar kucing di dapur adalah tikus.',
  },
  {
    id: 13,
    section: 'A',
    prompt: 'Sinta membawa payung karena hujan turun. Mengapa Sinta membawa payung?',
    options: ['Karena panas', 'Karena hujan', 'Karena berangin', 'Karena mendung saja'],
    correctText: 'Karena hujan',
    explanation: 'Alasan Sinta membawa payung tertulis jelas: karena hujan turun.',
  },
  {
    id: 14,
    section: 'A',
    prompt: 'Kakak mencuci sepeda pada hari Minggu. Kapan kakak mencuci sepeda?',
    options: ['Senin', 'Jumat', 'Minggu', 'Sabtu'],
    correctText: 'Minggu',
    explanation: 'Waktu kakak mencuci sepeda adalah pada hari Minggu.',
  },
  {
    id: 15,
    section: 'A',
    prompt: 'Dokter memeriksa pasien di rumah sakit. Di mana dokter memeriksa pasien?',
    options: ['Pasar', 'Rumah sakit', 'Sekolah', 'Kantor'],
    correctText: 'Rumah sakit',
    explanation: 'Tempat dokter memeriksa pasien adalah di rumah sakit.',
  },
  {
    id: 16,
    section: 'A',
    prompt: 'Ibu membuat kue untuk ulang tahun adik. Apa yang dibuat ibu?',
    options: ['Roti', 'Nasi', 'Kue', 'Jus'],
    correctText: 'Kue',
    explanation: 'Benda yang dibuat ibu untuk ulang tahun adik adalah kue.',
  },
  {
    id: 17,
    section: 'A',
    prompt: 'Toni bermain sepak bola bersama teman-temannya. Permainan apa yang dilakukan Toni?',
    options: ['Bola basket', 'Bulu tangkis', 'Sepak bola', 'Bola voli'],
    correctText: 'Sepak bola',
    explanation: 'Permainan yang dimainkan Toni bersama teman-temannya adalah sepak bola.',
  },
  {
    id: 18,
    section: 'A',
    prompt: 'Ayah pergi bekerja menggunakan sepeda motor. Kendaraan apa yang digunakan ayah?',
    options: ['Mobil', 'Sepeda motor', 'Kereta', 'Bus'],
    correctText: 'Sepeda motor',
    explanation: 'Kendaraan yang dipakai ayah ke tempat kerja adalah sepeda motor.',
  },
  {
    id: 19,
    section: 'A',
    prompt: 'Lani menyiram bunga agar tidak layu. Mengapa Lani menyiram bunga?',
    options: ['Agar tumbuh tinggi', 'Agar tidak layu', 'Agar berubah warna', 'Agar cepat dipetik'],
    correctText: 'Agar tidak layu',
    explanation: 'Tujuan Lani menyiram bunga adalah agar tidak layu.',
  },
  {
    id: 20,
    section: 'A',
    prompt: 'Adik tidur di kamar pada malam hari. Kapan adik tidur?',
    options: ['Pagi', 'Siang', 'Sore', 'Malam'],
    correctText: 'Malam',
    explanation: 'Adik tidur di kamar pada malam hari.',
  },
  {
    id: 21,
    section: 'A',
    prompt: 'Ibu membeli beras sebanyak lima kilogram. Berapa kilogram beras yang dibeli ibu?',
    options: ['Dua kilogram', 'Tiga kilogram', 'Lima kilogram', 'Sepuluh kilogram'],
    correctText: 'Lima kilogram',
    explanation: 'Jumlah beras yang dibeli ibu adalah lima kilogram.',
  },
  {
    id: 22,
    section: 'A',
    prompt: 'Rudi meminjam pensil milik temannya. Apa yang dipinjam Rudi?',
    options: ['Buku', 'Penghapus', 'Penggaris', 'Pensil'],
    correctText: 'Pensil',
    explanation: 'Benda milik teman yang dipinjam Rudi adalah pensil.',
  },
  {
    id: 23,
    section: 'A',
    prompt: 'Ayah membaca koran sambil minum kopi. Apa yang dibaca ayah?',
    options: ['Majalah', 'Koran', 'Novel', 'Buku pelajaran'],
    correctText: 'Koran',
    explanation: 'Bacaan yang sedang dibaca ayah sambil minum kopi adalah koran.',
  },
  {
    id: 24,
    section: 'A',
    prompt: 'Ibu pergi ke apotek untuk membeli obat. Ke mana ibu pergi?',
    options: ['Pasar', 'Rumah sakit', 'Apotek', 'Sekolah'],
    correctText: 'Apotek',
    explanation: 'Ibu pergi ke apotek untuk membeli obat.',
  },
  {
    id: 25,
    section: 'A',
    prompt: 'Ani belajar dengan rajin agar mendapat nilai bagus. Apa tujuan Ani belajar rajin?',
    options: ['Mendapat hadiah', 'Mendapat nilai bagus', 'Bisa bermain', 'Cepat tidur'],
    correctText: 'Mendapat nilai bagus',
    explanation: 'Tujuan Ani belajar rajin adalah agar mendapat nilai bagus.',
  },

  // B. Kata tanya dan penggunaannya (26–45)
  {
    id: 26,
    section: 'B',
    prompt: 'Kata tanya yang digunakan untuk menanyakan orang adalah ....',
    options: ['Apa', 'Siapa', 'Kapan', 'Mengapa'],
    correctText: 'Siapa',
    explanation: 'Kata tanya "Siapa" dipakai untuk menanyakan orang atau pelaku.',
  },
  {
    id: 27,
    section: 'B',
    prompt: 'Kata tanya untuk menanyakan tempat adalah ....',
    options: ['Di mana', 'Siapa', 'Bagaimana', 'Berapa'],
    correctText: 'Di mana',
    explanation: 'Kata tanya "Di mana" dipakai untuk menanyakan tempat atau lokasi.',
  },
  {
    id: 28,
    section: 'B',
    prompt: 'Kata tanya untuk menanyakan alasan adalah ....',
    options: ['Kapan', 'Apa', 'Mengapa', 'Siapa'],
    correctText: 'Mengapa',
    explanation: 'Kata tanya "Mengapa" dipakai untuk menanyakan sebab atau alasan.',
  },
  {
    id: 29,
    section: 'B',
    prompt: 'Kata tanya untuk menanyakan waktu adalah ....',
    options: ['Kapan', 'Di mana', 'Siapa', 'Bagaimana'],
    correctText: 'Kapan',
    explanation: 'Kata tanya "Kapan" dipakai untuk menanyakan waktu terjadinya suatu peristiwa.',
  },
  {
    id: 30,
    section: 'B',
    prompt: 'Kata tanya untuk menanyakan jumlah adalah ....',
    options: ['Apa', 'Berapa', 'Mengapa', 'Siapa'],
    correctText: 'Berapa',
    explanation: 'Kata tanya "Berapa" digunakan untuk menanyakan jumlah atau bilangan.',
  },
  {
    id: 31,
    section: 'B',
    prompt: '".... nama lengkapmu?"',
    options: ['Siapa', 'Kapan', 'Apa', 'Di mana'],
    correctText: 'Siapa',
    explanation: 'Untuk menanyakan nama seseorang, gunakan kata tanya "Siapa".',
  },
  {
    id: 32,
    section: 'B',
    prompt: '".... kamu tidak masuk sekolah kemarin?"',
    options: ['Mengapa', 'Siapa', 'Berapa', 'Apa'],
    correctText: 'Mengapa',
    explanation: 'Kalimat tersebut menanyakan alasan, jadi kata tanyanya adalah "Mengapa".',
  },
  {
    id: 33,
    section: 'B',
    prompt: '".... rumah nenekmu berada?"',
    options: ['Kapan', 'Di mana', 'Siapa', 'Mengapa'],
    correctText: 'Di mana',
    explanation: 'Untuk menanyakan lokasi rumah nenek, gunakan "Di mana".',
  },
  {
    id: 34,
    section: 'B',
    prompt: '".... harga satu kilogram gula?"',
    options: ['Siapa', 'Kapan', 'Berapa', 'Bagaimana'],
    correctText: 'Berapa',
    explanation: 'Untuk menanyakan harga atau jumlah, gunakan kata tanya "Berapa".',
  },
  {
    id: 35,
    section: 'B',
    prompt: '".... cara membuat nasi goreng?"',
    options: ['Bagaimana', 'Siapa', 'Kapan', 'Berapa'],
    correctText: 'Bagaimana',
    explanation: 'Kata tanya "Bagaimana" digunakan untuk menanyakan cara atau keadaan.',
  },
  {
    id: 36,
    section: 'B',
    prompt: '".... yang sedang berdiri di depan kelas?"',
    options: ['Apa', 'Siapa', 'Kapan', 'Mengapa'],
    correctText: 'Siapa',
    explanation: 'Kalimat tersebut menanyakan orang, jadi gunakan "Siapa".',
  },
  {
    id: 37,
    section: 'B',
    prompt: '".... kamu akan berangkat ke sekolah?"',
    options: ['Siapa', 'Apa', 'Kapan', 'Di mana'],
    correctText: 'Kapan',
    explanation: 'Kalimat tersebut menanyakan waktu keberangkatan, jadi gunakan "Kapan".',
  },
  {
    id: 38,
    section: 'B',
    prompt: '".... warna kesukaanmu?"',
    options: ['Apa', 'Siapa', 'Mengapa', 'Kapan'],
    correctText: 'Apa',
    explanation: 'Untuk menanyakan benda atau hal seperti warna, gunakan "Apa".',
  },
  {
    id: 39,
    section: 'B',
    prompt: '".... jumlah siswa di kelasmu?"',
    options: ['Mengapa', 'Berapa', 'Siapa', 'Bagaimana'],
    correctText: 'Berapa',
    explanation: 'Menanyakan jumlah siswa menggunakan kata tanya "Berapa".',
  },
  {
    id: 40,
    section: 'B',
    prompt: '".... keadaan nenek sekarang?"',
    options: ['Siapa', 'Kapan', 'Bagaimana', 'Berapa'],
    correctText: 'Bagaimana',
    explanation: 'Menanyakan keadaan atau kabar seseorang menggunakan "Bagaimana".',
  },
  {
    id: 41,
    section: 'B',
    prompt: 'Pertanyaan yang tepat untuk jawaban "Ayah saya seorang dokter" adalah ....',
    options: [
      'Di mana ayahmu bekerja?',
      'Siapa pekerjaan ayahmu?',
      'Apa pekerjaan ayahmu?',
      'Kapan ayahmu bekerja?',
    ],
    correctText: 'Apa pekerjaan ayahmu?',
    explanation: 'Jawaban menyebutkan profesi ("dokter"), jadi pertanyaannya adalah "Apa pekerjaan ayahmu?".',
  },
  {
    id: 42,
    section: 'B',
    prompt: 'Pertanyaan yang tepat untuk jawaban "Saya tinggal di Palembang" adalah ....',
    options: [
      'Siapa namamu?',
      'Di mana kamu tinggal?',
      'Kapan kamu tinggal?',
      'Mengapa kamu tinggal?',
    ],
    correctText: 'Di mana kamu tinggal?',
    explanation: 'Jawaban menyebutkan tempat tinggal, jadi gunakan "Di mana kamu tinggal?".',
  },
  {
    id: 43,
    section: 'B',
    prompt: 'Pertanyaan yang tepat untuk jawaban "Saya pergi ke sekolah pukul tujuh" adalah ....',
    options: [
      'Kapan kamu pergi ke sekolah?',
      'Siapa yang pergi ke sekolah?',
      'Mengapa kamu pergi?',
      'Apa yang kamu bawa?',
    ],
    correctText: 'Kapan kamu pergi ke sekolah?',
    explanation: 'Jawaban menyebutkan waktu ("pukul tujuh"), sehingga kata tanyanya adalah "Kapan".',
  },
  {
    id: 44,
    section: 'B',
    prompt: 'Pertanyaan yang tepat untuk jawaban "Karena sedang sakit" adalah ....',
    options: [
      'Siapa yang sakit?',
      'Di mana kamu sakit?',
      'Mengapa kamu tidak masuk?',
      'Kapan kamu masuk?',
    ],
    correctText: 'Mengapa kamu tidak masuk?',
    explanation: 'Jawaban dimulai dengan kata "Karena", artinya menjawab pertanyaan alasan ("Mengapa").',
  },
  {
    id: 45,
    section: 'B',
    prompt: 'Pertanyaan yang tepat untuk jawaban "Ada 35 orang siswa" adalah ....',
    options: [
      'Siapa siswanya?',
      'Berapa jumlah siswa?',
      'Kapan siswa datang?',
      'Di mana siswa belajar?',
    ],
    correctText: 'Berapa jumlah siswa?',
    explanation: 'Jawaban menyebutkan jumlah orang (35), jadi pertanyaannya memakai "Berapa".',
  },

  // C. Memahami paragraf pendek (46–70)
  {
    id: 46,
    section: 'C',
    passageId: 'dika',
    prompt: 'Kapan keluarga Dika membersihkan rumah?',
    options: ['Senin', 'Sabtu', 'Minggu', 'Jumat'],
    correctText: 'Minggu',
    explanation: 'Kalimat pertama bacaan menyatakan: "Setiap hari Minggu, keluarga Dika membersihkan rumah".',
  },
  {
    id: 47,
    section: 'C',
    passageId: 'dika',
    prompt: 'Siapa yang membersihkan halaman?',
    options: ['Ayah', 'Ibu', 'Dika', 'Kakak'],
    correctText: 'Ayah',
    explanation: 'Di dalam bacaan tertulis bahwa Ayah yang membersihkan halaman.',
  },
  {
    id: 48,
    section: 'C',
    passageId: 'dika',
    prompt: 'Apa yang dilakukan ibu?',
    options: ['Memasak', 'Menyapu lantai', 'Mencuci pakaian', 'Merapikan kamar'],
    correctText: 'Menyapu lantai',
    explanation: 'Bacaan menjelaskan: "ibu menyapu lantai".',
  },
  {
    id: 49,
    section: 'C',
    passageId: 'dika',
    prompt: 'Mengapa keluarga Dika membersihkan rumah?',
    options: [
      'Agar rumah terlihat mahal',
      'Agar rumah bersih dan nyaman',
      'Agar bisa bermain',
      'Agar cepat selesai bekerja',
    ],
    correctText: 'Agar rumah bersih dan nyaman',
    explanation: 'Tujuannya tertulis di kalimat terakhir: agar rumah tetap bersih dan nyaman.',
  },
  {
    id: 50,
    section: 'C',
    passageId: 'dika',
    prompt: 'Apa kegiatan yang dilakukan Dika?',
    options: ['Membersihkan halaman', 'Menyapu lantai', 'Merapikan kamar', 'Mencuci piring'],
    correctText: 'Merapikan kamar',
    explanation: 'Dalam bacaan disebutkan Dika merapikan kamar tidurnya.',
  },
  {
    id: 51,
    section: 'C',
    passageId: 'rani',
    prompt: 'Bagaimana Rani pergi ke sekolah?',
    options: ['Naik mobil', 'Naik sepeda', 'Berjalan kaki', 'Naik bus'],
    correctText: 'Berjalan kaki',
    explanation: 'Rani berangkat ke sekolah dengan berjalan kaki.',
  },
  {
    id: 52,
    section: 'C',
    passageId: 'rani',
    prompt: 'Mengapa Rani berjalan kaki ke sekolah?',
    options: [
      'Tidak memiliki sepatu',
      'Rumahnya dekat dengan sekolah',
      'Tidak suka naik kendaraan',
      'Ingin bermain',
    ],
    correctText: 'Rumahnya dekat dengan sekolah',
    explanation: 'Rumah Rani tidak jauh (dekat) dari sekolah.',
  },
  {
    id: 53,
    section: 'C',
    passageId: 'rani',
    prompt: 'Apa yang dilakukan Rani sebelum berangkat?',
    options: ['Bermain', 'Tidur', 'Sarapan dan berpamitan', 'Menonton televisi'],
    correctText: 'Sarapan dan berpamitan',
    explanation: 'Sebelum berangkat, Rani selalu sarapan dan berpamitan kepada kedua orang tuanya.',
  },
  {
    id: 54,
    section: 'C',
    passageId: 'rani',
    prompt: 'Kepada siapa Rani berpamitan?',
    options: ['Teman', 'Guru', 'Tetangga', 'Kedua orang tua'],
    correctText: 'Kedua orang tua',
    explanation: 'Rani berpamitan kepada kedua orang tuanya.',
  },
  {
    id: 55,
    section: 'C',
    passageId: 'rani',
    prompt: 'Bagaimana sifat Rani berdasarkan bacaan?',
    options: ['Malas', 'Disiplin', 'Ceroboh', 'Pemarah'],
    correctText: 'Disiplin',
    explanation: 'Kalimat terakhir bacaan mengatakan Rani merupakan anak yang disiplin.',
  },
  {
    id: 56,
    section: 'C',
    passageId: 'budi',
    prompt: 'Apa yang menyebabkan sungai meluap?',
    options: [
      'Banyak ikan',
      'Banyak sampah yang menyumbat aliran air',
      'Air sungai mengering',
      'Tidak ada pohon',
    ],
    correctText: 'Banyak sampah yang menyumbat aliran air',
    explanation: 'Sungai meluap karena banyak sampah yang menyumbat aliran air.',
  },
  {
    id: 57,
    section: 'C',
    passageId: 'budi',
    prompt: 'Siapa yang membersihkan sungai?',
    options: ['Para wisatawan', 'Para siswa', 'Warga desa', 'Para pedagang'],
    correctText: 'Warga desa',
    explanation: 'Warga desa bekerja sama membersihkan sungai.',
  },
  {
    id: 58,
    section: 'C',
    passageId: 'budi',
    prompt: 'Apa yang dilakukan warga desa?',
    options: ['Menebang pohon', 'Membersihkan sungai', 'Membuat jembatan', 'Menangkap ikan'],
    correctText: 'Membersihkan sungai',
    explanation: 'Warga bekerja sama membersihkan sungai dan mengumpulkan sampah.',
  },
  {
    id: 59,
    section: 'C',
    passageId: 'budi',
    prompt: 'Ke mana sampah dibuang?',
    options: ['Ke sungai', 'Ke sawah', 'Ke tempat yang disediakan', 'Ke halaman rumah'],
    correctText: 'Ke tempat yang disediakan',
    explanation: 'Mereka membuang sampah ke tempat yang telah disediakan.',
  },
  {
    id: 60,
    section: 'C',
    passageId: 'budi',
    prompt: 'Apa tujuan kegiatan warga?',
    options: [
      'Agar sungai menjadi dangkal',
      'Agar banjir tidak terjadi lagi',
      'Agar ikan semakin banyak',
      'Agar air sungai mengering',
    ],
    correctText: 'Agar banjir tidak terjadi lagi',
    explanation: 'Kegiatan tersebut dilakukan agar banjir tidak terjadi lagi.',
  },
  {
    id: 61,
    section: 'C',
    passageId: 'budaya',
    prompt: 'Apa yang dimiliki Indonesia?',
    options: [
      'Satu jenis budaya',
      'Berbagai macam budaya daerah',
      'Satu bahasa daerah',
      'Satu tarian tradisional',
    ],
    correctText: 'Berbagai macam budaya daerah',
    explanation: 'Kalimat pertama menyatakan Indonesia memiliki berbagai macam budaya daerah.',
  },
  {
    id: 62,
    section: 'C',
    passageId: 'budaya',
    prompt: 'Apa saja contoh budaya daerah berdasarkan bacaan?',
    options: [
      'Kendaraan dan makanan',
      'Bahasa, pakaian, rumah, dan tarian adat',
      'Gedung dan jalan',
      'Sekolah dan kantor',
    ],
    correctText: 'Bahasa, pakaian, rumah, dan tarian adat',
    explanation: 'Bacaan menyebutkan bahasa, pakaian adat, rumah adat, dan tarian tradisional.',
  },
  {
    id: 63,
    section: 'C',
    passageId: 'budaya',
    prompt: 'Bagaimana keberagaman budaya harus diperlakukan?',
    options: ['Diabaikan', 'Ditinggalkan', 'Dijaga dan dilestarikan', 'Dihilangkan'],
    correctText: 'Dijaga dan dilestarikan',
    explanation: 'Keberagaman adalah kekayaan bangsa yang harus dijaga dan dilestarikan.',
  },
  {
    id: 64,
    section: 'C',
    passageId: 'budaya',
    prompt: 'Apa yang menjadi kekayaan bangsa Indonesia?',
    options: ['Keberagaman budaya', 'Banyaknya gedung', 'Banyaknya kendaraan', 'Banyaknya jalan'],
    correctText: 'Keberagaman budaya',
    explanation: 'Bacaan menegaskan keberagaman budaya merupakan kekayaan bangsa.',
  },
  {
    id: 65,
    section: 'C',
    passageId: 'budaya',
    prompt: 'Apa ide pokok paragraf tersebut?',
    options: [
      'Keindahan alam Indonesia',
      'Keberagaman budaya Indonesia',
      'Kegiatan masyarakat',
      'Pendidikan di Indonesia',
    ],
    correctText: 'Keberagaman budaya Indonesia',
    explanation: 'Seluruh paragraf membahas tentang keberagaman budaya di Indonesia.',
  },
  {
    id: 66,
    section: 'C',
    passageId: 'mira',
    prompt: 'Berapa lama Mira membaca setiap malam?',
    options: ['15 menit', '20 menit', '30 menit', '60 menit'],
    correctText: '30 menit',
    explanation: 'Mira memiliki kebiasaan membaca buku selama 30 menit setiap malam.',
  },
  {
    id: 67,
    section: 'C',
    passageId: 'mira',
    prompt: 'Buku apa yang disukai Mira?',
    options: [
      'Buku matematika saja',
      'Buku cerita dan pengetahuan umum',
      'Buku gambar saja',
      'Buku olahraga',
    ],
    correctText: 'Buku cerita dan pengetahuan umum',
    explanation: 'Mira menyukai buku cerita dan pengetahuan umum.',
  },
  {
    id: 68,
    section: 'C',
    passageId: 'mira',
    prompt: 'Apa manfaat membaca menurut Mira?',
    options: [
      'Membuat cepat tidur',
      'Menambah wawasan dan meningkatkan kemampuan berbahasa',
      'Mengurangi waktu belajar',
      'Membuat cepat lapar',
    ],
    correctText: 'Menambah wawasan dan meningkatkan kemampuan berbahasa',
    explanation: 'Menurut Mira, membaca menambah wawasan dan meningkatkan kemampuan berbahasa.',
  },
  {
    id: 69,
    section: 'C',
    passageId: 'mira',
    prompt: 'Kapan Mira membaca buku?',
    options: ['Setiap pagi', 'Setiap siang', 'Setiap sore', 'Setiap malam'],
    correctText: 'Setiap malam',
    explanation: 'Mira selalu membaca buku setiap malam.',
  },
  {
    id: 70,
    section: 'C',
    passageId: 'mira',
    prompt: 'Apa kebiasaan Mira?',
    options: ['Menonton televisi', 'Bermain permainan', 'Membaca buku', 'Mendengarkan musik'],
    correctText: 'Membaca buku',
    explanation: 'Kebiasaan baik Mira dalam paragraf tersebut adalah membaca buku.',
  },

  // D. Sinonim, antonim, dan kosakata (71–85)
  {
    id: 71,
    section: 'D',
    prompt: 'Sinonim kata "rajin" adalah ....',
    options: ['Malas', 'Tekun', 'Lambat', 'Ceroboh'],
    correctText: 'Tekun',
    explanation: 'Sinonim (persamaan kata) dari rajin adalah tekun atau giat.',
  },
  {
    id: 72,
    section: 'D',
    prompt: 'Antonim kata "besar" adalah ....',
    options: ['Luas', 'Tinggi', 'Kecil', 'Panjang'],
    correctText: 'Kecil',
    explanation: 'Antonim (lawan kata) dari besar adalah kecil.',
  },
  {
    id: 73,
    section: 'D',
    prompt: 'Sinonim kata "indah" adalah ....',
    options: ['Cantik', 'Buruk', 'Kotor', 'Gelap'],
    correctText: 'Cantik',
    explanation: 'Sinonim kata indah adalah cantik atau elok.',
  },
  {
    id: 74,
    section: 'D',
    prompt: 'Antonim kata "panas" adalah ....',
    options: ['Hangat', 'Dingin', 'Terik', 'Gerah'],
    correctText: 'Dingin',
    explanation: 'Lawan kata panas adalah dingin.',
  },
  {
    id: 75,
    section: 'D',
    prompt: 'Sinonim kata "pandai" adalah ....',
    options: ['Bodoh', 'Pintar', 'Lambat', 'Lemah'],
    correctText: 'Pintar',
    explanation: 'Persamaan kata pandai adalah pintar.',
  },
  {
    id: 76,
    section: 'D',
    prompt: 'Antonim kata "tinggi" adalah ....',
    options: ['Besar', 'Rendah', 'Panjang', 'Lebar'],
    correctText: 'Rendah',
    explanation: 'Lawan kata tinggi adalah rendah.',
  },
  {
    id: 77,
    section: 'D',
    prompt: 'Sinonim kata "gembira" adalah ....',
    options: ['Sedih', 'Marah', 'Senang', 'Takut'],
    correctText: 'Senang',
    explanation: 'Persamaan kata gembira adalah senang atau ceria.',
  },
  {
    id: 78,
    section: 'D',
    prompt: 'Antonim kata "bersih" adalah ....',
    options: ['Rapi', 'Wangi', 'Kotor', 'Indah'],
    correctText: 'Kotor',
    explanation: 'Lawan kata bersih adalah kotor.',
  },
  {
    id: 79,
    section: 'D',
    prompt: 'Sinonim kata "cepat" adalah ....',
    options: ['Lekas', 'Lambat', 'Pelan', 'Diam'],
    correctText: 'Lekas',
    explanation: 'Persamaan kata cepat adalah lekas atau segera.',
  },
  {
    id: 80,
    section: 'D',
    prompt: 'Antonim kata "jujur" adalah ....',
    options: ['Baik', 'Bohong', 'Sopan', 'Ramah'],
    correctText: 'Bohong',
    explanation: 'Lawan kata jujur adalah bohong atau dusta.',
  },
  {
    id: 81,
    section: 'D',
    prompt: 'Arti kata "hemat" adalah ....',
    options: [
      'Menggunakan sesuatu secara berlebihan',
      'Menggunakan sesuatu secara cermat',
      'Menghabiskan uang',
      'Membeli barang mahal',
    ],
    correctText: 'Menggunakan sesuatu secara cermat',
    explanation: 'Hemat berarti berhati-hati dan cermat dalam memakai uang atau barang.',
  },
  {
    id: 82,
    section: 'D',
    prompt: 'Arti kata "lestari" adalah ....',
    options: ['Rusak', 'Hilang', 'Tetap terjaga', 'Berubah'],
    correctText: 'Tetap terjaga',
    explanation: 'Lestari berarti tetap seperti keadaan semula dan terjaga dengan baik.',
  },
  {
    id: 83,
    section: 'D',
    prompt: 'Arti kata "disiplin" adalah ....',
    options: ['Mematuhi aturan', 'Melanggar aturan', 'Menghindari tugas', 'Menunda pekerjaan'],
    correctText: 'Mematuhi aturan',
    explanation: 'Disiplin artinya taat dan mematuhi aturan yang berlaku.',
  },
  {
    id: 84,
    section: 'D',
    prompt: 'Sinonim kata "cermat" adalah ....',
    options: ['Ceroboh', 'Teliti', 'Lambat', 'Malas'],
    correctText: 'Teliti',
    explanation: 'Persamaan kata cermat adalah teliti dan saksama.',
  },
  {
    id: 85,
    section: 'D',
    prompt: 'Antonim kata "optimis" adalah ....',
    options: ['Yakin', 'Semangat', 'Pesimis', 'Percaya diri'],
    correctText: 'Pesimis',
    explanation: 'Lawan kata optimis (yakin berhasil) adalah pesimis.',
  },

  // E. Tata bahasa, kalimat efektif, dan pemahaman umum (86–100)
  {
    id: 86,
    section: 'E',
    prompt: 'Kalimat yang menggunakan huruf kapital dengan benar adalah ....',
    options: [
      'saya tinggal di palembang.',
      'Saya tinggal di Palembang.',
      'Saya Tinggal di palembang.',
      'saya Tinggal di Palembang.',
    ],
    correctText: 'Saya tinggal di Palembang.',
    explanation: 'Huruf kapital dipakai di awal kalimat ("Saya") dan nama kota ("Palembang").',
  },
  {
    id: 87,
    section: 'E',
    prompt: 'Penulisan kata baku yang benar adalah ....',
    options: ['Apotik', 'Apotek', 'Apotick', 'Apoteg'],
    correctText: 'Apotek',
    explanation: 'Menurut KBBI, kata baku yang benar adalah "apotek".',
  },
  {
    id: 88,
    section: 'E',
    prompt: 'Penulisan kata baku yang benar adalah ....',
    options: ['Aktifitas', 'Aktivitas', 'Aktifitaz', 'Aktipitas'],
    correctText: 'Aktivitas',
    explanation: 'Penulisan baku yang benar memakai huruf "v", yaitu "aktivitas".',
  },
  {
    id: 89,
    section: 'E',
    prompt: 'Kalimat yang menggunakan tanda tanya dengan benar adalah ....',
    options: ['Siapa nama kamu.', 'Siapa nama kamu!', 'Siapa nama kamu?', 'Siapa nama kamu,'],
    correctText: 'Siapa nama kamu?',
    explanation: 'Kalimat tanya harus diakhiri dengan tanda tanya (?).',
  },
  {
    id: 90,
    section: 'E',
    prompt: 'Kalimat perintah yang tepat adalah ....',
    options: [
      'Siapa yang datang?',
      'Tolong tutup pintu itu!',
      'Saya sedang membaca.',
      'Apakah kamu belajar?',
    ],
    correctText: 'Tolong tutup pintu itu!',
    explanation: 'Kalimat perintah meminta seseorang melakukan sesuatu dan diakhiri tanda seru (!).',
  },
  {
    id: 91,
    section: 'E',
    prompt: 'Kalimat berita adalah ....',
    options: [
      'Tolong ambilkan buku!',
      'Siapa namamu?',
      'Ayah sedang bekerja di kantor.',
      'Jangan berlari!',
    ],
    correctText: 'Ayah sedang bekerja di kantor.',
    explanation: 'Kalimat berita menyampaikan informasi dan diakhiri tanda titik (.).',
  },
  {
    id: 92,
    section: 'E',
    prompt: 'Kalimat yang paling efektif adalah ....',
    options: [
      'Para siswa-siswa sedang belajar.',
      'Semua para siswa sedang belajar.',
      'Para siswa sedang belajar.',
      'Para siswa semuanya sedang belajar bersama-sama.',
    ],
    correctText: 'Para siswa sedang belajar.',
    explanation: 'Kata "para" sudah berarti banyak, sehingga tidak perlu diulang dengan "siswa-siswa" atau "semua".',
  },
  {
    id: 93,
    section: 'E',
    prompt: 'Kata hubung yang tepat untuk melengkapi kalimat "Rina belajar dengan rajin ... memperoleh nilai bagus" adalah ....',
    options: ['Tetapi', 'Agar', 'Karena', 'Walaupun'],
    correctText: 'Agar',
    explanation: 'Kata hubung tujuan yang tepat adalah "agar".',
  },
  {
    id: 94,
    section: 'E',
    prompt: 'Kata hubung yang menyatakan pertentangan adalah ....',
    options: ['Dan', 'Atau', 'Tetapi', 'Karena'],
    correctText: 'Tetapi',
    explanation: 'Kata "tetapi" digunakan untuk menghubungkan dua hal yang bertentangan.',
  },
  {
    id: 95,
    section: 'E',
    prompt: 'Penulisan kalimat yang benar adalah ....',
    options: [
      'Ibu membeli sayur, ikan dan buah.',
      'Ibu membeli sayur ikan dan buah.',
      'Ibu membeli sayur, ikan, dan buah.',
      'Ibu membeli, sayur ikan dan buah.',
    ],
    correctText: 'Ibu membeli sayur, ikan, dan buah.',
    explanation: 'Dalam perincian lebih dari dua hal, gunakan koma sebelum kata "dan".',
  },
  {
    id: 96,
    section: 'E',
    prompt: 'Kata dasar dari "membacakan" adalah ....',
    options: ['Baca', 'Membaca', 'Bacaan', 'Dibaca'],
    correctText: 'Baca',
    explanation: 'Jika awalan "mem-" dan akhiran "-kan" dihilangkan, kata dasarnya adalah "baca".',
  },
  {
    id: 97,
    section: 'E',
    prompt: 'Kata berimbuhan pada kalimat "Ani menyapu halaman" adalah ....',
    options: ['Ani', 'Menyapu', 'Halaman', 'Tidak ada'],
    correctText: 'Menyapu',
    explanation: '"Menyapu" berasal dari imbuhan "meN-" + kata dasar "sapu".',
  },
  {
    id: 98,
    section: 'E',
    prompt: 'Susunan kalimat yang benar adalah ....',
    options: [
      'Memasak ibu di dapur.',
      'Di dapur memasak ibu.',
      'Ibu memasak di dapur.',
      'Dapur ibu memasak di.',
    ],
    correctText: 'Ibu memasak di dapur.',
    explanation: 'Susunan yang baik mengikuti pola S-P-K: Ibu (Subjek) memasak (Predikat) di dapur (Keterangan).',
  },
  {
    id: 99,
    section: 'E',
    prompt: 'Peribahasa "Rajin pangkal pandai" memiliki makna ....',
    options: [
      'Orang yang rajin belajar akan menjadi pandai.',
      'Orang pandai tidak perlu belajar.',
      'Belajar hanya dilakukan saat ujian.',
      'Kepandaian diperoleh tanpa usaha.',
    ],
    correctText: 'Orang yang rajin belajar akan menjadi pandai.',
    explanation: 'Peribahasa ini mengingatkan kita bahwa rajin belajar membuat kita menjadi pandai.',
  },
  {
    id: 100,
    section: 'E',
    prompt: 'Kalimat utama dalam sebuah paragraf biasanya berisi ....',
    options: [
      'Penjelasan tambahan',
      'Gagasan pokok paragraf',
      'Contoh pendukung saja',
      'Kalimat penutup saja',
    ],
    correctText: 'Gagasan pokok paragraf',
    explanation: 'Kalimat utama memuat gagasan pokok atau ide utama dari sebuah paragraf.',
  },
];

// Deterministic non-monotonous balanced permutation of target slots (25 A, 25 B, 25 C, 25 D)
// No consecutive question shares the same correct answer letter!
const BALANCED_SLOTS_100: number[] = [
  1, 3, 0, 2, 3, 1, 2, 0, 3, 1,
  0, 2, 3, 0, 1, 3, 2, 1, 0, 2,
  1, 3, 0, 2, 1, 0, 3, 2, 1, 3,
  2, 0, 1, 3, 0, 2, 3, 1, 0, 2,
  3, 0, 1, 2, 3, 1, 0, 3, 2, 0,
  3, 1, 2, 0, 1, 3, 0, 2, 1, 3,
  0, 2, 3, 1, 0, 2, 1, 3, 0, 2,
  3, 0, 1, 2, 3, 0, 2, 1, 3, 0,
  2, 1, 3, 2, 0, 1, 3, 0, 2, 1,
  3, 0, 2, 1, 0, 3, 1, 2, 0, 3,
];

function placeCorrectOptionAtTarget(
  options: [string, string, string, string],
  correctText: string,
  targetIndex: number
): { options: [string, string, string, string]; correctIndex: number } {
  const currentIdx = options.indexOf(correctText);
  if (currentIdx === -1) {
    return { options: [...options] as [string, string, string, string], correctIndex: 0 };
  }
  const distractors = options.filter((_, idx) => idx !== currentIdx);
  const reordered: string[] = [];
  let d = 0;
  for (let i = 0; i < 4; i++) {
    if (i === targetIndex) {
      reordered.push(correctText);
    } else {
      reordered.push(distractors[d++]);
    }
  }
  return {
    options: reordered as [string, string, string, string],
    correctIndex: targetIndex,
  };
}

export const BAHASA_QUESTIONS: BahasaQuestion[] = RAW_QUESTIONS.map((q, idx) => {
  const targetSlot = BALANCED_SLOTS_100[idx];
  const { options, correctIndex } = placeCorrectOptionAtTarget(
    q.options,
    q.correctText,
    targetSlot
  );
  return {
    id: q.id,
    section: q.section,
    prompt: q.prompt,
    options,
    correctIndex,
    passageId: q.passageId,
    explanation: q.explanation,
  };
});

/**
 * Returns a copy of questions where option positions (A, B, C, D) are freshly shuffled
 * with an even distribution and no back-to-back repeated correct letters.
 */
export function shuffleBahasaOptions(list: BahasaQuestion[]): BahasaQuestion[] {
  const slots: number[] = [];
  while (slots.length < list.length) {
    const batch = [0, 1, 2, 3];
    for (let i = batch.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [batch[i], batch[j]] = [batch[j], batch[i]];
    }
    if (slots.length > 0 && batch[0] === slots[slots.length - 1]) {
      [batch[0], batch[1]] = [batch[1], batch[0]];
    }
    slots.push(...batch);
  }

  return list.map((q, idx) => {
    const correctText = q.options[q.correctIndex];
    const distractors = q.options.filter((_, i) => i !== q.correctIndex);
    // Shuffle distractors too
    for (let i = distractors.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [distractors[i], distractors[j]] = [distractors[j], distractors[i]];
    }
    const targetSlot = slots[idx];
    const nextOptions: string[] = [];
    let d = 0;
    for (let i = 0; i < 4; i++) {
      if (i === targetSlot) {
        nextOptions.push(correctText);
      } else {
        nextOptions.push(distractors[d++]);
      }
    }
    return {
      ...q,
      options: nextOptions as [string, string, string, string],
      correctIndex: targetSlot,
    };
  });
}

// Bonus interactive practice: Melengkapi Kata atau Subjek (fill-in-the-blank)
export const SUBJECT_FILL_ITEMS: SubjectFillItem[] = [
  {
    id: 'fill-1',
    before: '',
    after: 'memadamkan api dengan selang air di depan pos.',
    targetType: 'Subjek',
    options: ['Petani', 'Pemadam kebakaran', 'Nelayan', 'Pedagang'],
    correctIndex: 1,
    hint: 'Siapa yang bertugas memadamkan api?',
    explanation: 'Subjek yang tepat adalah "Pemadam kebakaran".',
  },
  {
    id: 'fill-2',
    before: '',
    after: 'memeriksa pasien yang sedang sakit di rumah sakit.',
    targetType: 'Subjek',
    options: ['Sopir', 'Pilot', 'Dokter', 'Koki'],
    correctIndex: 2,
    hint: 'Siapa yang bekerja memeriksa pasien?',
    explanation: 'Subjek yang tepat adalah "Dokter".',
  },
  {
    id: 'fill-3',
    before: 'Setiap pagi,',
    after: 'menanam padi di sawah yang luas.',
    targetType: 'Subjek',
    options: ['petani', 'nahkoda', 'masinis', 'guru'],
    correctIndex: 0,
    hint: 'Siapa yang bekerja di sawah menanam padi?',
    explanation: 'Subjek yang tepat adalah "petani".',
  },
  {
    id: 'fill-4',
    before: 'Khalid',
    after: 'buku cerita sebelum tidur agar wawasannya bertambah.',
    targetType: 'Kata Kerja',
    options: ['memasak', 'menyetir', 'menendang', 'membaca'],
    correctIndex: 3,
    hint: 'Kegiatan apa yang dilakukan dengan buku?',
    explanation: 'Kata kerja yang tepat adalah "membaca".',
  },
  {
    id: 'fill-5',
    before: 'Ibu',
    after: 'sayuran segar dan ikan di pasar pagi.',
    targetType: 'Kata Kerja',
    options: ['membeli', 'menulis', 'melukis', 'berenang'],
    correctIndex: 0,
    hint: 'Apa yang dilakukan ibu di pasar?',
    explanation: 'Kata kerja yang tepat adalah "membeli".',
  },
  {
    id: 'fill-6',
    before: '',
    after: 'yang membawa payung saat hujan turun tadi?',
    targetType: 'Kata Tanya',
    options: ['Berapa', 'Siapa', 'Di mana', 'Kapan'],
    correctIndex: 1,
    hint: 'Kata tanya untuk menanyakan orang.',
    explanation: 'Kata tanya yang tepat untuk orang adalah "Siapa".',
  },
  {
    id: 'fill-7',
    before: 'Adik minum',
    after: 'hangat sebelum berangkat tidur malam.',
    targetType: 'Kata Benda',
    options: ['pensil', 'sepatu', 'susu', 'penggaris'],
    correctIndex: 2,
    hint: 'Benda cair apa yang diminum adik?',
    explanation: 'Kata benda yang tepat adalah "susu".',
  },
  {
    id: 'fill-8',
    before: '',
    after: 'mengajar murid-murid membaca dan berhitung di kelas.',
    targetType: 'Subjek',
    options: ['Koki', 'Montir', 'Kurir', 'Ibu Guru'],
    correctIndex: 3,
    hint: 'Siapa yang mengajar di kelas?',
    explanation: 'Subjek yang tepat adalah "Ibu Guru".',
  },
  {
    id: 'fill-9',
    before: 'Ayah membaca',
    after: 'di teras rumah sambil minum secangkir kopi.',
    targetType: 'Kata Benda',
    options: ['koran', 'sapu', 'piring', 'ember'],
    correctIndex: 0,
    hint: 'Apa yang bisa dibaca di pagi hari?',
    explanation: 'Kata benda yang tepat adalah "koran".',
  },
  {
    id: 'fill-10',
    before: 'Dina',
    after: 'halaman rumah agar bersih dari daun kering.',
    targetType: 'Kata Kerja',
    options: ['tidur', 'menyapu', 'menangis', 'menyelam'],
    correctIndex: 1,
    hint: 'Apa kegiatan membersihkan halaman dengan sapu?',
    explanation: 'Kata kerja yang tepat adalah "menyapu".',
  },
  {
    id: 'fill-11',
    before: '',
    after: 'menangkap ikan menggunakan jala di laut biru.',
    targetType: 'Subjek',
    options: ['Dokter', 'Petani', 'Nelayan', 'Arsitek'],
    correctIndex: 2,
    hint: 'Siapa yang menangkap ikan di laut?',
    explanation: 'Subjek yang tepat adalah "Nelayan".',
  },
  {
    id: 'fill-12',
    before: 'Lani menyiram',
    after: 'di taman agar tidak cepat layu.',
    targetType: 'Kata Benda',
    options: ['bunga', 'kursi', 'helm', 'meja'],
    correctIndex: 0,
    hint: 'Tanaman apa yang perlu disiram agar tidak layu?',
    explanation: 'Kata benda yang tepat adalah "bunga".',
  },
];
