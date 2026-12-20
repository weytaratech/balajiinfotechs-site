type IconProps = { className?: string };

function Base({ className, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

export function PhoneIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8 9.6a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2z" />
    </Base>
  );
}

export function MailIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </Base>
  );
}

export function MapPinIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </Base>
  );
}

export function CheckIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <path d="M20 6 9 17l-5-5" />
    </Base>
  );
}

export function ArrowRightIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </Base>
  );
}

export function ClockIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 3" />
    </Base>
  );
}

export function WhatsAppIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.04 2a9.8 9.8 0 0 0-8.48 14.7L2 22l5.45-1.43A9.9 9.9 0 1 0 12.04 2Zm5.78 14.1c-.24.68-1.4 1.29-1.94 1.36-.5.07-1.15.1-1.85-.11-.43-.13-.98-.32-1.68-.63-2.96-1.28-4.9-4.27-5.05-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.58.81 1.98.88 2.12.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.29.75 1.23 1.61 1.99 1.11.99 2.05 1.29 2.34 1.44.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.66-.15.27.1 1.71.81 2.01.96.29.15.48.22.55.34.07.12.07.69-.17 1.37Z" />
    </svg>
  );
}

export function ProductIcon({ name, className }: IconProps & { name: string }) {
  switch (name) {
    case "camera":
      return (
        <Base className={className}>
          <path d="M3 7h4l2-3h6l2 3h4v12H3z" />
          <circle cx="12" cy="13" r="3.5" />
        </Base>
      );
    case "face":
      return (
        <Base className={className}>
          <circle cx="12" cy="12" r="9" />
          <path d="M8.5 9h.01M15.5 9h.01M8.5 14a4 4 0 0 0 7 0" />
          <path d="M12 3v3m-9 4h3m15 0h3" />
        </Base>
      );
    case "lock":
      return (
        <Base className={className}>
          <rect x="4" y="11" width="16" height="10" rx="2" />
          <path d="M8 11V7a4 4 0 0 1 8 0v4" />
          <circle cx="12" cy="16" r="1" />
        </Base>
      );
    case "video":
      return (
        <Base className={className}>
          <rect x="2" y="3" width="20" height="18" rx="2" />
          <circle cx="12" cy="13" r="1" />
          <path d="M12 7v4" />
        </Base>
      );
    case "key":
      return (
        <Base className={className}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
          <circle cx="12" cy="9" r="1" />
        </Base>
      );
    case "speaker":
      return (
        <Base className={className}>
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="12" cy="12" r="1" />
          <path d="M12 3v2" />
        </Base>
      );
    case "panel":
      return (
        <Base className={className}>
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <path d="M8 9h8M8 13h8M8 17h5" />
        </Base>
      );
    case "bolt":
      return (
        <Base className={className}>
          <rect x="6" y="3" width="12" height="18" rx="2" />
          <path d="M13 6 9 12h4l-1 6 4-8h-4z" />
          <path d="M9 21v2m6-2v2" />
        </Base>
      );
    case "network":
      return (
        <Base className={className}>
          <circle cx="12" cy="5" r="2" />
          <circle cx="5" cy="19" r="2" />
          <circle cx="19" cy="19" r="2" />
          <path d="M12 7v4m0 0-5 6m5-6 5 6" />
        </Base>
      );
    case "server":
      return (
        <Base className={className}>
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <path d="M7 7h10M7 11h10M7 15h10" />
        </Base>
      );
    default:
      return (
        <Base className={className}>
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8 9.6a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2z" />
        </Base>
      );
  }
}
