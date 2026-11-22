import { isDatabaseConfigured } from "@/lib/db";
import { saveContactMessage } from "@/lib/db/quotes";
import { notifyNewLead } from "@/lib/notify";
import {
  isEmail,
  isNonEmptyString,
  isPhone,
  jsonError,
  jsonOk,
} from "@/lib/utils/validate";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return jsonError("Invalid request.");
  }

  const fullName = body.fullName?.trim();
  const email = body.email?.trim();
  const message = body.message?.trim();
  const phone = body.phone?.trim() || "";

  if (!isNonEmptyString(fullName, 120)) return jsonError("Please enter your name.");
  if (!isEmail(email)) return jsonError("Please enter a valid email.");
  if (phone && !isPhone(phone)) return jsonError("Please enter a valid phone number.");
  if (!isNonEmptyString(message, 2000)) return jsonError("Please enter a message.");

  try {
    const result = await saveContactMessage({
      fullName,
      email,
      phone,
      subject: isNonEmptyString(body.subject, 160) ? body.subject.trim() : "",
      message,
    });

    await notifyNewLead({
      type: "contact",
      summary: `New contact message from ${fullName}`,
      payload: { fullName, email, phone, subject: body.subject, message },
    });

    return jsonOk({
      id: result.id,
      stored: result.persisted,
      database: isDatabaseConfigured(),
    });
  } catch (error) {
    console.error("Contact save failed:", error);
    return jsonError("Unable to send your message. Please call us.", 500);
  }
}
