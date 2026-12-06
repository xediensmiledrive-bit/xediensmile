// 09 Giao diện và ứng dụng: màn hình app sáng, thẻ widget bo tròn, vòng tiến độ, công tắc bật dần,
// thông báo trượt vào làm phụ đề, con trỏ bấm có gợn sóng. Hợp App Core OS (CoreSol) và kênh AI.
(function () {
  const V = window.VVC, { W, H, de, doan, kep } = V;
  const TIM = '#6d5dfc', XANH = '#2ec5b6', CAM = '#ff8a5b', MUC = '#1f2140', PHU = '#8b8fa8';
  const F = (s, n = 700) => `${n} ${s}px "Be Vietnam Pro"`;
  function the(ctx, x, y, w, h, r = 36) { ctx.save(); ctx.shadowColor = 'rgba(80,70,180,.16)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 14; ctx.fillStyle = '#fff'; V.boTron(ctx, x, y, w, h, r); ctx.fill(); ctx.restore(); }
  function congTac(ctx, x, y, bat) { ctx.fillStyle = bat > .5 ? TIM : '#d9dbe8'; V.boTron(ctx, x, y - 22, 84, 44, 22); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x + 22 + 40 * de.vaoRa(bat), y, 17, 0, 7); ctx.fill(); }
  window.PC['09-giao-dien-ung-dung'] = {
    ten: 'Giao diện và ứng dụng', thoiGianVao: .6,
    boCuc(c, bc) { bc.tieuDe = { x: 80, y: 400 }; bc.hinh.forEach(h => { h.s *= .82; h.y -= 30; }); bc.nhan.forEach((n, j) => { n.x = 480; n.y = 1110 + j * 100; }); if (c.nhan && bc.hinh.length) bc.hinh.forEach(h => { h.s *= .8; h.y -= 60; }); if (bc.so && !c.du_lieu && c.nhan) bc.so.y = 760; return bc; },
    nen(ctx, st) {
      const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#eef0ff'); g.addColorStop(1, '#f8f2ff'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.save(); ctx.filter = 'blur(60px)'; ctx.fillStyle = 'rgba(109,93,252,.25)'; ctx.beginPath(); ctx.arc(900 + Math.sin(st.t * .4) * 60, 300, 260, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(46,197,182,.2)'; ctx.beginPath(); ctx.arc(120, 1500 + Math.cos(st.t * .3) * 60, 280, 0, 7); ctx.fill(); ctx.restore();
      V.vietChu(ctx, '9:41', 80, 250, { font: F(30, 700), mau: MUC, canh: 'left' });
      ctx.strokeStyle = MUC; ctx.lineWidth = 3; V.boTron(ctx, 800, 238, 54, 26, 7); ctx.stroke(); ctx.fillStyle = MUC; ctx.fillRect(806, 244, 36, 14);
      const tg = (st.kb.ten || 'Ứng dụng'); V.vietChu(ctx, tg, 80, 300, { font: F(26, 500), mau: PHU, canh: 'left' });
    },
    hinh(ctx, ten, x, y, s, v, st, i) {
      if (v <= 0) return; const k = de.nay(v), w = s * 1.08; const m = [TIM, XANH, CAM][(i + st.i) % 3];
      ctx.save(); ctx.translate(x, y); ctx.scale(k, k); the(ctx, -w / 2, -w / 2, w, w, 44);
      ctx.fillStyle = m + '22'; V.boTron(ctx, -w * .34, -w * .38, w * .68, w * .62, 30); ctx.fill();
      V.veHinh(ctx, ten, 0, -w * .07, s * .52, { to: m, net: '#fff', chuMau: '#fff', font: F(30, 800) });
      ctx.fillStyle = '#eceefb'; V.boTron(ctx, -w * .34, w * .3, w * .68, 14, 7); ctx.fill(); ctx.fillStyle = m; V.boTron(ctx, -w * .34, w * .3, w * .68 * de.ra(doan(v, .4, 1)) * (.5 + .5 * ((i * 37) % 10) / 10), 14, 7); ctx.fill();
      ctx.restore(); if (v < 1 || !st.tro) st.tro = { x: x + w * .25, y: y + w * .3, v };
    },
    tieuDe(ctx, chu, p, v) {
      if (v <= 0) return; ctx.save(); ctx.globalAlpha *= kep(v * 2);
      V.vietChu(ctx, chu, p.x, p.y + 10 + (1 - de.ra(v)) * 20, { font: F(76, 800), mau: MUC, canh: 'left', vua: 680 }); ctx.restore();
      ctx.fillStyle = TIM; ctx.beginPath(); ctx.arc(860, p.y - 10, 44 * de.nay(v), 0, 7); ctx.fill(); V.vietChu(ctx, chu.trim()[0] || 'S', 860, p.y - 8, { font: F(40, 800), mau: '#fff' });
    },
    chuong(ctx, chu, p, v) { if (v <= 0) return; ctx.save(); ctx.globalAlpha *= kep(v * 2); ctx.font = F(26, 700); const w = ctx.measureText(chu).width + 44; ctx.fillStyle = 'rgba(109,93,252,.12)'; V.boTron(ctx, 80, 316, w, 50, 25); ctx.fill(); ctx.restore(); V.vietChu(ctx, chu, 102, 342, { font: F(26, 700), mau: TIM, canh: 'left' }); },
    so(ctx, chu, p, v, st) {
      if (v <= 0) return; const k = de.nay(v), w = 800, h = 300, x = p.x - w / 2, y = p.y - h / 2;
      ctx.save(); ctx.translate(p.x, p.y); ctx.scale(k, k); ctx.translate(-p.x, -p.y); the(ctx, x, y, w, h);
      const q = de.ra(doan(v, .2, 1)); ctx.lineCap = 'round'; ctx.lineWidth = 26; ctx.strokeStyle = '#eceefb'; ctx.beginPath(); ctx.arc(x + 160, p.y, 92, 0, 7); ctx.stroke();
      ctx.strokeStyle = TIM; ctx.beginPath(); ctx.arc(x + 160, p.y, 92, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * q); ctx.stroke();
      V.veHinh(ctx, 'sao', x + 160, p.y, 80 * de.nay(doan(v, .6, 1)), { to: TIM });
      V.vietChu(ctx, chu, x + 300, p.y - 20, { font: F(78, 800), mau: MUC, canh: 'left', vua: 470 });
      ctx.fillStyle = '#eceefb'; V.boTron(ctx, x + 300, p.y + 50, 440, 16, 8); ctx.fill(); ctx.fillStyle = XANH; V.boTron(ctx, x + 300, p.y + 50, 440 * q, 16, 8); ctx.fill();
      ctx.restore(); st.tro = { x: p.x + 250, y: p.y + 60, v };
    },
    nhan(ctx, chu, x, y, v, st, j) {
      if (v <= 0) return; const w = 800, h = 92; ctx.save(); ctx.globalAlpha *= kep(v * 2); const yy = y + (1 - de.ra(v)) * 40;
      the(ctx, x - w / 2, yy - h / 2, w, h, 26); ctx.fillStyle = [TIM, XANH, CAM][j % 3]; V.boTron(ctx, x - w / 2 + 24, yy - 22, 44, 44, 12); ctx.fill();
      V.vietChu(ctx, chu, x - w / 2 + 92, yy, { font: F(38, 700), mau: MUC, canh: 'left', vua: 520 }); congTac(ctx, x + w / 2 - 120, yy, doan(v, .5, .9)); ctx.restore();
      if (v < 1) st.tro = { x: x + w / 2 - 70, y: yy + 10, v };
    },
    duLieu(ctx, c, vg, p, st) {
      const x = 80, y = 600, w = 800, h = 640; the(ctx, x, y, w, h);
      V.vietChu(ctx, 'Hoạt động', x + 40, y + 60, { font: F(36, 800), mau: MUC, canh: 'left' }); V.vietChu(ctx, 'Theo năm', x + w - 40, y + 60, { font: F(26, 500), mau: PHU, canh: 'right' });
      const d = c.du_lieu, m = Math.max(...d), n = d.length, bw = 64, gap = (w - 80 - bw * n) / (n - 1), day = y + h - 80;
      d.forEach((v, i) => { const bh = (h - 220) * v / m * de.nay(doan(p, i * .08, .5 + i * .08)), bx = x + 40 + i * (bw + gap);
        const g = ctx.createLinearGradient(0, day - bh, 0, day); g.addColorStop(0, i === n - 1 ? TIM : '#b3aaff'); g.addColorStop(1, '#e4e0ff'); ctx.fillStyle = g; V.boTron(ctx, bx, day - Math.max(bh, 1), bw, Math.max(bh, 1), 16); ctx.fill();
        if (c.nhan && c.nhan[i]) V.vietChu(ctx, c.nhan[i], bx + bw / 2, day + 38, { font: F(24, 600), mau: PHU }); });
      st.tro = { x: x + w - 80, y: day - 200, v: p };
    },
    banDo(ctx, ds, vg, p, st) {
      const x = 80, y = 520, w = 800, h = 820; the(ctx, x, y, w, h); ctx.save(); V.boTron(ctx, x, y, w, h, 36); ctx.clip();
      ctx.fillStyle = '#eef3f6'; ctx.fillRect(x, y, w, h); ctx.strokeStyle = '#dfe6ec'; ctx.lineWidth = 10; for (let k = 0; k < 8; k++) { ctx.beginPath(); ctx.moveTo(x, y + k * 120); ctx.lineTo(x + w, y + k * 120 + 140); ctx.stroke(); }
      const mx = x + 30, my = y + 30, mw = 440, mh = 760; ctx.fillStyle = '#d6efe9'; ctx.strokeStyle = XANH; ctx.lineWidth = 3; const d = V.duongVN(mx, my, mw, mh); ctx.fill(d); ctx.stroke(d); ctx.restore();
      V.viTriBanDo(ds, mx, my, mw, mh, 700, 150).forEach(({ d, i, X, Y, lx, ly }) => { const q = de.nay(doan(p, .3 + i * .15, .6 + i * .15)); if (q <= 0) return;
        ctx.save(); ctx.translate(X, Y); ctx.scale(q, q); V.veHinh(ctx, 'ghim', 0, -30, 60, { to: [TIM, CAM, XANH][i % 3], net: '#fff' }); ctx.restore();
        the(ctx, lx - 150, ly - 50, 300, 100, 24); V.vietChu(ctx, d.ten, lx - 124, ly - 14, { font: F(32, 800), mau: MUC, canh: 'left', vua: 250 }); if (d.so) V.vietChu(ctx, d.so + ' cửa hàng', lx - 124, ly + 24, { font: F(24, 500), mau: PHU, canh: 'left' }); });
    },
    phuDe(ctx, chu, p, v, r, st) { // thông báo trượt từ dưới lên
      if (v <= 0 || r >= 1) return; const L = V.xepPhuDe(ctx, chu, F(42, 700), 690); const w = 840, h = Math.max(120, L.h + 80), x = 60, y = Math.min(1400, 1540 - h) + (1 - de.ra(v)) * 160 + de.vao(r) * 160;
      ctx.save(); ctx.globalAlpha = v * (1 - r); the(ctx, x, y, w, h, 34); ctx.fillStyle = TIM; V.boTron(ctx, x + 24, y + 24, 72, 72, 20); ctx.fill(); V.vietChu(ctx, (st.kb.ten || 'A').replace(/^Hành trình /, '')[0], x + 60, y + 61, { font: F(36, 800), mau: '#fff' });
      V.vietChu(ctx, 'Thông báo · bây giờ', x + 118, y + 38, { font: F(22, 500), mau: PHU, canh: 'left' });
      V.vietChu(ctx, chu, x + 118, y + 62 + L.h / 2, { font: L.font, dong: L.dong, dongCao: L.lh, mau: MUC, canh: 'left' }); ctx.restore();
    },
    phu(ctx, st) { // con trỏ bấm
      const t = st.tro; if (!t) return; const q = de.ra(kep(t.v)); const x = t.x, y = t.y;
      if (q > .7) { const g = (st.t * 1.5) % 1; ctx.strokeStyle = `rgba(109,93,252,${1 - g})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, 14 + g * 50, 0, 7); ctx.stroke(); }
      ctx.save(); ctx.translate(x + 6, y + 6); ctx.fillStyle = '#fff'; ctx.strokeStyle = MUC; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 56); ctx.lineTo(14, 44); ctx.lineTo(26, 68); ctx.lineTo(36, 63); ctx.lineTo(24, 40); ctx.lineTo(42, 40); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
    },
  };
})();
