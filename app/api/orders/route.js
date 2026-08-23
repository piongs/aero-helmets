import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { rowToOrder, uid } from "@/lib/utils";

export async function GET() {
  const client = await db();
  const { rows } = await client.execute("SELECT * FROM orders ORDER BY tanggal DESC");
  return NextResponse.json(rows.map(rowToOrder));
}

export async function POST(req) {
  const body = await req.json();
  const client = await db();

  const countRes = await client.execute("SELECT COUNT(*) as n FROM orders");
  const n = Number(countRes.rows[0].n) + 1001;
  const kode = `AH-${n}`;
  const id = uid("ord");
  const total = (body.items || []).reduce((s, it) => s + it.harga * it.qty, 0);

  await client.execute({
    sql: "INSERT INTO orders (id, kode_pesanan, nama, telp, alamat, catatan, items, total, status, tanggal) VALUES (?,?,?,?,?,?,?,?,?,?)",
    args: [
      id, kode, body.nama, body.telp, body.alamat, body.catatan || "",
      JSON.stringify(body.items || []), total, "Menunggu", new Date().toISOString(),
    ],
  });

  return NextResponse.json({ id, kodePesanan: kode, total });
}
