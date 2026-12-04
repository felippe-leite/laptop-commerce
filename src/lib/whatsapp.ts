export function openWhatsApp(message: string) {
  const phone = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
  if (!phone) {
    window.alert("Configure NEXT_PUBLIC_WHATSAPP_NUMBER no arquivo .env.local antes de publicar.");
    return;
  }

  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}
