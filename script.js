const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(opened));
});
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();
// 將空字串替換成喵屋 Google 地圖的分享網址
const googleMapsUrl = '';
const mapLink = document.getElementById('map-link');
if (googleMapsUrl) {
  mapLink.href = googleMapsUrl;
  mapLink.target = '_blank';
  mapLink.rel = 'noopener';
} else {
  mapLink.addEventListener('click', event => {
    event.preventDefault();
    alert('請先在 script.js 填入喵屋的 Google 地圖分享網址。');
  });
}
