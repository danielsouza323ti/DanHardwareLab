interface WhatsAppIconProps {
  className?: string;
}

export function WhatsAppIcon({ className = "size-4" }: WhatsAppIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M2.2 21.8L3.51 16.9A9.8 9.8 0 1 1 7.1 20.49L2.2 21.8ZM4.4 19.6L7.95 19.01A8.1 8.1 0 1 0 4.98 16.05L4.4 19.6Z"
      />
      <path d="M9.2 7.5C9.5 7.5 9.7 7.6 9.9 7.9L10.7 9.7C10.8 10 10.8 10.3 10.5 10.6L9.8 11.4C10.5 12.7 11.3 13.5 12.6 14.2L13.4 13.5C13.7 13.2 14 13.2 14.3 13.3L16.1 14.1C16.4 14.3 16.5 14.5 16.5 14.8C16.5 15.9 15.6 16.8 14.4 16.8C11.1 16.8 7.2 12.9 7.2 9.6C7.2 8.4 8.1 7.5 9.2 7.5Z" />
    </svg>
  );
}
