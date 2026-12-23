import Image from "next/image";

/**
 * Device frames for real project screenshots (redesign 2026-12): a slim browser window and a phone with a dark
 * bezel. Both are pure CSS around a next/image, so they stay sharp and light. Decorative chrome is aria-hidden;
 * the image alt names what is shown.
 */
export function Browser({
  src,
  alt,
  domain,
  sizes,
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  domain: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden rounded-[10px] bg-white shadow-[0_40px_80px_-40px_rgb(10_22_34/0.55),0_0_0_1px_rgb(27_45_62/0.08)] ${className}`}>
      <div aria-hidden="true" className="flex h-7 items-center gap-1.5 border-b border-black/5 bg-[#f4f6f8] px-3 sm:h-8">
        <span className="h-2 w-2 rounded-full bg-[#d5dbe1]" />
        <span className="h-2 w-2 rounded-full bg-[#d5dbe1]" />
        <span className="h-2 w-2 rounded-full bg-[#d5dbe1]" />
        <span className="mx-auto truncate rounded-md bg-white px-3 py-0.5 text-[10.5px] text-muted ring-1 ring-black/5 sm:text-[11px]">{domain}</span>
        <span className="w-8" />
      </div>
      <div className="relative aspect-[16/10] bg-bg-2">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          loading={priority ? "eager" : undefined}
          fetchPriority={priority ? "high" : undefined}
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}

export function Phone({ src, alt, sizes, priority = false, className = "" }: { src: string; alt: string; sizes: string; priority?: boolean; className?: string }) {
  return (
    <div className={`rounded-[1.6rem] bg-[#0f1a24] p-[5px] shadow-[0_30px_60px_-24px_rgb(10_22_34/0.7)] ring-1 ring-white/10 sm:rounded-[2rem] sm:p-[6px] ${className}`}>
      <div className="relative aspect-[390/844] overflow-hidden rounded-[1.3rem] bg-white sm:rounded-[1.65rem]">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          loading={priority ? "eager" : undefined}
          fetchPriority={priority ? "high" : undefined}
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}

/** Screenshot paths of a project in /public/referenzen/projekte (taken from the live sites). */
export function shots(key: string) {
  return { desktop: `/referenzen/projekte/${key}-desktop.webp`, mobile: `/referenzen/projekte/${key}-mobile.webp` };
}
