import { db } from "@/lib/db";
import { rowToProduct } from "@/lib/utils";

export async function getSettings() {
  const client = await db();
  const { rows } = await client.execute("SELECT data FROM settings WHERE id = 1");
  return rows.length ? JSON.parse(rows[0].data) : {};
}

export async function getCategories() {
  const client = await db();
  const { rows } = await client.execute("SELECT * FROM categories");
  return rows;
}

export async function getCategory(id) {
  const client = await db();
  const { rows } = await client.execute({ sql: "SELECT * FROM categories WHERE id = ?", args: [id] });
  return rows[0] || null;
}

export async function getProducts({ q, kategori, unggulan, sort } = {}) {
  let sql = "SELECT * FROM products WHERE 1=1";
  const args = [];
  if (q) {
    sql += " AND LOWER(nama) LIKE ?";
    args.push(`%${q.toLowerCase()}%`);
  }
  if (kategori) {
    sql += " AND kategori_id = ?";
    args.push(kategori);
  }
  if (unggulan) sql += " AND unggulan = 1";
  if (sort === "harga-asc") sql += " ORDER BY harga ASC";
  else if (sort === "harga-desc") sql += " ORDER BY harga DESC";
  else if (sort === "terbaru") sql += " ORDER BY dibuat DESC";
  else sql += " ORDER BY rowid ASC";

  const client = await db();
  const { rows } = await client.execute({ sql, args });
  return rows.map(rowToProduct);
}

export async function getProductBySlug(slug) {
  const client = await db();
  const { rows } = await client.execute({
    sql: "SELECT * FROM products WHERE slug = ? OR id = ?",
    args: [slug, slug],
  });
  return rows.length ? rowToProduct(rows[0]) : null;
}

export async function getRelatedProducts(kategoriId, excludeId, limit = 4) {
  const client = await db();
  const { rows } = await client.execute({
    sql: "SELECT * FROM products WHERE kategori_id = ? AND id != ? LIMIT ?",
    args: [kategoriId, excludeId, limit],
  });
  return rows.map(rowToProduct);
}

export async function getFaqs() {
  const client = await db();
  const { rows } = await client.execute("SELECT * FROM faqs");
  return rows;
}
