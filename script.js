// Mobile nav
const toggle = document.getElementById('navToggle');
const links = document.getElementById('navLinks');
toggle?.addEventListener('click', () => links.classList.toggle('open'));
links?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));

// Year
document.getElementById('yr').textContent = new Date().getFullYear();

// Brand logos (carousel + tiles)
const logoBrands = [
  ['anchor','Anchor'], ['havells','Havells'], ['crompton','Crompton'],
  ['goldmedal','Gold Medal'], ['finolex','Finolex'], ['centuryply','Century Ply'],
  ['greenply','Greenply'], ['duro','Duro'], ['actiontesa','Action Tesa']
];
const moreBrands = [
  'Polycab','Legrand','Schneider','Philips','Bosch','Makita','Wipro','Syska',
  'Orient','Bajaj','V-Guard','Luminous','Kajaria','Asian Paints','Fevicol','Pidilite'
];

const track = document.getElementById('marqueeTrack');
const loop = [...logoBrands, ...logoBrands]; // duplicate for seamless scroll
track.innerHTML = loop.map(([f, n]) =>
  `<img src="assets/brands/${f}.png" alt="${n}" loading="lazy">`
).join('');

const tiles = document.getElementById('brandTiles');
tiles.innerHTML = [...logoBrands.map(b => b[1]), ...moreBrands]
  .map(n => `<div class="tile">${n}</div>`).join('');
