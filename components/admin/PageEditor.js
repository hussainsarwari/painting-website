"use client";

import { useState } from "react";
import Link from "next/link";
import { Button, Collapse, Form, Input, InputNumber, Switch, message } from "antd";
import ImageField from "@/components/admin/fields/ImageField";

const { TextArea } = Input;

function SectionFields({ kind, namePath = [] }) {
  const n = (...parts) => [...namePath, ...parts];

  if (kind === "hero") {
    return (
      <>
        <Form.Item name={n("backgroundImage")} label="Background image" rules={[{ required: true }]}>
          <ImageField />
        </Form.Item>
        <Form.Item name={n("overlayOpacity")} label="Overlay darkness (0.2–0.85)">
          <InputNumber min={0.2} max={0.85} step={0.01} className="w-full" />
        </Form.Item>
        <Form.Item name={n("kicker")} label="Kicker" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name={n("brand")} label="Brand line">
          <Input />
        </Form.Item>
        <Form.Item name={n("headline")} label="Headline" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name={n("subhead")} label="Supporting text">
          <TextArea rows={3} />
        </Form.Item>
        <Form.Item name={n("audiencePrompt")} label="Audience prompt">
          <Input />
        </Form.Item>
        <Form.Item name={n("searchPlaceholder")} label="Search placeholder">
          <Input />
        </Form.Item>
        <Form.Item name={n("ctaLabel")} label="Primary CTA">
          <Input />
        </Form.Item>
        <Form.Item name={n("ctaHref")} label="Primary CTA link">
          <Input />
        </Form.Item>
        <Form.Item name={n("secondaryLabel")} label="Secondary link label">
          <Input />
        </Form.Item>
        <Form.Item name={n("secondaryHref")} label="Secondary link">
          <Input />
        </Form.Item>
        <Form.List name={n("audiences")}>
          {(fields, { add, remove }) => (
            <div className="space-y-3">
              <p className="text-sm font-medium">Audience options</p>
              {fields.map((field) => (
                <div key={field.key} className="rounded-xl border border-navy/10 bg-white p-4">
                  <Form.Item name={[field.name, "id"]} label="ID" rules={[{ required: true }]}>
                    <Input />
                  </Form.Item>
                  <Form.Item name={[field.name, "label"]} label="Label" rules={[{ required: true }]}>
                    <Input />
                  </Form.Item>
                  <Form.Item name={[field.name, "hint"]} label="Hint">
                    <Input />
                  </Form.Item>
                  <Form.Item name={[field.name, "href"]} label="Link">
                    <Input />
                  </Form.Item>
                  <Button danger type="link" onClick={() => remove(field.name)}>
                    Delete option
                  </Button>
                </div>
              ))}
              <Button onClick={() => add({ id: "", label: "", hint: "", href: "" })}>
                Add audience option
              </Button>
            </div>
          )}
        </Form.List>
      </>
    );
  }

  if (kind === "pageHero" || kind === "headingBlock") {
    return (
      <>
        <Form.Item name={n("kicker")} label="Kicker">
          <Input />
        </Form.Item>
        <Form.Item name={n("title")} label="Title" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name={n("description")} label="Description">
          <TextArea rows={3} />
        </Form.Item>
      </>
    );
  }

  if (kind === "trust") {
    return (
      <Form.List name={n("items")}>
        {(fields, { add, remove }) => (
          <div className="space-y-3">
            {fields.map((field) => (
              <div key={field.key} className="rounded-xl border border-navy/10 bg-white p-4">
                <Form.Item name={[field.name, "label"]} label="Label" rules={[{ required: true }]}>
                  <Input />
                </Form.Item>
                <Form.Item name={[field.name, "detail"]} label="Detail">
                  <Input />
                </Form.Item>
                <Button danger type="link" onClick={() => remove(field.name)}>
                  Delete item
                </Button>
              </div>
            ))}
            <Button onClick={() => add({ label: "", detail: "" })}>Add trust item</Button>
          </div>
        )}
      </Form.List>
    );
  }

  if (kind === "why") {
    return (
      <>
        <Form.Item name={n("kicker")} label="Kicker">
          <Input />
        </Form.Item>
        <Form.Item name={n("title")} label="Title" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name={n("description")} label="Description">
          <TextArea rows={2} />
        </Form.Item>
        <Form.List name={n("items")}>
          {(fields, { add, remove }) => (
            <div className="space-y-3">
              {fields.map((field) => (
                <div key={field.key} className="rounded-xl border border-navy/10 bg-white p-4">
                  <Form.Item name={[field.name, "title"]} label="Title" rules={[{ required: true }]}>
                    <Input />
                  </Form.Item>
                  <Form.Item name={[field.name, "description"]} label="Description">
                    <TextArea rows={2} />
                  </Form.Item>
                  <Button danger type="link" onClick={() => remove(field.name)}>
                    Delete item
                  </Button>
                </div>
              ))}
              <Button onClick={() => add({ title: "", description: "" })}>Add reason</Button>
            </div>
          )}
        </Form.List>
      </>
    );
  }

  if (kind === "process") {
    return (
      <>
        <Form.Item name={n("kicker")} label="Kicker">
          <Input />
        </Form.Item>
        <Form.Item name={n("title")} label="Title" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name={n("description")} label="Description">
          <TextArea rows={2} />
        </Form.Item>
        <Form.List name={n("steps")}>
          {(fields, { add, remove }) => (
            <div className="space-y-3">
              {fields.map((field) => (
                <div key={field.key} className="rounded-xl border border-navy/10 bg-white p-4">
                  <Form.Item name={[field.name, "number"]} label="Number" rules={[{ required: true }]}>
                    <Input />
                  </Form.Item>
                  <Form.Item name={[field.name, "title"]} label="Title" rules={[{ required: true }]}>
                    <Input />
                  </Form.Item>
                  <Form.Item name={[field.name, "description"]} label="Description">
                    <TextArea rows={2} />
                  </Form.Item>
                  <Form.Item name={[field.name, "image"]} label="Image">
                    <ImageField />
                  </Form.Item>
                  <Button danger type="link" onClick={() => remove(field.name)}>
                    Delete step
                  </Button>
                </div>
              ))}
              <Button onClick={() => add({ number: "", title: "", description: "", image: "" })}>
                Add step
              </Button>
            </div>
          )}
        </Form.List>
      </>
    );
  }

  if (kind === "finalCta") {
    return (
      <>
        <Form.Item name={n("title")} label="Title" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name={n("description")} label="Description">
          <TextArea rows={3} />
        </Form.Item>
        <Form.Item name={n("ctaLabel")} label="CTA label">
          <Input />
        </Form.Item>
        <Form.Item name={n("ctaHref")} label="CTA link">
          <Input />
        </Form.Item>
        <Form.Item name={n("showPhone")} label="Show phone link" valuePropName="checked">
          <Switch />
        </Form.Item>
      </>
    );
  }

  if (kind === "story") {
    return (
      <>
        <Form.Item name={n("image")} label="Image">
          <ImageField />
        </Form.Item>
        <Form.Item name={n("title")} label="Title" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.List name={n("paragraphs")}>
          {(fields, { add, remove }) => (
            <div className="space-y-3">
              <p className="text-sm font-medium">Paragraphs</p>
              {fields.map((field) => (
                <div key={field.key} className="rounded-xl border border-navy/10 bg-white p-4">
                  <Form.Item name={field.name} rules={[{ required: true }]}>
                    <TextArea rows={3} />
                  </Form.Item>
                  <Button danger type="link" onClick={() => remove(field.name)}>
                    Delete paragraph
                  </Button>
                </div>
              ))}
              <Button onClick={() => add("")}>Add paragraph</Button>
            </div>
          )}
        </Form.List>
      </>
    );
  }

  if (kind === "richBlocks") {
    return (
      <Form.List name={n("blocks")}>
        {(fields, { add, remove }) => (
          <div className="space-y-3">
            {fields.map((field) => (
              <div key={field.key} className="rounded-xl border border-navy/10 bg-white p-4">
                <Form.Item name={[field.name, "title"]} label="Title" rules={[{ required: true }]}>
                  <Input />
                </Form.Item>
                <Form.Item name={[field.name, "text"]} label="Text">
                  <TextArea rows={3} />
                </Form.Item>
                <Form.Item name={[field.name, "image"]} label="Image">
                  <ImageField />
                </Form.Item>
                <Button danger type="link" onClick={() => remove(field.name)}>
                  Delete block
                </Button>
              </div>
            ))}
            <Button onClick={() => add({ title: "", text: "", image: "" })}>Add content block</Button>
          </div>
        )}
      </Form.List>
    );
  }

  if (kind === "tagList") {
    return (
      <>
        <Form.Item name={n("title")} label="Title">
          <Input />
        </Form.Item>
        <Form.List name={n("items")}>
          {(fields, { add, remove }) => (
            <div className="space-y-3">
              {fields.map((field) => (
                <div key={field.key} className="flex gap-2">
                  <Form.Item name={field.name} className="mb-0 flex-1" rules={[{ required: true }]}>
                    <Input placeholder="Neighbourhood name" />
                  </Form.Item>
                  <Button danger onClick={() => remove(field.name)}>
                    Delete
                  </Button>
                </div>
              ))}
              <Button onClick={() => add("")}>Add neighbourhood</Button>
            </div>
          )}
        </Form.List>
      </>
    );
  }

  if (kind === "faqList") {
    return (
      <Form.List name={n("list")}>
        {(fields, { add, remove }) => (
          <div className="space-y-3">
            {fields.map((field) => (
              <div key={field.key} className="rounded-xl border border-navy/10 bg-white p-4">
                <Form.Item name={[field.name, "question"]} label="Question" rules={[{ required: true }]}>
                  <Input />
                </Form.Item>
                <Form.Item name={[field.name, "answer"]} label="Answer" rules={[{ required: true }]}>
                  <TextArea rows={3} />
                </Form.Item>
                <Button danger type="link" onClick={() => remove(field.name)}>
                  Delete question
                </Button>
              </div>
            ))}
            <Button onClick={() => add({ question: "", answer: "" })}>Add question</Button>
          </div>
        )}
      </Form.List>
    );
  }

  if (kind === "seo") {
    return (
      <>
        <Form.Item name={n("title")} label="Google title">
          <Input placeholder="Shown in search results" />
        </Form.Item>
        <Form.Item name={n("description")} label="Google description">
          <TextArea rows={3} placeholder="One or two sentences for search engines" />
        </Form.Item>
      </>
    );
  }

  if (kind === "layout") {
    return (
      <>
        <p className="mb-3 text-sm text-navy/60">
          Use the switches to hide a section. Change the order list (comma-separated ids) to reorder.
        </p>
        <Form.Item name={n("order")} label="Section order (comma-separated ids)">
          <TextArea
            rows={3}
            placeholder="hero, trust, services, gallery, process, beforeAfter, why, areas, testimonials, faq, finalCta"
          />
        </Form.Item>
        <Form.Item name={n("visibility", "hero")} label="Show top banner" valuePropName="checked">
          <Switch />
        </Form.Item>
        <Form.Item name={n("visibility", "trust")} label="Show trust points" valuePropName="checked">
          <Switch />
        </Form.Item>
        <Form.Item name={n("visibility", "services")} label="Show services" valuePropName="checked">
          <Switch />
        </Form.Item>
        <Form.Item name={n("visibility", "gallery")} label="Show gallery" valuePropName="checked">
          <Switch />
        </Form.Item>
        <Form.Item name={n("visibility", "process")} label="Show process" valuePropName="checked">
          <Switch />
        </Form.Item>
        <Form.Item name={n("visibility", "beforeAfter")} label="Show before & after" valuePropName="checked">
          <Switch />
        </Form.Item>
        <Form.Item name={n("visibility", "why")} label="Show why choose us" valuePropName="checked">
          <Switch />
        </Form.Item>
        <Form.Item name={n("visibility", "areas")} label="Show areas" valuePropName="checked">
          <Switch />
        </Form.Item>
        <Form.Item name={n("visibility", "testimonials")} label="Show reviews" valuePropName="checked">
          <Switch />
        </Form.Item>
        <Form.Item name={n("visibility", "faq")} label="Show FAQ" valuePropName="checked">
          <Switch />
        </Form.Item>
        <Form.Item name={n("visibility", "finalCta")} label="Show bottom CTA" valuePropName="checked">
          <Switch />
        </Form.Item>
      </>
    );
  }

  return <p className="text-sm text-navy/55">No editor for this section type.</p>;
}

