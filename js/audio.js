const audio = document.getElementById("site-audio");
const soundButton = document.getElementById("sound-toggle");
const soundLabel = soundButton?.querySelector(".sound-toggle__label");

if (audio && soundButton && soundLabel) {
  let fadeTimer;

  audio.volume = .35;

  const showUnavailable = () => {
    const filePreview = window.location.protocol === "file:";
    soundLabel.textContent = filePreview ? "use Live Server" : "music unavailable";
    soundButton.setAttribute(
      "aria-label",
      filePreview ? "Open this page with Live Server to play music" : "Music could not be played"
    );
    soundButton.setAttribute("aria-pressed", "false");
  };

  soundButton.addEventListener("click", async () => {
    if (!audio.paused) {
      window.clearInterval(fadeTimer);
      audio.pause();
      soundButton.setAttribute("aria-pressed", "false");
      soundButton.setAttribute("aria-label", "Turn on music");
      soundLabel.textContent = "sound off";
      return;
    }

    try {
      audio.volume = .35;
      await audio.play();
      soundButton.setAttribute("aria-pressed", "true");
      soundButton.setAttribute("aria-label", "Turn off music");
      soundLabel.textContent = "sound on";

      let volume = audio.volume;
      window.clearInterval(fadeTimer);
      fadeTimer = window.setInterval(() => {
        volume = Math.min(1, volume + .1);
        audio.volume = volume;
        if (volume >= 1) window.clearInterval(fadeTimer);
      }, 100);
    } catch (error) {
      showUnavailable();
      console.warn("The anniversary music could not be played.", error);
    }
  });

  audio.addEventListener("error", showUnavailable);
  if (audio.error) showUnavailable();
}
