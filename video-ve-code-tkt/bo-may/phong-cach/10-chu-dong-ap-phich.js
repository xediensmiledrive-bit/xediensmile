// 10 Chữ động và áp phích: giấy kem chấm lưới, dải đỏ chéo, chữ đứng khổng lồ có khối bóng,
// chữ đập vào màn hình có rung, hình dán viền trắng. Hợp kênh AI và câu chốt mạnh.
(function () {
  const V = window.VVC, { W, H, de, doan, kep, lerp } = V;
  const DO = '#e2382f', DEN = '#151515', KEM = '#f1e7d3', VANG = '#f4c430';
  const AN = s => `${s}px Anton`;
  function chuDap(ctx, dong, x, y, co, v, mau = DEN, bong = DO) {
    const k = 1 + (1 - de.ra(v)) * 1.8, rung = v < 1 && v > .5 ? Math.sin(v * 60) * (1 - v) * 20 : 0;
    ctx.save(); ctx.translate(x + rung, y); ctx.rotate(-.08); ctx.scale(k, k); ctx.globalAlpha *= kep(v * 3);
    ctx.font = AN(co); const rong = Math.max(...dong.map(d => ctx.measureText(d).width)), he = Math.min(1, 820 / rong); ctx.font = AN(Math.floor(co * he)); const lh = co * he * 1.02;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    dong.forEach((d, i) => { const yy = (i - (dong.length - 1) / 2) * lh; for (let s = 16; s > 0; s -= 2) { ctx.fillStyle = bong; ctx.fillText(d, s, yy + s); } ctx.fillStyle = KEM; ctx.fillText(d, -3, yy - 3); ctx.lineWidth = 6; ctx.strokeStyle = mau; ctx.strokeText(d, -3, yy - 3); ctx.fillStyle = mau; ctx.globalAlpha *= 1; });
    ctx.restore();
  }
  const chia = (chu, n = 2) => { const t = chu.toUpperCase().split(' '); if (t.length <= 1) return t; const out = []; const m = Math.ceil(t.length / Math.min(n, t.length)); for (let i = 0; i < t.length; i += m) out.push(t.slice(i, i + m).join(' ')); return out; };

  window.PC['10-chu-dong-ap-phich'] = {
    ten: 'Chữ động và áp phích', thoiGianVao: .45,
    boCuc(c, bc) { bc.tieuDe = { x: 470, y: 640 }; const hs = c.so && c.tieu_de; bc.hinh.forEach((h, i) => { h.s *= hs ? .38 : .55; h.y = hs ? 1135 : 1150; h.x = 250 + i * 240; }); if (bc.so) bc.so.y = c.tieu_de ? (bc.hinh.length ? 940 : 1000) : c.du_lieu ? 430 : 700; const coN = bc.nhan.length > 0; if (coN) { bc.hinh.forEach((h, i) => { h.s = Math.min(h.s, 190); h.y = 1170; h.x = 170 + i * 190; }); if (bc.so) { bc.so.y = 930; bc.so.x = 300; } bc.nhan.forEach((n, j) => { n.x = 720; n.y = 905 + j * 104; }); } return bc; },
    nen(ctx, st) {
      ctx.fillStyle = KEM; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(21,21,21,.16)'; for (let y = 0; y < H; y += 26) for (let x = (y / 26 % 2) * 13; x < W; x += 26) { const r = 1 + 5 * kep((x + y) / (W + H)); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
      const tr = de.vaoRa(doan(st.lt, 0, .5)) * 300 - 300 + (st.i % 2 ? 120 : 0);
      ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(-.5 + (st.i % 3) * .08);
      ctx.fillStyle = st.i % 4 === 3 ? VANG : DO; ctx.fillRect(-1400, -170 + tr, 2800, 340);
      ctx.fillStyle = DEN; ctx.fillRect(-1400, 330 + tr * .5, 2800, 46); ctx.fillRect(-1400, -420 - tr * .4, 2800, 22); ctx.fillRect(-1400, 420 + tr * .3, 2800, 10);
      ctx.restore();
    },
    hinh(ctx, ten, x, y, s, v, st, i) {
      if (v <= 0) return; const k = de.dan(v); ctx.save(); ctx.translate(x, y); ctx.rotate((i % 2 ? .12 : -.1) + Math.sin(st.t * 2 + i) * .03); ctx.scale(k, k);
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, s * .66, 0, 7); ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = DEN; ctx.stroke();
      V.veHinh(ctx, ten, 0, 0, s * .8, { to: i % 2 ? DO : DEN, net: KEM, doNet: 5, chuMau: KEM, font: AN(34) }); ctx.restore();
    },
    tieuDe(ctx, chu, p, v) { if (v > 0) chuDap(ctx, chia(chu, 2), p.x, p.y, 250, v); },
    chuong(ctx, chu, p, v) { if (v <= 0) return; ctx.save(); ctx.translate(80 + (1 - de.ra(v)) * -400, 300); ctx.rotate(-.04); ctx.font = AN(46); const w = ctx.measureText(chu.toUpperCase()).width + 50; ctx.fillStyle = DEN; ctx.fillRect(0, -36, w, 72); ctx.fillStyle = KEM; ctx.textBaseline = 'middle'; ctx.fillText(chu.toUpperCase(), 25, 2); ctx.restore(); },
    so(ctx, chu, p, v, st) {
      if (v <= 0) return;
      if (!st.c.tieu_de) { chuDap(ctx, chia(chu, chu.length > 8 ? 2 : 1), p.x, p.y, 300, v, DEN, st.i % 4 === 3 ? DO : VANG); return; }
      const k = 1 + (1 - de.ra(v)) * 2; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(.06); ctx.scale(k, k); ctx.globalAlpha *= kep(v * 3);
      ctx.font = AN(110); const w = Math.min(ctx.measureText(chu).width + 70, 860); ctx.fillStyle = KEM; ctx.fillRect(-w / 2, -80, w, 160); ctx.strokeStyle = DO; ctx.lineWidth = 10; ctx.strokeRect(-w / 2, -80, w, 160);
      V.vietChu(ctx, chu, 0, 4, { font: AN(110), mau: DO, vua: w - 50 }); ctx.restore();
    },
    nhan(ctx, chu, x, y, v, st, j) { if (v <= 0) return; ctx.save(); ctx.translate(x + (1 - de.ra(v)) * 600, y); ctx.rotate(-.06); let px = 60; ctx.font = AN(px); while (ctx.measureText(chu.toUpperCase()).width > 300 && px > 34) { px -= 2; ctx.font = AN(px); } const w = ctx.measureText(chu.toUpperCase()).width + 50; ctx.fillStyle = DEN; ctx.fillRect(-w / 2, -44, w, 88); ctx.fillStyle = j % 2 ? VANG : KEM; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(chu.toUpperCase(), 0, 3); ctx.restore(); },
    duLieu(ctx, c, vg, p) {
      const d = c.du_lieu, m = Math.max(...d), n = d.length, bw = 100, x0 = 110, gap = (780 - bw * n) / (n - 1), day = 1320;
      d.forEach((v, i) => { const h = 640 * v / m * de.dan(doan(p, i * .07, .45 + i * .07)), x = x0 + i * (bw + gap);
        ctx.fillStyle = DO; ctx.fillRect(x + 12, day - h + 12, bw, h); ctx.fillStyle = DEN; ctx.fillRect(x, day - h, bw, h);
        if (h > 60) V.vietChu(ctx, String(v), x + bw / 2, day - h + 50, { font: AN(64), mau: KEM });
        if (c.nhan && c.nhan[i]) V.vietChu(ctx, c.nhan[i], x + bw / 2, day + 50, { font: AN(40), mau: DEN }); });
    },
    banDo(ctx, ds, vg, p) {
      const w = 520, h = 860, x = 90, y = 420, d = V.duongVN(x, y, w, h); ctx.save(); ctx.globalAlpha *= kep(p * 3); ctx.translate(12, 12); ctx.fillStyle = DO; ctx.fill(d); ctx.restore(); ctx.save(); ctx.globalAlpha *= kep(p * 3); ctx.fillStyle = DEN; ctx.fill(d); ctx.restore();
      V.viTriBanDo(ds, x, y, w, h, 750, 150).forEach(({ d, i, X, Y, lx, ly }) => { const q = de.dan(doan(p, .3 + i * .15, .6 + i * .15)); if (q <= 0) return;
        ctx.fillStyle = VANG; ctx.beginPath(); ctx.arc(X, Y, 18 * q, 0, 7); ctx.fill(); ctx.strokeStyle = DEN; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(X + 18, Y); ctx.lineTo(lx - 150, ly); ctx.stroke();
        ctx.save(); ctx.translate(lx, ly); ctx.rotate(-.05); ctx.scale(q, q); ctx.fillStyle = DEN; ctx.fillRect(-150, -46, 300, 92); V.vietChu(ctx, (d.ten + (d.so ? ' ×' + d.so : '')).toUpperCase(), 0, 3, { font: AN(50), mau: KEM, vua: 270 }); ctx.restore(); });
    },
    phuDe(ctx, chu, p, v, r, st) {
      if (v <= 0 || r >= 1) return; ctx.save(); ctx.globalAlpha = v * (1 - r); const L = V.xepPhuDe(ctx, chu.toUpperCase(), '800 50px "Be Vietnam Pro"', 800); const h = L.h + 46, y = Math.min(1460, 1530 - h / 2); st.phuDeTren = y - h / 2;
      ctx.fillStyle = DEN; ctx.fillRect(0, y - h / 2, W * de.ra(v), h);
      V.vietPhuDe(ctx, L, 60, y + 2, { mau: KEM, canh: 'left' }); ctx.restore();
    },
    phu(ctx, st) {
      if (!st.c.du_lieu) { const x = 820, y = Math.min(1300, (st.phuDeTren || 1400) - 75), k = 1 + Math.sin(st.t * 4) * .04; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = DO; ctx.beginPath(); ctx.arc(0, 0, 56, 0, 7); ctx.fill(); ctx.strokeStyle = KEM; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-22, 0); ctx.lineTo(22, 0); ctx.moveTo(4, -18); ctx.lineTo(22, 0); ctx.lineTo(4, 18); ctx.stroke(); ctx.restore(); }
      ctx.drawImage(V.vanGiay('rgba(20,20,20,0.07)', 77, 12000), 0, 0);
    },
  };
})();
