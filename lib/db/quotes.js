import { query } from "@/lib/db";

export async function createQuoteRequest(payload) {
  const result = await query(
    `INSERT INTO quote_requests (
      full_name, email, phone, property_type, service_type,
      property_address, estimated_project_size, preferred_start_date,
      message, status, source
    ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,'new','website')
    RETURNING id`,
    [
      payload.full_name,
      payload.email,
      payload.phone,
      payload.property_type,
      payload.service_type,
      payload.property_address,
      payload.estimated_project_size || null,
      payload.preferred_start_date || null,
      payload.message || null,
    ]
  );

  return result;
}
