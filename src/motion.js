import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function motionEnabled() {
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function useScrollReveal(scopeRef) {
  useEffect(() => {
    const root = scopeRef.current;
    if (!root || !motionEnabled()) return undefined;

    const ctx = gsap.context(() => {
      gsap.utils.toArray(".reveal").forEach((item) => {
        gsap.from(item, {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        });
      });

      gsap.utils.toArray("[data-reveal-group]").forEach((group) => {
        const items = group.querySelectorAll(":scope > .reveal-item");
        if (!items.length) return;
        gsap.from(items, {
          y: 30,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: group,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        });
      });
    }, root);

    return () => ctx.revert();
  }, [scopeRef]);
}

export { gsap, ScrollTrigger };
