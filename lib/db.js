import { createClient } from "@libsql/client";
import bcrypt from "bcryptjs";

// SQLite database via libSQL.
// Locally it just uses a file (aero.db) — real SQLite, zero setup.
// In production on Vercel, point TURSO_DATABASE_URL / TURSO_AUTH_TOKEN at a
// free Turso database (Turso IS SQLite — same engine, same SQL — just
// reachable over the network so it survives Vercel's read-only, ephemeral
// filesystem). See README.md "Deploy ke Vercel" for the two-minute setup.
const url = process.env.TURSO_DATABASE_URL || "file:./aero.db";
const authToken = process.env.TURSO_AUTH_TOKEN;

let client;
function getClient() {
  if (!client) {
    client = createClient(authToken ? { url, authToken } : { url });
  }
  return client;
}

let ready;
export function db() {
  if (!ready) ready = init();
  return ready.then(() => getClient());
}

async function init() {
  const c = getClient();

  await c.batch([
    `CREATE TABLE IF NOT EXISTS categories (
      id TEXT PRIMARY KEY,
      nama TEXT NOT NULL,
      icon TEXT,
      deskripsi TEXT,
      image TEXT
    )`,
    `CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE,
      nama TEXT NOT NULL,
      kategori_id TEXT,
      tipe TEXT,
      harga INTEGER DEFAULT 0,
      stok INTEGER DEFAULT 0,
      status TEXT DEFAULT 'Tersedia',
      unggulan INTEGER DEFAULT 0,
      badge TEXT,
      ukuran TEXT DEFAULT '[]',
      sertifikasi TEXT,
      berat TEXT,
      material TEXT,
      deskripsi TEXT,
      image TEXT,
      gallery TEXT DEFAULT '[]',
      dibuat TEXT
    )`,
    `CREATE TABLE IF NOT EXISTS faqs (
      id TEXT PRIMARY KEY,
      pertanyaan TEXT NOT NULL,
      jawaban TEXT,
      kategori TEXT
    )`,
    `CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      kode_pesanan TEXT UNIQUE,
      nama TEXT,
      telp TEXT,
      alamat TEXT,
      catatan TEXT,
      items TEXT DEFAULT '[]',
      total INTEGER DEFAULT 0,
      status TEXT DEFAULT 'Menunggu',
      tanggal TEXT
    )`,
    `CREATE TABLE IF NOT EXISTS messages (
      id TEXT PRIMARY KEY,
      nama TEXT,
      email TEXT,
      telp TEXT,
      pesan TEXT,
      dibuat TEXT,
      dibaca INTEGER DEFAULT 0
    )`,
    `CREATE TABLE IF NOT EXISTS settings (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      data TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS admin (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      username TEXT NOT NULL,
      password_hash TEXT NOT NULL
    )`,
  ]);

  const { rows } = await c.execute("SELECT COUNT(*) as n FROM categories");
  if (Number(rows[0].n) === 0) {
    await seed(c);
  }

  const admin = await c.execute("SELECT COUNT(*) as n FROM admin");
  if (Number(admin.rows[0].n) === 0) {
    const hash = bcrypt.hashSync("admin123", 10);
    await c.execute({
      sql: "INSERT INTO admin (id, username, password_hash) VALUES (1, ?, ?)",
      args: ["admin", hash],
    });
  }
}

