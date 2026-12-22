/* ============================================================
   ROMIH SITE LOGIC — you shouldn't need to edit this file.
   All editable content lives in data.js.
   ============================================================ */

/* ---------------- permanent links ---------------- */
document.getElementById('linkInstagram').href = SOCIAL_LINKS.instagram;
document.getElementById('linkSoundcloud').href = SOCIAL_LINKS.soundcloud;
document.getElementById('linkYoutube').href = SOCIAL_LINKS.youtube;
document.getElementById('linkCollective').href = SOCIAL_LINKS.collective;
document.getElementById('linkEmail').href = SOCIAL_LINKS.email;

/* ---------------- header photo strip ---------------- */
function initPhotoStrip(){
  const strip = document.getElementById('photoStrip');
  const dotsContainer = document.getElementById('stripDots');
  const imgs = [];

  HERO_PHOTOS.forEach((src, i) => {
    const img = document.createElement('img');
    img.src = src;
    img.alt = `Romih photo ${i + 1}`;
    img.loading = i === 0 ? 'eager' : 'lazy';
    strip.appendChild(img);
    imgs.push(img);

    if(HERO_PHOTOS.length > 1){
      const dot = document.createElement('button');
      dot.className = 'strip-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Jump to photo ${i + 1}`);
      dot.addEventListener('click', () => {
        img.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      });
      dotsContainer.appendChild(dot);
    }
  });

  if(HERO_PHOTOS.length > 1){
    let ticking = false;
    const updateActiveDot = () => {
      const center = strip.scrollLeft + strip.clientWidth / 2;
      let closest = 0, closestDist = Infinity;
      imgs.forEach((img, i) => {
        const imgCenter = img.offsetLeft + img.offsetWidth / 2;
        const dist = Math.abs(imgCenter - center);
        if(dist < closestDist){ closestDist = dist; closest = i; }
      });
      document.querySelectorAll('.strip-dot').forEach((d, i) => d.classList.toggle('active', i === closest));
    };
    strip.addEventListener('scroll', () => {
      if(!ticking){
        requestAnimationFrame(() => { updateActiveDot(); ticking = false; });
        ticking = true;
      }
    });
  }
}
initPhotoStrip();

/* ---------------- highlights ---------------- */
function mediaLinks(show){
  return show.media.map(m => `<a class="media-chip" href="${m.url}" target="_blank" rel="noopener">${m.label} ↗</a>`).join('');
}
const showGrid = document.getElementById('showGrid');
let currentMood = 'chain';
function renderHighlights(){
showGrid.innerHTML = '';
SHOWS.filter(s => s.highlight && s.mood === currentMood).forEach(show => {
  const card = document.createElement('div');
  card.className = 'show-card';
  const cover = document.createElement('div');
  cover.className = 'show-cover';
  cover.innerHTML = show.photos.length
    ? `<img src="${show.photos[0]}" alt="${show.title}" loading="lazy" onerror="this.remove()">` + (show.photos.length > 1 ? `<span class="photo-count">+${show.photos.length - 1}</span>` : '')
    : '<div class="show-cover-empty">No photos yet</div>';
  if(show.photos.length) cover.addEventListener('click', () => openLightbox(show, 0));
  const info = document.createElement('div');
  info.className = 'show-info';
  info.innerHTML = `<div class="show-title">${show.title}</div><div class="show-meta">${show.venue} · ${show.city}</div><div class="show-media">${mediaLinks(show)}</div>`;
  card.appendChild(cover);
  card.appendChild(info);
  showGrid.appendChild(card);
});
if(!showGrid.innerHTML && !SHOWS.some(s => s.highlight && s.mood === currentMood)) showGrid.innerHTML = '<p class="no-shows">No shows here yet — check the other side.</p>';
}
renderHighlights();

/* ---------------- toggle ---------------- */
const toggle = document.getElementById('dualityToggle');
toggle.addEventListener('click', () => {
  const soft = currentMood === 'chain';
  currentMood = soft ? 'bow' : 'chain';
  document.body.classList.toggle('mood-soft', soft);
  toggle.setAttribute('aria-pressed', String(soft));
  document.getElementById('dualityCaption').textContent = soft ? 'Bow nights: Bright. Happy. Uplifting.' : 'Chain nights: Dark. Heavy. Raw.';
  renderHighlights();
});

