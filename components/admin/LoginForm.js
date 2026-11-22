"use client";

import { App, Form, Input } from "antd";
import { useRouter, useSearchParams } from "next/navigation";

export default function LoginForm() {
  const { message } = App.useApp();
  const router = useRouter();
  const searchParams = useSearchParams();

  async function onFinish(values) {
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        throw new Error(data.error || "Unable to sign in.");
      }
      const from = searchParams.get("from");
      router.replace(from && from.startsWith("/admin") ? from : "/admin");
      router.refresh();
    } catch (error) {
      message.error(error.message || "Unable to sign in.");
    }
  }

  return (
    <Form layout="vertical" onFinish={onFinish} requiredMark={false}>
      <Form.Item
        name="email"
        label="Email"
        rules={[
          { required: true, message: "Enter your email." },
          { type: "email", message: "Enter a valid email." },
        ]}
      >
        <Input size="large" type="email" autoComplete="username" />
      </Form.Item>
      <Form.Item
        name="password"
        label="Password"
        rules={[{ required: true, message: "Enter your password." }]}
      >
        <Input.Password size="large" autoComplete="current-password" />
      </Form.Item>
      <Form.Item className="mb-0">
        <button
          type="submit"
          className="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-rust px-6 text-sm font-medium uppercase tracking-wide text-white transition-colors hover:bg-rust/90"
        >
          Sign in
        </button>
      </Form.Item>
    </Form>
  );
}
