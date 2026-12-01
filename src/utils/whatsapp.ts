// Substitua pelo número oficial do laboratório com DDI + DDD (ex.: 5511999999999)
export const DEFAULT_WHATSAPP_NUMBER = "5500000000000";

export function buildWhatsAppUrl(
  message = "Olá! Gostaria de solicitar um orçamento na Dan Hardware Lab.",
  phoneNumber = DEFAULT_WHATSAPP_NUMBER,
) {
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}
