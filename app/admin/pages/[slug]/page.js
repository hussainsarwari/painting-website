import { notFound } from "next/navigation";
import { requireAdminPage } from "@/lib/auth/require-admin";
import PageEditor from "@/components/admin/PageEditor";
import { getPageContent } from "@/lib/cms/content";
import { getPageDef } from "@/lib/cms/pages";
import { isDatabaseConfigured } from "@/lib/db";

export default async function AdminPageEditorPage({ params }) {
  await requireAdminPage();
  const { slug } = await params;
  const def = getPageDef(slug);
  if (!def) notFound();

  const content = await getPageContent(slug);

  return (
    <PageEditor
      slug={def.slug}
      label={def.label}
      publicPath={def.publicPath}
      sections={def.sections}
      initial={content}
      dbConfigured={isDatabaseConfigured()}
    />
  );
}
