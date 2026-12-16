document.addEventListener('click', function (e) {
  var b = e.target.closest('.play');
  if (!b) return;
  var f = document.createElement('iframe');
  f.src = 'https://www.youtube-nocookie.com/embed/' + b.dataset.id + '?autoplay=1&playsinline=1&rel=0';
  f.title = b.getAttribute('aria-label').replace('Play ', '');
  f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  f.allowFullscreen = true;
  b.replaceWith(f);
});
var y = document.getElementById('yr'); if (y) y.textContent = new Date().getFullYear();
