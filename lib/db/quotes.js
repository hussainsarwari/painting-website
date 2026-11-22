import { randomUUID } from "crypto";
import { isDatabaseConfigured, withDb } from "@/lib/db/index";

export async function saveQuoteRequest(payload) {
  if (!isDatabaseConfigured()) {
    console.info("Quote request (MySQL not configured):", payload);
    return { id: randomUUID(), persisted: false };
  }

  const id = randomUUID();
  return withDb(
    () => {
      console.info("Quote request (MySQL unavailable):", payload);
      return { id, persisted: false };
    },
    async (pool) => {
      await pool.execute(
        `INSERT INTO quote_requests (
          id, full_name, email, phone, property_type, service_type,
          property_address, estimated_project_size, preferred_start_date, message, source
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          id,
          payload.fullName,
          payload.email,
          payload.phone,
          payload.propertyType,
          payload.serviceType,
          payload.propertyAddress,
          payload.estimatedProjectSize || null,
          payload.preferredStartDate || null,
          payload.message || null,
          "website",
        ]
      );
      return { id, persisted: true };
    }
  );
}

export async function saveContactMessage(payload) {
  if (!isDatabaseConfigured()) {
    console.info("Contact message (MySQL not configured):", payload);
    return { id: randomUUID(), persisted: false };
  }

  const id = randomUUID();
  return withDb(
    () => {
      console.info("Contact message (MySQL unavailable):", payload);
      return { id, persisted: false };
    },
    async (pool) => {
      await pool.execute(
        `INSERT INTO contact_messages (id, full_name, email, phone, subject, message, source)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          id,
          payload.fullName,
          payload.email,
          payload.phone || null,
          payload.subject || null,
          payload.message,
          "website",
        ]
      );
      return { id, persisted: true };
    }
  );
}
