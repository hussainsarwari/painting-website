import { NextResponse } from "next/server";
import {
  createSessionToken,
  getCookieName,
  isAdminAuthConfigured,
  sessionCookieOptions,
  verifyAdminCredentials,
} from "@/lib/auth/session";

export async function POST(request) {
  if (!isAdminAuthConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        error: "Admin is not configured. Set ADMIN_EMAIL, ADMIN_PASSWORD, and SESSION_SECRET.",
      },
      { status: 500 }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const email = String(body.email || "").trim();
  const password = String(body.password || "");
  const valid = await verifyAdminCredentials(email, password);
  if (!valid) {
    return NextResponse.json({ ok: false, error: "Invalid email or password." }, { status: 401 });
  }

  const token = await createSessionToken(email.toLowerCase());
  const response = NextResponse.json({ ok: true });
  response.cookies.set(getCookieName(), token, sessionCookieOptions());
  return response;
}
