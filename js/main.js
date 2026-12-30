import siteData from "./data.js";
import { startParticles } from "./particles.js";

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function photoFallback() {
  return "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 1067'%3E%3Cdefs%3E%3ClinearGradient id='g' x2='1' y2='1'%3E%3Cstop stop-color='%23513a55'/%3E%3Cstop offset='.55' stop-color='%23b77d91'/%3E%3Cstop offset='1' stop-color='%23e4c29a'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='1067' fill='url(%23g)'/%3E%3Cpath d='M0 780 200 580l150 140 170-230 280 250v327H0z' fill='%23211627' fill-opacity='.72'/%3E%3C/svg%3E";
}

function setPhotoFallback(image) {
  image.addEventListener("error", () => {
    if (image.dataset.fallbackApplied) return;
    image.dataset.fallbackApplied = "true";
    image.src = photoFallback();
  });
}

function renderTimeline() {
  const timeline = $("#timeline");
  siteData.milestones.forEach((item) => {
    const card = document.createElement("article");
    card.className = "timeline-card reveal";
    const date = document.createElement("p");
    date.className = "timeline-card__date";
    date.textContent = item.date;
    const title = document.createElement("h3");
    title.textContent = item.title;
    const text = document.createElement("p");
    text.textContent = item.text;
    card.append(date, title, text);
    timeline.append(card);
  });
}

function renderPhotos() {
  const wall = $("#polaroid-wall");
  const filters = $("#photo-filters");
  const dialog = $("#lightbox");
  const lightboxImage = $("#lightbox-image");
  const caption = $("#lightbox-caption");
  setPhotoFallback(lightboxImage);
  const categories = new Map();

  siteData.photos.forEach((photo, index) => {
    const category = photo.category || "Other Memories";
    let group = categories.get(category);
    if (!group) {
      const slug = category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      const section = document.createElement("section");
      section.className = `photo-category photo-category--${slug} reveal`;
      section.dataset.category = category;
      const heading = document.createElement("div");
      heading.className = "photo-category__heading";
      const title = document.createElement("h3");
      title.textContent = category;
      const count = document.createElement("span");
      count.className = "photo-category__count";
      heading.append(title, count);
      const collage = document.createElement("div");
      collage.className = "photo-category__collage";
      section.append(heading, collage);
      wall.append(section);
      group = { section, count, collage, total: 0 };
      categories.set(category, group);
    }

    group.total += 1;
    const button = document.createElement("button");
    button.className = `polaroid photo-card photo-card--${index % 4} reveal`;
    button.type = "button";
    button.setAttribute("aria-label", `View ${category}, ${photo.label}: ${photo.caption}`);
    const image = document.createElement("img");
    image.src = photo.src;
    image.alt = `${photo.caption} — ${photo.note}`;
    image.width = 800;
    image.height = 1067;
    image.loading = "lazy";
    image.decoding = "async";
    setPhotoFallback(image);
    const label = document.createElement("span");
    label.className = "polaroid__index";
    label.textContent = photo.label;
    const title = document.createElement("span");
    title.className = "polaroid__caption";
    title.textContent = photo.caption;
    const note = document.createElement("span");
    note.className = "polaroid__note";
    note.textContent = photo.note;
    button.append(image, label, title, note);
    button.addEventListener("click", () => {
      lightboxImage.src = photo.src;
      lightboxImage.dataset.fallbackApplied = "";
      lightboxImage.alt = `${photo.caption} — ${photo.note}`;
      caption.textContent = `${category} · ${photo.label} · ${photo.caption} — ${photo.note}`;
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
    });
    group.collage.append(button);
  });

  categories.forEach(({ count, total }, category) => {
    count.textContent = `${String(total).padStart(2, "0")} memories`;
  });

  const filterButtons = [];
  function addFilter(label, category) {
    const button = document.createElement("button");
    button.className = "photo-filter";
    button.type = "button";
    button.textContent = label;
    button.setAttribute("aria-pressed", String(category === "all"));
    button.addEventListener("click", () => {
      filterButtons.forEach((filter) => filter.setAttribute("aria-pressed", String(filter.dataset.category === category)));
      categories.forEach(({ section }, name) => { section.hidden = category !== "all" && name !== category; });
    });
    button.dataset.category = category;
    filters.append(button);
    filterButtons.push(button);
  }
  addFilter("All memories", "all");
  categories.forEach((_group, category) => addFilter(category, category));

  $("#lightbox-close").addEventListener("click", () => dialog.close?.());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close?.();
  });
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") dialog.close?.();
  });
}

