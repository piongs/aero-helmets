import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { uid } from "@/lib/utils";

export async function GET() {
  const client = await db();
  const { rows } = await client.execute("SELECT * FROM faqs");
  return NextResponse.json(rows);
}

export async function POST(req) {
  const body = await req.json();
  const client = await db();
  const id = uid("faq");
  await client.execute({
    sql: "INSERT INTO faqs (id, pertanyaan, jawaban, kategori) VALUES (?,?,?,?)",
    args: [id, body.pertanyaan, body.jawaban, body.kategori || "Umum"],
  });
  return NextResponse.json({ id, ...body });
}
