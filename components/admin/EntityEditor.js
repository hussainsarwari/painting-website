"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Collapse, Form, Input, InputNumber, Modal, Select, Switch, message } from "antd";
import ImageField from "@/components/admin/fields/ImageField";

const { TextArea } = Input;

const ICON_OPTIONS = [
  "handyman",
  "carpentry",
  "drywall",
  "painting",
  "plumbing",
  "exteriors",
  "renovation",
  "tile",
].map((value) => ({ value, label: value }));

const SCHEMAS = {
  services: {
    title: "Services",
    help: "Add, edit, or delete services. Changes appear on the website, search, quote form, and Services menu after you save.",
    blank: {
      id: "",
      name: "",
      slug: "",
      icon: "handyman",
      description: "",
      longDescription: "",
      image_url: "",
      is_active: true,
      sort_order: 1,
      audiences: "homeowner, property",
      keywords: "",
      tasks: "",
      highlights: "",
    },
    fields: "service",
    addLabel: "Add service",
    itemLabel: (item, index) => item?.name || `New service ${index + 1}`,
  },
  projects: {
    title: "Projects & gallery",
    help: "Featured projects show in the home gallery and projects page.",
    blank: {
      id: "",
      title: "",
      slug: "",
      description: "",
      project_type: "",
      location: "Toronto",
      cover_image_url: "",
      is_featured: true,
      is_published: true,
      completed_at: "",
    },
    fields: "project",
    addLabel: "Add project",
    itemLabel: (item, index) => item?.title || `New project ${index + 1}`,
  },
  testimonials: {
    title: "Customer reviews",
    help: "Published featured reviews show on the home page.",
    blank: {
      id: "",
      customer_name: "",
      review: "",
      rating: 5,
      project_type: "",
      location: "Toronto",
      is_featured: true,
      is_published: true,
    },
    fields: "testimonial",
    addLabel: "Add review",
    itemLabel: (item, index) => item?.customer_name || `New review ${index + 1}`,
  },
  faqs: {
    title: "FAQ questions",
    help: "These power the FAQ page and the FAQ section on the home page.",
    blank: {
      id: "",
      question: "",
      answer: "",
      category: "General",
      sort_order: 1,
      is_published: true,
    },
    fields: "faq",
    addLabel: "Add question",
    itemLabel: (item, index) => item?.question || `New question ${index + 1}`,
  },
  "before-after": {
    title: "Before & after",
    help: "Photo pairs for the before/after section on the home page and projects page.",
    blank: {
      id: "",
      title: "",
      description: "",
      beforeSrc: "",
      afterSrc: "",
      beforeAlt: "Before",
      afterAlt: "After",
    },
    fields: "beforeAfter",
    addLabel: "Add photo pair",
    itemLabel: (item, index) => item?.title || `New pair ${index + 1}`,
  },
  "service-areas": {
    title: "Service areas",
    help: "Region cards on the Service areas page and Areas dropdown in the header.",
    blank: {
      id: "",
      name: "",
      slug: "",
      province: "Ontario",
      description: "",
      is_active: true,
      sort_order: 1,
    },
    fields: "area",
    addLabel: "Add area",
    itemLabel: (item, index) => item?.name || `New area ${index + 1}`,
  },
  navigation: {
    title: "Main menu",
    help: "Top-level header links only. The Services dropdown is filled automatically from the Services list. The Areas dropdown is filled from Service areas.",
    blank: { href: "/", label: "" },
    fields: "nav",
    addLabel: "Add menu link",
    itemLabel: (item, index) => item?.label || `New link ${index + 1}`,
  },
};

function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function toLines(value) {
  if (Array.isArray(value)) return value.join("\n");
  return value || "";
}

function toCsv(value) {
  if (Array.isArray(value)) return value.join(", ");
  return value || "";
}

function fromLines(value) {
  if (Array.isArray(value)) return value;
  return String(value || "")
    .split("\n")
    .map((t) => t.trim())
    .filter(Boolean);
}

