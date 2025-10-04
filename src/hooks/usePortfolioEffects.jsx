// src/hooks/usePortfolioEffects.js
import { useEffect } from "react";

export default function usePortfolioEffects() {
  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal");

    const revealOnScroll = () => {
      for (let el of revealElements) {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        const revealPoint = 150; // Adjust for when element appears

        if (elementTop < windowHeight - revealPoint) {
          el.classList.add("active");
        } else {
          el.classList.remove("active");
        }
      }
    };

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll(); // Trigger on mount

    return () => window.removeEventListener("scroll", revealOnScroll);
  }, []);
}
