"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";

const initialValues = {
  full_name: "",
  email: "",
  phone: "",
  property_type: "",
  service_type: "",
  property_address: "",
  estimated_project_size: "",
  preferred_start_date: "",
  message: "",
};

const propertyTypes = ["House", "Condo", "Townhome", "Commercial", "Other"];
const serviceTypes = [
  "Residential Painting",
  "Commercial Painting",
  "Interior Painting",
  "Exterior Painting",
  "Cabinet Painting",
  "Surface Preparation",
  "Not sure yet",
];
const projectSizes = ["Single room", "Multiple rooms", "Full unit / home", "Exterior only", "Large commercial"];

function Field({
  label,
  name,
  error,
  children,
  required = false,
  className,
}) {
  return (
    <div className={cn("space-y-2", className)}>
      <label htmlFor={name} className="block text-sm font-medium text-brand-ink">
        {label}
        {required ? <span className="text-brand-terracotta"> *</span> : null}
      </label>
      {children}
      {error ? (
        <p className="text-sm text-brand-terracotta" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

const inputClass =
  "w-full min-h-11 rounded-sm border border-brand-ink/15 bg-brand-ivory px-4 py-3 text-base text-brand-ink outline-none transition-colors placeholder:text-brand-ink/35 focus:border-brand-ink/40 focus:ring-1 focus:ring-brand-terracotta";

export default function QuoteForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [serverMessage, setServerMessage] = useState("");

  function update(name, value) {
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  }

  function validate() {
    const next = {};
    if (!values.full_name.trim()) next.full_name = "Please enter your name.";
    if (!values.email.trim()) next.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      next.email = "Enter a valid email address.";
    if (!values.phone.trim()) next.phone = "Phone number is required.";
    if (!values.property_type) next.property_type = "Select a property type.";
    if (!values.service_type) next.service_type = "Select a service.";
    if (!values.property_address.trim())
      next.property_address = "Property address is required.";
    return next;
  }

  async function onSubmit(event) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setStatus("error");
      setServerMessage("Please fix the highlighted fields.");
      return;
    }

    setStatus("submitting");
    setServerMessage("");

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await response.json();

      if (!response.ok) {
        setStatus("error");
        setServerMessage(data.error || "Something went wrong. Please try again.");
        if (data.fieldErrors) setErrors(data.fieldErrors);
        return;
      }

      setStatus("success");
      setValues(initialValues);
      setServerMessage(
        "Thank you. Your quote request has been received — we’ll be in touch shortly."
      );
    } catch {
      setStatus("error");
      setServerMessage("Unable to send right now. Please call or email us directly.");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-brand-ink/10 bg-brand-ink px-6 py-12 text-brand-ivory sm:px-10">
        <p className="text-xs uppercase tracking-[0.18em] text-brand-terracotta">
          Request received
        </p>
        <h2 className="mt-4 font-display text-2xl font-medium tracking-tight sm:text-3xl">
          We’ll review your project details.
        </h2>
        <p className="mt-4 max-w-md text-brand-ivory/70 leading-relaxed">
          {serverMessage}
        </p>
        <Button
          type="button"
          variant="inverse"
          className="mt-8"
          onClick={() => {
            setStatus("idle");
            setServerMessage("");
          }}
        >
          Send another request
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-8">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Full name" name="full_name" required error={errors.full_name}>
          <input
            id="full_name"
            name="full_name"
            autoComplete="name"
            className={inputClass}
            value={values.full_name}
            onChange={(e) => update("full_name", e.target.value)}
          />
        </Field>
        <Field label="Email" name="email" required error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className={inputClass}
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
          />
        </Field>
        <Field label="Phone" name="phone" required error={errors.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className={inputClass}
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
          />
        </Field>
        <Field
          label="Property type"
          name="property_type"
          required
          error={errors.property_type}
        >
          <select
            id="property_type"
            name="property_type"
            className={inputClass}
            value={values.property_type}
            onChange={(e) => update("property_type", e.target.value)}
          >
            <option value="">Select…</option>
            {propertyTypes.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>
        <Field
          label="Service type"
          name="service_type"
          required
          error={errors.service_type}
        >
          <select
            id="service_type"
            name="service_type"
            className={inputClass}
            value={values.service_type}
            onChange={(e) => update("service_type", e.target.value)}
          >
            <option value="">Select…</option>
            {serviceTypes.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>
        <Field
          label="Estimated project size"
          name="estimated_project_size"
          error={errors.estimated_project_size}
        >
          <select
            id="estimated_project_size"
            name="estimated_project_size"
            className={inputClass}
            value={values.estimated_project_size}
            onChange={(e) => update("estimated_project_size", e.target.value)}
          >
            <option value="">Select…</option>
            {projectSizes.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field
        label="Property address"
        name="property_address"
        required
        error={errors.property_address}
      >
        <input
          id="property_address"
          name="property_address"
          autoComplete="street-address"
          placeholder="Street, neighbourhood, Toronto"
          className={inputClass}
          value={values.property_address}
          onChange={(e) => update("property_address", e.target.value)}
        />
      </Field>

      <Field
        label="Preferred start date"
        name="preferred_start_date"
        error={errors.preferred_start_date}
      >
        <input
          id="preferred_start_date"
          name="preferred_start_date"
          type="date"
          className={inputClass}
          value={values.preferred_start_date}
          onChange={(e) => update("preferred_start_date", e.target.value)}
        />
      </Field>

      <Field label="Message" name="message" error={errors.message}>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Rooms involved, colour ideas, building access notes…"
          className={cn(inputClass, "resize-y")}
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
        />
      </Field>

      {status === "error" && serverMessage ? (
        <p className="text-sm text-brand-terracotta" role="alert">
          {serverMessage}
        </p>
      ) : null}

      <Button
        type="submit"
        variant="accent"
        size="lg"
        disabled={status === "submitting"}
        className="w-full sm:w-auto"
      >
        {status === "submitting" ? "Sending…" : "Request a Quote"}
      </Button>
    </form>
  );
}
