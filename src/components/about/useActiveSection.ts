"use client";
import { useEffect, useState } from "react";

/** Id of the section nearest the top of the scroll container. */
export const useActiveSection = (
  containerRef: React.RefObject<HTMLDivElement | null>,
  ids: string[]
) => {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const update = () => {
      const top = container.getBoundingClientRect().top;
      const threshold = top + container.clientHeight * 0.35;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= threshold) current = id;
      }
      // Scrolled to the very bottom: the last section is the one being read.
      // (Only once actually scrolled, else non-scrolling content would
      // count as "at the bottom" from the start.)
      if (
        container.scrollTop > 0 &&
        container.scrollTop + container.clientHeight >=
        container.scrollHeight - 4
      ) {
        current = ids[ids.length - 1];
      }
      setActive(current);
    };
    update();
    container.addEventListener("scroll", update, { passive: true });
    return () => container.removeEventListener("scroll", update);
  }, [containerRef, ids]);
  return active;
};