function renderReasons() {
  const deck = $("#card-deck");
  let index = 0;
  let startX = null;
  const count = $("#reason-count");

  function show(nextIndex, direction) {
    index = (nextIndex + siteData.reasons.length) % siteData.reasons.length;
    const reason = siteData.reasons[index];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    deck.querySelectorAll(".reason-card:not(.is-leaving)").forEach((currentCard) => {
      currentCard.classList.remove("is-entering");
      currentCard.classList.add("is-leaving");
      currentCard.dataset.direction = direction || "next";
      currentCard.setAttribute("aria-hidden", "true");
      if (reducedMotion) {
        currentCard.remove();
      } else {
        currentCard.addEventListener("animationend", (event) => {
          if (event.target === currentCard && event.animationName.startsWith("card-leave-")) {
            currentCard.remove();
          }
        }, { once: true });
      }
    });

    const card = document.createElement("article");
    card.className = "reason-card is-entering";
    card.setAttribute("aria-label", `Reason ${index + 1} of ${siteData.reasons.length}`);
    const number = document.createElement("span");
    number.className = "reason-card__number";
    number.textContent = `NO. ${String(index + 1).padStart(2, "0")}`;
    const title = document.createElement("h3");
    title.textContent = reason.title;
    const text = document.createElement("p");
    text.textContent = reason.text;
    card.append(number, title, text);
    deck.append(card);
    count.textContent = `${String(index + 1).padStart(2, "0")} / ${String(siteData.reasons.length).padStart(2, "0")}`;
    if (direction) card.dataset.direction = direction;
  }

  $("#reason-prev").addEventListener("click", () => show(index - 1, "prev"));
  $("#reason-next").addEventListener("click", () => show(index + 1, "next"));
  deck.addEventListener("touchstart", (event) => { startX = event.changedTouches[0].clientX; }, { passive: true });
  deck.addEventListener("touchend", (event) => {
    if (startX === null) return;
    const distance = event.changedTouches[0].clientX - startX;
    if (Math.abs(distance) > 45) show(index + (distance < 0 ? 1 : -1), distance < 0 ? "next" : "prev");
    startX = null;
  }, { passive: true });
  show(0);
}

function renderLetter() {
  const body = $("#letter-body");
  siteData.letter.paragraphs.forEach((paragraph) => {
    const p = document.createElement("p");
    p.textContent = paragraph;
    body.append(p);
  });
  $("#letter-signoff").textContent = siteData.letter.signoff;
  const button = $("#envelope-toggle");
  const letter = $("#love-letter");
  const hint = $("#envelope-hint");
  button.addEventListener("click", () => {
    const isOpen = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!isOpen));
    button.classList.toggle("is-open", !isOpen);
    letter.hidden = isOpen;
    hint.textContent = isOpen ? "tap the seal to open" : "a little something from me to you";
  });
}

