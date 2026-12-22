import Image from "next/image";
import type { Logo } from "@/content";

// A small square org logo on black, never cropped. Decorative: the org name sits right next to it.
export default function OrgLogo({ logo, size = 48 }: { logo: Logo; size?: number }) {
  return (
    <div
      aria-hidden="true"
      className="flex shrink-0 items-center justify-center overflow-hidden rounded-[14px] bg-black"
      style={{ width: size, height: size }}
    >
      {logo.src ? (
        <Image
          src={logo.src}
          alt=""
          width={size}
          height={size}
          className={logo.cover ? "h-full w-full object-contain" : "h-full w-full object-contain p-1.5"}
        />
      ) : (
        <span className="text-sm font-bold text-muted">{logo.initials}</span>
      )}
    </div>
  );
}
