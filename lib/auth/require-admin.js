import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getCookieName, verifySessionToken } from "@/lib/auth/session";

export async function getAdminSession() {
  const store = await cookies();
  const token = store.get(getCookieName())?.value;
  return verifySessionToken(token);
}

export async function requireAdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }
  return session;
}

export async function requireAdminApi() {
  const session = await getAdminSession();
  if (!session) {
    return Response.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  return null;
}
