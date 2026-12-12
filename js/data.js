/* =========================================================
   Data film Cineo
   imdb  = rating IMDb (skala 0–10)
   rt    = Tomatometer Rotten Tomatoes (persen kritikus)
   durasi dalam menit
   Data rating dikumpulkan Desember 2026, angka di situs
   aslinya bisa sedikit berubah seiring waktu.
   ========================================================= */
const DATA_UPDATE = "Desember 2026";

const FILMS = [
  { id: "shawshank", judul: "The Shawshank Redemption", tahun: 1994, durasi: 142, genre: ["Drama"], sutradara: "Frank Darabont", imdb: 9.3, rt: 89,
    sinopsis: "Seorang bankir dipenjara seumur hidup atas pembunuhan yang ia sangkal. Di balik tembok penjara, ia menjalin persahabatan dan pelan-pelan menyusun harapan." },
  { id: "godfather", judul: "The Godfather", tahun: 1972, durasi: 175, genre: ["Kriminal", "Drama"], sutradara: "Francis Ford Coppola", imdb: 9.2, rt: 97,
    sinopsis: "Kisah keluarga mafia Corleone di New York, ketika putra bungsu yang awalnya menjauh justru terseret menjadi penerus kekuasaan ayahnya." },
  { id: "dark-knight", judul: "The Dark Knight", tahun: 2008, durasi: 152, genre: ["Aksi", "Kriminal"], sutradara: "Christopher Nolan", imdb: 9.0, rt: 94,
    sinopsis: "Batman menghadapi Joker, penjahat yang ingin menunjukkan bahwa siapa pun bisa jatuh ke dalam kekacauan, termasuk pahlawan Gotham." },
  { id: "parasite", judul: "Parasite", tahun: 2019, durasi: 132, genre: ["Thriller", "Drama"], sutradara: "Bong Joon-ho", imdb: 8.5, rt: 99,
    sinopsis: "Keluarga miskin menyusup satu per satu ke rumah keluarga kaya sebagai pekerja. Rencana rapi mereka berubah ketika rahasia rumah itu terbongkar." },
  { id: "spirited-away", judul: "Spirited Away", tahun: 2001, durasi: 125, genre: ["Animasi", "Fantasi"], sutradara: "Hayao Miyazaki", imdb: 8.6, rt: 96,
    sinopsis: "Gadis 10 tahun tersesat di dunia roh dan harus bekerja di pemandian para dewa untuk menyelamatkan orang tuanya." },
  { id: "inception", judul: "Inception", tahun: 2010, durasi: 148, genre: ["Sci-Fi", "Aksi"], sutradara: "Christopher Nolan", imdb: 8.8, rt: 87,
    sinopsis: "Pencuri yang masuk ke dalam mimpi orang lain mendapat tugas terbalik: menanamkan sebuah ide ke pikiran target." },
  { id: "interstellar", judul: "Interstellar", tahun: 2014, durasi: 169, genre: ["Sci-Fi", "Drama"], sutradara: "Christopher Nolan", imdb: 8.7, rt: 73,
    sinopsis: "Saat bumi tak lagi layak huni, sekelompok astronot melintasi lubang cacing untuk mencari rumah baru bagi manusia." },
  { id: "whiplash", judul: "Whiplash", tahun: 2014, durasi: 106, genre: ["Drama", "Musik"], sutradara: "Damien Chazelle", imdb: 8.5, rt: 94,
    sinopsis: "Drummer muda berambisi menjadi yang terbaik di bawah bimbingan dosen musik yang keras dan nyaris kejam." },
  { id: "coco", judul: "Coco", tahun: 2017, durasi: 105, genre: ["Animasi", "Keluarga"], sutradara: "Lee Unkrich", imdb: 8.4, rt: 97,
    sinopsis: "Bocah pecinta musik masuk ke Dunia Orang Mati saat Día de Muertos dan menemukan rahasia sejarah keluarganya." },
  { id: "get-out", judul: "Get Out", tahun: 2017, durasi: 104, genre: ["Horor", "Thriller"], sutradara: "Jordan Peele", imdb: 7.8, rt: 98,
    sinopsis: "Kunjungan ke rumah keluarga pacar berubah mencekam ketika sikap ramah mereka mulai terasa janggal." },
  { id: "mad-max", judul: "Mad Max: Fury Road", tahun: 2015, durasi: 120, genre: ["Aksi", "Sci-Fi"], sutradara: "George Miller", imdb: 8.1, rt: 97,
    sinopsis: "Di gurun pasca-kiamat, Furiosa dan Max kabur membawa para tawanan seorang tiran dalam kejar-kejaran tanpa henti." },
  { id: "la-la-land", judul: "La La Land", tahun: 2016, durasi: 128, genre: ["Romansa", "Musik"], sutradara: "Damien Chazelle", imdb: 8.0, rt: 91,
    sinopsis: "Pianis jazz dan calon aktris jatuh cinta di Los Angeles, sambil sama-sama mengejar mimpi yang tidak selalu sejalan." },
  { id: "spider-verse", judul: "Spider-Man: Into the Spider-Verse", tahun: 2018, durasi: 117, genre: ["Animasi", "Aksi"], sutradara: "Bob Persichetti dkk.", imdb: 8.4, rt: 97,
    sinopsis: "Miles Morales belajar menjadi Spider-Man ketika para Spider-People dari dimensi lain terdampar di dunianya." },
  { id: "eeaao", judul: "Everything Everywhere All at Once", tahun: 2022, durasi: 139, genre: ["Sci-Fi", "Komedi"], sutradara: "Daniel Kwan & Daniel Scheinert", imdb: 7.8, rt: 93,
    sinopsis: "Pemilik binatu yang sedang diaudit pajak tiba-tiba harus menyelamatkan multisemesta dengan meminjam kemampuan versi dirinya yang lain." },
  { id: "toy-story", judul: "Toy Story", tahun: 1995, durasi: 81, genre: ["Animasi", "Keluarga"], sutradara: "John Lasseter", imdb: 8.3, rt: 100,
    sinopsis: "Mainan koboi kesayangan merasa tersaingi oleh mainan astronot baru, sampai keduanya harus bekerja sama untuk pulang." },
  { id: "pulp-fiction", judul: "Pulp Fiction", tahun: 1994, durasi: 154, genre: ["Kriminal"], sutradara: "Quentin Tarantino", imdb: 8.9, rt: 92,
    sinopsis: "Beberapa kisah dunia kriminal Los Angeles saling bersilangan dengan alur tidak berurutan dan dialog yang khas." },
  { id: "forrest-gump", judul: "Forrest Gump", tahun: 1994, durasi: 142, genre: ["Drama", "Romansa"], sutradara: "Robert Zemeckis", imdb: 8.8, rt: 76,
    sinopsis: "Pria berhati polos tanpa sengaja hadir di banyak momen besar sejarah Amerika, sambil terus menunggu cinta masa kecilnya." },
  { id: "grand-budapest", judul: "The Grand Budapest Hotel", tahun: 2014, durasi: 99, genre: ["Komedi"], sutradara: "Wes Anderson", imdb: 8.1, rt: 92,
    sinopsis: "Concierge hotel legendaris dan pegawai barunya terseret kasus lukisan curian dan warisan yang diperebutkan." },
  { id: "quiet-place", judul: "A Quiet Place", tahun: 2018, durasi: 90, genre: ["Horor", "Sci-Fi"], sutradara: "John Krasinski", imdb: 7.5, rt: 96,
    sinopsis: "Sebuah keluarga bertahan hidup dalam diam total, karena makhluk pemburu menyerang apa pun yang bersuara." },
  { id: "knives-out", judul: "Knives Out", tahun: 2019, durasi: 130, genre: ["Misteri", "Komedi"], sutradara: "Rian Johnson", imdb: 7.9, rt: 97,
    sinopsis: "Penulis novel kriminal ditemukan tewas di ulang tahunnya, dan detektif nyentrik mencurigai setiap anggota keluarganya." },
  { id: "up", judul: "Up", tahun: 2009, durasi: 96, genre: ["Animasi", "Keluarga"], sutradara: "Pete Docter", imdb: 8.3, rt: 98,
    sinopsis: "Kakek penjual balon menerbangkan rumahnya ke Amerika Selatan, tanpa sadar membawa seorang pramuka cilik ikut serta." },
  { id: "before-sunrise", judul: "Before Sunrise", tahun: 1995, durasi: 101, genre: ["Romansa", "Drama"], sutradara: "Richard Linklater", imdb: 8.1, rt: 100,
    sinopsis: "Dua orang asing bertemu di kereta dan memutuskan menghabiskan satu malam berkeliling Wina sambil terus mengobrol." },
  { id: "top-gun-maverick", judul: "Top Gun: Maverick", tahun: 2022, durasi: 130, genre: ["Aksi", "Drama"], sutradara: "Joseph Kosinski", imdb: 8.2, rt: 96,
    sinopsis: "Pilot veteran kembali untuk melatih generasi pilot muda dalam misi berbahaya, termasuk anak mendiang sahabatnya." },
  { id: "oppenheimer", judul: "Oppenheimer", tahun: 2023, durasi: 180, genre: ["Drama", "Sejarah"], sutradara: "Christopher Nolan", imdb: 8.3, rt: 93,
    sinopsis: "Perjalanan fisikawan J. Robert Oppenheimer memimpin proyek bom atom, beserta beban moral dan politik setelahnya." },
  { id: "conjuring", judul: "The Conjuring", tahun: 2013, durasi: 112, genre: ["Horor"], sutradara: "James Wan", imdb: 7.5, rt: 86,
    sinopsis: "Pasangan penyelidik paranormal membantu keluarga yang diteror kekuatan gelap di rumah pertanian baru mereka." },
  { id: "paddington-2", judul: "Paddington 2", tahun: 2017, durasi: 103, genre: ["Komedi", "Keluarga"], sutradara: "Paul King", imdb: 7.8, rt: 99,
    sinopsis: "Beruang sopan asal Peru dituduh mencuri buku langka, dan keluarga Brown berusaha membuktikan ia tidak bersalah." },
  { id: "the-raid", judul: "The Raid", tahun: 2011, durasi: 101, genre: ["Aksi"], sutradara: "Gareth Evans", imdb: 7.6, rt: 86,
    sinopsis: "Tim pasukan khusus terjebak di gedung milik bandar narkoba dan harus bertarung lantai demi lantai untuk keluar." },
  { id: "your-name", judul: "Your Name", tahun: 2016, durasi: 106, genre: ["Animasi", "Romansa"], sutradara: "Makoto Shinkai", imdb: 8.4, rt: 98,
    sinopsis: "Remaja kota dan remaja desa tiba-tiba sering bertukar tubuh, lalu mencari satu sama lain di dunia nyata." },
  { id: "dune-2", judul: "Dune: Part Two", tahun: 2024, durasi: 166, genre: ["Sci-Fi", "Aksi"], sutradara: "Denis Villeneuve", imdb: 8.5, rt: 92,
    sinopsis: "Paul Atreides bersatu dengan kaum Fremen untuk membalas dendam, sambil dihantui visi tentang masa depan yang mengerikan." },
  { id: "hereditary", judul: "Hereditary", tahun: 2018, durasi: 127, genre: ["Horor", "Drama"], sutradara: "Ari Aster", imdb: 7.3, rt: 90,
    sinopsis: "Setelah sang nenek meninggal, keluarga Graham mulai mengungkap rahasia leluhur yang mengerikan." }
];

/* Skor gabungan 0–100: rata-rata IMDb (dikali 10) dan Tomatometer */
FILMS.forEach(f => { f.skor = Math.round((f.imdb * 10 + f.rt) / 2); });

const GENRES = [...new Set(FILMS.flatMap(f => f.genre))].sort();
