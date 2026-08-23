import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { rowToProduct } from "@/lib/utils";

export async function GET(req, { params }) {
  const client = await db();
  const { rows } = await client.execute({
    sql: "SELECT * FROM products WHERE id = ? OR slug = ?",
    args: [params.id, params.id],
  });
  if (!rows.length) return NextResponse.json({ error: "Produk tidak ditemukan" }, { status: 404 });
  return NextResponse.json(rowToProduct(rows[0]));
}

export async function PUT(req, { params }) {
  const body = await req.json();
  const client = await db();
  await client.execute({
    sql: `UPDATE products SET nama=?, kategori_id=?, tipe=?, harga=?, stok=?, status=?, unggulan=?, badge=?, ukuran=?, sertifikasi=?, berat=?, material=?, deskripsi=?, image=?, gallery=? WHERE id=?`,
    args: [
      body.nama, body.kategoriId, body.tipe, body.harga || 0, body.stok || 0,
      body.status || "Tersedia", body.unggulan ? 1 : 0, body.badge || "",
      JSON.stringify(body.ukuran || []), body.sertifikasi || "", body.berat || "",
      body.material || "", body.deskripsi || "", body.image || "",
      JSON.stringify(body.gallery || []), params.id,
    ],
  });
  return NextResponse.json({ ok: true });
}

export async function DELETE(req, { params }) {
  const client = await db();
  await client.execute({ sql: "DELETE FROM products WHERE id=?", args: [params.id] });
  return NextResponse.json({ ok: true });
}