function renderCoupons() {
  const grid = $("#coupon-grid");
  const key = "our-january-redeemed-coupons";
  let redeemed = [];
  try {
    const stored = JSON.parse(localStorage.getItem(key) || "[]");
    if (Array.isArray(stored)) redeemed = stored.filter((id) => typeof id === "string");
  } catch (error) {
    console.warn("Could not read saved coupon state.", error);
  }

  function draw() {
    grid.replaceChildren();
    siteData.coupons.forEach((coupon) => {
      const isRedeemed = redeemed.includes(coupon.id);
      const card = document.createElement("article");
      card.className = `coupon${isRedeemed ? " is-redeemed" : ""}`;
      const tag = document.createElement("span");
      tag.className = "coupon__tag";
      tag.textContent = coupon.tag;
      const copy = document.createElement("div");
      const title = document.createElement("h3");
      title.textContent = coupon.title;
      const description = document.createElement("p");
      description.className = "coupon__description";
      description.textContent = coupon.description;
      copy.append(title, description);
      const button = document.createElement("button");
      button.type = "button";
      button.className = "coupon__redeem";
      button.textContent = isRedeemed ? "Redeemed ✓" : "Redeem";
      button.setAttribute("aria-pressed", String(isRedeemed));
      button.addEventListener("click", () => {
        redeemed = isRedeemed ? redeemed.filter((id) => id !== coupon.id) : [...redeemed, coupon.id];
        try {
          localStorage.setItem(key, JSON.stringify(redeemed));
        } catch (error) {
          console.error("Could not save coupon state.", error);
        }
        draw();
      });
      card.append(tag, copy, button);
      grid.append(card);
    });
  }

  $("#reset-coupons").addEventListener("click", () => {
    redeemed = [];
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error("Could not reset saved coupons.", error);
    }
    draw();
  });
  draw();
}

function startCounter() {
  const start = new Date(siteData.anniversaryDate).getTime();
  if (!Number.isFinite(start)) {
    $("#counter-note").textContent = "Set a valid anniversaryDate in js/data.js to start the count.";
    return;
  }
  const fields = { days: $("#days"), hours: $("#hours"), minutes: $("#minutes"), seconds: $("#seconds") };
  function update() {
    const elapsed = Math.max(0, Date.now() - start);
    const seconds = Math.floor(elapsed / 1000);
    fields.days.textContent = String(Math.floor(seconds / 86400));
    fields.hours.textContent = String(Math.floor(seconds / 3600) % 24).padStart(2, "0");
    fields.minutes.textContent = String(Math.floor(seconds / 60) % 60).padStart(2, "0");
    fields.seconds.textContent = String(seconds % 60).padStart(2, "0");
    if (Date.now() < start) $("#counter-note").textContent = "Counting down to the day our story began.";
  }
  update();
  window.setInterval(update, 1000);
}

function setupReveals() {
  const revealItems = $$(".reveal");
  if (reducedMotion.matches || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: .12, rootMargin: "0px 0px -35px 0px" });
  revealItems.forEach((item) => observer.observe(item));
}

function setupGate() {
  if (window.__staticGateFallback) return;
  const curtain = $("#curtain");
  const openButton = $("#open-gate");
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

function setupBackToTop() {
  const button = $("#back-top");
  const update = () => button.classList.toggle("is-visible", window.scrollY > 500);
  window.addEventListener("scroll", update, { passive: true });
  update();
}

function setupHeartTouches() {
  const layer = $("#heart-layer");
  document.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return;
    if (layer.childElementCount >= 32) layer.firstElementChild?.remove();

    const heart = document.createElement("span");
    heart.className = "touch-heart";
    heart.textContent = "♥";
    heart.style.left = `${event.clientX}px`;
    heart.style.top = `${event.clientY}px`;
    heart.style.setProperty("--heart-drift", `${Math.round((Math.random() - .5) * 70)}px`);
    heart.style.setProperty("--heart-spin", `${Math.round((Math.random() - .5) * 34)}deg`);
    heart.addEventListener("animationend", () => heart.remove(), { once: true });
    layer.append(heart);
  }, { passive: true });
}

renderTimeline();
renderPhotos();
renderReasons();
renderLetter();
renderCoupons();
startCounter();
setupGate();
setupBackToTop();
setupReveals();
setupHeartTouches();
startParticles($("#sky"));
