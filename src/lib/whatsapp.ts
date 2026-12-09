export const WHATSAPP_NUMBER = "556190223408";
export const WHATSAPP_DIRECT_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const WHATSAPP_CATALOG_URL = `https://wa.me/c/${WHATSAPP_NUMBER}`;
export const INSTAGRAM_URL = "https://www.instagram.com/castroinfor/";

export function getWhatsAppMessageUrl(message: string) {
  const phone = (
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || WHATSAPP_NUMBER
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
