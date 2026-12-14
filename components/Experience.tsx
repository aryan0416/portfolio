"use client";

import { useEffect, useRef, useState } from "react";
import { experience } from "@/content";

/**
 * Internships laid out along a winding "snake" line. Cards alternate left and
 * right on wide screens and stack in one column on small ones. The SVG path is
 * measured from the cards, so it always passes the inner edge of each card.
 * lib/animations.ts draws the line with the scroll and pops each card in.
 */
export function Experience() {
  const listRef = useRef<HTMLOListElement>(null);
  const [path, setPath] = useState({ d: "", width: 0, height: 0 });

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const measure = () => {
      const box = list.getBoundingClientRect();
      const wide = window.matchMedia("(min-width: 768px)").matches;
      const centre = wide ? box.width / 2 : 12;
      const swing = wide ? 96 : 8; // wide: reach the inner edge of each card

      const nodes = Array.from(list.querySelectorAll<HTMLElement>("[data-node]")).map((el, i) => {
        const r = el.getBoundingClientRect();
        const side = i % 2 === 0 ? -1 : 1;
        return { x: centre + side * swing, y: r.top - box.top + 36 };
      });
      if (nodes.length === 0) return;

      // Smooth S-curves between nodes: vertical tangents give the snake its swing.
      let d = `M ${centre} 0`;
      let prev = { x: centre, y: 0 };
      for (const n of [...nodes, { x: centre, y: box.height }]) {
        const mid = (n.y - prev.y) / 2;
        d += ` C ${prev.x} ${prev.y + mid}, ${n.x} ${n.y - mid}, ${n.x} ${n.y}`;
        prev = n;
      }
      setPath({ d, width: box.width, height: box.height });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  return (
    <div data-snake="" className="relative">
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-visible"
        width={path.width}
        height={path.height}
      >
        {/* Faint full track, with the accent line drawn over it as you scroll */}
        <path d={path.d} fill="none" stroke="var(--color-rule)" strokeWidth="1" />
        <path
          data-snake-line=""
          d={path.d}
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>

      <ol ref={listRef} className="relative space-y-10 md:space-y-0">
        {experience.map((job, i) => (
          <li
            key={`${job.org}-${job.dates}`}
            className={`pl-10 md:w-1/2 md:pl-0 ${i > 0 ? "md:-mt-16" : ""} ${i % 2 === 0 ? "md:pr-24" : "md:ml-auto md:pl-24"}`}
          >
            <article
              data-node=""
              data-pop=""
              className="group rounded-sm border border-rule bg-paper p-6 transition-[border-color,translate] duration-300 hover:-translate-y-1 hover:border-accent"
            >
              <p className="label">
                {job.dates}
                <span className="ml-4">{job.location}</span>
              </p>
              <h3 className="mt-3 font-serif text-2xl leading-tight transition-colors duration-300 group-hover:text-accent">
                {job.role}
              </h3>
              <p className="mt-1 text-muted">{job.org}</p>
              <ul className="mt-4 space-y-2 text-[0.95rem]">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>
    </div>
  );
}
