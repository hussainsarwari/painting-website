import { isDatabaseConfigured } from "@/lib/db";
import { saveQuoteRequest } from "@/lib/db/quotes";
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
  const phone = body.phone?.trim();
  const propertyType = body.propertyType?.trim();
  const serviceType = body.serviceType?.trim();
  const propertyAddress = body.propertyAddress?.trim();

  if (!isNonEmptyString(fullName, 120)) return jsonError("Please enter your name.");
  if (!isEmail(email)) return jsonError("Please enter a valid email.");
  if (!isPhone(phone)) return jsonError("Please enter a valid phone number.");
  if (!isNonEmptyString(propertyType, 80)) return jsonError("Select a property type.");
  if (!isNonEmptyString(serviceType, 80)) return jsonError("Select a service.");
  if (!isNonEmptyString(propertyAddress, 255)) return jsonError("Please enter the property address.");

  try {
    const result = await saveQuoteRequest({
      fullName,
      email,
      phone,
      propertyType,
      serviceType,
      propertyAddress,
      estimatedProjectSize: isNonEmptyString(body.estimatedProjectSize, 80)
        ? body.estimatedProjectSize.trim()
        : "",
      preferredStartDate: isNonEmptyString(body.preferredStartDate, 20)
        ? body.preferredStartDate.trim()
        : "",
      message: isNonEmptyString(body.message, 2000) ? body.message.trim() : "",
    });

    await notifyNewLead({
      type: "quote",
      summary: `New quote request from ${fullName}`,
      payload: {
        fullName,
        email,
        phone,
        propertyType,
        serviceType,
        propertyAddress,
      },
    });

    return jsonOk({
      id: result.id,
      stored: result.persisted,
      database: isDatabaseConfigured(),
    });
  } catch (error) {
    console.error("Quote save failed:", error);
    return jsonError("Unable to save your request. Please call us.", 500);
  }
}
