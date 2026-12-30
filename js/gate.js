if (window.location.protocol === "file:") {
  document.body.classList.add("file-mode");
  const curtain = document.getElementById("curtain");
  const openButton = document.getElementById("open-gate");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (curtain && openButton) {
    window.__staticGateFallback = true;
    openButton.addEventListener("click", () => {
      document.body.classList.add("story-opening");
      if (reducedMotion.matches) {
        curtain.remove();
        document.body.classList.remove("story-opening");
        return;
      }
      curtain.classList.add("is-heart-opening");
      window.setTimeout(() => curtain.classList.add("is-opening"), 460);
      window.setTimeout(() => curtain.remove(), 1380);
      window.setTimeout(() => document.body.classList.remove("story-opening"), 1500);
    });
    openButton.focus();
  }
}
