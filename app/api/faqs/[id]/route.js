import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function PUT(req, { params }) {
  const body = await req.json();
  const client = await db();
  await client.execute({
    sql: "UPDATE faqs SET pertanyaan=?, jawaban=?, kategori=? WHERE id=?",
    args: [body.pertanyaan, body.jawaban, body.kategori, params.id],
  });
  return NextResponse.json({ ok: true });
}

export async function DELETE(req, { params }) {
  const client = await db();
  await client.execute({ sql: "DELETE FROM faqs WHERE id=?", args: [params.id] });
  return NextResponse.json({ ok: true });
}
