(function () {
  // 작품 필터: 색 칩 + 검색
  var works = Array.prototype.slice.call(document.querySelectorAll('.work'));
  var tags = Array.prototype.slice.call(document.querySelectorAll('button.tag[data-filter]'));
  var q = document.getElementById('q');
  var empty = document.getElementById('empty');
  var active = '';

  function apply() {
    var text = q.value.trim().toLowerCase();
    var shown = 0;
    works.forEach(function (w) {
      var okCat = !active || w.dataset.cat === active || (active !== '대표작' && w.dataset.cat2 === active);
      var okText = !text || w.dataset.title.toLowerCase().indexOf(text) !== -1;
      w.hidden = !(okCat && okText);
      if (!w.hidden) shown++;
    });
    empty.hidden = shown !== 0;
  }
  tags.forEach(function (t) {
    t.addEventListener('click', function () {
      var same = active === t.dataset.filter;
      active = same ? '' : t.dataset.filter;
      tags.forEach(function (o) { o.setAttribute('aria-pressed', String(o.dataset.filter === active)); });
      apply();
      if (!same) document.getElementById('works').scrollIntoView();
    });
  });
  q.addEventListener('input', apply);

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
