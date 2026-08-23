import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { uid } from "@/lib/utils";

export async function GET() {
  const client = await db();
  const { rows } = await client.execute("SELECT * FROM categories");
  return NextResponse.json(rows);
}

export async function POST(req) {
  const body = await req.json();
  const client = await db();
  const id = uid("cat");
  await client.execute({
    sql: "INSERT INTO categories (id, nama, icon, deskripsi, image) VALUES (?,?,?,?,?)",
    args: [id, body.nama, body.icon || "shield", body.deskripsi || "", body.image || ""],
  });
  return NextResponse.json({ id, ...body });
}
