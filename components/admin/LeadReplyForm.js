"use client";

import { useState } from "react";
import { Button, Form, Input, message } from "antd";

const { TextArea } = Input;

export default function LeadReplyForm({ to, defaultSubject }) {
  const [form] = Form.useForm();
  const [sending, setSending] = useState(false);

  async function onFinish(values) {
    try {
      setSending(true);
      const res = await fetch("/api/admin/reply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ to, subject: values.subject, body: values.body }),
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "Send failed");
      message.success("Reply sent");
      form.setFieldValue("body", "");
    } catch (error) {
      message.error(error.message || "Send failed");
    } finally {
      setSending(false);
    }
  }

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={onFinish}
      initialValues={{ subject: defaultSubject || "Regarding your Aria request", body: "" }}
      className="max-w-xl"
    >
      <p className="mb-3 text-sm text-navy/60">
        Send a reply to <span className="font-medium text-navy">{to}</span>. Requires Resend email setup.
      </p>
      <Form.Item name="subject" label="Subject" rules={[{ required: true }]}>
        <Input />
      </Form.Item>
      <Form.Item name="body" label="Message" rules={[{ required: true }]}>
        <TextArea rows={6} />
      </Form.Item>
      <Button type="primary" htmlType="submit" loading={sending} className="!bg-rust !border-rust">
        Send reply
      </Button>
    </Form>
  );
}
