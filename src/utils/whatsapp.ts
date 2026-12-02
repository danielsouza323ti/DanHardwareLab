export const DEFAULT_WHATSAPP_NUMBER = (
  import.meta.env.VITE_WHATSAPP_NUMBER ?? ""
).replace(/\D/g, "");

export function buildWhatsAppUrl(
  message = "Olá! Gostaria de solicitar um orçamento na Dan Hardware Lab.",
  phoneNumber = DEFAULT_WHATSAPP_NUMBER,
) {
  const cleanNumber = phoneNumber.replace(/\D/g, "");
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}