/* ---------------- all shows + filters ---------------- */
const archive = document.getElementById('archive');
const unique = list => [...new Set(list.filter(Boolean))].sort();
function makeFilter(id, label, values){
  const el = document.getElementById(id);
  el.innerHTML = `<option value="">${label}</option>` + values.map(v => `<option value="${v}">${v}</option>`).join('');
  el.value = '';
  el.addEventListener('change', renderArchive);
  return el;
}
const fYear = makeFilter('fYear', 'All years', unique(SHOWS.map(s => s.date.slice(0, 4))).reverse());
const fMood = makeFilter('fMood', 'All moods', ['chain', 'bow']);
const fGenre = makeFilter('fGenre', 'All genres', unique(SHOWS.flatMap(s => s.genres)));
const fCity = makeFilter('fCity', 'All cities', unique(SHOWS.map(s => s.city)));

function renderArchive(){
  const list = SHOWS.filter(s =>
    (!fYear.value || s.date.startsWith(fYear.value)) &&
    (!fMood.value || s.mood === fMood.value) &&
    (!fGenre.value || s.genres.includes(fGenre.value)) &&
    (!fCity.value || s.city === fCity.value));
  document.getElementById('count').textContent = `${list.length} shows`;
  let year = '', html = '';
  list.forEach(s => {
    if(s.date.slice(0, 4) !== year){ year = s.date.slice(0, 4); html += `<h3 class="year">${year}</h3>`; }
    html += `<div class="row"><span class="row-date">${s.date.slice(5).replace('-', '.')}</span><div><div class="show-title">${s.title}</div><div class="show-meta">${[s.venue, s.city].filter(Boolean).join(' · ')}<br>${s.genres.join(' / ')}</div><div class="show-media">${mediaLinks(s)}</div></div></div>`;
  });
  archive.innerHTML = html || '<p class="no-shows">No shows match.</p>';
}
renderArchive();

/* ---------------- lightbox ---------------- */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
let activeShow = null, activeIndex = 0;

function openLightbox(show, index){
  activeShow = show; activeIndex = index;
  updateLightbox();
  lightbox.classList.add('open');
}
function updateLightbox(){
  lightboxImg.src = activeShow.photos[activeIndex];
  lightboxCaption.textContent = `${activeShow.title} — photo ${activeIndex + 1} of ${activeShow.photos.length}`;
}
document.getElementById('lightboxClose').addEventListener('click', () => lightbox.classList.remove('open'));
document.getElementById('lightboxPrev').addEventListener('click', () => {
  activeIndex = (activeIndex - 1 + activeShow.photos.length) % activeShow.photos.length;
  updateLightbox();
});
document.getElementById('lightboxNext').addEventListener('click', () => {
  activeIndex = (activeIndex + 1) % activeShow.photos.length;
  updateLightbox();
});
lightbox.addEventListener('click', (e) => { if(e.target === lightbox) lightbox.classList.remove('open'); });
document.addEventListener('keydown', (e) => {
  if(!lightbox.classList.contains('open')) return;
  if(e.key === 'Escape') lightbox.classList.remove('open');
  if(e.key === 'ArrowLeft') document.getElementById('lightboxPrev').click();
  if(e.key === 'ArrowRight') document.getElementById('lightboxNext').click();
});

/* ---------------- upcoming ---------------- */
const upcomingSection = document.querySelector('.upcoming-section');
const upcomingList = document.getElementById('upcomingList');

const today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' });
const nextShows = UPCOMING.filter(u => !u.date || u.date >= today);
if(nextShows.length === 0){
  upcomingSection.style.display = 'none';
} else {
  nextShows.forEach(u => {
    const li = document.createElement('li');
    li.className = 'upcoming-item';
    li.innerHTML = `
      <div class="upcoming-date"><div class="day">${u.day}</div><div class="mon">${u.mon}</div></div>
      <div class="upcoming-details">
        <div class="upcoming-venue">${u.venue}</div>
        <div class="upcoming-city">${u.city}</div>
      </div>
      ${u.url ? `<a class="ticket-link" href="${u.url}" target="_blank" rel="noopener">Tickets</a>` : ""}
    `;
    upcomingList.appendChild(li);
  });
}


/* ---------------- navigation: hide links to empty sections ---------------- */
const about = document.getElementById('about');
if(!about.querySelector('.about-text').textContent.trim()){
  about.style.display = 'none';
  document.querySelector('.nav-links a[href="#about"]').style.display = 'none';
}
if(nextShows.length === 0) document.querySelector('.nav-links a[href="#upcoming"]').style.display = 'none';

/* the About menu link opens the full bio */
document.querySelector('.nav-links a[href="#about"]').addEventListener('click', () => { document.getElementById('bioMore').open = true; });
