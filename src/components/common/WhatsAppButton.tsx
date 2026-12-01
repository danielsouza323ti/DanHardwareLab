import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { buildWhatsAppUrl } from "@/utils/whatsapp";

interface WhatsAppButtonProps {
  label?: string;
  message?: string;
  phoneNumber?: string;
  size?: "sm" | "md" | "lg";
  variant?: "primary" | "success" | "outline";
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<WhatsAppButtonProps["size"]>, string> = {
  sm: "btn-sm",
  md: "btn-md",
  lg: "btn-lg",
};

const VARIANT_CLASSES: Record<
  NonNullable<WhatsAppButtonProps["variant"]>,
  string
> = {
  primary:
    "bg-primary text-primary-content border border-primary/80 hover:bg-accent hover:border-accent shadow-[0_8px_24px_-8px_rgba(212,154,106,0.5)]",
  success:
    "border border-emerald-500/35 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25 hover:border-emerald-400/50",
  outline:
    "border border-primary/40 bg-primary/10 text-primary hover:bg-primary hover:text-primary-content hover:border-primary",
};

export function WhatsAppButton({
  label = "Falar no WhatsApp",
  message,
  phoneNumber,
  size = "md",
  variant = "primary",
  className = "",
}: WhatsAppButtonProps) {
  return (
    <a
      href={buildWhatsAppUrl(message, phoneNumber)}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn gap-2 transition-all ${SIZE_CLASSES[size]} ${VARIANT_CLASSES[variant]} ${className}`.trim()}
    >
      <WhatsAppIcon className="size-4 shrink-0" />
      <span>{label}</span>
    </a>
  );
}
