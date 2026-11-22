import { revalidatePath } from "next/cache";
import { requireAdminApi } from "@/lib/auth/require-admin";
import { CMS_KEYS, isWritableContentKey } from "@/lib/cms/defaults";
import { getAllContent, getContent, setContent } from "@/lib/cms/content";
import { getPageDef } from "@/lib/cms/pages";
import { isDatabaseConfigured } from "@/lib/db";

function revalidateForKey(key) {
  revalidatePath("/");
  revalidatePath("/admin");
  if (key.startsWith("page:")) {
    const slug = key.slice(5);
    const def = getPageDef(slug);
    if (def?.publicPath) revalidatePath(def.publicPath);
    revalidatePath(`/admin/pages/${slug}`);
  }
  if (key.startsWith("entities:")) {
    revalidatePath("/");
    revalidatePath("/services");
    revalidatePath("/projects");
    revalidatePath("/faq");
    revalidatePath("/service-areas");
    revalidatePath("/quote");
    revalidatePath("/homeowners");
    revalidatePath("/commercial");
    revalidatePath("/admin/catalog");
  }
  if (key === "site") revalidatePath("/admin/site");
}

export async function GET() {
  const denied = await requireAdminApi();
  if (denied) return denied;

  const content = await getAllContent();
  return Response.json({
    ok: true,
    content,
    dbConfigured: isDatabaseConfigured(),
  });
}

export async function PUT(request) {
  const denied = await requireAdminApi();
  if (denied) return denied;

  if (!isDatabaseConfigured()) {
    return Response.json(
      {
        ok: false,
        error: "Database is not configured. Set MYSQL_* in .env.local and run npm run db:setup.",
      },
      { status: 503 }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const key = body?.key;
  const payload = body?.payload;
  if (!CMS_KEYS.includes(key) || !payload || typeof payload !== "object") {
    return Response.json({ ok: false, error: "Invalid key or payload" }, { status: 400 });
  }

  if (body.keepHistory) {
    const current = await getContent(key);
    await setContent(`history:${key}`, { payload: current, savedAt: new Date().toISOString() });
  }

  const saved = await setContent(key, payload);
  if (!saved) {
    return Response.json({ ok: false, error: "Could not save content" }, { status: 503 });
  }

  revalidateForKey(key);
  return Response.json({ ok: true });
}

export async function POST(request) {
  const denied = await requireAdminApi();
  if (denied) return denied;

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  if (body.action === "restore") {
    const key = body.key;
    if (!CMS_KEYS.includes(key)) {
      return Response.json({ ok: false, error: "Invalid key" }, { status: 400 });
    }
    const history = await getContent(`history:${key}`);
    if (!history?.payload) {
      return Response.json({ ok: false, error: "No previous version found" }, { status: 404 });
    }
    await setContent(key, history.payload);
    revalidateForKey(key);
    return Response.json({ ok: true, payload: history.payload });
  }

  return Response.json({ ok: false, error: "Unknown action" }, { status: 400 });
}
