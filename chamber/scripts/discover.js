import { places } from "../data/discover.mjs";

// ---------- Visit message (localStorage) ----------
const VISIT_KEY = "pachuca-last-visit";
const DAY = 1000 * 60 * 60 * 24;
const message = document.querySelector("#visit-message");

function showVisitMessage() {
  const now = Date.now();
  let last = 0;
  try { last = Number(localStorage.getItem(VISIT_KEY)); } catch (e) {}

  if (!last) {
    message.textContent = "Welcome! Let us know if you have any questions.";
  } else {
    const days = Math.floor((now - last) / DAY);
    message.textContent = days < 1
      ? "Back so soon! Awesome!"
      : `You last visited ${days} ${days === 1 ? "day" : "days"} ago.`;
  }

  try { localStorage.setItem(VISIT_KEY, now); } catch (e) {}
}

// ---------- Cards ----------
const container = document.querySelector("#places");

function buildCards() {
  places.forEach((place, index) => {
    const card = document.createElement("article");
    card.className = "panel place";
    card.innerHTML = `
      <h2>${place.name}</h2>
      <figure>
        <img src="${place.image}" alt="${place.alt}" width="300" height="200" loading="${index === 0 ? "eager" : "lazy"}">
      </figure>
      <address>${place.address}</address>
      <p>${place.description}</p>
      <button type="button" aria-label="Learn more about ${place.name}">Learn more</button>`;

    // "Learn more" opens the place on a map
    card.querySelector("button").addEventListener("click", () => {
      const query = encodeURIComponent(`${place.name}, ${place.address}`);
      window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, "_blank", "noopener");
    });
    container.append(card);
  });
}

showVisitMessage();
buildCards();
