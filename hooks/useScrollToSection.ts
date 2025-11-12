"use client";

import { useEffect } from "react";

export function useScrollToSection() {
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const link = target.closest('[data-scroll]') as HTMLElement;
      
      if (link && link.dataset.scroll) {
        e.preventDefault();
        const sectionId = link.dataset.scroll;
        const section = document.getElementById(sectionId);
        
        if (section) {
          const offset = 140;
          const elementPosition = section.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - offset;

          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth",
          });
        }
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);
}

