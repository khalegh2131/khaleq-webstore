type IconProps = { className?: string; size?: number };

const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
});

export function SearchIcon({ className, size = 18 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16l4.5 4.5" />
    </svg>
  );
}

export function CartIcon({ className, size = 20 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M3 4h2.2l2.1 10.4a1.6 1.6 0 001.6 1.3h7.6a1.6 1.6 0 001.6-1.2L20 7.5H6" />
      <circle cx="9.5" cy="19.5" r="1.2" />
      <circle cx="17.5" cy="19.5" r="1.2" />
    </svg>
  );
}

export function PhoneIcon({ className, size = 16 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M6 3.5h3l1.4 3.6-2 1.4a11 11 0 005.1 5.1l1.4-2 3.6 1.4v3a2 2 0 01-2.2 2A15.5 15.5 0 014 5.7 2 2 0 016 3.5z" />
    </svg>
  );
}

export function MailIcon({ className, size = 16 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <rect x="3" y="5.5" width="18" height="13" rx="1" />
      <path d="M3.6 6.4L12 12.6l8.4-6.2" />
    </svg>
  );
}

export function ArrowIcon({ className, size = 16 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M4 12h15" />
      <path d="M13.5 6.5L19 12l-5.5 5.5" />
    </svg>
  );
}

export function DownloadIcon({ className, size = 16 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M12 4v10" />
      <path d="M8 10.5l4 4 4-4" />
      <path d="M4.5 19.5h15" />
    </svg>
  );
}

export function CheckIcon({ className, size = 16 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M4.5 12.5l5 5 10-11" />
    </svg>
  );
}

export function MenuIcon({ className, size = 20 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function WhatsAppIcon({ className, size = 16 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M20.4 11.7a8.4 8.4 0 01-12.5 7.4L3.6 20.4l1.3-4.2a8.4 8.4 0 1115.5-4.5z" />
      <path d="M9.2 8.6c.2-.5.5-.5.8-.5h.4c.2 0 .3.1.4.3l.7 1.5c.1.2 0 .4-.1.5l-.4.5c-.1.1-.2.3 0 .6.4.6 1 1.3 1.8 1.7.3.2.4.1.5 0l.5-.5c.2-.2.3-.2.5-.1l1.5.7c.2.1.3.2.3.4 0 .4-.2 1.1-.6 1.4-.4.3-1 .4-1.5.3-1.3-.2-2.6-1-3.7-2-1-1-1.6-2.1-1.7-3.1 0-.5.2-1 .6-1.7z" />
    </svg>
  );
}

export function TelegramIcon({ className, size = 16 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M20.9 4.3L3.5 10.9c-.6.2-.6 1 .1 1.2l4.4 1.4 1.6 4.6c.2.6 1 .7 1.4.1l2.2-3.1 4.4 3.2c.5.4 1.2.1 1.3-.5l1.9-12.6c.1-.6-.5-1.1-.9-.9z" />
      <path d="M8 13.5l10-7.1-7.3 7.6" />
    </svg>
  );
}

export function BrandMark({ size = 30 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 512 512"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="bmGold" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#fcf2c8" />
          <stop offset="0.18" stopColor="#efd17c" />
          <stop offset="0.42" stopColor="#d9a93c" />
          <stop offset="0.64" stopColor="#b6811d" />
          <stop offset="0.82" stopColor="#e9c76c" />
          <stop offset="1" stopColor="#9c6c16" />
        </linearGradient>
      </defs>
      <g stroke="#dfe5ea" strokeWidth="7" strokeLinejoin="miter" strokeLinecap="square">
        <path d="M112 96h84v320h-84z" fill="url(#bmGold)" />
        <path d="M196 214 396 96v78L196 292z" fill="url(#bmGold)" />
        <path d="M196 220 396 338v78L196 298z" fill="url(#bmGold)" />
      </g>
    </svg>
  );
}
