import { redirect } from "next/navigation";
import { requireAdminPage } from "@/lib/auth/require-admin";

export default async function AdminContentRedirectPage() {
  await requireAdminPage();
  redirect("/admin/pages/home");
}
