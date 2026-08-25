import { NextResponse } from "next/server";
import { createQuoteRequest } from "@/lib/db/quotes";

function validate(body) {
  const fieldErrors = {};
  if (!body.full_name?.trim()) fieldErrors.full_name = "Please enter your name.";
  if (!body.email?.trim()) fieldErrors.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email))
    fieldErrors.email = "Enter a valid email address.";
  if (!body.phone?.trim()) fieldErrors.phone = "Phone number is required.";
  if (!body.property_type) fieldErrors.property_type = "Select a property type.";
  if (!body.service_type) fieldErrors.service_type = "Select a service.";
  if (!body.property_address?.trim())
    fieldErrors.property_address = "Property address is required.";
  return fieldErrors;
}

export async function POST(request) {
  try {
    const body = await request.json();
    const fieldErrors = validate(body);

    if (Object.keys(fieldErrors).length) {
      return NextResponse.json(
        { error: "Validation failed.", fieldErrors },
        { status: 400 }
      );
    }

    const payload = {
      full_name: body.full_name.trim(),
      email: body.email.trim().toLowerCase(),
      phone: body.phone.trim(),
      property_type: body.property_type,
      service_type: body.service_type,
      property_address: body.property_address.trim(),
      estimated_project_size: body.estimated_project_size || "",
      preferred_start_date: body.preferred_start_date || null,
      message: body.message?.trim() || "",
    };

    let stored = false;
    try {
      const result = await createQuoteRequest(payload);
      stored = Boolean(result?.rows?.length);
    } catch (error) {
      console.error("Quote DB insert skipped or failed:", error.message);
    }

    // Always accept the request in development without DATABASE_URL —
    // structure is server-ready; persistence activates when Postgres is configured.
    console.info("Quote request received:", {
      ...payload,
      persisted: stored,
    });

    return NextResponse.json({
      ok: true,
      persisted: stored,
      message: "Quote request received.",
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Unable to process quote request." },
      { status: 500 }
    );
  }
}
