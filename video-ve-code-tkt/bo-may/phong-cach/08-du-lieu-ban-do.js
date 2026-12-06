// 08 Dữ liệu và bản đồ: trang báo đồ họa dữ liệu, giấy kem, tít chữ có chân, biểu đồ vùng có chú thích,
// bản đồ chấm lưới, vòng tròn tỉ lệ. Hợp CoreSol (số liệu doanh nghiệp) và kênh AI.
(function () {
  const V = window.VVC, { W, H, de, doan, kep, lerp } = V;
  const MUC = '#2b2723', NHAN = '#c8553d', PHU = '#8a8072', CAT = '#e6dccb';
  const SERIF = (s, n = 900) => `${n} ${s}px "Playfair Display"`;
  const SANS = (s, n = 600) => `${n} ${s}px "Be Vietnam Pro"`;
  let cham = null;
  window.PC['08-du-lieu-ban-do'] = {
    ten: 'Dữ liệu và bản đồ', thoiGianVao: .8,
    boCuc(c, bc) { bc.tieuDe = { x: 80, y: 440 }; bc.hinh.forEach(h => { h.s *= .8; h.y += bc.so ? -100 : 40; }); if (bc.so && bc.hinh.length) bc.so.y = Math.min(bc.so.y, 1110); return bc; },
    nen(ctx, st) {
      ctx.fillStyle = '#f4ede1'; ctx.fillRect(0, 0, W, H); ctx.drawImage(V.vanGiay('rgba(90,70,40,0.05)', 31, 7000), 0, 0);
      V.vietChu(ctx, (st.kb.ten || '').toUpperCase() + '  ·  DỮ LIỆU', 80, 236, { font: SANS(24, 700), mau: PHU, canh: 'left' });
      ctx.fillStyle = MUC; ctx.fillRect(80, 262, 800, 3); ctx.fillRect(80, 270, 800, 1);
      // dải màu tiến độ (như dải nhiệt): mỗi cảnh một vạch
      const n = st.kb.canh.length, w = 800 / n; st.kb.canh.forEach((c, i) => { const q = i < st.i ? 1 : i === st.i ? st.p : 0; ctx.fillStyle = `rgba(200,85,61,${.15 + .85 * q * (i + 1) / n})`; ctx.fillRect(80 + i * w, 290, w - 3, 26); });
    },
    hinh(ctx, ten, x, y, s, v, st, i) {
      if (v <= 0) return; const r = s * .5 * de.ra(v);
      ctx.strokeStyle = MUC; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); ctx.fillStyle = CAT; ctx.beginPath(); ctx.arc(x, y, Math.max(0, r - 10), 0, 7); ctx.fill();
      ctx.save(); ctx.globalAlpha *= kep(v * 2); V.veHinh(ctx, ten, x, y, s * .6, { to: i % 2 ? MUC : NHAN, net: '#f4ede1', doNet: 3, chuMau: '#f4ede1', font: SANS(30, 800) }); ctx.restore();
      V.vietChu(ctx, `Hình ${st.i + 1}.${i + 1}`, x, y + s * .5 + 34, { font: SANS(22, 600), mau: PHU });
    },
    tieuDe(ctx, chu, p, v) {
      if (v <= 0) return; ctx.save(); ctx.globalAlpha *= kep(v * 2); ctx.font = SERIF(92); const nd = V.ngatDong(ctx, chu, 800).length; ctx.restore(); ctx.save(); ctx.globalAlpha *= kep(v * 2); const cao = V.vietChu(ctx, chu, p.x, p.y + (nd - 1) * 50 + (1 - de.ra(v)) * 30, { font: SERIF(92), mau: MUC, canh: 'left', rong: 800, dongCao: 100 }); ctx.restore();
      ctx.fillStyle = NHAN; ctx.fillRect(p.x, p.y + (nd - 1) * 50 + cao / 2 + 20, 120 * de.ra(doan(v, .3, 1)), 8);
    },
    chuong(ctx, chu, p, v) { if (v > 0) V.vietChu(ctx, chu.toUpperCase(), 80, 360, { font: SANS(26, 800), mau: NHAN, canh: 'left' }); },
    so(ctx, chu, p, v, st) {
      if (v <= 0) return; ctx.save(); ctx.globalAlpha *= kep(v * 2);
      const m = /^(\d{1,3})(.*)$/.exec(chu); const hien = m && !/[.,]\d/.test(chu) ? Math.round(+m[1] * de.ra(v)) + m[2] : chu;
      V.vietChu(ctx, hien, p.x, p.y, { font: SERIF(180), mau: NHAN, vua: 840 }); ctx.restore();
      ctx.strokeStyle = MUC; ctx.lineWidth = 2; const w = 300 * de.ra(doan(v, .4, 1)); ctx.beginPath(); ctx.moveTo(p.x - w, p.y + 110); ctx.lineTo(p.x + w, p.y + 110); ctx.stroke();
    },
    nhan(ctx, chu, x, y, v, st, j) {
      if (v <= 0) return; const n = st.c.nhan.length, yy = 1180 + j * 70; // bảng xếp hàng
      ctx.save(); ctx.globalAlpha *= kep(v * 2);
      V.vietChu(ctx, String(j + 1).padStart(2, '0'), 90, yy, { font: SERIF(40), mau: NHAN, canh: 'left' });
      V.vietChu(ctx, chu, 170, yy, { font: SANS(40, 700), mau: MUC, canh: 'left' });
      ctx.fillStyle = MUC; ctx.fillRect(470, yy - 10, 380 * de.ra(v) * (1 - j * .12), 20);
      ctx.fillStyle = CAT; ctx.fillRect(80, yy + 36, 800, 2); ctx.restore();
    },
    duLieu(ctx, c, vg, p, st) {
      const d = c.du_lieu, m = Math.max(...d), n = d.length, x = 120, y = 640, w = 740, h = 560, day = y + h;
      ctx.strokeStyle = CAT; ctx.lineWidth = 2; for (let k = 0; k <= 3; k++) { const yy = day - h * k / 3; ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + w, yy); ctx.stroke(); V.vietChu(ctx, String(Math.round(m * k / 3)), x - 20, yy, { font: SANS(24), mau: PHU, canh: 'right' }); }
      const q = de.vaoRa(p), pt = d.map((v, i) => [x + w * i / (n - 1), day - h * v / m]);
      ctx.save(); ctx.beginPath(); ctx.rect(x - 10, y - 60, (w + 20) * q, h + 80); ctx.clip();
      ctx.fillStyle = 'rgba(200,85,61,.18)'; ctx.beginPath(); ctx.moveTo(x, day); pt.forEach(([a, b]) => ctx.lineTo(a, b)); ctx.lineTo(x + w, day); ctx.fill();
      ctx.strokeStyle = NHAN; ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.beginPath(); pt.forEach(([a, b], i) => i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)); ctx.stroke();
      pt.forEach(([a, b]) => { ctx.fillStyle = '#f4ede1'; ctx.beginPath(); ctx.arc(a, b, 9, 0, 7); ctx.fill(); ctx.strokeStyle = NHAN; ctx.lineWidth = 4; ctx.stroke(); }); ctx.restore();
      (c.nhan || []).forEach((l, i) => V.vietChu(ctx, l, x + w * i / (n - 1), day + 36, { font: SANS(24), mau: PHU }));
      if (q > .95) { const [a, b] = pt[n - 1]; ctx.strokeStyle = MUC; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(a, b - 16); ctx.lineTo(a - 60, b - 70); ctx.lineTo(a - 200, b - 70); ctx.stroke(); V.vietChu(ctx, `Đỉnh: ${d[n - 1]}`, a - 205, b - 92, { font: SANS(28, 700), mau: MUC, canh: 'left' }); }
    },
    banDo(ctx, ds, vg, p) {
      const w = 520, h = 840, x = 100, y = 440; const d = V.duongVN(x, y, w, h);
      if (!cham) { cham = []; for (let yy = y; yy < y + h; yy += 18) for (let xx = x; xx < x + w; xx += 18) if (ctx.isPointInPath(d, xx, yy)) cham.push([xx, yy]); }
      cham.forEach(([a, b], k) => { if (k / cham.length < de.ra(doan(p, 0, .6))) { ctx.fillStyle = '#c9bca8'; ctx.beginPath(); ctx.arc(a, b, 5, 0, 7); ctx.fill(); } });
      V.viTriBanDo(ds, x, y, w, h, 700, 130).forEach(({ d, i, X, Y, lx, ly }) => { const q = de.nay(doan(p, .4 + i * .15, .7 + i * .15)); if (q <= 0) return;
        const r = (16 + (d.so || 1) * 10) * q; ctx.fillStyle = 'rgba(200,85,61,.35)'; ctx.beginPath(); ctx.arc(X, Y, r, 0, 7); ctx.fill(); ctx.strokeStyle = NHAN; ctx.lineWidth = 3; ctx.stroke();
        ctx.strokeStyle = MUC; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(X + r, Y); ctx.lineTo(lx - 20, ly); ctx.stroke();
        V.vietChu(ctx, d.ten, lx, ly - 14, { font: SANS(34, 800), mau: MUC, canh: 'left' }); if (d.so) V.vietChu(ctx, `${d.so} chi nhánh`, lx, ly + 24, { font: SANS(24), mau: PHU, canh: 'left' }); });
    },
    phuDe(ctx, chu, p, v, r, st) {
      if (v <= 0 || r >= 1) return; ctx.save(); ctx.globalAlpha = v * (1 - r); const L = V.xepPhuDe(ctx, chu, '700 italic 52px "Playfair Display"', 800); const y = Math.min(1440, 1500 - L.h / 2);
      ctx.fillStyle = MUC; ctx.fillRect(80, y - L.h / 2 - 34, 800, 2);
      V.vietPhuDe(ctx, L, 80, y, { mau: MUC, canh: 'left' }); ctx.restore();
      if (st.kb.nguon) V.vietChu(ctx, 'Nguồn: ' + st.kb.nguon.replace(/^https?:\/\//, '').split('/')[0], 80, y + L.h / 2 + 34, { font: SANS(22), mau: PHU, canh: 'left' });
    },
  };
})();
