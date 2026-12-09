(function () {
  var about = document.querySelector('.about');
  var env = document.querySelector('.env');
  if (!about || !env) return;

  var EASE = 'cubic-bezier(.22,1,.36,1)';
  var anims = [];
  var done = false;

  function anim(el, kf, opt) {
    if (!el) return null;
    var a = el.animate(kf, opt);
    anims.push(a);
    return a;
  }

  function skip() {
    if (done) return;
    done = true;
    anims.forEach(function (a) { try { a.finish(); } catch (e) {} });
    if (env) env.style.display = 'none';
  }

  window.__about = { anims: anims, skip: skip };

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { skip(); return; }

  about.classList.add('anim');

  var body = env.querySelector('.env__body');
  var label = env.querySelector('.env__label');
  var flap = env.querySelector('.env__flap');
  var card = env.querySelector('.env__card');
  var letter = document.querySelector('.letter');
  var shots = Array.prototype.slice.call(document.querySelectorAll('.shot'));
  var postmark = document.querySelector('.postmark');
  var trail = document.querySelector('.trail');

  /* 1 — 信封出现（0-520ms） */
  anim(body, [
    { opacity: 0, transform: 'translateY(20px) scale(.955)' },
    { opacity: 1, transform: 'none' }
  ], { duration: 520, easing: EASE, fill: 'both' });

  anim(label, [
    { opacity: 0, transform: 'translateY(8px)' },
    { opacity: 1, transform: 'none' }
  ], { duration: 400, delay: 280, easing: 'ease-out', fill: 'both' });

  /* 2 — 封口翻开（900-1560ms） */
  anim(flap, [
    { transform: 'rotateX(0deg)', opacity: 1, offset: 0 },
    { transform: 'rotateX(-58deg)', opacity: 1, offset: .62 },
    { transform: 'rotateX(-92deg)', opacity: 0, offset: 1 }
  ], { duration: 560, delay: 900, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'both' });

  /* 3 — 信纸抽出（1120-1860ms） */
  anim(card, [
    { transform: 'translateY(0)' },
    { transform: 'translateY(-52%)' }
  ], { duration: 740, delay: 1120, easing: EASE, fill: 'both' });

  /* 4 — 信封退场（2020-2440ms） */
  anim(env, [
    { opacity: 1, transform: 'none' },
    { opacity: 0, transform: 'scale(1.04)' }
  ], { duration: 420, delay: 2020, easing: 'ease-in', fill: 'both' });

  /* 5 — 正文逐段出现（2140ms 起，每段间隔 190ms） */
  if (letter) {
    var blocks = letter.querySelectorAll('p');
    Array.prototype.forEach.call(blocks, function (p, i) {
      anim(p, [
        { opacity: 0, transform: 'translateY(14px)' },
        { opacity: 1, transform: 'none' }
      ], { duration: 640, delay: 2140 + i * 190, easing: EASE, fill: 'both' });
    });
  }

  /* 6 — 两张照片飞入（3600 / 3760ms） */
  shots.forEach(function (el, i) {
    var to = el.style.transform || 'none';
    anim(el, [
      { opacity: 0, transform: 'translate(64px,-18px) rotate(7deg) scale(.96)' },
      { opacity: 1, transform: to }
    ], { duration: 780, delay: 3600 + i * 160, easing: EASE, fill: 'both' });
  });

  /* 7 — 邮戳与航线（3920ms） */
  if (postmark) {
    anim(postmark, [
      { opacity: 0, transform: 'rotate(-13deg) scale(1.25)' },
      { opacity: 1, transform: 'rotate(-13deg) scale(1)' }
    ], { duration: 520, delay: 3920, easing: EASE, fill: 'both' });
  }
  if (trail) {
    anim(trail, [
      { opacity: 0, transform: 'translateY(-8px)' },
      { opacity: .9, transform: 'none' }
    ], { duration: 700, delay: 3860, easing: 'ease-out', fill: 'both' });
  }

  /* 点一下直接看完整版 */
  document.addEventListener('click', function () { skip(); }, { once: false });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') skip();
  });
})();
