import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { rowToProduct, slugify, uid } from "@/lib/utils";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q");
  const kategori = searchParams.get("kategori");
  const unggulan = searchParams.get("unggulan");
  const sort = searchParams.get("sort");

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
  if (unggulan) {
    sql += " AND unggulan = 1";
  }
  if (sort === "harga-asc") sql += " ORDER BY harga ASC";
  else if (sort === "harga-desc") sql += " ORDER BY harga DESC";
  else if (sort === "terbaru") sql += " ORDER BY dibuat DESC";
  else sql += " ORDER BY rowid ASC";

  const client = await db();
  const { rows } = await client.execute({ sql, args });
  return NextResponse.json(rows.map(rowToProduct));
}

export async function POST(req) {
  const body = await req.json();
  const client = await db();
  const id = uid("prd");
  let slug = slugify(body.nama);
  const existing = await client.execute({ sql: "SELECT id FROM products WHERE slug = ?", args: [slug] });
  if (existing.rows.length) slug = `${slug}-${id.slice(-4)}`;

  await client.execute({
    sql: `INSERT INTO products (id, slug, nama, kategori_id, tipe, harga, stok, status, unggulan, badge, ukuran, sertifikasi, berat, material, deskripsi, image, gallery, dibuat)
          VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
    args: [
      id, slug, body.nama, body.kategoriId, body.tipe, body.harga || 0, body.stok || 0,
      body.status || "Tersedia", body.unggulan ? 1 : 0, body.badge || "",
      JSON.stringify(body.ukuran || []), body.sertifikasi || "", body.berat || "",
      body.material || "", body.deskripsi || "", body.image || "",
      JSON.stringify(body.gallery || []), new Date().toISOString().slice(0, 10),
    ],
  });
  return NextResponse.json({ id, slug });
}
