"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

/** Native scroll-snap track with arrow buttons; children are the slides. */
export default function Carousel({ children, head }: { children: React.ReactNode; head?: React.ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const slide = el.firstElementChild as HTMLElement | null;
    el.scrollBy({ left: dir * ((slide?.offsetWidth ?? 400) + 20), behavior: "smooth" });
  };
  const btn = "grid size-12 place-items-center rounded-full bg-white border border-line transition hover:bg-ink hover:text-white";
  return (
    <div>
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-end justify-between gap-6 px-5">
        <div>{head}</div>
        <div className="flex shrink-0 gap-2">
          <button className={btn} onClick={() => go(-1)} aria-label="Previous">
            <ArrowLeft className="size-5" />
          </button>
          <button className={btn} onClick={() => go(1)} aria-label="Next">
            <ArrowRight className="size-5" />
          </button>
        </div>
      </div>
      <div
        ref={track}
        className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:px-[max(20px,calc((100vw-1200px)/2))]"
      >
        {children}
      </div>
    </div>
  );
}
