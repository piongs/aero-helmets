import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function PUT(req, { params }) {
  const body = await req.json();
  const client = await db();
  await client.execute({
    sql: "UPDATE messages SET dibaca=? WHERE id=?",
    args: [body.dibaca ? 1 : 0, params.id],
  });
  return NextResponse.json({ ok: true });
}

export async function DELETE(req, { params }) {
  const client = await db();
  await client.execute({ sql: "DELETE FROM messages WHERE id=?", args: [params.id] });
  return NextResponse.json({ ok: true });
}
