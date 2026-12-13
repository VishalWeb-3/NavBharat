"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

const q = <T extends Element = HTMLElement>(s: string) => gsap.utils.toArray<T>(s);

/**
 * One place for every page animation. Markup opts in with data attributes:
 * data-hero (stagger children on load), data-reveal[=up|scale|left|right],
 * data-count, data-bar, data-words, data-float, data-scrub-scale.
 */
export default function Animations() {

  useGSAP(
    () => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const ease = "power3.out";

      q("[data-hero]").forEach((el) =>
        gsap.fromTo(
          el.children,
          { opacity: 0, y: 60, filter: "blur(8px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 1, stagger: 0.12, ease, delay: 0.1 },
        ),
      );

      const from = {
        up: { y: 50 },
        scale: { scale: 0.9, y: 20 },
        left: { x: -60 },
        right: { x: 60 },
      } as const;
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 88%",
        once: true,
        onEnter: (els) =>
          els.forEach((el, i) => {
            const kind = ((el as HTMLElement).dataset.reveal || "up") as keyof typeof from;
            gsap.fromTo(el, { opacity: 0, ...from[kind] }, { opacity: 1, x: 0, y: 0, scale: 1, duration: 0.9, delay: i * 0.1, ease });
          }),
      });

      q("[data-count]").forEach((el) => {
        const obj = { v: 0 };
        gsap.to(obj, {
          v: Number(el.dataset.count),
          duration: 2,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => (el.textContent = Math.round(obj.v).toLocaleString("en-IN")),
        });
      });

      q("[data-bar]").forEach((el) =>
        gsap.fromTo(
          el,
          { width: "0%" },
          { width: `${el.dataset.bar}%`, duration: 1.8, ease: "power2.inOut", scrollTrigger: { trigger: el, start: "top 90%", once: true } },
        ),
      );

      q("[data-words]").forEach((el) => {
        const split = SplitText.create(el, { type: "words" });
        gsap.fromTo(
          split.words,
          { opacity: 0.15 },
          { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true } },
        );
      });

      q("[data-float]").forEach((el, i) =>
        gsap.to(el, { y: -14, rotate: i % 2 ? 6 : -6, duration: 2.4 + (i % 3) * 0.4, ease: "sine.inOut", repeat: -1, yoyo: true }),
      );

      q("[data-scrub-scale]").forEach((el) =>
        gsap.fromTo(
          el,
          { scale: 0.82, rotateX: 18, transformPerspective: 1200 },
          { scale: 1, rotateX: 0, ease: "none", scrollTrigger: { trigger: el, start: "top 95%", end: "top 30%", scrub: true } },
        ),
      );

      ScrollTrigger.refresh();
    },
    [],
  );

  return null;
}
