"use client";

import { useState } from "react";
import Image from "next/image";

/* 14rem on large screens, where the root font size grows at 1.09vw. */
const SIZES =
  "(min-width: 1024px) max(224px, 15.3vw), (min-width: 640px) 144px, 88px";

interface PortraitProps {
  now: string;
  then: string;
  name: string;
  className?: string;
}

/**
 * Current photo that crossfades to a childhood photo on hover or keyboard
 * focus. Touch screens have no hover, so a tap toggles it instead.
 */
export default function Portrait({
  now,
  then,
  name,
  className = "",
}: PortraitProps) {
  const [showThen, setShowThen] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setShowThen((v) => !v)}
      aria-pressed={showThen}
      aria-label={`Photo of ${name}. Show childhood photo`}
      className={`group relative block aspect-square cursor-default overflow-hidden rounded-md bg-[#e8e2da] outline-offset-4 ${className}`}
    >
      <Image
        src={now}
        alt=""
        fill
        priority
        sizes={SIZES}
        className="object-cover"
      />
      <Image
        src={then}
        alt=""
        fill
        sizes={SIZES}
        className={`object-cover transition-opacity duration-500 ease-out group-focus-visible:opacity-100 motion-reduce:transition-none [@media(hover:hover)]:group-hover:opacity-100 ${
          showThen ? "opacity-100" : "opacity-0"
        }`}
      />
    </button>
  );
}
