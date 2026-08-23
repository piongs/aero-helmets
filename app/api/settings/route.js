import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  const client = await db();
  const { rows } = await client.execute("SELECT data FROM settings WHERE id = 1");
  return NextResponse.json(rows.length ? JSON.parse(rows[0].data) : {});
}

export async function PUT(req) {
  const body = await req.json();
  const client = await db();
  const { rows } = await client.execute("SELECT data FROM settings WHERE id = 1");
  const current = rows.length ? JSON.parse(rows[0].data) : {};
  const merged = { ...current, ...body };
  await client.execute({
    sql: "UPDATE settings SET data = ? WHERE id = 1",
    args: [JSON.stringify(merged)],
  });
  return NextResponse.json(merged);
}
