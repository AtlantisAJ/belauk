"use client";

import Image from "next/image";
import { useState } from "react";

export function LotGallery({ images, title }: { images: string[]; title: string }) {
  const [active, setActive] = useState(0);

  return (
    <div className="space-y-3">
      <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] bg-[#d8dee6]">
        <Image
          src={images[active] ?? images[0]}
          alt={`${title} — фото ${active + 1}`}
          fill
          priority
          sizes="(max-width:1024px) 100vw, 60vw"
          className="object-cover"
        />
        <div className="absolute bottom-3 right-3 rounded-full bg-black/55 px-3 py-1 text-xs text-white backdrop-blur">
          {active + 1} / {images.length}
        </div>
      </div>
      <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
        {images.map((src, index) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(index)}
            className={`relative aspect-[4/3] overflow-hidden rounded-xl border transition ${
              index === active
                ? "border-[color:var(--accent)] ring-2 ring-[color:var(--accent)]/40"
                : "border-transparent opacity-80 hover:opacity-100"
            }`}
          >
            <Image src={src} alt="" fill sizes="120px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
