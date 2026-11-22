"use client";

import { App, Form, Input } from "antd";

export default function ContactForm() {
  const { message } = App.useApp();
  const [form] = Form.useForm();

  async function onFinish(values) {
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        throw new Error(data.error || "Unable to send your message.");
      }
      message.success("Message received. We will reply shortly.");
      form.resetFields();
    } catch (error) {
      message.error(error.message || "Something went wrong. Please call us.");
    }
  }

  return (
    <Form form={form} layout="vertical" onFinish={onFinish} requiredMark={false}>
      <Form.Item
        name="fullName"
        label="Full name"
        rules={[{ required: true, message: "Please enter your name." }]}
      >
        <Input size="large" autoComplete="name" />
      </Form.Item>
      <Form.Item
        name="email"
        label="Email"
        rules={[
          { required: true, message: "Please enter your email." },
          { type: "email", message: "Enter a valid email." },
        ]}
      >
        <Input size="large" type="email" autoComplete="email" />
      </Form.Item>
      <Form.Item name="phone" label="Phone">
        <Input size="large" type="tel" autoComplete="tel" />
      </Form.Item>
      <Form.Item name="subject" label="Subject">
        <Input size="large" />
      </Form.Item>
      <Form.Item
        name="message"
        label="Message"
        rules={[{ required: true, message: "Please enter a message." }]}
      >
        <Input.TextArea rows={5} />
      </Form.Item>
      <Form.Item className="mb-0">
        <button
          type="submit"
          className="inline-flex min-h-11 items-center justify-center bg-rust px-6 text-sm font-medium uppercase tracking-[0.12em] text-white hover:bg-rust/90"
        >
          Send message
        </button>
      </Form.Item>
    </Form>
  );
}
