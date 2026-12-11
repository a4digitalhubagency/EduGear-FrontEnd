import Image from "next/image";
import { cn } from "../lib/utils";

interface EduGearLogoProps {
  /** "mark" = full colour (use on light backgrounds). "outline" = all white (use on the dark navy panel). */
  variant?: "mark" | "outline";
  /** Show the full wordmark instead of the standalone symbol. */
  withWordmark?: boolean;
  className?: string;
}

export function EduGearLogo({
  variant = "mark",
  withWordmark = false,
  className,
}: EduGearLogoProps) {
  const isOutline = variant === "outline";
  const imageSrc = withWordmark
    ? isOutline
      ? "/brand/logo-white.png"
      : "/brand/logo.png"
    : isOutline
      ? "/brand/mark-white.png"
      : "/brand/mark.png";

  return (
    <Image
      src={imageSrc}
      alt="EduGear"
      width={withWordmark ? 367 : 94}
      height={80}
      unoptimized
      loading="eager"
      className={cn(withWordmark ? "h-8" : "h-11", "w-auto shrink-0", className)}
    />
  );
}
