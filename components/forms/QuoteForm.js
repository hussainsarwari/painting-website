"use client";

import { App, DatePicker, Form, Input, Select } from "antd";
import { useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { getActiveServices } from "@/lib/data/services";

const propertyTypes = [
  { value: "house", label: "House" },
  { value: "condo", label: "Condo" },
  { value: "townhome", label: "Townhome" },
  { value: "commercial", label: "Commercial" },
  { value: "other", label: "Other" },
];

export default function QuoteForm({ services: servicesProp }) {
  const { message } = App.useApp();
  const [form] = Form.useForm();
  const searchParams = useSearchParams();
  const catalog = useMemo(
    () =>
      Array.isArray(servicesProp) && servicesProp.length
        ? servicesProp
        : getActiveServices(),
    [servicesProp]
  );
  const services = catalog.map((service) => ({
    value: service.slug,
    label: service.name,
  }));

  useEffect(() => {
    const allowed = new Set(catalog.map((item) => item.slug));
    const nextValues = {};
    const service = searchParams.get("service");
    const audience = searchParams.get("audience");
    const neighbourhood = searchParams.get("neighbourhood");
    if (service && allowed.has(service)) {
      nextValues.serviceType = service;
    }
    if (audience === "commercial" || audience === "property") {
      nextValues.propertyType = "commercial";
      if (!nextValues.serviceType) nextValues.serviceType = catalog[0]?.slug;
    }
    if (audience === "homeowner" && !nextValues.propertyType) {
      nextValues.propertyType = "house";
    }
    if (neighbourhood) {
      nextValues.message = `Neighbourhood: ${neighbourhood}`;
    }
    if (Object.keys(nextValues).length) {
      form.setFieldsValue(nextValues);
    }
  }, [form, searchParams, catalog]);

  async function onFinish(values) {
    const payload = {
      ...values,
      preferredStartDate: values.preferredStartDate
        ? values.preferredStartDate.format("YYYY-MM-DD")
        : "",
    };

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        throw new Error(data.error || "Unable to send your request.");
      }
      message.success("Estimate request received. We will be in touch shortly.");
      form.resetFields();
    } catch (error) {
      message.error(error.message || "Something went wrong. Please call us.");
    }
  }

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={onFinish}
      requiredMark={false}
      className="grid gap-1 md:grid-cols-2 md:gap-x-6"
    >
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
      <Form.Item
        name="phone"
        label="Phone"
        rules={[{ required: true, message: "Please enter a phone number." }]}
      >
        <Input size="large" type="tel" autoComplete="tel" />
      </Form.Item>
      <Form.Item
        name="propertyType"
        label="Property type"
        rules={[{ required: true, message: "Select a property type." }]}
      >
        <Select size="large" options={propertyTypes} placeholder="Select" />
      </Form.Item>
      <Form.Item
        name="serviceType"
        label="Service"
        rules={[{ required: true, message: "Select a service." }]}
      >
        <Select size="large" options={services} placeholder="Select" />
      </Form.Item>
      <Form.Item name="estimatedProjectSize" label="Project size">
        <Select
          size="large"
          allowClear
          placeholder="Optional"
          options={[
            { value: "single-room", label: "Single room" },
            { value: "few-rooms", label: "A few rooms" },
            { value: "whole-home", label: "Whole home / suite" },
            { value: "exterior", label: "Exterior" },
            { value: "commercial", label: "Commercial / common area" },
          ]}
        />
      </Form.Item>
      <Form.Item
        name="propertyAddress"
        label="Property address"
        className="md:col-span-2"
        rules={[{ required: true, message: "Please enter the property address." }]}
      >
        <Input size="large" autoComplete="street-address" placeholder="Street, neighbourhood, Toronto" />
      </Form.Item>
      <Form.Item name="preferredStartDate" label="Preferred start">
        <DatePicker size="large" className="w-full" />
      </Form.Item>
      <Form.Item name="message" label="Notes" className="md:col-span-2">
        <Input.TextArea rows={4} placeholder="Rooms, colours, building access, or timing." />
      </Form.Item>
      <Form.Item className="mb-0 md:col-span-2">
        <button
          type="submit"
          className="inline-flex min-h-11 w-full items-center justify-center bg-rust px-6 text-sm font-medium uppercase tracking-[0.12em] text-white hover:bg-rust/90 md:w-auto"
        >
          Request a free estimate
        </button>
      </Form.Item>
    </Form>
  );
}
