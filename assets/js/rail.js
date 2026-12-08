// Builds "On this page" from the h2s and highlights the one in view.
(function () {
  var main = document.getElementById('content');
  var toc = document.getElementById('toc');
  var group = document.getElementById('toc-group');
  if (!main || !toc || !group) return;

  var heads = Array.prototype.slice.call(main.querySelectorAll('article h2'));
  if (heads.length < 2) return;

  heads.forEach(function (h, i) {
    if (!h.id) {
      h.id = (h.textContent || 'section').toLowerCase()
        .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || ('s' + i);
    }
    var li = document.createElement('li');
    var a = document.createElement('a');
    a.href = '#' + h.id;
    a.textContent = h.textContent.replace(/\s+(done|running|planned|provisional)$/i, '');
    li.appendChild(a); toc.appendChild(li);
  });
  group.hidden = false;

  var links = Array.prototype.slice.call(toc.querySelectorAll('a'));
  if (!('IntersectionObserver' in window)) return;
  var seen = new Map();
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { seen.set(e.target.id, e.isIntersecting); });
    var active = null;
    for (var i = 0; i < heads.length; i++) {
      if (seen.get(heads[i].id)) { active = heads[i].id; break; }
    }
    if (!active) {
      for (var j = heads.length - 1; j >= 0; j--) {
        if (heads[j].getBoundingClientRect().top < 120) { active = heads[j].id; break; }
      }
    }
    links.forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('href') === '#' + active);
    });
  }, { rootMargin: '-100px 0px -70% 0px', threshold: 0 });
  heads.forEach(function (h) { obs.observe(h); });
})();