function fromCsv(value) {
  if (Array.isArray(value)) return value;
  return String(value || "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
}

function ItemFields({ type, field, form }) {
  if (type === "service") {
    return (
      <>
        <Form.Item name={[field.name, "id"]} hidden>
          <Input />
        </Form.Item>
        <Form.Item name={[field.name, "name"]} label="Service name" rules={[{ required: true, message: "Name is required" }]}>
          <Input
            placeholder="Painting"
            onChange={(event) => {
              const name = event.target.value;
              const slugPath = ["items", field.name, "slug"];
              const currentSlug = form.getFieldValue(slugPath);
              if (!currentSlug || currentSlug === slugify(form.getFieldValue(["items", field.name, "name"]))) {
                form.setFieldValue(slugPath, slugify(name));
              }
            }}
          />
        </Form.Item>
        <Form.Item
          name={[field.name, "slug"]}
          label="URL slug"
          rules={[{ required: true, message: "Slug is required" }]}
          extra="Used in /services/your-slug"
        >
          <Input placeholder="painting" />
        </Form.Item>
        <Form.Item name={[field.name, "description"]} label="Short description">
          <TextArea rows={2} />
        </Form.Item>
        <Form.Item name={[field.name, "longDescription"]} label="Long description (service page)">
          <TextArea rows={4} />
        </Form.Item>
        <Form.Item name={[field.name, "image_url"]} label="Image">
          <ImageField />
        </Form.Item>
        <div className="grid gap-4 md:grid-cols-2">
          <Form.Item name={[field.name, "icon"]} label="Icon">
            <Select options={ICON_OPTIONS} />
          </Form.Item>
          <Form.Item name={[field.name, "sort_order"]} label="Sort order">
            <InputNumber className="w-full" min={1} />
          </Form.Item>
        </div>
        <Form.Item name={[field.name, "is_active"]} label="Show on website" valuePropName="checked">
          <Switch />
        </Form.Item>
        <Form.Item
          name={[field.name, "audiences"]}
          label="Audiences (comma-separated)"
          extra="Use homeowner and/or property"
        >
          <Input placeholder="homeowner, property" />
        </Form.Item>
        <Form.Item name={[field.name, "tasks"]} label="Example tasks (one per line)">
          <TextArea rows={3} placeholder={"Interior painting\nCabinet painting"} />
        </Form.Item>
        <Form.Item name={[field.name, "highlights"]} label="Highlights (one per line)">
          <TextArea rows={3} />
        </Form.Item>
        <Form.Item name={[field.name, "keywords"]} label="Search keywords (comma-separated)">
          <Input placeholder="paint, walls, trim" />
        </Form.Item>
      </>
    );
  }

  if (type === "project") {
    return (
      <>
        <Form.Item name={[field.name, "id"]} hidden>
          <Input />
        </Form.Item>
        <Form.Item name={[field.name, "title"]} label="Project title" rules={[{ required: true }]}>
          <Input
            onChange={(event) => {
              const title = event.target.value;
              const slugPath = ["items", field.name, "slug"];
              const currentSlug = form.getFieldValue(slugPath);
              if (!currentSlug) form.setFieldValue(slugPath, slugify(title));
            }}
          />
        </Form.Item>
        <Form.Item name={[field.name, "slug"]} label="URL slug" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name={[field.name, "description"]} label="Description">
          <TextArea rows={3} />
        </Form.Item>
        <Form.Item name={[field.name, "project_type"]} label="Type">
          <Input />
        </Form.Item>
        <Form.Item name={[field.name, "location"]} label="Location">
          <Input />
        </Form.Item>
        <Form.Item name={[field.name, "cover_image_url"]} label="Cover photo">
          <ImageField />
        </Form.Item>
        <Form.Item name={[field.name, "is_featured"]} label="Show in home gallery" valuePropName="checked">
          <Switch />
        </Form.Item>
        <Form.Item name={[field.name, "is_published"]} label="Published" valuePropName="checked">
          <Switch />
        </Form.Item>
      </>
    );
  }

  if (type === "testimonial") {
    return (
      <>
        <Form.Item name={[field.name, "id"]} hidden>
          <Input />
        </Form.Item>
        <Form.Item name={[field.name, "customer_name"]} label="Customer name" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name={[field.name, "review"]} label="Review" rules={[{ required: true }]}>
          <TextArea rows={4} />
        </Form.Item>
        <Form.Item name={[field.name, "project_type"]} label="Project type">
          <Input />
        </Form.Item>
        <Form.Item name={[field.name, "location"]} label="Location">
          <Input />
        </Form.Item>
        <Form.Item name={[field.name, "is_featured"]} label="Featured on home" valuePropName="checked">
          <Switch />
        </Form.Item>
        <Form.Item name={[field.name, "is_published"]} label="Published" valuePropName="checked">
          <Switch />
        </Form.Item>
      </>
    );
  }

  if (type === "faq") {
    return (
      <>
        <Form.Item name={[field.name, "id"]} hidden>
          <Input />
        </Form.Item>
        <Form.Item name={[field.name, "question"]} label="Question" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name={[field.name, "answer"]} label="Answer" rules={[{ required: true }]}>
          <TextArea rows={4} />
        </Form.Item>
        <Form.Item name={[field.name, "category"]} label="Category">
          <Input />
        </Form.Item>
        <Form.Item name={[field.name, "sort_order"]} label="Sort order">
          <InputNumber className="w-full" />
        </Form.Item>
        <Form.Item name={[field.name, "is_published"]} label="Published" valuePropName="checked">
          <Switch />
        </Form.Item>
      </>
    );
  }

  if (type === "beforeAfter") {
    return (
      <>
        <Form.Item name={[field.name, "id"]} hidden>
          <Input />
        </Form.Item>
        <Form.Item name={[field.name, "title"]} label="Title" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name={[field.name, "description"]} label="Description">
          <TextArea rows={2} />
        </Form.Item>
        <Form.Item name={[field.name, "beforeSrc"]} label="Before photo" rules={[{ required: true }]}>
          <ImageField />
        </Form.Item>
        <Form.Item name={[field.name, "afterSrc"]} label="After photo" rules={[{ required: true }]}>
          <ImageField />
        </Form.Item>
      </>
    );
  }

  if (type === "area") {
    return (
      <>
        <Form.Item name={[field.name, "id"]} hidden>
          <Input />
        </Form.Item>
        <Form.Item name={[field.name, "name"]} label="Area name" rules={[{ required: true }]}>
          <Input
            placeholder="Downtown Toronto"
            onChange={(event) => {
              const name = event.target.value;
              const slugPath = ["items", field.name, "slug"];
              const currentSlug = form.getFieldValue(slugPath);
              if (!currentSlug) form.setFieldValue(slugPath, slugify(name));
            }}
          />
        </Form.Item>
        <Form.Item name={[field.name, "slug"]} label="URL slug" rules={[{ required: true }]}>
          <Input placeholder="downtown-toronto" />
        </Form.Item>
        <Form.Item name={[field.name, "province"]} label="Province">
          <Input />
        </Form.Item>
        <Form.Item name={[field.name, "description"]} label="Description">
          <TextArea rows={3} />
        </Form.Item>
        <Form.Item name={[field.name, "sort_order"]} label="Sort order">
          <InputNumber className="w-full" min={1} />
        </Form.Item>
        <Form.Item name={[field.name, "is_active"]} label="Show on website" valuePropName="checked">
          <Switch />
        </Form.Item>
      </>
    );
  }

  if (type === "nav") {
    return (
      <>
        <Form.Item name={[field.name, "label"]} label="Menu label" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name={[field.name, "href"]} label="Link" rules={[{ required: true }]}>
          <Input placeholder="/services" />
        </Form.Item>
      </>
    );
  }

  return null;
}

function contentKeyFor(entity) {
  if (entity === "before-after") return "entities:beforeAfter";
  if (entity === "service-areas") return "entities:serviceAreas";
  if (entity === "faqs") return "entities:faqs";
  return `entities:${entity}`;
}

export default function EntityEditor({ entity, initialItems, dbConfigured }) {
  const schema = SCHEMAS[entity];
  const router = useRouter();
  const [form] = Form.useForm();
  const [saving, setSaving] = useState(false);
  const [openKeys, setOpenKeys] = useState([]);
  const key = contentKeyFor(entity);
  const watchedItems = Form.useWatch("items", form);

  const prepared = useMemo(
    () =>
      (initialItems || []).map((item) => ({
        ...item,
        tasks: toLines(item.tasks),
        highlights: toLines(item.highlights),
        keywords: toCsv(item.keywords),
        audiences: toCsv(item.audiences),
      })),
    [initialItems]
  );

  if (!schema) {
    return <p className="text-navy">Unknown list type.</p>;
  }

  async function save() {
    try {
      const values = await form.validateFields();
      let items = values.items || [];
      const priorById = Object.fromEntries(
        (initialItems || []).filter((item) => item?.id != null).map((item) => [String(item.id), item])
      );

      items = items.map((item, index) => {
        const prior = item.id != null ? priorById[String(item.id)] : null;
        const next = { ...(prior || {}), ...item };
        if (!next.id) next.id = String(Date.now() + index);
        if (entity === "services") {
          next.tasks = fromLines(next.tasks);
          next.highlights = fromLines(next.highlights);
          next.keywords = fromCsv(next.keywords);
          next.audiences = fromCsv(next.audiences);
          if (!next.slug && next.name) next.slug = slugify(next.name);
        }
        if (entity === "service-areas") {
          if (!next.slug && next.name) next.slug = slugify(next.name);
          next.sort_order = Number(next.sort_order) || index + 1;
        }
        if (entity === "projects" && !next.slug && next.title) {
          next.slug = slugify(next.title);
        }
        return next;
      });

      if (entity === "services") {
        const slugs = items.map((item) => item.slug).filter(Boolean);
        if (new Set(slugs).size !== slugs.length) {
          throw new Error("Each service needs a unique URL slug.");
        }
      }

      setSaving(true);
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key, payload: { items }, keepHistory: true }),
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "Save failed");
      message.success("Saved — live on the website");
      router.refresh();
    } catch (error) {
      if (error?.errorFields) {
        message.error("Please fix the highlighted fields");
        return;
      }
      message.error(error.message || "Save failed");
    } finally {
      setSaving(false);
    }
  }

  function confirmRemove(remove, fieldName, label) {
    Modal.confirm({
      title: "Delete this item?",
      content: label ? `“${label}” will be removed after you save.` : "This item will be removed after you save.",
      okText: "Delete",
      okButtonProps: { danger: true },
      cancelText: "Cancel",
      onOk: () => remove(fieldName),
    });
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-rust">Lists & media</p>
          <h1 className="mt-1 font-display text-4xl">{schema.title}</h1>
          <p className="mt-2 max-w-2xl text-sm text-navy/60">{schema.help}</p>
        </div>
        <Button type="primary" loading={saving} onClick={save} className="!bg-rust !border-rust" size="large">
          Save changes
        </Button>
      </div>

      {!dbConfigured ? (
        <p className="mb-6 rounded-xl border border-rust/30 bg-rust/5 px-4 py-3 text-sm">
          Connect MySQL to save changes permanently.
        </p>
      ) : null}

      <Form form={form} layout="vertical" initialValues={{ items: prepared }} className="mt-2">
        <Form.List name="items">
          {(fields, { add, remove }) => (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-navy/55">{fields.length} item{fields.length === 1 ? "" : "s"}</p>
                <Button
                  type="default"
                  onClick={() => {
                    const id = String(Date.now());
                    add({
                      ...schema.blank,
                      id,
                      sort_order: fields.length + 1,
                    });
                    setOpenKeys((keys) => [...keys, id]);
                    message.info("New item added — fill the fields, then Save changes");
                  }}
                >
                  {schema.addLabel || "Add item"}
                </Button>
              </div>

              <Collapse
                activeKey={openKeys}
                onChange={(keys) => setOpenKeys(Array.isArray(keys) ? keys : [keys])}
                items={fields.map((field, index) => {
                  const row =
                    (Array.isArray(watchedItems) && watchedItems[field.name]) ||
                    form.getFieldValue(["items", field.name]) ||
                    prepared[index] ||
                    {};
                  const label = schema.itemLabel(row, index);
                  const panelKey = String(row.id || field.key);
                  return {
                    key: panelKey,
                    label: (
                      <span className="font-medium text-navy">
                        {label}
                        {row.is_active === false || row.is_published === false ? (
                          <span className="ml-2 text-xs font-normal text-navy/45">(hidden)</span>
                        ) : null}
                      </span>
                    ),
                    children: (
                      <div>
                        <ItemFields type={schema.fields} field={field} form={form} />
                        <Button
                          danger
                          type="link"
                          className="!px-0"
                          onClick={() => confirmRemove(remove, field.name, label)}
                        >
                          Delete
                        </Button>
                      </div>
                    ),
                  };
                })}
              />

              <Button
                type="dashed"
                block
                onClick={() => {
                  const id = String(Date.now());
                  add({
                    ...schema.blank,
                    id,
                    sort_order: fields.length + 1,
                  });
                  setOpenKeys((keys) => [...keys, id]);
                }}
              >
                {schema.addLabel || "Add item"}
              </Button>
            </div>
          )}
        </Form.List>

        <div className="sticky bottom-4 z-10 mt-8 flex flex-wrap gap-3 rounded-2xl border border-navy/10 bg-white/95 p-4 shadow-[0_12px_40px_-24px_rgba(12,35,64,0.45)] backdrop-blur">
          <Button type="primary" loading={saving} onClick={save} className="!bg-rust !border-rust" size="large">
            Save changes
          </Button>
          <p className="self-center text-sm text-navy/55">Add, edit, or delete items, then save to publish.</p>
        </div>
      </Form>
    </div>
  );
}
