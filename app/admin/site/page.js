import { requireAdminPage } from "@/lib/auth/require-admin";
import SiteSettingsForm from "@/components/admin/SiteSettingsForm";
import { getContent } from "@/lib/cms/content";
import { isDatabaseConfigured } from "@/lib/db";

export default async function AdminSitePage() {
  await requireAdminPage();
  const site = await getContent("site");

  return <SiteSettingsForm initial={site} dbConfigured={isDatabaseConfigured()} />;
}
