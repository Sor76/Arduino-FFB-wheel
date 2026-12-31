(function () {
  var root = document.documentElement;
  var body = document.body;

  /* ----- สลับโหมดมืด/สว่าง ----- */
  function isDark() {
    var t = root.getAttribute('data-theme');
    if (t) return t === 'dark';
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function syncIcons() {
    var dark = isDark();
    document.querySelectorAll('.theme-toggle').forEach(function (b) { b.textContent = dark ? '☀️' : '🌙'; });
  }
  document.querySelectorAll('.theme-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var next = isDark() ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      syncIcons();
    });
  });
  syncIcons();

  /* ----- เมนูลิ้นชักบนจอเล็ก ----- */
  var menuBtn = document.getElementById('menu-btn');
  function setOpen(open) {
    body.classList.toggle('sidebar-open', open);
    if (menuBtn) menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  if (menuBtn) menuBtn.addEventListener('click', function () { setOpen(!body.classList.contains('sidebar-open')); });
  var backdrop = document.getElementById('backdrop');
  if (backdrop) backdrop.addEventListener('click', function () { setOpen(false); });

  /* ----- ตารางเลื่อนได้ ----- */
  document.querySelectorAll('.content table').forEach(function (t) {
    if (t.parentElement && t.parentElement.classList.contains('table-wrap')) return;
    var w = document.createElement('div');
    w.className = 'table-wrap';
    t.parentNode.insertBefore(w, t);
    w.appendChild(t);
  });

  /* ----- คลิกรูปเพื่อเปิดภาพเต็ม (เฉพาะรูปที่ไม่ได้อยู่ในลิงก์) ----- */
  document.querySelectorAll('.content img').forEach(function (img) {
    if (img.closest('a')) return;
    img.addEventListener('click', function () { window.open(img.currentSrc || img.src, '_blank'); });
  });

  /* ----- สารบัญหน้านี้ (สร้างจากหัวข้อ h2/h3 อัตโนมัติ) ----- */
  var toc = document.getElementById('page-toc');
  var heads = Array.prototype.slice.call(document.querySelectorAll('.content h2, .content h3'));
  var links = [];
  if (toc && heads.length) {
    heads.forEach(function (h, i) {
      if (!h.id) h.id = 'sec-' + (i + 1);
      var a = document.createElement('a');
      a.href = '#' + h.id;
      a.textContent = h.textContent.trim();
      a.className = h.tagName === 'H3' ? 'lvl-3' : 'lvl-2';
      a.addEventListener('click', function () { setOpen(false); });
      toc.appendChild(a);
      links.push(a);
    });
  } else if (toc) {
    var title = document.querySelector('.toc-title');
    if (title) title.style.display = 'none';
  }

  /* ----- ไฮไลต์หัวข้อที่กำลังอ่าน (scroll-spy) ----- */
  if (links.length && 'IntersectionObserver' in window) {
    var current = null;
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          var idx = heads.indexOf(e.target);
          if (idx >= 0 && links[idx] !== current) {
            if (current) current.classList.remove('active');
            current = links[idx];
            current.classList.add('active');
            if (current.scrollIntoView) current.scrollIntoView({ block: 'nearest' });
          }
        }
      });
    }, { rootMargin: '0px 0px -70% 0px', threshold: 0 });
    heads.forEach(function (h) { obs.observe(h); });
  }
})();
