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
  primary: "btn-primary",
  success: "btn-success text-success-content",
  outline: "btn-outline btn-primary",
};

export function WhatsAppButton({
  label = "Falar no WhatsApp",
  message,
  phoneNumber,
  size = "md",
  variant = "success",
  className = "",
}: WhatsAppButtonProps) {
  return (
    <a
      href={buildWhatsAppUrl(message, phoneNumber)}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn gap-2 ${SIZE_CLASSES[size]} ${VARIANT_CLASSES[variant]} ${className}`.trim()}
    >
      <WhatsAppIcon className="size-4 shrink-0" />
      <span>{label}</span>
    </a>
  );
}
