import type { SVGProps } from "react";

export type ServiceIconName =
  | "nail"
  | "lotus"
  | "shears"
  | "comb"
  | "sparkle"
  | "gift"
  | "clock"
  | "pin"
  | "phone"
  | "whatsapp"
  | "share";

type IconProps = SVGProps<SVGSVGElement>;

function IconBase({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export function NailIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M9 10h6v9.2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2V10Z" />
      <path d="M10 10V6.8c0-.4.3-.8.8-.8h2.4c.5 0 .8.4.8.8V10M10.2 3h3.6v3h-3.6z" />
      <path d="M10 14h5" opacity=".45" />
    </IconBase>
  );
}

export function LotusIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 20c-2.8-2.1-4.2-4.5-4.2-7.1 0-3 1.5-6.1 4.2-9.3 2.7 3.2 4.2 6.3 4.2 9.3 0 2.6-1.4 5-4.2 7.1Z" />
      <path d="M11.4 20C7.9 20 4.8 18.5 2 15.5c.2-3 1.5-5.5 3.8-7.4 2.1 1.5 3.5 3.3 4.1 5.4M12.6 20c3.5 0 6.6-1.5 9.4-4.5-.2-3-1.5-5.5-3.8-7.4-2.1 1.5-3.5 3.3-4.1 5.4" />
      <path d="M5 20h14" opacity=".45" />
    </IconBase>
  );
}

export function ShearsIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="6" cy="7" r="3" />
      <circle cx="6" cy="17" r="3" />
      <path d="m8.5 8.5 11 7.5M8.5 15.5l11-7.5M12 12l2.2 1.5" />
    </IconBase>
  );
}

export function CombIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M5 3h14a2 2 0 0 1 2 2v4H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
      <path d="M5 9v12M8 9v9M11 9v12M14 9v9M17 9v12M20 9v9" />
    </IconBase>
  );
}

export function SparkleIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 2c.7 5.6 4.4 9.3 10 10-5.6.7-9.3 4.4-10 10-.7-5.6-4.4-9.3-10-10 5.6-.7 9.3-4.4 10-10Z" />
      <path d="M19 2v4M21 4h-4" opacity=".55" />
    </IconBase>
  );
}

export function GiftIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M3 10h18v11H3zM2 6h20v4H2zM12 6v15" />
      <path d="M12 6H8.5A2.5 2.5 0 1 1 11 3.5L12 6ZM12 6h3.5A2.5 2.5 0 1 0 13 3.5L12 6Z" />
    </IconBase>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </IconBase>
  );
}

export function PinIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </IconBase>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M7.2 3H4.7C3.8 3 3 3.8 3.1 4.7 4 13.1 10.9 20 19.3 20.9c.9.1 1.7-.7 1.7-1.6v-2.5l-4.2-1.4-1.2 2a14.6 14.6 0 0 1-9-9l2-1.2L7.2 3Z" />
    </IconBase>
  );
}

export function WhatsAppIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.5-4.7a8.5 8.5 0 1 1 16-4.2Z" />
      <path d="M8 7.5c.2-.4.4-.4.7-.4h.5l1 2.4-.8 1c.7 1.5 1.8 2.6 3.3 3.3l.9-1 2.4 1.1v.7c0 .8-.7 1.5-1.5 1.5-4.3-.2-7.8-3.7-8-8 0-.3.2-.6.5-.6Z" fill="currentColor" stroke="none" />
    </IconBase>
  );
}

export function ShareIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="18" cy="5" r="2.5" />
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="19" r="2.5" />
      <path d="m8.2 10.8 7.6-4.5M8.2 13.2l7.6 4.5" />
    </IconBase>
  );
}

export function LogoMark(props: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" {...props}>
      <rect width="48" height="48" rx="14" fill="#09090B" />
      <path d="M24 33c-4-3-6-6.7-6-10.7 0-4.2 2.2-8.7 6-12.8 3.8 4.1 6 8.6 6 12.8 0 4-2 7.7-6 10.7Z" stroke="#F9A8D4" strokeWidth="1.8" />
      <path d="M23 34c-5.4.2-9.8-1.8-13.5-6 .4-4.2 2.2-7.4 5.5-9.7 3.1 2.2 5 4.8 5.7 7.8M25 34c5.4.2 9.8-1.8 13.5-6-.4-4.2-2.2-7.4-5.5-9.7-3.1 2.2-5 4.8-5.7 7.8" stroke="#DB2777" strokeWidth="1.8" strokeLinecap="round" />
      <path d="m16 36 16-20M16 16l16 20" stroke="white" strokeWidth="1.25" strokeLinecap="round" opacity=".9" />
      <circle cx="14" cy="14" r="2.3" stroke="white" strokeWidth="1.25" />
      <circle cx="14" cy="38" r="2.3" stroke="white" strokeWidth="1.25" />
    </svg>
  );
}

export function ServiceIcon({ name, ...props }: { name: ServiceIconName } & IconProps) {
  const icons = {
    nail: NailIcon,
    lotus: LotusIcon,
    shears: ShearsIcon,
    comb: CombIcon,
    sparkle: SparkleIcon,
    gift: GiftIcon,
    clock: ClockIcon,
    pin: PinIcon,
    phone: PhoneIcon,
    whatsapp: WhatsAppIcon,
    share: ShareIcon,
  };
  const Icon = icons[name];
  return <Icon {...props} />;
}
