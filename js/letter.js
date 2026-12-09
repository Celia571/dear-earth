(function () {
  var form = document.getElementById('letterForm');
  var nameEl = document.getElementById('name');
  var titleEl = document.getElementById('title');
  var bodyEl = document.getElementById('body');
  var savedEl = document.getElementById('saved');
  var nameErr = document.getElementById('nameErr');
  var bodyErr = document.getElementById('bodyErr');
  var btn = document.getElementById('sendBtn');

  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function stamp(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }

  function ensureFonts() {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    return Promise.all([
      document.fonts.load('400 30px "Bodoni Moda"'),
      document.fonts.load('italic 400 30px "Bodoni Moda"'),
      document.fonts.load('400 26px Inter')
    ]).catch(function () {});
  }

  function download(blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
  }

  bodyEl.addEventListener('input', function () {
    if (bodyEl.value.trim()) bodyErr.classList.remove('on');
  });
  nameEl.addEventListener('input', function () {
    if (nameEl.value.trim()) nameErr.classList.remove('on');
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true;
    if (!nameEl.value.trim()) { nameErr.classList.add('on'); ok = false; }
    if (!bodyEl.value.trim()) { bodyErr.classList.add('on'); ok = false; }
    if (!ok) {
      savedEl.classList.remove('on');
      (nameEl.value.trim() ? bodyEl : nameEl).focus();
      return;
    }

    var now = new Date();
    var data = {
      name: nameEl.value.trim().replace(/\s+/g, ' '),
      title: titleEl.value.trim(),
      body: bodyEl.value.replace(/\s+$/, ''),
      date: now
    };
    var filename = 'postcard_' + stamp(now) + '_' + pad(now.getHours()) + pad(now.getMinutes()) + '.png';

    btn.disabled = true;
    savedEl.classList.remove('on');
    savedEl.textContent = 'Making your postcard\u2026';
    savedEl.classList.add('on');

    ensureFonts().then(function () {
      var canvas = window.renderPostcard(data);
      if (canvas.toBlob) {
        canvas.toBlob(function (blob) { finish(blob); }, 'image/png');
      } else {
        var bin = atob(canvas.toDataURL('image/png').split(',')[1]);
        var arr = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
        finish(new Blob([arr], { type: 'image/png' }));
      }
    }).catch(function () {
      btn.disabled = false;
      savedEl.textContent = 'Sorry, the postcard could not be made.';
    });

    function finish(blob) {
      download(blob, filename);
      btn.disabled = false;
      savedEl.textContent = 'Saved to your downloads as ' + filename;
      savedEl.classList.add('on');
    }
  });
})();
