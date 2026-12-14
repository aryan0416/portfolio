import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin);

const EASE = "power3.out";

/**
 * All scroll motion for the page, driven by GSAP + ScrollTrigger with Lenis
 * smooth scrolling. Markup opts in with data attributes:
 *
 *   data-split          heading whose lines rise out of a mask
 *   data-reveal         block that fades/lifts in (batched + staggered)
 *   data-rule           1px rule that draws left to right
 *   data-diagram        flow diagram: boxes pop in, arrows draw
 *   data-timeline-line  vertical line scrubbed to scroll
 *   data-hscroll (+ -track, -fill, -card)   experience: pinned, track slides sideways with scroll
 *   data-hero / data-hero-name   pinned hero; the name lifts and shrinks with scroll
 *   data-marquee-row    toolkit rows that slide with scroll (data-direction="-1" reverses)
 *
 * Everything runs only when the visitor has not asked for reduced motion;
 * otherwise the page stays static and fully visible.
 */
export function initAnimations() {
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    /* ---------- Smooth scroll ---------- */
    const lenis = new Lenis({ duration: 1.1, anchors: { offset: -72 } });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    /* ---------- Split-text headings ---------- */
    gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
      SplitText.create(el, {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 110,
            duration: 1,
            ease: "power4.out",
            stagger: 0.08,
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          }),
      });
    });

    /* ---------- Staggered block reveals ---------- */
    gsap.set("[data-reveal]", { autoAlpha: 0, y: 28 });
    ScrollTrigger.batch("[data-reveal]", {
      start: "top 90%",
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.9, ease: EASE, stagger: 0.08 }),
    });

    /* ---------- Drawn rules ---------- */
    gsap.utils.toArray<HTMLElement>("[data-rule]").forEach((el) => {
      gsap.from(el, {
        scaleX: 0,
        transformOrigin: "0% 50%",
        duration: 1.4,
        ease: "power2.inOut",
        scrollTrigger: { trigger: el, start: "top 92%", once: true },
      });
    });

    /* ---------- Diagrams: boxes pop in, arrows draw ---------- */
    gsap.utils.toArray<HTMLElement>("[data-diagram]").forEach((el) => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 82%", once: true } });
      el.querySelectorAll("li").forEach((li, i) => {
        const arrow = li.querySelector("path");
        const box = li.querySelector("[data-box]");
        if (arrow) tl.from(arrow, { drawSVG: "0%", duration: 0.3, ease: "none" }, i * 0.18);
        if (box)
          tl.from(
            box,
            { autoAlpha: 0, y: 8, scale: 0.94, duration: 0.45, ease: "back.out(2)" },
            i * 0.18 + 0.12,
          );
      });
    });

    /* ---------- Timeline line scrubbed to scroll ---------- */
    gsap.utils.toArray<HTMLElement>("[data-timeline-line]").forEach((el) => {
      gsap.from(el, {
        scaleY: 0,
        transformOrigin: "50% 0%",
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 75%", end: "bottom 60%", scrub: 0.6 },
      });
    });

    /* ---------- Toolkit marquee, driven by scroll ---------- */
    gsap.utils.toArray<HTMLElement>("[data-marquee-row]").forEach((row) => {
      const dir = Number(row.dataset.direction ?? 1);
      gsap.fromTo(
        row,
        { xPercent: dir > 0 ? 0 : -30 },
        {
          xPercent: dir > 0 ? -30 : 0,
          ease: "none",
          scrollTrigger: {
            trigger: row.parentElement,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        },
      );
    });

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  });

  /* ---------- Experience: pin and slide the timeline sideways (desktop) ---------- */
  mm.add("(prefers-reduced-motion: no-preference) and (min-width: 1024px)", () => {
    const wrapper = document.querySelector<HTMLElement>("[data-hscroll]");
    const track = document.querySelector<HTMLElement>("[data-hscroll-track]");
    const section = wrapper?.closest("section");
    if (!wrapper || !track || !section) return;

    // Native sideways scrolling is the fallback; GSAP drives it here instead.
    wrapper.style.overflow = "visible";
    wrapper.style.scrollSnapType = "none";
    const distance = () => Math.max(0, track.scrollWidth - wrapper.clientWidth);

    const slide = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 0.6,
        invalidateOnRefresh: true,
      },
    });
    slide
      .to(track, { x: () => -distance(), ease: "none" }, 0)
      .fromTo("[data-hscroll-fill]", { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0)
      .to("[data-glass-blob]", { xPercent: (i) => [-40, 30, -20][i % 3], ease: "none" }, 0);

    // Each card sharpens into place as it slides into view.
    gsap.utils.toArray<HTMLElement>("[data-hscroll-card]").forEach((card) => {
      gsap.from(card, {
        autoAlpha: 0.25,
        scale: 0.92,
        y: 24,
        ease: "power2.out",
        scrollTrigger: {
          trigger: card,
          containerAnimation: slide,
          start: "left 95%",
          end: "left 65%",
          scrub: true,
        },
      });
    });

    return () => {
      wrapper.style.overflow = "";
      wrapper.style.scrollSnapType = "";
    };
  });

  /* ---------- Pinned hero with scrubbed parallax (desktop only) ---------- */
  mm.add("(prefers-reduced-motion: no-preference) and (min-width: 1024px)", () => {
    const hero = document.querySelector<HTMLElement>("[data-hero]");
    if (!hero) return;
    gsap
      .timeline({
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "+=45%",
          pin: true,
          scrub: 0.6,
        },
      })
      .to(
        "[data-hero-name]",
        { yPercent: -18, scale: 0.94, transformOrigin: "0% 100%", ease: "none" },
        0,
      );
  });

  // Opening a collapsible list changes the page height; re-measure triggers.
  document
    .querySelectorAll("details")
    .forEach((d) => d.addEventListener("toggle", () => ScrollTrigger.refresh()));

  // Fonts change line breaks and heights; re-measure once they're in.
  document.fonts?.ready.then(() => ScrollTrigger.refresh());

  return () => mm.revert();
}
