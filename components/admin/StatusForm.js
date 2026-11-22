"use client";

import { App, Form, Input, Select } from "antd";
import { useRouter } from "next/navigation";

export default function StatusForm({ action, statuses, initialStatus, initialNotes }) {
  const { message } = App.useApp();
  const router = useRouter();
  const [form] = Form.useForm();

  async function onFinish(values) {
    try {
      const response = await fetch(action, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        throw new Error(data.error || "Unable to save.");
      }
      message.success("Saved.");
      router.refresh();
    } catch (error) {
      message.error(error.message || "Unable to save.");
    }
  }

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={onFinish}
      initialValues={{
        status: initialStatus,
        adminNotes: initialNotes || "",
      }}
      requiredMark={false}
    >
      <Form.Item name="status" label="Status" rules={[{ required: true }]}>
        <Select
          options={statuses.map((item) => ({ value: item, label: item }))}
        />
      </Form.Item>
      <Form.Item name="adminNotes" label="Internal notes">
        <Input.TextArea rows={5} />
      </Form.Item>
      <Form.Item className="mb-0">
        <button
          type="submit"
          className="inline-flex min-h-11 items-center justify-center bg-navy px-6 text-sm font-medium text-white"
        >
          Save
        </button>
      </Form.Item>
    </Form>
  );
}
