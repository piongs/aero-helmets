export function rupiah(n) {
  const num = Number(n) || 0;
  return "Rp " + num.toLocaleString("id-ID");
}

export function slugify(s) {
  return String(s)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function uid(prefix) {
  return `${prefix}-${Date.now().toString(36)}${Math.floor(Math.random() * 1000)}`;
}

export function orderCode(n) {
  return `AH-${1000 + n}`;
}

export function rowToProduct(row) {
  return {
    id: row.id,
    slug: row.slug,
    nama: row.nama,
    kategoriId: row.kategori_id,
    tipe: row.tipe,
    harga: row.harga,
    stok: row.stok,
    status: row.status,
    unggulan: !!row.unggulan,
    badge: row.badge || "",
    ukuran: safeJSON(row.ukuran, []),
    sertifikasi: row.sertifikasi,
    berat: row.berat,
    material: row.material,
    deskripsi: row.deskripsi,
    image: row.image,
    gallery: safeJSON(row.gallery, []),
    dibuat: row.dibuat,
  };
}

export function rowToOrder(row) {
  return {
    id: row.id,
    kodePesanan: row.kode_pesanan,
    nama: row.nama,
    telp: row.telp,
    alamat: row.alamat,
    catatan: row.catatan,
    items: safeJSON(row.items, []),
    total: row.total,
    status: row.status,
    tanggal: row.tanggal,
  };
}

export function safeJSON(str, fallback) {
  try {
    return JSON.parse(str);
  } catch {
    return fallback;
  }
}
