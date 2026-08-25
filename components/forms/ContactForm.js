"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";

const inputClass =
  "w-full min-h-11 rounded-sm border border-brand-ink/15 bg-brand-ivory px-4 py-3 text-base text-brand-ink outline-none transition-colors placeholder:text-brand-ink/35 focus:border-brand-ink/40 focus:ring-1 focus:ring-brand-terracotta";

export default function ContactForm() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  function update(name, value) {
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function validate() {
    const next = {};
    if (!values.name.trim()) next.name = "Name is required.";
    if (!values.email.trim()) next.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      next.email = "Enter a valid email.";
    if (!values.message.trim()) next.message = "Please include a short message.";
    return next;
  }

  async function onSubmit(event) {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus("error");
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error("Failed");
      setStatus("success");
      setValues({ name: "", email: "", phone: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-brand-ink/10 p-8">
        <p className="font-display text-2xl font-medium tracking-tight">
          Message sent.
        </p>
        <p className="mt-3 text-brand-ink/60">
          Thanks for reaching out. We’ll reply as soon as we can.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <div className="space-y-2">
        <label htmlFor="name" className="text-sm font-medium">
          Name <span className="text-brand-terracotta">*</span>
        </label>
        <input
          id="name"
          className={inputClass}
          value={values.name}
          onChange={(e) => update("name", e.target.value)}
        />
        {errors.name ? (
          <p className="text-sm text-brand-terracotta">{errors.name}</p>
        ) : null}
      </div>
      <div className="space-y-2">
        <label htmlFor="contact-email" className="text-sm font-medium">
          Email <span className="text-brand-terracotta">*</span>
        </label>
        <input
          id="contact-email"
          type="email"
          className={inputClass}
          value={values.email}
          onChange={(e) => update("email", e.target.value)}
        />
        {errors.email ? (
          <p className="text-sm text-brand-terracotta">{errors.email}</p>
        ) : null}
      </div>
      <div className="space-y-2">
        <label htmlFor="contact-phone" className="text-sm font-medium">
          Phone
        </label>
        <input
          id="contact-phone"
          type="tel"
          className={inputClass}
          value={values.phone}
          onChange={(e) => update("phone", e.target.value)}
        />
      </div>
      <div className="space-y-2">
        <label htmlFor="contact-message" className="text-sm font-medium">
          Message <span className="text-brand-terracotta">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={5}
          className={cn(inputClass, "resize-y")}
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
        />
        {errors.message ? (
          <p className="text-sm text-brand-terracotta">{errors.message}</p>
        ) : null}
      </div>
      {status === "error" && !Object.keys(errors).length ? (
        <p className="text-sm text-brand-terracotta">
          Unable to send. Please try again or email us directly.
        </p>
      ) : null}
      <Button
        type="submit"
        variant="accent"
        disabled={status === "submitting"}
        className="w-full sm:w-auto"
      >
        {status === "submitting" ? "Sending…" : "Send Message"}
      </Button>
    </form>
  );
}
