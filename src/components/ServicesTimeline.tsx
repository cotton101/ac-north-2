"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import ServiceIcon from "./ServiceIcon";

type Item = { slug: string; name: string; text: string };

/**
 * Vertical list of services joined by a line that fills in as the section scrolls
 * past. The fill is stretched with a transform written straight to the element, so
 * scrolling never re-renders the list. On phones the line is simply shown full.
 */
export default function ServicesTimeline({ items }: { items: Item[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 48rem)");
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = ref.current;
      const fill = fillRef.current;
      if (!el || !fill) return;
      if (!desktop.matches) {
        fill.style.transform = "scaleY(1)";
        return;
      }
      const r = el.getBoundingClientRect();
      const mid = window.innerHeight * 0.55;
      const progress = Math.min(1, Math.max(0, (mid - r.top) / r.height));
      fill.style.transform = `scaleY(${progress})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // Only listen to scrolling while the list is near the screen.
    let listening = false;
    const io = new IntersectionObserver(([entry]) => {
      const want = entry.isIntersecting && desktop.matches;
      if (want && !listening) window.addEventListener("scroll", onScroll, { passive: true });
      if (!want && listening) window.removeEventListener("scroll", onScroll);
      listening = want;
      update();
    });
    if (ref.current) io.observe(ref.current);
    desktop.addEventListener("change", onScroll);
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      desktop.removeEventListener("change", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <ol ref={ref} className="relative">
      {/* Track and fill, running through the centre of the icons */}
      <span aria-hidden="true" className="absolute bottom-6 left-[23px] top-6 w-[2px] bg-rule" />
      <span
        ref={fillRef}
        aria-hidden="true"
        className="absolute bottom-6 left-[23px] top-6 w-[2px] origin-top bg-gradient-to-b from-sky via-blue to-navy will-change-transform"
        style={{ transform: "scaleY(0)" }}
      />
      {items.map((s) => (
        <li key={s.slug} className="relative grid grid-cols-[48px_1fr] gap-6 pb-14 last:pb-0 sm:gap-8">
          <Link href={`/what-we-do/${s.slug}`} aria-hidden="true" tabIndex={-1} className="relative bg-paper py-1">
            <ServiceIcon slug={s.slug} size={48} />
          </Link>
          <div>
            <h3 className="text-xl font-semibold tracking-[-0.01em]">
              <Link href={`/what-we-do/${s.slug}`} className="hover:text-sky">
                {s.name}
              </Link>
            </h3>
            <p className="mt-2.5 max-w-lg text-[0.9375rem] leading-relaxed text-muted">{s.text}</p>
            <Link href={`/what-we-do/${s.slug}`} className="more mt-4 text-ink hover:text-sky">
              Read more <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </li>
      ))}
    </ol>
  );
}
