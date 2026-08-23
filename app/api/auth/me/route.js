import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";
import { verifySessionToken, SESSION_COOKIE } from "@/lib/auth";

export async function GET() {
  const token = cookies().get(SESSION_COOKIE)?.value;
  const payload = token ? await verifySessionToken(token) : null;
  if (!payload) return NextResponse.json({ user: null }, { status: 200 });
  return NextResponse.json({ user: { username: payload.username } });
}

export async function PUT(req) {
  const token = cookies().get(SESSION_COOKIE)?.value;
  const payload = token ? await verifySessionToken(token) : null;
  if (!payload) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { username, password, currentPassword } = await req.json();
  const client = await db();
  const { rows } = await client.execute("SELECT * FROM admin WHERE id = 1");
  const admin = rows[0];

  if (!bcrypt.compareSync(currentPassword || "", admin.password_hash)) {
    return NextResponse.json({ error: "Kata sandi saat ini salah." }, { status: 400 });
  }

  const newHash = password ? bcrypt.hashSync(password, 10) : admin.password_hash;
  await client.execute({
    sql: "UPDATE admin SET username = ?, password_hash = ? WHERE id = 1",
    args: [username || admin.username, newHash],
  });
  return NextResponse.json({ ok: true });
}
