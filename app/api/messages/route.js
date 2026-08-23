import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { uid } from "@/lib/utils";

export async function GET() {
  const client = await db();
  const { rows } = await client.execute("SELECT * FROM messages ORDER BY dibuat DESC");
  return NextResponse.json(rows);
}

export async function POST(req) {
  const body = await req.json();
  if (!body.nama || !body.pesan) {
    return NextResponse.json({ error: "Nama dan pesan wajib diisi." }, { status: 400 });
  }
  const client = await db();
  const id = uid("msg");
  await client.execute({
    sql: "INSERT INTO messages (id, nama, email, telp, pesan, dibuat, dibaca) VALUES (?,?,?,?,?,?,0)",
    args: [id, body.nama, body.email || "", body.telp || "", body.pesan, new Date().toISOString()],
  });
  return NextResponse.json({ ok: true, id });
}
