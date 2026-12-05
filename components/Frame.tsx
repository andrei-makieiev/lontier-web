import Image from "next/image";

/**
 * Picture frames from the brand guidelines (Assets slides, Dec 2026):
 *  - "portrait": 01 Picture Frame. Thin frame, a second frame offset down and right, corner marks.
 *                Keeps the photo whole at 2:3, no crop, no zoom (Miriam's portrait).
 *  - "arch":     02 Picture Frame. Arch with a Warm Stone border and a thin gold outline (The House).
 *  - "print":    03 Picture Frame. Thin gold frame with a gap around a 4:5 photo (service panels).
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
      {kind === "portrait" && (
        <>
          <div className="off deco" />
          <i className="tick tl deco" />
          <i className="tick tr deco" />
          <i className="tick bl deco" />
        </>
      )}
      <div className="hair deco" />
      <div className="win" {...(kind === "portrait" ? {} : { "data-drift": "" })}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} loading={priority ? undefined : eager ? "eager" : "lazy"} style={{ objectFit: kind === "portrait" ? "contain" : "cover" }} />
      </div>
    </div>
  );
}
