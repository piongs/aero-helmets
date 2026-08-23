import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function PUT(req, { params }) {
  const body = await req.json();
  const client = await db();
  await client.execute({
    sql: "UPDATE categories SET nama=?, icon=?, deskripsi=?, image=? WHERE id=?",
    args: [body.nama, body.icon, body.deskripsi, body.image, params.id],
  });
  return NextResponse.json({ ok: true });
}

export async function DELETE(req, { params }) {
  const client = await db();
  const inUse = await client.execute({
    sql: "SELECT COUNT(*) as n FROM products WHERE kategori_id = ?",
    args: [params.id],
  });
  if (Number(inUse.rows[0].n) > 0) {
    return NextResponse.json(
      { error: "Kategori masih dipakai oleh produk. Pindahkan produk terlebih dahulu." },
      { status: 400 }
    );
  }
  await client.execute({ sql: "DELETE FROM categories WHERE id=?", args: [params.id] });
  return NextResponse.json({ ok: true });
}
