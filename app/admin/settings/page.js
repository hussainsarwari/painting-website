import { redirect } from "next/navigation";
import { requireAdminPage } from "@/lib/auth/require-admin";

export default async function AdminSettingsRedirectPage() {
  await requireAdminPage();
  redirect("/admin/site");
}
