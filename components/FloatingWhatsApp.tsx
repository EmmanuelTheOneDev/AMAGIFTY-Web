"use client";

import { useOverlayBlocked } from "@/components/experience/useOverlayBlocked";
import { buildWhatsAppUrl, defaultWhatsAppMessage } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(defaultWhatsAppMessage());
  const blocked = useOverlayBlocked(".site-footer");
  return (
    <a
      href={href}
      className={`floating-whatsapp ${blocked ? "floating-whatsapp-hidden" : ""}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.52 3.48A11.94 11.94 0 0 0 12.02 0C5.4 0 .02 5.37 0 11.98c0 2.11.55 4.17 1.6 5.99L-.08 24l6.17-1.62a11.95 11.95 0 0 0 5.73 1.46h.01c6.6 0 11.98-5.38 12-11.99a11.9 11.9 0 0 0-3.31-8.37ZM12.03 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.66.96.98-3.57-.24-.37a9.86 9.86 0 0 1-1.52-5.25C2.2 6.52 6.6 2.12 12.04 2.12c2.64 0 5.12 1.03 6.98 2.9a9.8 9.8 0 0 1 2.9 6.98c-.01 5.42-4.43 9.82-9.89 9.82Zm5.42-7.36c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
      </svg>
      <span>Chat with us</span>
    </a>
  );
}
