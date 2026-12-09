/* 明信片导出：把用户在信页填写的内容画成一张 1600×1130 的 PNG */
(function (global) {
  var W = 1600, H = 1130;

  var INK = '#26231F';
  var BODY = '#332F29';
  var SERIF = '"Bodoni Moda", "Times New Roman", serif';
  var SANS = 'Inter, -apple-system, "Segoe UI", sans-serif';

  var BIRD = 'M16 11.4c-3.4-4.6-8.4-7.4-14.2-6.2 3.6 2.2 6.5 4.9 8.6 7.6C6.8 12.2 3.2 12.8.6 14.6c4.6 1.4 9.6 1.4 14.4-.1 1 .3 1.7.3 2 0 4.8 1.5 9.8 1.5 14.4.1-2.6-1.8-6.2-2.4-9.8-1.8 2.1-2.7 5-5.4 8.6-7.6-5.8-1.2-10.8 1.6-14.2 6.2z';

  function pad2(n) { return n < 10 ? '0' + n : '' + n; }

  function wrap(ctx, text, maxW) {
    var out = [];
    text.split(/\n/).forEach(function (para) {
      var words = para.split(/\s+/).filter(Boolean);
      if (!words.length) { out.push(''); return; }
      var line = words[0];
      for (var i = 1; i < words.length; i++) {
        var t = line + ' ' + words[i];
        if (ctx.measureText(t).width <= maxW) line = t;
        else { out.push(line); line = words[i]; }
      }
      out.push(line);
    });
    return out;
  }

  function bg(ctx) {
    ctx.fillStyle = '#FAF6EC';
    ctx.fillRect(0, 0, W, H);

    var g1 = ctx.createRadialGradient(W * 0.12, -H * 0.18, 0, W * 0.12, -H * 0.18, W * 1.0);
    g1.addColorStop(0, 'rgba(226,236,230,1)');
    g1.addColorStop(0.58, 'rgba(226,236,230,0)');
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, W, H);

    var g2 = ctx.createRadialGradient(W * 0.95, H * 1.12, 0, W * 0.95, H * 1.12, W * 0.85);
    g2.addColorStop(0, 'rgba(242,229,208,1)');
    g2.addColorStop(0.62, 'rgba(242,229,208,0)');
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, W, H);
  }

  function dashedRect(ctx, x, y, w, h, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 5]);
    ctx.strokeRect(x + .5, y + .5, w, h);
    ctx.restore();
  }

  function solidRect(ctx, x, y, w, h, color, lw) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = lw || 1;
    ctx.strokeRect(x + .5, y + .5, w, h);
    ctx.restore();
  }

  function drawStamp(ctx) {
    var x = 1314, y = 94, s = 190;
    dashedRect(ctx, x - 6, y - 6, s + 12, s + 12, 'rgba(38,35,31,.34)');
    ctx.fillStyle = '#FFFDF8';
    ctx.fillRect(x, y, s, s);
    solidRect(ctx, x, y, s, s, 'rgba(38,35,31,.4)');
    solidRect(ctx, x + 9, y + 9, s - 18, s - 18, 'rgba(38,35,31,.14)');

    var cx = x + s / 2, cy = y + s / 2 - 10;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = 'rgba(38,35,31,.8)';

    /* 云 + 燕子：呼应书封上的云与鸟 */
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = 'rgba(38,35,31,.62)';
    ctx.lineWidth = 4;

    ctx.save();
    ctx.translate(cx - 6, cy + 4);
    ctx.beginPath();
    ctx.moveTo(-46, 16);
    ctx.bezierCurveTo(-48, -2, -32, -12, -20, -8);
    ctx.bezierCurveTo(-16, -26, 10, -28, 16, -11);
    ctx.bezierCurveTo(32, -16, 44, -4, 42, 16);
    ctx.bezierCurveTo(18, 23, -22, 23, -46, 16);
    ctx.stroke();
    ctx.restore();

    ctx.lineWidth = 2.9;
    ctx.strokeStyle = 'rgba(38,35,31,.55)';
    ctx.beginPath();
    ctx.moveTo(cx + 26, cy - 30);
    ctx.bezierCurveTo(cx + 34, cy - 40, cx + 42, cy - 40, cx + 47, cy - 31);
    ctx.bezierCurveTo(cx + 51, cy - 39, cx + 58, cy - 41, cx + 63, cy - 34);
    ctx.stroke();

    ctx.restore();
    ctx.restore();
  }

  function drawCodes(ctx) {
    for (var i = 0; i < 6; i++) dashedRect(ctx, 96 + i * 61, 94, 48, 34, 'rgba(38,35,31,.34)');
  }

  function drawFrame(ctx) {
    solidRect(ctx, 52, 52, W - 104, H - 104, 'rgba(38,35,31,.16)');
    ctx.save();
    ctx.strokeStyle = 'rgba(38,35,31,.3)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(950.5, 52);
    ctx.lineTo(950.5, H - 52);
    ctx.stroke();
    ctx.restore();
  }

  function drawAddress(ctx, name, dateStr) {
    var x1 = 990, x2 = 1504, y = 952;
    ctx.save();
    ctx.strokeStyle = 'rgba(38,35,31,.38)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x1, y + .5);
    ctx.lineTo(x2, y + .5);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.fillStyle = INK;
    ctx.textBaseline = 'alphabetic';
    ctx.font = '400 30px ' + SERIF;
    var nm = name || '';
    while (nm && ctx.measureText(nm).width > (x2 - x1) - 40) {
      nm = nm.slice(0, -1);
    }
    ctx.textAlign = 'right';
    ctx.fillText(nm, x2 - 2, y - 9);

    ctx.font = '400 15px ' + SANS;
    if ('letterSpacing' in ctx) ctx.letterSpacing = '3px';
    ctx.fillStyle = 'rgba(38,35,31,.55)';
    ctx.textAlign = 'right';
    ctx.fillText(dateStr, x2, y + 34);
    ctx.restore();
  }

  /* 把正文排进留言框，字号从 26 自动往下缩，最小 15，再放不下就截断 */
  function layout(ctx, data, boxW, boxH) {
    var body = (data.body || '').trim();
    for (var size = 26; size >= 15; size--) {
      var titleSize = size + 7, salutSize = size + 7, signSize = size + 3;
      var lh = Math.round(size * 1.74);
      var blocks = [];

      if (data.title) {
        ctx.font = 'italic 400 ' + titleSize + 'px ' + SERIF;
        blocks.push({ lines: wrap(ctx, data.title, boxW), font: 'italic 400 ' + titleSize + 'px ' + SERIF, lh: Math.round(titleSize * 1.3), gap: 14 });
      }
      ctx.font = '400 ' + salutSize + 'px ' + SERIF;
      blocks.push({ lines: ['Dear Earth,'], font: '400 ' + salutSize + 'px ' + SERIF, lh: Math.round(salutSize * 1.3), gap: 14 });
      ctx.font = '400 ' + size + 'px ' + SANS;
      blocks.push({ lines: wrap(ctx, body, boxW), font: '400 ' + size + 'px ' + SANS, lh: lh, gap: 18 });
      var total = 0;
      blocks.forEach(function (b, i) { total += b.lines.length * b.lh + (i ? b.gap : 0); });
      if (total <= boxH) return { blocks: blocks, size: size, total: total };
    }

    /* 最小字号仍放不下：按最小字号重排并截断正文 */
    var s = 15, lh = Math.round(s * 1.74);
    var blocks2 = [];
    if (data.title) {
      ctx.font = 'italic 400 ' + (s + 7) + 'px ' + SERIF;
      blocks2.push({ lines: wrap(ctx, data.title, boxW), font: 'italic 400 ' + (s + 7) + 'px ' + SERIF, lh: Math.round((s + 7) * 1.3), gap: 12 });
    }
    ctx.font = '400 ' + (s + 7) + 'px ' + SERIF;
    blocks2.push({ lines: ['Dear Earth,'], font: '400 ' + (s + 7) + 'px ' + SERIF, lh: Math.round((s + 7) * 1.3), gap: 12 });
    ctx.font = '400 ' + s + 'px ' + SANS;
    var bodyLines = wrap(ctx, body, boxW);
    blocks2.push({ lines: bodyLines, font: '400 ' + s + 'px ' + SANS, lh: lh, gap: 16 });
    function heightOf(bs) {
      var t = 0;
      bs.forEach(function (b, i) { t += b.lines.length * b.lh + (i ? b.gap : 0); });
      return t;
    }
    while (heightOf(blocks2) > boxH && blocks2[2].lines.length > 1) {
      blocks2[2].lines.pop();
    }
    var last = blocks2[2].lines.length - 1;
    if (last >= 0) blocks2[2].lines[last] = blocks2[2].lines[last].replace(/[ ,.;:]$/, '') + '\u2026';
    return { blocks: blocks2, size: s, total: heightOf(blocks2) };
  }

  function renderPostcard(data) {
    var canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    var ctx = canvas.getContext('2d');

    bg(ctx);
    drawFrame(ctx);
    drawCodes(ctx);
    drawStamp(ctx);

    var boxX = 96, boxY = 158, boxW = 820, boxH = 742;
    var padding = 44;
    solidRect(ctx, boxX, boxY, boxW, boxH, 'rgba(38,35,31,.42)');

    var innerW = boxW - padding * 2;
    var lay = layout(ctx, data, innerW, boxH - padding * 2);

    var y = boxY + padding + 34;
    ctx.save();
    ctx.fillStyle = BODY;
    ctx.textBaseline = 'alphabetic';
    lay.blocks.forEach(function (b, bi) {
      if (bi) y += b.gap;
      ctx.font = b.font;
      if (bi === 0 && data.title) ctx.fillStyle = INK;
      b.lines.forEach(function (line) {
        ctx.fillText(line, boxX + padding, y);
        y += b.lh;
      });
      if (bi === 0) ctx.fillStyle = BODY;
    });
    ctx.restore();

    var d = data.date || new Date();
    drawAddress(ctx, data.name || '', pad2(d.getDate()) + ' \u00b7 ' + pad2(d.getMonth() + 1) + ' \u00b7 ' + pad2(d.getFullYear() % 100));

    return canvas;
  }

  global.renderPostcard = renderPostcard;
})(window);
