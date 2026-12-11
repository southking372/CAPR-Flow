const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

if ("IntersectionObserver" in window && !motion.matches) {
  const reveal = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.12 });

  for (const section of document.querySelectorAll("[data-reveal]")) {
    reveal.observe(section);
  }

  const count = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      for (const label of entry.target.querySelectorAll("[data-count]")) {
        const finalText = label.textContent;
        const decimals = finalText.split(".")[1].length;
        const finalValue = Number(finalText);
        const start = performance.now();

        function tick(now) {
          const progress = Math.min(1, (now - start) / 620);
          if (motion.matches || progress === 1) {
            label.textContent = finalText;
            return;
          }
          const eased = 1 - (1 - progress) ** 3;
          label.textContent = (finalValue * eased).toFixed(decimals);
          requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      }
    }
  }, { threshold: 0.22 });

  count.observe(document.querySelector(".highlights"));
}
