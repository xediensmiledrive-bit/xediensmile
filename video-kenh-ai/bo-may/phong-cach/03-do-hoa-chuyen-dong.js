// 03 Đồ họa chuyển động: nền xanh đậm, khối màu trôi, thẻ trắng bật nảy, số đếm lên, biểu đồ kính mờ.
// Hợp kênh CoreSol (dòng tiền, KPI) và kênh AI.
(function () {
  const V = window.VVC, { W, H, de, doan, kep, lerp } = V;
  const NHAN = ['#ff6b5e', '#34d1b6', '#ffc94a', '#7c8cff'];
  const dem = (chu, p) => { const m = /^(\d{1,3})(.*)$/.exec(chu); if (!m || /[.,]\d/.test(chu)) return chu; return Math.round(+m[1] * de.ra(p)) + m[2]; };
  function the(ctx, x, y, w, h, mau = '#fff', r = 28, bong = .35) { ctx.save(); ctx.shadowColor = `rgba(5,10,30,${bong})`; ctx.shadowBlur = 40; ctx.shadowOffsetY = 18; ctx.fillStyle = mau; V.boTron(ctx, x, y, w, h, r); ctx.fill(); ctx.restore(); }
  function kinh(ctx, x, y, w, h) { ctx.save(); ctx.fillStyle = 'rgba(255,255,255,.08)'; V.boTron(ctx, x, y, w, h, 32); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }

  window.PC['03-do-hoa-chuyen-dong'] = {
    ten: 'Đồ họa chuyển động', thoiGianVao: .6,
    chuyen(ctx, st) { const q = de.vao(doan(.3 - st.conLai, 0, .3)); if (q > 0 && st.sau) { ctx.translate(-q * 120, 0); } const v = de.ra(doan(st.lt, 0, .35)); ctx.translate((1 - v) * 120, 0); },
    nen(ctx, st) {
      const t = st.t, g = ctx.createLinearGradient(0, 0, W * .3, H); g.addColorStop(0, '#1d2550'); g.addColorStop(1, '#141a36'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(255,255,255,.06)'; for (let x = 60; x < W; x += 60) for (let y = 60; y < H; y += 60) ctx.fillRect(x, y, 3, 3);
      const o = (a, b, c) => a + Math.sin(t * b + c) * 30;
      ctx.fillStyle = '#ff6b5e'; ctx.beginPath(); ctx.arc(o(1010, .5, 0), o(200, .6, 1), 175, 0, 7); ctx.fill();
      ctx.fillStyle = '#34d1b6'; ctx.beginPath(); ctx.ellipse(o(60, .4, 2), o(1640, .5, 0), 300, 220, t * .1, 0, 7); ctx.fill();
      ctx.save(); ctx.translate(o(820, .7, 3), o(1250, .6, 2)); ctx.rotate(t * .5); ctx.fillStyle = '#ffc94a'; ctx.beginPath(); ctx.moveTo(0, -60); ctx.lineTo(55, 40); ctx.lineTo(-55, 40); ctx.fill(); ctx.restore();
      ctx.strokeStyle = '#ff6b5e'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(o(200, .5, 4), o(560, .4, 1), 44, 0, 7); ctx.stroke();
    },
    hinh(ctx, ten, x, y, s, v, st, i) {
      if (v <= 0) return; const k = de.nay(v), m = NHAN[(i + st.i) % 4], w = s * 1.05;
      ctx.save(); ctx.translate(x, y + Math.sin(st.t * 2 + i) * 6); ctx.scale(k, k); ctx.rotate((1 - k) * .3);
      if (i > 0) { const a = -s * 1.05 + w / 2 + 14, b = -w / 2 - 14; ctx.save(); ctx.setLineDash([10, 10]); ctx.lineDashOffset = -st.t * 40; ctx.strokeStyle = 'rgba(255,255,255,.45)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(a, 0); ctx.lineTo(b, 0); ctx.stroke(); ctx.setLineDash([]); const q = (st.t * .8 + i * .3) % 1; ctx.fillStyle = NHAN[2]; ctx.beginPath(); ctx.arc(lerp(a, b, q), 0, 8, 0, 7); ctx.fill(); ctx.restore(); }
      { const g = ctx.createRadialGradient(0, 0, w * .3, 0, 0, w * .95); g.addColorStop(0, m + '55'); g.addColorStop(1, m + '00'); ctx.fillStyle = g; ctx.fillRect(-w, -w, w * 2, w * 2); }
      the(ctx, -w / 2, -w / 2, w, w, '#fff', 40);
      ctx.fillStyle = m + '33'; ctx.beginPath(); ctx.arc(0, 0, w * .36, 0, 7); ctx.fill();
      V.veHinh(ctx, ten, 0, 0, s * .62, { to: m, net: '#fff', chuMau: '#fff', font: '800 30px "Be Vietnam Pro"' });
      ctx.restore();
    },
    tieuDe(ctx, chu, p, v) {
      if (v <= 0) return; const tu = chu.split(' '); ctx.save(); ctx.font = '800 88px "Be Vietnam Pro"'; const tong = Math.min(ctx.measureText(chu).width, 860); ctx.restore();
      let x = p.x - tong / 2;
      ctx.save(); ctx.font = '800 88px "Be Vietnam Pro"'; const he = Math.min(1, 860 / ctx.measureText(chu).width); ctx.font = `800 ${Math.floor(88 * he)}px "Be Vietnam Pro"`;
      tu.forEach((w, i) => { const q = de.nay(doan(v, i * .12, i * .12 + .5)); const ww = ctx.measureText(w + ' ').width; ctx.globalAlpha = kep(q * 2); ctx.fillStyle = '#fff'; ctx.textBaseline = 'middle'; ctx.fillText(w, x, p.y + (1 - q) * 50); x += ww; });
      ctx.restore(); ctx.fillStyle = '#ff6b5e'; V.boTron(ctx, p.x - tong / 2, p.y + 62, tong * de.ra(doan(v, .4, 1)), 12, 6); ctx.fill();
    },
    chuong(ctx, chu, p, v) { if (v <= 0) return; ctx.save(); ctx.globalAlpha *= kep(v * 2); ctx.font = '700 30px "Be Vietnam Pro"'; const w = ctx.measureText(chu.toUpperCase()).width + 50; ctx.fillStyle = '#ff6b5e'; V.boTron(ctx, p.x, p.y - 28 + (1 - de.ra(v)) * 30, w, 56, 28); ctx.fill(); ctx.restore(); V.vietChu(ctx, chu.toUpperCase(), p.x + 25, p.y + (1 - de.ra(v)) * 30, { font: '700 30px "Be Vietnam Pro"', mau: '#fff', canh: 'left' }); },
    so(ctx, chu, p, v) {
      if (v <= 0) return; const k = de.nay(v);
      ctx.save(); ctx.translate(p.x, p.y); ctx.scale(k, k);
      V.vietChu(ctx, dem(chu, doan(v, 0, 1)), 0, 0, { font: '800 160px "Be Vietnam Pro"', mau: '#fff', vua: 860, bong: 'rgba(255,107,94,.9)', bongX: 0, bongY: 10 }); ctx.restore();
    },
    nhan(ctx, chu, x, y, v, st, j) {
      if (v <= 0) return; const k = de.nay(v); ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
      ctx.font = '700 38px "Be Vietnam Pro"'; const w = Math.min(ctx.measureText(chu).width + 90, 270);
      the(ctx, -w / 2, -42, w, 84, '#fff', 22, .3); ctx.fillStyle = NHAN[j % 4]; ctx.beginPath(); ctx.arc(-w / 2 + 34, 0, 10, 0, 7); ctx.fill();
      V.vietChu(ctx, chu, 12, 2, { font: '700 38px "Be Vietnam Pro"', mau: '#1d2550', vua: w - 70 }); ctx.restore();
    },
    duLieu(ctx, c, vg, p, st) {
      const x = vg.x, y = 600, w = vg.w, h = 640; kinh(ctx, x, y, w, h);
      const d = c.du_lieu, m = Math.max(...d), n = d.length, bw = 70, pad = 60, gap = (w - pad * 2 - bw * n) / (n - 1), day = y + h - 90;
      const diem = [];
      d.forEach((v, i) => { const q = de.ra(doan(p, i * .08, .5 + i * .08)), bh = (h - 220) * v / m * q, bx = x + pad + i * (bw + gap);
        const g = ctx.createLinearGradient(0, day - bh, 0, day); g.addColorStop(0, NHAN[1]); g.addColorStop(1, 'rgba(52,209,182,.25)'); ctx.fillStyle = g; V.boTron(ctx, bx, day - bh, bw, bh, 14); ctx.fill();
        diem.push([bx + bw / 2, day - (h - 220) * v / m - 40]);
        if (c.nhan && c.nhan[i]) V.vietChu(ctx, c.nhan[i], bx + bw / 2, day + 42, { font: '600 28px "Be Vietnam Pro"', mau: 'rgba(255,255,255,.75)' }); });
      const q = doan(p, .4, 1); ctx.strokeStyle = '#ffc94a'; ctx.lineWidth = 7; ctx.lineJoin = 'round'; ctx.beginPath();
      diem.forEach(([a, b], i) => { const f = kep(q * (n - 1) - i + 1); if (f <= 0) return; if (!i) ctx.moveTo(a, b); else { const [pa, pb] = diem[i - 1]; ctx.lineTo(lerp(pa, a, f), lerp(pb, b, f)); } }); ctx.stroke();
      diem.forEach(([a, b], i) => { if (q * (n - 1) >= i) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(a, b, 11, 0, 7); ctx.fill(); } });
    },
    banDo(ctx, ds, vg, p, st) {
      const w = 500, h = 820, x = 90, y = 420; kinh(ctx, 60, 400, 900, 880);
      ctx.save(); ctx.globalAlpha *= kep(p * 3); ctx.fillStyle = 'rgba(52,209,182,.35)'; ctx.strokeStyle = '#34d1b6'; ctx.lineWidth = 4; const d = V.duongVN(x, y, w, h); ctx.fill(d); ctx.stroke(d); ctx.restore();
      V.viTriBanDo(ds, x, y, w, h, 760, 130).forEach(({ d, i, X, Y, lx, ly }) => { const q = de.nay(doan(p, .3 + i * .15, .6 + i * .15)); if (q <= 0) return;
        const nh = (st.t * 1.2 + i * .3) % 1; ctx.strokeStyle = `rgba(255,107,94,${1 - nh})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(X, Y, 14 + nh * 40, 0, 7); ctx.stroke();
        ctx.fillStyle = '#ff6b5e'; ctx.beginPath(); ctx.arc(X, Y, 14 * q, 0, 7); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X + 14, Y); ctx.lineTo(lx - 130, ly); ctx.stroke();
        ctx.save(); ctx.translate(lx, ly); ctx.scale(q, q); the(ctx, -130, -40, 260, 80, '#fff', 20, .3); V.vietChu(ctx, d.ten + (d.so ? ` · ${d.so}` : ''), 0, 2, { font: '700 32px "Be Vietnam Pro"', mau: '#1d2550', vua: 230 }); ctx.restore(); });
    },
    phuDe(ctx, chu, p, v, r) {
      if (v <= 0 || r >= 1) return; ctx.save(); ctx.globalAlpha = v * (1 - r);
      const L = V.xepPhuDe(ctx, chu, '700 52px "Be Vietnam Pro"', 800); const w = L.w + 90, h = L.h + 40, y = Math.min(1460, 1530 - h / 2) + (1 - de.ra(v)) * 20;
      ctx.fillStyle = 'rgba(10,14,35,.78)'; V.boTron(ctx, p.x - w / 2, y - h / 2, w, h, 24); ctx.fill();
      ctx.fillStyle = '#ffc94a'; V.boTron(ctx, p.x - w / 2, y - h / 2, 12, h, 6); ctx.fill();
      V.vietChu(ctx, chu, p.x + 6, y + 2, { font: L.font, dong: L.dong, dongCao: L.lh, mau: '#fff' }); ctx.restore();
    },
  };
})();
