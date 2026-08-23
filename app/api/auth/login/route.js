import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";
import { createSessionToken, SESSION_COOKIE } from "@/lib/auth";

export async function POST(req) {
  const { username, password } = await req.json();
  const client = await db();
  const { rows } = await client.execute("SELECT * FROM admin WHERE id = 1");
  const admin = rows[0];

  if (!admin || admin.username !== username || !bcrypt.compareSync(password || "", admin.password_hash)) {
    return NextResponse.json({ error: "Username atau kata sandi salah." }, { status: 401 });
  }

  const token = await createSessionToken(username);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}
