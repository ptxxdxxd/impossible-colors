const COLORS = [
  {cls:'stygian-blue', name:'Stygian Blue', cat:'Stygian'},
  {cls:'stygian-violet', name:'Stygian Violet', cat:'Stygian'},
  {cls:'stygian-green', name:'Stygian Green', cat:'Stygian'},
  {cls:'stygian-red', name:'Stygian Red', cat:'Stygian'},
  {cls:'stygian-orange', name:'Stygian Orange', cat:'Stygian'},
  {cls:'stygian-yellow', name:'Stygian Yellow', cat:'Stygian'},
  {cls:'stygian-cyan', name:'Stygian Cyan', cat:'Stygian'},
  {cls:'stygian-magenta', name:'Stygian Magenta', cat:'Stygian'},
  {cls:'stygian-teal', name:'Stygian Teal', cat:'Stygian'},
  {cls:'impossible-indigo', name:'Impossible Indigo', cat:'Stygian'},
  {cls:'blacklight-blue', name:'Blacklight Blue', cat:'Stygian'},

  {cls:'self-luminous-red', name:'Self-Luminous Red', cat:'Self-Luminous'},
  {cls:'self-luminous-blue', name:'Self-Luminous Blue', cat:'Self-Luminous'},
  {cls:'self-luminous-green', name:'Self-Luminous Green', cat:'Self-Luminous'},
  {cls:'self-luminous-yellow', name:'Self-Luminous Yellow', cat:'Self-Luminous'},
  {cls:'self-luminous-orange', name:'Self-Luminous Orange', cat:'Self-Luminous'},
  {cls:'impossible-mint', name:'Impossible Mint', cat:'Self-Luminous'},
  {cls:'superluminal-red', name:'Superluminal Red', cat:'Self-Luminous'},

  {cls:'hyperbolic-orange', name:'Hyperbolic Orange', cat:'Hyperbolic'},
  {cls:'hyperbolic-green', name:'Hyperbolic Green', cat:'Hyperbolic'},
  {cls:'hyperbolic-cyan', name:'Hyperbolic Cyan', cat:'Hyperbolic'},
  {cls:'hyperbolic-magenta', name:'Hyperbolic Magenta', cat:'Hyperbolic'},
  {cls:'hyperbolic-red', name:'Hyperbolic Red', cat:'Hyperbolic'},
  {cls:'hyperbolic-blue', name:'Hyperbolic Blue', cat:'Hyperbolic'},
  {cls:'hyperbolic-pink', name:'Hyperbolic Pink', cat:'Hyperbolic'},
  {cls:'infra-magenta', name:'Infra-magenta', cat:'Hyperbolic'},
  {cls:'quantum-teal', name:'Quantum Teal', cat:'Hyperbolic'},
  {cls:'anti-orange', name:'Anti-orange', cat:'Hyperbolic'},

  {cls:'reddish-green', name:'Reddish Green', cat:'Opponent'},
  {cls:'bluish-yellow', name:'Bluish Yellow', cat:'Opponent'},
  {cls:'yellowish-purple', name:'Yellowish Purple', cat:'Opponent'},
  {cls:'greenish-red', name:'Greenish Red', cat:'Opponent'},
  {cls:'orangish-blue', name:'Orangish Blue', cat:'Opponent'},
  {cls:'violetish-yellow', name:'Violetish Yellow', cat:'Opponent'},
  {cls:'cyanish-orange', name:'Cyanish Orange', cat:'Opponent'},
  {cls:'pinkish-green', name:'Pinkish Green', cat:'Opponent'},

  {cls:'hyper-green', name:'Hyper Green', cat:'Mathematical'},
  {cls:'negative-red', name:'Negative Red', cat:'Mathematical'},
  {cls:'imaginary-cyan', name:'Imaginary Cyan', cat:'Mathematical'},
  {cls:'quantum-orange', name:'Quantum Orange', cat:'Mathematical'},
  {cls:'negative-yellow', name:'Negative Yellow', cat:'Mathematical'},

  {cls:'chromatic-gray', name:'Chromatic Gray', cat:'Composite'},
  {cls:'vantablack-white', name:'Vantablack-White', cat:'Composite'},
  {cls:'prismatic-null', name:'Prismatic Null', cat:'Composite'},
  {cls:'quantum-violet', name:'Quantum Violet', cat:'Composite'},

  {cls:'pastel-pistachio', name:'Pastel Pistachio', cat:'Pastel'},
  {cls:'seafoam-vortex', name:'Seafoam Vortex', cat:'Pastel'}
];
// What each category is really about, and what the swatch on screen can and cannot show.
const CATEGORY_NOTES = {
  Stygian:
    "A stygian colour looks as dark as black and still saturated. It is seen as an afterimage: stare at a bright colour, then at black. The swatch is an ordinary gradient that only suggests it.",
  "Self-Luminous":
    "A self-luminous colour seems to glow, brighter than the white around it. It is seen as an afterimage against white. The swatch is an ordinary gradient that only suggests it.",
  Hyperbolic:
    "A hyperbolic colour is more saturated than any light can be. It is seen as an afterimage against the same hue. The spinning swatches are ordinary gradients that only suggest it.",
  Opponent:
    "Reddish green and bluish yellow are pairs the eye's opponent channels should not allow. Fine stripes of the pair blend on a screen into a dull mix. The reported sightings used images held still on the retina (Crane and Piantanida, Science, 1983).",
  Mathematical: "No such class of colour exists. These are gradients with invented names.",
  Composite: "No such class of colour exists. These are gradients with invented names.",
  Pastel: "Ordinary colours, here for the palette.",
};

