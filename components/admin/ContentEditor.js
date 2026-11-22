"use client";

import { useMemo, useState } from "react";
import { Button, Form, Input, InputNumber, Switch, Tabs, Upload, message } from "antd";
import { UploadOutlined } from "@ant-design/icons";

const { TextArea } = Input;

async function uploadFile(file) {
  const body = new FormData();
  body.append("file", file);
  const res = await fetch("/api/admin/upload", { method: "POST", body });
  const data = await res.json();
  if (!data.ok) throw new Error(data.error || "Upload failed");
  return data.url;
}

function ImageField({ value, onChange }) {
  return (
    <div className="space-y-2">
      <Input
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder="https://… or /uploads/…"
      />
      <Upload
        accept="image/*"
        showUploadList={false}
        customRequest={async ({ file, onSuccess, onError }) => {
          try {
            const url = await uploadFile(file);
            onChange?.(url);
            message.success("Image uploaded");
            onSuccess?.(url);
          } catch (error) {
            message.error(error.message);
            onError?.(error);
          }
        }}
      >
        <Button icon={<UploadOutlined />}>Upload image</Button>
      </Upload>
      {value ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={value} alt="" className="mt-2 h-28 w-full max-w-md rounded-lg object-cover" />
      ) : null}
    </div>
  );
}

