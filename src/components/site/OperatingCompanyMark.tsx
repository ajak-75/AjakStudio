import Image from "next/image";

import { brand } from "@/config/brand";
import { cn } from "@/lib/utils";

/**
 * The operating company's own wordmark — the official SW Global logo, on a
 * transparent sheet so it sits on hanji and porcelain alike without a box.
 *
 * The studio stays the first line wherever this appears; the mark is the
 * quiet line under it, at a size where the orbit and the arrow still read.
 * `alt` carries the company name, so the mark is never decoration.
 */
export function OperatingCompanyMark({
  className,
  logoHeight = 22,
  label = true,
  labelClassName,
}: {
  className?: string;
  /** Rendered height of the wordmark in px; width follows the logo's own ratio. */
  logoHeight?: number;
  /** Show the quiet "OPERATED BY" line above the mark. */
  label?: boolean;
  labelClassName?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-2.5", className)}>
      {label ? (
        <span
          className={cn(
            "font-sans text-[0.5625rem] uppercase leading-none tracking-[0.18em] text-brass",
            labelClassName,
          )}
        >
          Operated by
        </span>
      ) : null}
      <Image
        src={brand.parent.logo.src}
        alt={brand.parent.name}
        width={brand.parent.logo.width}
        height={brand.parent.logo.height}
        className="w-auto self-start"
        style={{ height: `${logoHeight}px` }}
        priority={false}
      />
    </div>
  );
}
