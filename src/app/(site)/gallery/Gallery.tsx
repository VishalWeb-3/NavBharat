/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import { img } from "@/lib/content";

const photos: [string, string][] = [
  [img.classroom, "Academics"], [img.lab, "Academics"], [img.library, "Campus"], [img.track, "Sports"],
  [img.classStudents, "Academics"], [img.campus2, "Campus"], [img.football, "Sports"], [img.hostel, "Hostel"],
  [img.cafeteria, "Hostel"], [img.studyGroup, "Events"], [img.graduation, "Events"], [img.campus3, "Campus"],
  [img.cycling, "Sports"], [img.friends, "Events"], [img.lectureHall, "Academics"], [img.books, "Campus"],
];
const tabs = ["All", "Academics", "Campus", "Hostel", "Sports", "Events"];

export default function Gallery() {
  const [tab, setTab] = useState("All");
  const shown = photos.filter(([, t]) => tab === "All" || t === tab);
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
        {shown.map(([src, t], i) => (
          <figure key={src} className="group relative mb-5 break-inside-avoid overflow-hidden rounded-[4px]">
            <img src={src} alt={t} loading="lazy" className={`w-full object-cover transition duration-700 group-hover:scale-105 ${i % 3 === 1 ? "aspect-[3/4]" : "aspect-[4/3]"}`} />
            <figcaption className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-[14px] font-medium opacity-0 transition group-hover:opacity-100">{t}</figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