const FAVORITES_KEY = "impossibleFavs";
let favorites = readFavorites();

// localStorage is unavailable in some private modes; the page still works without it.
function readFavorites() {
  try {
    return JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
  } catch (err) {
    if (err instanceof DOMException || err instanceof SyntaxError) return [];
    throw err;
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  } catch (err) {
    if (!(err instanceof DOMException)) throw err;
  }
}

function isFav(color) {
  return favorites.includes(color.name);
}

function toggleFav(color) {
  favorites = isFav(color) ? favorites.filter((name) => name !== color.name) : [...favorites, color.name];
  saveFavorites();
  updateFavCount();
  renderVisibleGrids();
}

function updateFavCount() {
  document.getElementById("favCount").textContent = favorites.length ? `(${favorites.length})` : "";
}

const gridContents = {};

function renderGrid(gridId, colors) {
  gridContents[gridId] = colors;
  document.getElementById(gridId).replaceChildren(...colors.map(makeCard));
}

function renderVisibleGrids() {
  for (const [gridId, colors] of Object.entries(gridContents)) {
    renderGrid(gridId, gridId === "gridFavorites" ? COLORS.filter(isFav) : colors);
  }
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function makeCard(color) {
  const card = element("article", "card");

  const fav = element("button", "fav-btn" + (isFav(color) ? " faved" : ""), isFav(color) ? "★" : "☆");
  fav.setAttribute("aria-label", `Favourite ${color.name}`);
  fav.setAttribute("aria-pressed", String(isFav(color)));
  fav.addEventListener("click", () => toggleFav(color));

  const copy = element("button", "copy-btn", "Copy");
  copy.setAttribute("aria-label", `Copy the name ${color.name}`);
  copy.addEventListener("click", () => copyName(color.name, copy));

  const open = element("button", "card-open");
  open.append(element("span", `swatch ${color.cls}`), element("span", "name", color.name),
    element("span", "category", color.cat));
  open.addEventListener("click", () => openFullscreen(color, open));

  card.append(fav, copy, open);
  return card;
}

function copyName(name, button) {
  navigator.clipboard.writeText(name).then(
    () => flash(button, "Copied"),
    () => flash(button, "Blocked"),
  );
}

function flash(button, text) {
  button.textContent = text;
  setTimeout(() => (button.textContent = "Copy"), 1200);
}

function shuffled(colors) {
  const copy = colors.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const PAGES = {
  generator: () => {},
  opponent: () => renderGrid("gridOpponent", COLORS.filter((c) => c.cat === "Opponent")),
  hyperbolic: () => renderGrid("gridHyperbolic", COLORS.filter((c) => c.cat === "Hyperbolic")),
  complete: () => renderGrid("gridComplete", COLORS),
  favorites: () => renderGrid("gridFavorites", COLORS.filter(isFav)),
};

function showPage(id, button) {
  document.querySelectorAll(".page").forEach((p) => p.classList.toggle("active", p.id === id));
  document.querySelectorAll("nav .btn").forEach((b) => b.classList.toggle("active", b === button));
  PAGES[id]();
}

let returnFocusTo = null;

function openFullscreen(color, opener) {
  returnFocusTo = opener;
  document.getElementById("fullscreenColor").className = "fullscreen-color " + color.cls;
  document.getElementById("fullscreenTitle").textContent = color.name;
  document.getElementById("fullscreenDesc").textContent = CATEGORY_NOTES[color.cat];
  document.getElementById("fullscreenCategory").textContent = `Category: ${color.cat}`;
  document.getElementById("fullscreenOverlay").classList.add("active");
  document.body.style.overflow = "hidden";
  document.getElementById("closeFullscreen").focus();
}

function closeFullscreen() {
  document.getElementById("fullscreenOverlay").classList.remove("active");
  document.body.style.overflow = "";
  if (returnFocusTo) returnFocusTo.focus();
}

document.querySelectorAll("nav .btn[data-page]").forEach((button) =>
  button.addEventListener("click", () => showPage(button.dataset.page, button)),
);
document.getElementById("surpriseMe").addEventListener("click", () =>
  openFullscreen(COLORS[Math.floor(Math.random() * COLORS.length)], null),
);
document.getElementById("generateMix").addEventListener("click", () =>
  renderGrid("gridGenerator", shuffled(COLORS).slice(0, 8)),
);
document.getElementById("showOpponents").addEventListener("click", () =>
  renderGrid("gridGenerator", COLORS.filter((c) => c.cat === "Opponent")),
);
document.getElementById("closeFullscreen").addEventListener("click", closeFullscreen);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeFullscreen();
});

renderGrid("gridGenerator", shuffled(COLORS).slice(0, 8));
updateFavCount();
