import { NextResponse } from "next/server";
import { getCookieName, sessionCookieOptions } from "@/lib/auth/session";

export async function POST() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(getCookieName(), "", { ...sessionCookieOptions(), maxAge: 0 });
  return response;
}
