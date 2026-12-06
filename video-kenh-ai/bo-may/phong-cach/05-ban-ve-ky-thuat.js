// 05 Hình vẽ kỹ thuật (blueprint): lưới xanh, nét trắng vẽ dần, đường kích thước, khung tên bản vẽ, chữ đơn cách.
// Hợp kênh AI (sơ đồ hệ thống) và giải thích cấu tạo xe điện.
(function () {
  const V = window.VVC, { W, H, de, doan, kep } = V;
  const NET = '#e9f6ff', XANH = '#5cc8ff', MO = 'rgba(120,200,255,.18)';
  const MONO = s => `${s}px "JetBrains Mono"`;
  function kichThuoc(ctx, x1, x2, y, chu, p) {
    if (p <= 0) return; ctx.save(); ctx.globalAlpha *= kep(p * 2); ctx.strokeStyle = XANH; ctx.fillStyle = XANH; ctx.lineWidth = 2;
    const xm = (x1 + x2) / 2, a = (x2 - x1) / 2 * de.ra(p);
    ctx.beginPath(); ctx.moveTo(xm - a, y); ctx.lineTo(xm + a, y); ctx.moveTo(x1, y - 18); ctx.lineTo(x1, y + 18); ctx.moveTo(x2, y - 18); ctx.lineTo(x2, y + 18); ctx.stroke();
    [[xm - a, 1], [xm + a, -1]].forEach(([x, d]) => { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + d * 16, y - 7); ctx.lineTo(x + d * 16, y + 7); ctx.fill(); });
    ctx.fillStyle = '#10232b'; ctx.font = MONO(26); const w = ctx.measureText(chu).width + 16; ctx.fillRect(xm - w / 2, y - 18, w, 36);
    V.vietChu(ctx, chu, xm, y, { font: MONO(26), mau: XANH }); ctx.restore();
  }
  function chuGo(ctx, chu, x, y, p, k) { V.vietChu(ctx, V.catChu(chu, p) + (p < 1 && Math.floor(Date.now() / 1) % 2 ? '' : ''), x, y, k); }

  window.PC['05-ban-ve-ky-thuat'] = {
    ten: 'Hình vẽ kỹ thuật', thoiGianVao: 1.2,
    nen(ctx, st) {
      ctx.fillStyle = '#10232b'; ctx.fillRect(0, 0, W, H);
      ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(120,200,255,.08)'; for (let x = 0; x < W; x += 30) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); } for (let y = 0; y < H; y += 30) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      ctx.strokeStyle = MO; ctx.lineWidth = 1.5; for (let x = 0; x < W; x += 150) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); } for (let y = 0; y < H; y += 150) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      ctx.strokeStyle = 'rgba(233,246,255,.5)'; ctx.lineWidth = 3; ctx.strokeRect(40, 120, W - 80, 1440);
      ctx.lineWidth = 1.5; ctx.strokeRect(54, 134, W - 108, 1412);
    },
    hinh(ctx, ten, x, y, s, v, st, i) {
      if (v <= 0) return;
      ctx.save(); ctx.setLineDash([14, 8, 3, 8]); ctx.strokeStyle = 'rgba(92,200,255,.45)'; ctx.lineWidth = 1.5; const c = de.ra(doan(v, 0, .3)) * s * .62;
      ctx.beginPath(); ctx.moveTo(x - c, y); ctx.lineTo(x + c, y); ctx.moveTo(x, y - c); ctx.lineTo(x, y + c); ctx.stroke(); ctx.restore();
      V.veHinhDan(ctx, ten, x, y, s, v, { vien: NET, net: XANH, doVien: 2.4, doNet: 2, font: MONO(30), chuMau: XANH });
      kichThuoc(ctx, x - s / 2, x + s / 2, y + s / 2 + 44, `${Math.round(s * .25) * 2} mm`, doan(v, .5, 1));
    },
    tieuDe(ctx, chu, p, v) {
      if (v <= 0) return; const C = chu.toUpperCase(); ctx.save(); ctx.font = MONO(62); const w = Math.min(ctx.measureText(C).width + 60, 900); ctx.restore();
      ctx.strokeStyle = NET; ctx.lineWidth = 2.5; ctx.setLineDash([2400 * de.ra(doan(v, 0, .5)), 4000]); ctx.strokeRect(p.x - w / 2, p.y - 54, w, 108); ctx.setLineDash([]);
      chuGo(ctx, C, p.x, p.y, doan(v, .2, 1), { font: '700 ' + MONO(62), mau: NET, vua: w - 50 });
      V.vietChu(ctx, 'TIÊU ĐỀ', p.x - w / 2 + 8, p.y - 74, { font: MONO(20), mau: XANH, canh: 'left' });
    },
    chuong(ctx, chu, p, v) { if (v > 0) chuGo(ctx, '§ ' + chu.toUpperCase(), 80, 190, v, { font: MONO(28), mau: XANH, canh: 'left' }); },
    boCuc(c, bc) { // 2.2: cảnh có cả so lẫn nhan thì số nhỏ lại, đặt giữa hình và nhãn, không đè nhau
      if (bc.so && bc.nhan.length) { bc.so.y = 1010; bc.so.co = 100; bc.hinh.forEach(h => { h.y = 640; h.s = Math.min(h.s, 300); }); bc.nhan.forEach(n => { n.y = 1335; }); }
      return bc;
    },
    so(ctx, chu, p, v) {
      if (v <= 0) return; ctx.save(); const CO = p.co || 140; ctx.font = '800 ' + MONO(CO); const he = Math.min(1, 860 / ctx.measureText(chu).width); ctx.font = `800 ${Math.floor(CO * he)}px "JetBrains Mono"`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.strokeStyle = NET; ctx.lineWidth = 2.5; ctx.setLineDash([3000 * de.ra(v), 6000]); ctx.strokeText(chu, p.x, p.y);
      ctx.setLineDash([]); ctx.globalAlpha *= doan(v, .6, 1) * .25; ctx.fillStyle = XANH; ctx.fillText(chu, p.x, p.y); ctx.restore();
      const w = Math.min(860, chu.length * 84 * Math.min(1, 860 / (chu.length * 84))); kichThuoc(ctx, p.x - w / 2, p.x + w / 2, p.y - (p.co ? p.co * .78 : 110), 'SỐ LIỆU', doan(v, .4, 1));
    },
    nhan(ctx, chu, x, y, v, st, j) {
      if (v <= 0) return; const ox = x, oy = y - 140 - (j % 2) * 40;
      ctx.strokeStyle = XANH; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y - 260, 6, 0, 7); ctx.moveTo(x, y - 254); const q = de.ra(doan(v, 0, .5)); ctx.lineTo(x, y - 254 + 114 * q); ctx.stroke();
      chuGo(ctx, chu.toUpperCase(), ox, oy + 30, doan(v, .4, 1), { font: '700 ' + MONO(32), mau: NET, vua: 260 });
    },
    duLieu(ctx, c, vg, p) {
      const d = c.du_lieu, m = Math.max(...d), n = d.length, x = 140, w = 780, day = 1220, hh = 560, bw = 70, gap = (w - bw * n) / (n - 1);
      ctx.strokeStyle = NET; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x - 30, day); ctx.lineTo(x - 30 + (w + 60) * de.ra(doan(p, 0, .3)), day); ctx.moveTo(x - 30, day); ctx.lineTo(x - 30, day - (hh + 40) * de.ra(doan(p, 0, .3))); ctx.stroke();
      for (let k = 1; k <= m; k++) { const y = day - hh * k / m; ctx.strokeStyle = MO; ctx.beginPath(); ctx.moveTo(x - 30, y); ctx.lineTo(x + w + 30, y); ctx.stroke(); V.vietChu(ctx, String(k), x - 50, y, { font: MONO(22), mau: XANH, canh: 'right' }); }
      d.forEach((v, i) => { const q = de.ra(doan(p, .2 + i * .08, .55 + i * .08)), h = hh * v / m * q, bx = x + i * (bw + gap); if (q <= 0) return;
        ctx.strokeStyle = NET; ctx.lineWidth = 2.5; ctx.strokeRect(bx, day - h, bw, h);
        ctx.save(); ctx.beginPath(); ctx.rect(bx, day - h, bw, h); ctx.clip(); ctx.strokeStyle = 'rgba(92,200,255,.5)'; ctx.lineWidth = 1.5; for (let k = 0; k < h + bw; k += 14) { ctx.beginPath(); ctx.moveTo(bx, day - k); ctx.lineTo(bx + bw, day - k + bw); ctx.stroke(); } ctx.restore();
        if (c.nhan && c.nhan[i]) V.vietChu(ctx, c.nhan[i], bx + bw / 2, day + 36, { font: MONO(24), mau: XANH }); });
    },
    banDo(ctx, ds, vg, p) {
      const w = 500, h = 820, x = 110, y = 380; const d = V.duongVN(x, y, w, h);
      ctx.save(); ctx.strokeStyle = NET; ctx.lineWidth = 2.5; ctx.setLineDash([3200 * de.vaoRa(doan(p, 0, .6)), 4000]); ctx.stroke(d); ctx.restore();
      V.viTriBanDo(ds, x, y, w, h, 720, 140).forEach(({ d, i, X, Y, lx, ly }) => { const q = doan(p, .4 + i * .15, .7 + i * .15); if (q <= 0) return;
        ctx.strokeStyle = XANH; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(X, Y, 18 * de.nay(q), 0, 7); ctx.moveTo(X - 30, Y); ctx.lineTo(X + 30, Y); ctx.moveTo(X, Y - 30); ctx.lineTo(X, Y + 30); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(X + 20, Y); ctx.lineTo(lx - 150, ly); ctx.lineTo(lx - 110, ly); ctx.stroke();
        chuGo(ctx, (d.ten + (d.so ? ` x${d.so}` : '')).toUpperCase(), lx - 100, ly, q, { font: '700 ' + MONO(30), mau: NET, canh: 'left' }); });
    },
    phuDe(ctx, chu, p, v, r) {
      if (v <= 0 || r >= 1) return; ctx.save(); ctx.globalAlpha = v * (1 - r); const L = V.xepPhuDe(ctx, chu, '700 ' + MONO(40), 600); const x = 80, w = 780, h = Math.max(110, L.h + 40), y = Math.min(1420, 1530 - h / 2);
      ctx.fillStyle = '#10232b'; ctx.fillRect(x, y - h / 2, w, h); ctx.strokeStyle = NET; ctx.lineWidth = 2; ctx.strokeRect(x, y - h / 2, w, h); ctx.beginPath(); ctx.moveTo(x + 130, y - h / 2); ctx.lineTo(x + 130, y + h / 2); ctx.stroke();
      V.vietChu(ctx, 'GHI CHÚ', x + 65, y, { font: MONO(22), mau: XANH });
      const n = Array.from(chu).length, hien = Math.round(n * kep(v * 1.6)); let dem = 0; const dong = L.dong.map(d => { const a = Array.from(d); const lay = Math.max(0, Math.min(a.length, hien - dem)); dem += a.length + 1; return a.slice(0, lay).join(''); });
      V.vietPhuDe(ctx, L, x + 150, y, { dong, mau: NET, canh: 'left' }); ctx.restore();
    },
    phu(ctx, st) {
      const x = 640, y = 1470, so = String(st.i + 1).padStart(2, '0') + '/' + String(st.kb.canh.length).padStart(2, '0');
      ctx.strokeStyle = 'rgba(233,246,255,.6)'; ctx.lineWidth = 1.5; ctx.strokeRect(x + 240, y - 30, 160, 60);
      V.vietChu(ctx, 'TỜ ' + so, x + 320, y, { font: MONO(22), mau: XANH });
    },
  };
})();
