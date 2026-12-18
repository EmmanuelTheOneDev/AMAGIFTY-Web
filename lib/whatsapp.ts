import { site } from "./site";

export function normalizeWhatsAppNumber(value: string): string {
  return value.replace(/\D/g, "");
}

/**
 * Build a WhatsApp handoff URL. If the international number is not configured,
 * fall back to the share endpoint so the prefilled text is still available.
 * The number must never be guessed.
 */
export function buildWhatsAppUrl(message: string): string {
  const text = encodeURIComponent(message);
  const number = normalizeWhatsAppNumber(site.whatsappNumber);
  if (number) return `https://wa.me/${number}?text=${text}`;
  return `https://wa.me/?text=${text}`;
}

export function defaultWhatsAppMessage(): string {
  return `Hello AMAGIFTY Visuals & Events, I would like to make an enquiry.`;
}

export function eventEnquiryMessage(fields: Record<string, string>): string {
  const lines = [
    "Hello AMAGIFTY Visuals & Events,",
    "I would like to book event coverage/content creation.",
    "",
    `Name: ${fields.name || ""}`,
    `Phone/WhatsApp: ${fields.phone || ""}`,
    `Event type: ${fields.eventType || ""}`,
    `Event date: ${fields.eventDate || ""}`,
    `Number of event days: ${fields.days || "Not specified"}`,
    `Approximate coverage hours: ${fields.coverageHours || "Not specified"}`,
    `Event location: ${fields.location || ""}`,
    `Preferred package: ${fields.packageName || "Custom quote / not sure"}`,
    `Add-ons of interest: ${fields.addOns || "None specified"}`,
    `Guest/count or scale: ${fields.scale || ""}`,
    `Budget range (optional): ${fields.budget || "Not specified"}`,
    "",
    "Details:",
    fields.details || "",
    "",
    "Please let me know availability and next steps. Thank you.",
  ];
  return lines.join("\n");
}

export function socialQuoteMessage(fields: Record<string, string>): string {
  const lines = [
    "Hello AMAGIFTY Visuals & Events,",
    "I would like to request a social media management quote.",
    "",
    `Name: ${fields.name || ""}`,
    `Phone/WhatsApp: ${fields.phone || ""}`,
    `I am enquiring as: ${fields.clientType || ""}`,
    `Engagement type: ${fields.engagement || "Not specified"}`,
    `Platform(s): ${fields.platforms || ""}`,
    `Current profile links: ${fields.profileLinks || "Not provided"}`,
    `What I need help with: ${fields.services || ""}`,
    `Content source: ${fields.contentSource || "Not specified"}`,
    `Publishing / approval workflow: ${fields.workflow || "Not specified"}`,
    `Preferred start: ${fields.start || ""}`,
    `Budget range (optional): ${fields.budget || "Not specified"}`,
    "",
    "Goals / requirements:",
    fields.goals || "",
    "",
    "Please share a custom quote and next steps. Thank you.",
  ];
  return lines.join("\n");
}
