/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";

type Item = { id: number; category: string; alt: string; src?: string; video?: string };
const tabs = ["All", "Academics", "Campus", "Hostel", "Sports", "Events"];

export default function Gallery({ items }: { items: Item[] }) {
  const [tab, setTab] = useState("All");
  const shown = items.filter((i) => tab === "All" || i.category === tab);
  return (
    <>
      <div className="flex flex-wrap justify-center gap-2">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-full px-5 py-2.5 font-medium transition ${tab === t ? "bg-ink text-white" : "bg-cream hover:bg-yellow"}`}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
        {shown.map(({ id, category, alt, src, video }, i) => (
          <figure key={id} className="group relative mb-5 break-inside-avoid overflow-hidden rounded-[4px]">
            {video ? (
              <iframe src={`https://www.youtube-nocookie.com/embed/${video}`} title={alt} loading="lazy" allowFullScreen className="aspect-video w-full" />
            ) : (
              <img src={src} alt={alt} loading="lazy" className={`w-full object-cover transition duration-700 group-hover:scale-105 ${i % 3 === 1 ? "aspect-[3/4]" : "aspect-[4/3]"}`} />
            )}
            <figcaption className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-[14px] font-medium opacity-0 transition group-hover:opacity-100">{category}</figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
