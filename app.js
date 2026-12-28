const COLORS = [
  {cls:'stygian-blue', name:'Stygian Blue', desc:'Blue darker than black yet impossibly saturated', cat:'Stygian'},
  {cls:'stygian-violet', name:'Stygian Violet', desc:'Violet below black while remaining vivid', cat:'Stygian'},
  {cls:'stygian-green', name:'Stygian Green', desc:'Green afterimage on black background', cat:'Stygian'},
  {cls:'stygian-red', name:'Stygian Red', desc:'Red darker than black with saturation', cat:'Stygian'},
  {cls:'stygian-orange', name:'Stygian Orange', desc:'Orange darker than black impossibly', cat:'Stygian'},
  {cls:'stygian-yellow', name:'Stygian Yellow', desc:'Yellow black yet brilliantly saturated', cat:'Stygian'},
  {cls:'stygian-cyan', name:'Stygian Cyan', desc:'Cyan darker than black while vivid', cat:'Stygian'},
  {cls:'stygian-magenta', name:'Stygian Magenta', desc:'Magenta with darkness and impossible brightness', cat:'Stygian'},
  {cls:'stygian-teal', name:'Stygian Teal', desc:'Teal afterimage on black: a cold, impossible hue', cat:'Stygian'},
  {cls:'impossible-indigo', name:'Impossible Indigo', desc:'Indigo so deep, it pierces black itself', cat:'Stygian'},
  {cls:'blacklight-blue', name:'Blacklight Blue', desc:'Electric cyan with blacklight intensity', cat:'Stygian'},

  {cls:'self-luminous-red', name:'Self-Luminous Red', desc:'Red appearing to glow against white backgrounds', cat:'Self-Luminous'},
  {cls:'self-luminous-blue', name:'Self-Luminous Blue', desc:'Blue emissive after prolonged adaptation', cat:'Self-Luminous'},
  {cls:'self-luminous-green', name:'Self-Luminous Green', desc:'Green with apparent inner light source', cat:'Self-Luminous'},
  {cls:'self-luminous-yellow', name:'Self-Luminous Yellow', desc:'Yellow glowing brighter than white', cat:'Self-Luminous'},
  {cls:'self-luminous-orange', name:'Self-Luminous Orange', desc:'Orange glowing as if self-lit with pastel halo', cat:'Self-Luminous'},
  {cls:'impossible-mint', name:'Impossible Mint', desc:'Self-luminous mint, glowing with impossible vibrance', cat:'Self-Luminous'},
  {cls:'superluminal-red', name:'Superluminal Red', desc:'Red so bright it seems faster than light', cat:'Self-Luminous'},

  {cls:'hyperbolic-orange', name:'Hyperbolic Orange', desc:'More orange than physically possible with spinning gradients', cat:'Hyperbolic'},
  {cls:'hyperbolic-green', name:'Hyperbolic Green', desc:'Greener than green via impossible contrast enhancement', cat:'Hyperbolic'},
  {cls:'hyperbolic-cyan', name:'Hyperbolic Cyan', desc:'Cyan intensified beyond physical saturation limits', cat:'Hyperbolic'},
  {cls:'hyperbolic-magenta', name:'Hyperbolic Magenta', desc:'Magenta with impossible purity and saturation', cat:'Hyperbolic'},
  {cls:'hyperbolic-red', name:'Hyperbolic Red', desc:'Red beyond physical saturation limits with spinning motion', cat:'Hyperbolic'},
  {cls:'hyperbolic-blue', name:'Hyperbolic Blue', desc:'Blue exceeding normal color gamut boundaries', cat:'Hyperbolic'},
  {cls:'hyperbolic-pink', name:'Hyperbolic Pink', desc:'Pink with pastel vibrance, spinning in the mind\'s eye', cat:'Hyperbolic'},
  {cls:'infra-magenta', name:'Infra-magenta', desc:'Magenta intensified to near-infrared', cat:'Hyperbolic'},
  {cls:'quantum-teal', name:'Quantum Teal', desc:'Teal that flickers between possible and impossible', cat:'Hyperbolic'},
  {cls:'anti-orange', name:'Anti-orange', desc:'Orange that spins into nonexistence', cat:'Hyperbolic'},

  {cls:'reddish-green', name:'Reddish Green', desc:'Red-green opponent stripes creating impossible color conflict', cat:'Opponent'},
  {cls:'bluish-yellow', name:'Bluish Yellow', desc:'Blue-yellow alternating pattern with spinning motion', cat:'Opponent'},
  {cls:'yellowish-purple', name:'Yellowish Purple', desc:'Fine yellow-purple stripes creating rapid visual conflict', cat:'Opponent'},
  {cls:'greenish-red', name:'Greenish Red', desc:'Green-red alternating bands with opponent tension', cat:'Opponent'},
  {cls:'orangish-blue', name:'Orangish Blue', desc:'Orange-blue diagonal stripes creating warm-cool conflict', cat:'Opponent'},
  {cls:'violetish-yellow', name:'Violetish Yellow', desc:'Violet-yellow alternating pattern with high contrast', cat:'Opponent'},
  {cls:'cyanish-orange', name:'Cyanish Orange', desc:'Cyan-orange alternating stripes with cool-warm opposition', cat:'Opponent'},
  {cls:'pinkish-green', name:'Pinkish Green', desc:'Pink-green diagonal pattern creating color opponent tension', cat:'Opponent'},

  {cls:'hyper-green', name:'Hyper Green', desc:'Mathematical color existing outside physical spectrum', cat:'Mathematical'},
  {cls:'negative-red', name:'Negative Red', desc:'Inverse color space representation with spin', cat:'Mathematical'},
  {cls:'imaginary-cyan', name:'Imaginary Cyan', desc:'Color existing only in mathematical descriptions', cat:'Mathematical'},
  {cls:'quantum-orange', name:'Quantum Orange', desc:'Orange in quantum superposition states', cat:'Mathematical'},
  {cls:'negative-yellow', name:'Negative Yellow', desc:'Negative of yellow, flickering between presence and absence', cat:'Mathematical'},

  {cls:'chromatic-gray', name:'Chromatic Gray', desc:'Neutral gray with chroma cycling and rotation', cat:'Composite'},
  {cls:'vantablack-white', name:'Vantablack-White', desc:'Simultaneous absolute black and white conic pattern', cat:'Composite'},
  {cls:'prismatic-null', name:'Prismatic Null', desc:'All hues and no hue paradox with reverse spin', cat:'Composite'},
  {cls:'quantum-violet', name:'Quantum Violet', desc:'Pulsing violet field with quantum flux illusion', cat:'Composite'},

  {cls:'pastel-pistachio', name:'Pastel Pistachio', desc:'Soft pistachio green, mathematically vivid yet calming', cat:'Pastel'},
  {cls:'seafoam-vortex', name:'Seafoam Vortex', desc:'Seafoam in spinning vortex, both soothing and impossible', cat:'Pastel'}
];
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
    element("span", "desc", color.desc), element("span", "category", color.cat));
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
  document.getElementById("fullscreenDesc").textContent = color.desc;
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
