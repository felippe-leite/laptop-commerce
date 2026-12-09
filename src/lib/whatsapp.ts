export const WHATSAPP_CATALOG_URL = "https://wa.me/c/556190223408";

export function getWhatsAppMessageUrl(message: string) {
  const phone = (
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "556190223408"
  ).replace(/\D/g, "");

  return phone ? `https://wa.me/${phone}?text=${encodeURIComponent(message)}` : null;
}

export function openWhatsApp(message: string) {
  const url = getWhatsAppMessageUrl(message);
  if (!url) {
    window.alert("Configure NEXT_PUBLIC_WHATSAPP_NUMBER no arquivo .env.local antes de publicar.");
    return;
  }

  window.open(url, "_blank", "noopener,noreferrer");
}
