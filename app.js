var COLORS = [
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
let favorites = JSON.parse(localStorage.getItem('impossibleFavs') || '[]');
function isFav(color) {
  return favorites.indexOf(color.name) !== -1;
}
function toggleFav(color) {
  const i = favorites.indexOf(color.name);
  if (i === -1) { favorites.push(color.name); }
  else { favorites.splice(i, 1); }
  localStorage.setItem('impossibleFavs', JSON.stringify(favorites));
  updateFavCount();
  renderFavorites();
  // Re-render visible grids to update stars
  ['gridGenerator','gridOpponent','gridHyperbolic','gridComplete'].forEach(gid=>{
    if(document.getElementById(gid)) renderGrid(gid, getColorsForGrid(gid));
  });
}
function updateFavCount() {
  document.getElementById('favCount').textContent = favorites.length ? '('+favorites.length+')':'';
}
function renderFavorites() {
  const favColors = COLORS.filter(c=>favorites.includes(c.name));
  renderGrid('gridFavorites', favColors);
}
function copyName(name) {
  navigator.clipboard.writeText(name);
}
function makeCard(color) {
  return `
    <div class="card" onclick="openFullscreen('${color.cls}', '${color.name.replace(/'/g, "\\'")}', '${color.desc.replace(/'/g, "\\'")}', '${color.cat}')" tabindex="0">
      <button class="fav-btn${isFav(color)?' faved':''}" title="Favorite" onclick="event.stopPropagation();toggleFav(COLORS[${COLORS.findIndex(c=>c.name===color.name)}]);">
        ${isFav(color) ? '★' : '☆'}
      </button>
      <button class="copy-btn" title="Copy color name" onclick="event.stopPropagation();copyName('${color.name.replace(/'/g, "\\'")}')">Copy</button>
      <div class="swatch ${color.cls}"></div>
      <div class="name">${color.name}</div>
      <div class="desc">${color.desc}</div>
      <div class="category">${color.cat}</div>
    </div>
  `;
}
function renderGrid(gridId, colorArr) {
  document.getElementById(gridId).innerHTML = colorArr.map(makeCard).join('');
}
function getColorsForGrid(gridId) {
  if (gridId==='gridOpponent') return COLORS.filter(c=>c.cat==='Opponent');
  if (gridId==='gridHyperbolic') return COLORS.filter(c=>c.cat==='Hyperbolic');
  if (gridId==='gridComplete') return COLORS;
  if (gridId==='gridGenerator') return COLORS.slice(0,8); // fallback
  return [];
}
function generateRandom() {
  var shuffled = COLORS.slice().sort(()=>Math.random()-0.5);
  renderGrid('gridGenerator', shuffled.slice(0,8));
}
function showOpponents() {
  renderGrid('gridGenerator', COLORS.filter(c=>c.cat==='Opponent'));
}
function loadCategory(category, gridId) {
  renderGrid(gridId, COLORS.filter(c=>c.cat===category));
}
function loadAllColors() {
  renderGrid('gridComplete', COLORS);
}
function showPage(id, evt) {
  var pages = document.querySelectorAll('.page');
  pages.forEach(function(p) { p.classList.remove('active'); });
  document.getElementById(id).classList.add('active');
  var buttons = document.querySelectorAll('nav .btn');
  buttons.forEach(function(b) { b.classList.remove('active'); });
  if(evt) evt.target.classList.add('active');
  if(id==='opponent') loadCategory('Opponent', 'gridOpponent');
  else if(id==='hyperbolic') loadCategory('Hyperbolic', 'gridHyperbolic');
  else if(id==='complete') loadAllColors();
  else if(id==='favorites') renderFavorites();
}
function openFullscreen(cls, name, desc, cat) {
  var overlay = document.getElementById('fullscreenOverlay');
  var color = document.getElementById('fullscreenColor');
  var title = document.getElementById('fullscreenTitle');
  var descEl = document.getElementById('fullscreenDesc');
  var catEl = document.getElementById('fullscreenCategory');
  color.className = 'fullscreen-color ' + cls;
  title.textContent = name;
  descEl.textContent = desc;
  catEl.textContent = 'Category: ' + cat + ' Color';
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeFullscreen() {
  document.getElementById('fullscreenOverlay').classList.remove('active');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', function(e) {
  if (e.keyCode === 27) closeFullscreen();
});
function surpriseMe() {
  const c = COLORS[Math.floor(Math.random()*COLORS.length)];
  openFullscreen(c.cls, c.name, c.desc, c.cat);
}
generateRandom();
updateFavCount();