export default function PageEditor({ slug, label, publicPath, sections, initial, dbConfigured }) {
  const [form] = Form.useForm();
  const [saving, setSaving] = useState(false);

  async function save() {
    try {
      const values = await form.validateFields();
      // Normalize layout.order if typed as comma string
      if (values.layout && typeof values.layout.order === "string") {
        values.layout.order = values.layout.order
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);
      }
      setSaving(true);
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          key: `page:${slug}`,
          payload: values,
          keepHistory: true,
        }),
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "Save failed");
      message.success(`${label} page saved — live on the website`);
    } catch (error) {
      if (error?.errorFields) return;
      message.error(error.message || "Save failed");
    } finally {
      setSaving(false);
    }
  }

  async function restorePrevious() {
    try {
      setSaving(true);
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "restore", key: `page:${slug}` }),
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "Nothing to restore");
      form.setFieldsValue(data.payload);
      message.success("Restored previous version — save again if it looks right");
    } catch (error) {
      message.error(error.message || "Restore failed");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-rust">Page</p>
          <h1 className="mt-1 font-display text-4xl text-navy">{label}</h1>
          <p className="mt-2 text-sm text-navy/60">
            Edit every section on this page. Add, change, or delete text and images, then save.
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            href={publicPath}
            className="rounded-lg border border-navy/15 bg-white px-4 py-2 text-sm text-navy"
          >
            Preview
          </Link>
          <Button onClick={restorePrevious} loading={saving}>
            Undo last save
          </Button>
          <Button type="primary" loading={saving} onClick={save} className="!bg-rust !border-rust">
            Save page
          </Button>
        </div>
      </div>

      {!dbConfigured ? (
        <p className="mb-6 rounded-xl border border-rust/30 bg-rust/5 px-4 py-3 text-sm">
          MySQL is not connected. Saving needs MYSQL_* in .env.local and <code>npm run db:setup</code>.
        </p>
      ) : null}

      <Form
        form={form}
        layout="vertical"
        initialValues={{
          ...initial,
          layout: {
            ...initial?.layout,
            order: Array.isArray(initial?.layout?.order)
              ? initial.layout.order.join(", ")
              : initial?.layout?.order,
          },
        }}
      >
        <Collapse
          accordion={false}
          defaultActiveKey={sections.slice(0, 2).map((s) => s.id)}
          items={sections.map((section) => ({
            key: section.id,
            label: <span className="font-medium text-navy">{section.label}</span>,
            children: (
              <div className="rounded-xl bg-[#F7F4F0]/60 p-2">
                {section.help ? (
                  <p className="mb-4 text-sm text-navy/55">{section.help}</p>
                ) : null}
                <SectionFields kind={section.kind} namePath={[section.id]} />
              </div>
            ),
          }))}
        />
        <div className="mt-8 flex flex-wrap gap-3">
          <Button type="primary" size="large" loading={saving} onClick={save} className="!bg-rust !border-rust">
            Save {label} page
          </Button>
          <Button size="large" onClick={restorePrevious} loading={saving}>
            Undo last save
          </Button>
        </div>
      </Form>
    </div>
  );
}
