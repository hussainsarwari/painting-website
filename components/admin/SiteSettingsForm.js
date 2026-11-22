"use client";

import { useState } from "react";
import { Button, Form, Input, message } from "antd";
import ImageField from "@/components/admin/fields/ImageField";

const { TextArea } = Input;

export default function SiteSettingsForm({ initial, dbConfigured }) {
  const [form] = Form.useForm();
  const [saving, setSaving] = useState(false);

  async function save() {
    try {
      const values = await form.validateFields();
      setSaving(true);
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: "site", payload: values, keepHistory: true }),
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "Save failed");
      message.success("Site settings saved");
    } catch (error) {
      if (error?.errorFields) return;
      message.error(error.message || "Save failed");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-rust">Global</p>
      <h1 className="mt-1 font-display text-4xl">Business settings</h1>
      <p className="mt-2 max-w-2xl text-sm text-navy/60">
        Company details, logo, hours, address, default SEO, and where new leads are emailed.
      </p>
      {!dbConfigured ? (
        <p className="mt-4 rounded-xl border border-rust/30 bg-rust/5 px-4 py-3 text-sm">
          Database not connected — saving needs MySQL setup.
        </p>
      ) : null}
      <Form form={form} layout="vertical" initialValues={initial} className="mt-8 max-w-xl">
        <h2 className="mb-4 font-display text-2xl text-navy">Brand</h2>
        <Form.Item name="name" label="Company name" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name="shortName" label="Short name (header)" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name="logoUrl" label="Logo image">
          <ImageField />
        </Form.Item>
        <Form.Item name="faviconUrl" label="Favicon URL">
          <Input placeholder="/favicon.ico" />
        </Form.Item>
        <Form.Item name="tagline" label="Tagline">
          <Input />
        </Form.Item>
        <Form.Item name="description" label="Short description">
          <TextArea rows={3} />
        </Form.Item>
        <Form.Item name="footerBlurb" label="Footer blurb">
          <TextArea rows={3} />
        </Form.Item>

        <h2 className="mb-4 mt-10 font-display text-2xl text-navy">Contact</h2>
        <Form.Item name="phone" label="Phone">
          <Input />
        </Form.Item>
        <Form.Item name="phoneHref" label="Phone link" extra="Example: tel:+14165550140">
          <Input />
        </Form.Item>
        <Form.Item name="email" label="Public email">
          <Input />
        </Form.Item>
        <Form.Item name="serviceArea" label="Service area label">
          <Input />
        </Form.Item>

        <h2 className="mb-4 mt-10 font-display text-2xl text-navy">Address</h2>
        <Form.Item name={["address", "street"]} label="Street">
          <Input />
        </Form.Item>
        <Form.Item name={["address", "locality"]} label="City">
          <Input />
        </Form.Item>
        <Form.Item name={["address", "region"]} label="Province">
          <Input />
        </Form.Item>
        <Form.Item name={["address", "postal"]} label="Postal code">
          <Input />
        </Form.Item>
        <Form.Item name={["address", "country"]} label="Country">
          <Input />
        </Form.Item>

        <h2 className="mb-4 mt-10 font-display text-2xl text-navy">Hours</h2>
        <Form.List name="hours">
          {(fields, { add, remove }) => (
            <div className="space-y-3">
              {fields.map((field) => (
                <div key={field.key} className="grid gap-2 rounded-xl border border-navy/10 p-3 sm:grid-cols-[1fr_1fr_auto]">
                  <Form.Item name={[field.name, "day"]} label="Day" className="mb-0">
                    <Input />
                  </Form.Item>
                  <Form.Item name={[field.name, "hours"]} label="Hours" className="mb-0">
                    <Input />
                  </Form.Item>
                  <Button danger type="link" onClick={() => remove(field.name)} className="self-end">
                    Remove
                  </Button>
                </div>
              ))}
              <Button onClick={() => add({ day: "", hours: "" })}>Add day</Button>
            </div>
          )}
        </Form.List>

        <h2 className="mb-4 mt-10 font-display text-2xl text-navy">Default SEO</h2>
        <Form.Item name="seoTitle" label="Default Google title">
          <Input />
        </Form.Item>
        <Form.Item name="seoDescription" label="Default Google description">
          <TextArea rows={3} />
        </Form.Item>

        <h2 className="mb-4 mt-10 font-display text-2xl text-navy">Lead notifications</h2>
        <Form.Item
          name="notifyEmail"
          label="Notify email"
          extra="New quotes and contact messages can also email this address when Resend is configured (RESEND_API_KEY + NOTIFY_FROM_EMAIL)."
        >
          <Input placeholder="ops@aria.ca" />
        </Form.Item>

        <Button type="primary" loading={saving} onClick={save} className="mt-6 !bg-rust !border-rust" size="large">
          Save settings
        </Button>
      </Form>
    </div>
  );
}