function SectionForm({ sectionKey, initial, onSaved }) {
  const [form] = Form.useForm();
  const [saving, setSaving] = useState(false);

  async function save() {
    try {
      const values = await form.validateFields();
      setSaving(true);
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: sectionKey, payload: values }),
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "Save failed");
      message.success("Saved");
      onSaved?.(values);
    } catch (error) {
      if (error?.errorFields) return;
      message.error(error.message || "Save failed");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Form form={form} layout="vertical" initialValues={initial} className="max-w-3xl">
      {sectionKey === "site" ? (
        <>
          <Form.Item name="name" label="Company name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="shortName" label="Short name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="tagline" label="Tagline">
            <Input />
          </Form.Item>
          <Form.Item name="description" label="Description">
            <TextArea rows={3} />
          </Form.Item>
          <Form.Item name="phone" label="Phone">
            <Input />
          </Form.Item>
          <Form.Item name="phoneHref" label="Phone link (tel:)">
            <Input />
          </Form.Item>
          <Form.Item name="email" label="Email">
            <Input />
          </Form.Item>
          <Form.Item name="serviceArea" label="Service area">
            <Input />
          </Form.Item>
          <Form.Item name="footerBlurb" label="Footer blurb">
            <TextArea rows={3} />
          </Form.Item>
        </>
      ) : null}

      {sectionKey === "hero" ? (
        <>
          <Form.Item name="backgroundImage" label="Background image" rules={[{ required: true }]}>
            <ImageField />
          </Form.Item>
          <Form.Item name="overlayOpacity" label="Overlay darkness (0.2–0.85)">
            <InputNumber min={0.2} max={0.85} step={0.01} className="w-full" />
          </Form.Item>
          <Form.Item name="kicker" label="Kicker" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="brand" label="Brand line" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="headline" label="Headline" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="subhead" label="Supporting text">
            <TextArea rows={3} />
          </Form.Item>
          <Form.Item name="audiencePrompt" label="Audience prompt">
            <Input />
          </Form.Item>
          <Form.Item name="searchPlaceholder" label="Search placeholder">
            <Input />
          </Form.Item>
          <Form.Item name="ctaLabel" label="Primary CTA label">
            <Input />
          </Form.Item>
          <Form.Item name="ctaHref" label="Primary CTA link">
            <Input />
          </Form.Item>
          <Form.Item name="secondaryLabel" label="Secondary link label">
            <Input />
          </Form.Item>
          <Form.Item name="secondaryHref" label="Secondary link">
            <Input />
          </Form.Item>
          <Form.List name="audiences">
            {(fields) => (
              <div className="space-y-4">
                <p className="text-sm font-medium text-navy">Audience options</p>
                {fields.map((field) => (
                  <div key={field.key} className="rounded-xl border border-navy/10 p-4">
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
                  </div>
                ))}
              </div>
            )}
          </Form.List>
        </>
      ) : null}

      {sectionKey === "trust" ? (
        <Form.List name="items">
          {(fields, { add, remove }) => (
            <div className="space-y-4">
              {fields.map((field) => (
                <div key={field.key} className="rounded-xl border border-navy/10 p-4">
                  <Form.Item name={[field.name, "label"]} label="Label" rules={[{ required: true }]}>
                    <Input />
                  </Form.Item>
                  <Form.Item name={[field.name, "detail"]} label="Detail">
                    <Input />
                  </Form.Item>
                  <Button danger type="link" onClick={() => remove(field.name)}>
                    Remove
                  </Button>
                </div>
              ))}
              <Button onClick={() => add({ label: "", detail: "" })}>Add item</Button>
            </div>
          )}
        </Form.List>
      ) : null}

      {sectionKey === "why" ? (
        <>
          <Form.Item name="kicker" label="Kicker">
            <Input />
          </Form.Item>
          <Form.Item name="title" label="Title" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="description" label="Description">
            <TextArea rows={2} />
          </Form.Item>
          <Form.List name="items">
            {(fields, { add, remove }) => (
              <div className="space-y-4">
                {fields.map((field) => (
                  <div key={field.key} className="rounded-xl border border-navy/10 p-4">
                    <Form.Item name={[field.name, "title"]} label="Title" rules={[{ required: true }]}>
                      <Input />
                    </Form.Item>
                    <Form.Item name={[field.name, "description"]} label="Description">
                      <TextArea rows={2} />
                    </Form.Item>
                    <Button danger type="link" onClick={() => remove(field.name)}>
                      Remove
                    </Button>
                  </div>
                ))}
                <Button onClick={() => add({ title: "", description: "" })}>Add item</Button>
              </div>
            )}
          </Form.List>
        </>
      ) : null}

      {sectionKey === "process" ? (
        <>
          <Form.Item name="kicker" label="Kicker">
            <Input />
          </Form.Item>
          <Form.Item name="title" label="Title" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="description" label="Description">
            <TextArea rows={2} />
          </Form.Item>
          <Form.List name="steps">
            {(fields, { add, remove }) => (
              <div className="space-y-4">
                {fields.map((field) => (
                  <div key={field.key} className="rounded-xl border border-navy/10 p-4">
                    <Form.Item name={[field.name, "number"]} label="Number" rules={[{ required: true }]}>
                      <Input />
                    </Form.Item>
                    <Form.Item name={[field.name, "title"]} label="Title" rules={[{ required: true }]}>
                      <Input />
                    </Form.Item>
                    <Form.Item name={[field.name, "description"]} label="Description">
                      <TextArea rows={2} />
                    </Form.Item>
                    <Form.Item name={[field.name, "image"]} label="Image URL">
                      <Input placeholder="https://… or /uploads/…" />
                    </Form.Item>
                    <Button danger type="link" onClick={() => remove(field.name)}>
                      Remove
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
      ) : null}

      {sectionKey === "finalCta" ? (
        <>
          <Form.Item name="title" label="Title" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="description" label="Description">
            <TextArea rows={3} />
          </Form.Item>
          <Form.Item name="ctaLabel" label="CTA label">
            <Input />
          </Form.Item>
          <Form.Item name="ctaHref" label="CTA link">
            <Input />
          </Form.Item>
          <Form.Item name="showPhone" label="Show phone link" valuePropName="checked">
            <Switch />
          </Form.Item>
        </>
      ) : null}

      <Button type="primary" loading={saving} onClick={save} className="mt-4">
        Save section
      </Button>
    </Form>
  );
}

export default function ContentEditor({ initialContent, dbConfigured }) {
  const [content, setContent] = useState(initialContent);
  const items = useMemo(
    () => [
      { key: "hero", label: "Hero" },
      { key: "trust", label: "Trust bar" },
      { key: "why", label: "Why Aria" },
      { key: "process", label: "Process" },
      { key: "finalCta", label: "Final CTA" },
      { key: "site", label: "Site details" },
    ],
    []
  );

  return (
    <div>
      {!dbConfigured ? (
        <p className="mb-6 rounded-xl border border-rust/30 bg-rust/5 px-4 py-3 text-sm text-navy">
          MySQL is not connected. You can preview defaults here, but saving needs{" "}
          <code>MYSQL_*</code> in <code>.env.local</code> and <code>npm run db:setup</code>.
        </p>
      ) : null}
      <Tabs
        items={items.map((item) => ({
          ...item,
          children: (
            <SectionForm
              key={item.key + JSON.stringify(content[item.key]?.updatedAt || "")}
              sectionKey={item.key}
              initial={content[item.key]}
              onSaved={(payload) =>
                setContent((prev) => ({ ...prev, [item.key]: payload }))
              }
            />
          ),
        }))}
      />
    </div>
  );
}