async function seed(c) {
  const categories = [
    { id: "cat-racing", nama: "Racing Series", icon: "flag", deskripsi: "Performa maksimal untuk lintasan balap dengan helm full face aerodinamis.", image: "https://images.pexels.com/photos/51388/motorbike-racing-motorcycle-race-51388.jpeg?auto=compress&cs=tinysrgb&w=1200" },
    { id: "cat-urban", nama: "Urban Collection", icon: "building", deskripsi: "Helm open-face/jet yang stylish untuk mobilitas harian di kota.", image: "https://images.pexels.com/photos/35346654/pexels-photo-35346654.jpeg?auto=compress&cs=tinysrgb&w=1200" },
    { id: "cat-vintage", nama: "Vintage Gear", icon: "history", deskripsi: "Gaya retro klasik dengan sentuhan modern ala cafe racer.", image: "https://images.pexels.com/photos/15433608/pexels-photo-15433608.jpeg?auto=compress&cs=tinysrgb&w=1200" },
    { id: "cat-adventure", nama: "Adventure & Touring", icon: "mountain", deskripsi: "Helm modular tangguh untuk perjalanan jauh dan segala medan.", image: "https://images.pexels.com/photos/28104636/pexels-photo-28104636.jpeg?auto=compress&cs=tinysrgb&w=1200" },
    { id: "cat-aksesoris", nama: "Aksesoris", icon: "shirt", deskripsi: "Sarung tangan, kaca helm, dan perlengkapan berkendara pendukung.", image: "https://images.pexels.com/photos/4846400/pexels-photo-4846400.jpeg?auto=compress&cs=tinysrgb&w=1200" },
  ];

  const products = [
    { id: "prd-001", nama: "Aero Carbon RS-1", kategori_id: "cat-racing", tipe: "Full Face", harga: 4500000, stok: 8, status: "Tersedia", unggulan: 1, badge: "New", ukuran: ["S", "M", "L", "XL"], sertifikasi: "SNI, DOT, ECE 22.06", berat: "1350 gram", material: "Carbon Fiber 12K", deskripsi: "Helm full face berbahan carbon fiber 12K dengan bobot ultra ringan dan sistem aerodinamis untuk kecepatan tinggi. Dilengkapi visor anti-fog dan interior yang bisa dilepas-cuci.", image: "https://images.pexels.com/photos/19297045/pexels-photo-19297045.jpeg?auto=compress&cs=tinysrgb&w=1200", gallery: [], dibuat: "2024-01-10" },
    { id: "prd-002", nama: "Aero Track Pro", kategori_id: "cat-racing", tipe: "Full Face", harga: 3750000, stok: 10, status: "Tersedia", unggulan: 1, badge: "Hot", ukuran: ["M", "L", "XL"], sertifikasi: "SNI, DOT", berat: "1420 gram", material: "Fiberglass Composite", deskripsi: "Dirancang untuk performa balap dengan sistem ventilasi agresif dan spoiler belakang untuk stabilitas pada kecepatan tinggi. Pilihan favorit para pembalap amatir.", image: "https://images.pexels.com/photos/51388/motorbike-racing-motorcycle-race-51388.jpeg?auto=compress&cs=tinysrgb&w=1200", gallery: [], dibuat: "2024-01-12" },
    { id: "prd-003", nama: "Aero Urban Lite", kategori_id: "cat-urban", tipe: "Open Face", harga: 2100000, stok: 15, status: "Tersedia", unggulan: 1, badge: "", ukuran: ["S", "M", "L"], sertifikasi: "SNI, DOT", berat: "980 gram", material: "Polycarbonate", deskripsi: "Helm open-face pearlescent white dengan interior kulit premium yang nyaman untuk penggunaan harian. Estetika minimalis untuk urban commuter modern.", image: "https://images.pexels.com/photos/35346654/pexels-photo-35346654.jpeg?auto=compress&cs=tinysrgb&w=1200", gallery: [], dibuat: "2024-01-14" },
    { id: "prd-004", nama: "Aero Street Jet", kategori_id: "cat-urban", tipe: "Half Face", harga: 1450000, stok: 20, status: "Tersedia", unggulan: 0, badge: "", ukuran: ["S", "M", "L", "XL"], sertifikasi: "SNI", berat: "820 gram", material: "ABS Shell", deskripsi: "Helm half face ringkas dengan visor bening dan desain simpel, cocok untuk perjalanan singkat di dalam kota dengan gaya kasual.", image: "https://images.pexels.com/photos/16766461/pexels-photo-16766461.jpeg?auto=compress&cs=tinysrgb&w=1200", gallery: [], dibuat: "2024-01-16" },
    { id: "prd-005", nama: "Aero Vintage Classic", kategori_id: "cat-vintage", tipe: "Half Face", harga: 1850000, stok: 12, status: "Tersedia", unggulan: 1, badge: "", ukuran: ["M", "L"], sertifikasi: "SNI, DOT", berat: "890 gram", material: "Fiberglass", deskripsi: "Helm bergaya cafe racer klasik finishing cream-chrome, dipadukan kacamata goggle retro. Nostalgia dengan standar keamanan modern.", image: "https://images.pexels.com/photos/15433608/pexels-photo-15433608.jpeg?auto=compress&cs=tinysrgb&w=1200", gallery: [], dibuat: "2024-01-18" },
    { id: "prd-006", nama: "Aero Heritage Star", kategori_id: "cat-vintage", tipe: "Open Face", harga: 1650000, stok: 9, status: "Tersedia", unggulan: 0, badge: "", ukuran: ["S", "M", "L"], sertifikasi: "SNI", berat: "860 gram", material: "ABS Shell", deskripsi: "Sentuhan warna earth-tone dengan aksen bintang klasik, memberi kesan hangat dan bersahaja khas motor tua namun tetap modern.", image: "https://images.pexels.com/photos/33238473/pexels-photo-33238473.jpeg?auto=compress&cs=tinysrgb&w=1200", gallery: [], dibuat: "2024-01-20" },
    { id: "prd-007", nama: "Aero Terra Adventure", kategori_id: "cat-adventure", tipe: "Modular", harga: 3200000, stok: 7, status: "Tersedia", unggulan: 1, badge: "New", ukuran: ["M", "L", "XL"], sertifikasi: "SNI, DOT, ECE 22.06", berat: "1600 gram", material: "Polycarbonate Composite", deskripsi: "Helm modular dengan sun-peak besar dan chin-guard agresif, dirancang untuk perjalanan jauh lintas medan dengan kenyamanan maksimal.", image: "https://images.pexels.com/photos/28104636/pexels-photo-28104636.jpeg?auto=compress&cs=tinysrgb&w=1200", gallery: [], dibuat: "2024-01-22" },
    { id: "prd-008", nama: "Aero Sky Explorer", kategori_id: "cat-adventure", tipe: "Modular", harga: 2950000, stok: 0, status: "Habis", unggulan: 0, badge: "", ukuran: ["M", "L"], sertifikasi: "SNI, DOT", berat: "1550 gram", material: "Polycarbonate", deskripsi: "Helm touring serbaguna dengan visor lebar untuk visibilitas maksimal dan sistem ventilasi yang menjaga kepala tetap sejuk sepanjang perjalanan.", image: "https://images.pexels.com/photos/30547327/pexels-photo-30547327.jpeg?auto=compress&cs=tinysrgb&w=1200", gallery: [], dibuat: "2024-01-25" },
    { id: "prd-009", nama: "Aero Racing Gloves", kategori_id: "cat-aksesoris", tipe: "Aksesoris", harga: 385000, stok: 25, status: "Tersedia", unggulan: 0, badge: "", ukuran: ["S", "M", "L", "XL"], sertifikasi: "-", berat: "150 gram", material: "Kulit Asli & Kevlar", deskripsi: "Sarung tangan riding dengan pelindung buku jari dan bahan kulit asli yang lentur, memberikan grip maksimal dan perlindungan ekstra saat berkendara.", image: "https://images.pexels.com/photos/4846400/pexels-photo-4846400.jpeg?auto=compress&cs=tinysrgb&w=1200", gallery: [], dibuat: "2024-01-27" },
  ];

  const faqs = [
    { id: "faq-001", pertanyaan: "Bagaimana cara menentukan ukuran helm yang pas?", jawaban: "Ukur lingkar kepala Anda (dari atas alis melingkar ke belakang kepala) dalam cm, lalu cocokkan dengan tabel ukuran: S (54-55cm), M (56-57cm), L (58-59cm), XL (60-61cm). Jika ragu, pilih ukuran yang sedikit lebih besar.", kategori: "Produk" },
    { id: "faq-002", pertanyaan: "Apakah semua helm sudah SNI?", jawaban: "Ya, seluruh produk Aero Helmets telah lolos uji SNI. Sebagian produk racing dan touring bahkan telah mengantongi sertifikasi tambahan DOT (Amerika) dan ECE 22.06 (Eropa) untuk standar keamanan internasional.", kategori: "Keamanan" },
    { id: "faq-003", pertanyaan: "Berapa lama garansi produk?", jawaban: "Setiap pembelian helm baru mendapat garansi resmi 1 tahun untuk cacat produksi pada shell dan mekanisme visor/buckle, tidak termasuk kerusakan akibat benturan atau pemakaian tidak wajar.", kategori: "Garansi" },
    { id: "faq-004", pertanyaan: "Apakah bisa COD atau cicilan?", jawaban: "Kami melayani COD untuk area tertentu dan pembayaran cicilan melalui beberapa mitra e-commerce. Silakan hubungi admin via WhatsApp untuk info ketersediaan metode pembayaran di kota Anda.", kategori: "Pembayaran" },
    { id: "faq-005", pertanyaan: "Berapa lama estimasi pengiriman?", jawaban: "Pesanan diproses 1x24 jam setelah pembayaran dikonfirmasi. Estimasi pengiriman 2-5 hari kerja untuk area Jawa, dan 4-10 hari kerja untuk luar Jawa, tergantung ekspedisi yang dipilih.", kategori: "Pengiriman" },
  ];

  const orders = [
    { id: "ord-1001", kode_pesanan: "AH-1001", nama: "Bagas Prakoso", telp: "081234567890", alamat: "Jl. Diponegoro No. 22, Bandung", catatan: "Warna sesuai foto ya", items: [{ produkId: "prd-001", nama: "Aero Carbon RS-1", harga: 4500000, ukuran: "L", qty: 1 }], total: 4500000, status: "Selesai", tanggal: "2024-02-01T09:30:00" },
    { id: "ord-1002", kode_pesanan: "AH-1002", nama: "Citra Dewanti", telp: "081298765432", alamat: "Jl. Sudirman No. 5, Surabaya", catatan: "", items: [{ produkId: "prd-003", nama: "Aero Urban Lite", harga: 2100000, ukuran: "M", qty: 1 }, { produkId: "prd-009", nama: "Aero Racing Gloves", harga: 385000, ukuran: "M", qty: 1 }], total: 2485000, status: "Diproses", tanggal: "2024-02-03T14:15:00" },
    { id: "ord-1003", kode_pesanan: "AH-1003", nama: "Doni Saputra", telp: "081312345678", alamat: "Jl. Kenanga No. 8, Yogyakarta", catatan: "Diambil langsung di toko", items: [{ produkId: "prd-007", nama: "Aero Terra Adventure", harga: 3200000, ukuran: "XL", qty: 1 }], total: 3200000, status: "Menunggu", tanggal: "2024-02-05T10:00:00" },
  ];

  const settings = {
    namaToko: "Aero Helmets",
    tagline: "Keamanan Tanpa Kompromi",
    deskripsi: "Merek helm UMKM premium yang berfokus pada inovasi, keamanan, dan gaya hidup pengendara modern di Indonesia.",
    tentangKami: "Aero Helmets lahir dari kecintaan pada dunia berkendara dan tekad untuk menghadirkan perlindungan kepala terbaik tanpa mengorbankan gaya. Sejak awal berdiri, kami berkomitmen pada rekayasa aerodinamika tingkat tinggi, material berkualitas, dan proses produksi yang ketat agar setiap helm lolos standar keamanan SNI, DOT, maupun ECE. Kami adalah UMKM lokal yang bermimpi besar: menjadikan setiap pengendara motor Indonesia terlindungi dan tampil percaya diri di jalan.",
    tentangImage: "https://images.pexels.com/photos/19297045/pexels-photo-19297045.jpeg?auto=compress&cs=tinysrgb&w=1200",
    heroImage: "https://images.pexels.com/photos/19297045/pexels-photo-19297045.jpeg?auto=compress&cs=tinysrgb&w=1200",
    heroTitle: "Keamanan Tanpa Kompromi.",
    heroSubtitle: "Rekayasa aerodinamika tingkat tinggi bertemu estetika presisi — dibuat untuk pengendara yang tak mau berkompromi.",
    whatsapp: "6281234567890",
    email: "halo@aerohelmets.id",
    alamat: "Jl. Industri Kreatif No. 10, Bandung, Jawa Barat",
    jamOperasional: "Senin - Sabtu, 09.00 - 18.00 WIB",
    instagram: "@aerohelmets.id",
    facebook: "Aero Helmets Indonesia",
  };

  const slugify = (s) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  const stmts = [];
  for (const cat of categories) {
    stmts.push({
      sql: "INSERT INTO categories (id, nama, icon, deskripsi, image) VALUES (?,?,?,?,?)",
      args: [cat.id, cat.nama, cat.icon, cat.deskripsi, cat.image],
    });
  }
  for (const p of products) {
    stmts.push({
      sql: `INSERT INTO products (id, slug, nama, kategori_id, tipe, harga, stok, status, unggulan, badge, ukuran, sertifikasi, berat, material, deskripsi, image, gallery, dibuat)
            VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
      args: [p.id, slugify(p.nama), p.nama, p.kategori_id, p.tipe, p.harga, p.stok, p.status, p.unggulan, p.badge, JSON.stringify(p.ukuran), p.sertifikasi, p.berat, p.material, p.deskripsi, p.image, JSON.stringify(p.gallery), p.dibuat],
    });
  }
  for (const f of faqs) {
    stmts.push({
      sql: "INSERT INTO faqs (id, pertanyaan, jawaban, kategori) VALUES (?,?,?,?)",
      args: [f.id, f.pertanyaan, f.jawaban, f.kategori],
    });
  }
  for (const o of orders) {
    stmts.push({
      sql: "INSERT INTO orders (id, kode_pesanan, nama, telp, alamat, catatan, items, total, status, tanggal) VALUES (?,?,?,?,?,?,?,?,?,?)",
      args: [o.id, o.kode_pesanan, o.nama, o.telp, o.alamat, o.catatan, JSON.stringify(o.items), o.total, o.status, o.tanggal],
    });
  }
  stmts.push({
    sql: "INSERT INTO settings (id, data) VALUES (1, ?)",
    args: [JSON.stringify(settings)],
  });

  await c.batch(stmts);
}
