import { notFound } from "next/navigation";
import { requireAdminPage } from "@/lib/auth/require-admin";
import EntityEditor from "@/components/admin/EntityEditor";
import { getEntity } from "@/lib/cms/catalog";
import { isDatabaseConfigured } from "@/lib/db";

const MAP = {
  services: "entities:services",
  projects: "entities:projects",
  testimonials: "entities:testimonials",
  faqs: "entities:faqs",
  "before-after": "entities:beforeAfter",
  "service-areas": "entities:serviceAreas",
  navigation: "entities:navigation",
};

export default async function AdminCatalogPage({ params }) {
  await requireAdminPage();
  const { entity } = await params;
  const key = MAP[entity];
  if (!key) notFound();

  const data = await getEntity(key);

  return (
    <EntityEditor
      entity={entity}
      initialItems={data.items || []}
      dbConfigured={isDatabaseConfigured()}
    />
  );
}
