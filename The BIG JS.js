
var hero = document.getElementById('hero');
var seam = document.getElementById('seam');
var fadeItems = document.querySelectorAll('.fade');
var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function updateFade() {
  if (reduceMotion) return;

  var heroHeight = hero.offsetHeight || window.innerHeight;
  var scrolled = window.scrollY;
  var percent = scrolled / (heroHeight * 0.85);

  if (percent < 0) percent = 0;
  if (percent > 1) percent = 1;

  var opacity = 1 - percent;
  var moveUp = percent * 40;

  for (var i = 0; i < fadeItems.length; i++) {
    fadeItems[i].style.opacity = opacity;
    fadeItems[i].style.transform = 'translateY(-' + moveUp + 'px)';
  }

  seam.style.opacity = 1 - percent * 0.5;
}

window.addEventListener('scroll', updateFade, { passive: true });
updateFade();

var navSection = document.getElementById('navSection');

var observer = new IntersectionObserver(function (entries) {
  for (var i = 0; i < entries.length; i++) {
    if (entries[i].isIntersecting) {
      navSection.classList.add('visible');
      observer.unobserve(entries[i].target);
    }
  }
}, { threshold: 0.2 });

observer.observe(navSection);
