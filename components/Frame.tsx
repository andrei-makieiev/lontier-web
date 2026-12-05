import Image from "next/image";

/**
 * The one image frame of the design system: a photograph plus a single
 * hairline 14px outside it. "print" is 4:5; "arch" is used once (The House);
 * "portrait" keeps the photo whole at 2:3 with no crop and no zoom (Miriam's portrait).
 */
export function Frame({
  kind = "print",
  src,
  alt,
  sizes,
  priority = false,
  eager = false,
}: {
  kind?: "print" | "arch" | "portrait";
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  /** Load now even if hidden (used for the closed service panels once the section is near). */
  eager?: boolean;
}) {
  return (
    <div className={kind === "portrait" ? "print portrait" : kind} data-frame="">
      <div className="hair deco" />
      <div className="win" {...(kind === "portrait" ? {} : { "data-drift": "" })}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} loading={priority ? undefined : eager ? "eager" : "lazy"} style={{ objectFit: kind === "portrait" ? "contain" : "cover" }} />
      </div>
    </div>
  );
}
