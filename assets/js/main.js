(function () {
  // 모바일 메뉴
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('menu');
  toggle.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  menu.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { menu.classList.remove('open'); toggle.setAttribute('aria-expanded', false); }
  });

  // 라이트박스
  var dlg = document.getElementById('lightbox');
  var img = dlg.querySelector('img');
  var cap = dlg.querySelector('figcaption');
  var thumbs = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox]'));
  var idx = 0;

  function show(i) {
    idx = (i + thumbs.length) % thumbs.length;
    var t = thumbs[idx];
    img.src = t.dataset.lightbox;
    img.alt = t.querySelector('img').alt;
    cap.textContent = t.dataset.caption;
  }
  thumbs.forEach(function (t, i) {
    t.addEventListener('click', function () { show(i); dlg.showModal(); });
  });
  dlg.querySelector('.lb-close').addEventListener('click', function () { dlg.close(); });
  dlg.querySelector('.lb-prev').addEventListener('click', function () { show(idx - 1); });
  dlg.querySelector('.lb-next').addEventListener('click', function () { show(idx + 1); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });
})();
