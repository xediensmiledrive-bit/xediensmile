// 01 Dựng phim tư liệu: phong cảnh vẽ như tranh, mặt nước phản chiếu, máy quay trôi chậm (Ken Burns),
// viền phim, hạt phim, chỉnh màu ấm, tít chữ có chân giãn chữ, phụ đề phim tài liệu.
(function () {
  const V = window.VVC, { W, H, de, doan, kep, lerp } = V;
  const BANG = {
    ngay: ['#f3c98b', '#e8a866', '#c98a5a', '#3d2b22', '#f8e3b8'],
    sang: ['#f6d2b2', '#e9b498', '#b98a7a', '#3a2a2a', '#fff0d8'],
    chieu: ['#e9a77e', '#c8705a', '#7a4a4a', '#2a1c1c', '#ffd9a0'],
    dem: ['#27304f', '#3b466e', '#2a3150', '#0f1322', '#e8e0b8'],
  };
  const MAT = 1130; // mặt nước
  function phong(ctx, b, t, st) {
    const g = ctx.createLinearGradient(0, 0, 0, MAT); g.addColorStop(0, b[1]); g.addColorStop(.75, b[0]); g.addColorStop(1, b[4]); ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, MAT + 200);
    const sx = 620, sy = 760; const q = ctx.createRadialGradient(sx, sy, 10, sx, sy, 420); q.addColorStop(0, b[4]); q.addColorStop(.12, b[4] + 'cc'); q.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = q; ctx.fillRect(-200, 200, W + 400, MAT);
    ctx.fillStyle = b[4]; ctx.beginPath(); ctx.arc(sx, sy, 58, 0, 7); ctx.fill();
    // chân trời: rặng cây, mái nhà, cột điện mờ dần theo khoảng cách
    const lop = (y, cao, mau, seed, a) => { const r = V.ngauNhien(seed); ctx.fillStyle = mau; ctx.globalAlpha = a; ctx.beginPath(); ctx.moveTo(-200, MAT); let x = -200; while (x < W + 200) { const w = 30 + r() * 90, h = cao * (.4 + r() * .6); ctx.lineTo(x, y - h); ctx.lineTo(x + w * .5, y - h - (r() < .3 ? 30 : 0)); ctx.lineTo(x + w, y - h); x += w; } ctx.lineTo(W + 200, MAT); ctx.fill(); ctx.globalAlpha = 1; };
    lop(MAT - 60, 120, b[2], 3, .45); lop(MAT - 20, 80, b[3], 8, .75);
    // nước
    const n = ctx.createLinearGradient(0, MAT, 0, H); n.addColorStop(0, b[0]); n.addColorStop(1, b[3]); ctx.fillStyle = n; ctx.fillRect(-200, MAT, W + 400, H - MAT + 200);
    ctx.fillStyle = b[4]; for (let k = 0; k < 26; k++) { const y = MAT + 20 + k * 14 + (k * k) % 9, w = 160 - k * 4 + Math.sin(t * 2 + k) * 30; ctx.globalAlpha = .5 - k * .016; ctx.fillRect(sx - w / 2 + Math.sin(t * 1.3 + k) * 10, y, w, 3); } ctx.globalAlpha = 1;
    // thuyền xa trôi
    for (let k = 0; k < 3; k++) { const x = ((t * (8 + k * 4) + k * 380) % (W + 300)) - 150, y = MAT + 60 + k * 70, s = .6 + k * .25; ctx.fillStyle = b[3]; ctx.beginPath(); ctx.moveTo(x - 60 * s, y); ctx.quadraticCurveTo(x, y + 26 * s, x + 60 * s, y); ctx.fill(); ctx.beginPath(); ctx.moveTo(x - 14 * s, y - 4); ctx.lineTo(x, y - 30 * s); ctx.lineTo(x + 14 * s, y - 4); ctx.fill(); }
  }
  function kenBurns(ctx, st) { const z = 1 + .07 * st.p, d = st.i % 2 ? 1 : -1; ctx.translate(W / 2 + d * 30 * st.p, H / 2); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2); }
  window.PC['01-phim-tu-lieu'] = {
    ten: 'Dựng phim tư liệu', thoiGianVao: 1,
    boCuc(c, bc) { bc.hinh.forEach(h => { h.s *= .7; h.y = MAT - h.s / 2 + 4; }); if (bc.so && !c.du_lieu) bc.so.y = 560; bc.tieuDe.y = 420; bc.nhan.forEach(n => n.y = 1290); return bc; },
    nen(ctx, st) {
      const cu = BANG[(st.kb.canh[st.i - 1] || st.c).nen] || BANG.ngay, moi = BANG[st.c.nen] || BANG.ngay;
      ctx.save(); kenBurns(ctx, st); phong(ctx, moi, st.t, st);
      const q = 1 - de.vaoRa(doan(st.lt, 0, .9)); if (q > 0 && st.i > 0) { ctx.globalAlpha = q; phong(ctx, cu, st.t, st); ctx.globalAlpha = 1; } // hoà cảnh
      ctx.restore(); st.mauVat = moi[3]; st.sang = moi[4];
    },
    chuyen(ctx, st) { kenBurns(ctx, st); },
    hinh(ctx, ten, x, y, s, v, st, i) {
      if (v <= 0) return; ctx.save(); ctx.globalAlpha *= kep(v);
      V.veHinh(ctx, ten, x, y, s, { to: st.mauVat, chuMau: null });
      ctx.save(); ctx.translate(0, 2 * (y + s / 2)); ctx.scale(1, -1); ctx.globalAlpha *= .28; V.veHinh(ctx, ten, x, y, s, { to: st.mauVat, chuMau: null }); ctx.restore();
      ctx.restore();
    },
    tieuDe(ctx, chu, p, v, st) {
      if (v <= 0) return; ctx.save(); ctx.globalAlpha *= de.ra(v); const C = chu.toUpperCase(); ctx.letterSpacing = `${lerp(30, 12, de.ra(v))}px`;
      V.vietChu(ctx, C, p.x, p.y, { font: '400 76px "Playfair Display"', mau: '#fffaf0', bong: 'rgba(40,20,0,.55)', bongX: 0, bongY: 5, vua: 820 }); ctx.letterSpacing = '0px';
      ctx.fillStyle = 'rgba(255,250,240,.8)'; const w = 160 * de.ra(v); ctx.fillRect(p.x - w, p.y + 66, w * 2, 2); ctx.restore();
    },
    chuong(ctx, chu, p, v) { if (v <= 0) return; ctx.save(); ctx.globalAlpha *= de.ra(v); ctx.letterSpacing = '8px'; ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 8; const [so, ...ten] = chu.split(' '); V.vietChu(ctx, `CHƯƠNG ${so}  ·  ${ten.join(' ').toUpperCase()}`, (W - 80) / 2, 300, { font: '600 26px "Be Vietnam Pro"', mau: '#fffaf0', vua: 800 }); ctx.letterSpacing = '0px'; ctx.restore(); },
    so(ctx, chu, p, v) {
      if (v <= 0) return; ctx.save(); ctx.globalAlpha *= de.ra(v); ctx.filter = `blur(${(1 - de.ra(v)) * 12}px)`;
      V.vietChu(ctx, chu, p.x, p.y, { font: 'italic 400 170px "Playfair Display"', mau: '#fffaf0', bong: 'rgba(0,0,0,.25)', bongX: 0, bongY: 6, vua: 860 }); ctx.restore();
    },
    nhan(ctx, chu, x, y, v, st, j) { if (v > 0) { ctx.save(); ctx.globalAlpha *= de.ra(v); V.vietChu(ctx, chu, x, y, { font: '500 40px "Be Vietnam Pro"', mau: '#fffaf0', bong: 'rgba(0,0,0,.4)', bongX: 0, bongY: 3, vua: 260 }); ctx.fillStyle = '#fffaf0'; ctx.fillRect(x - 30, y + 36, 60, 2); ctx.restore(); } },
    duLieu(ctx, c, vg, p) { // thẻ lưu trữ màu nâu cũ
      const x = 120, y = 620, w = 720, h = 620; ctx.save(); ctx.globalAlpha *= kep(p * 3); ctx.rotate(-.015); ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = 30; ctx.fillStyle = '#efe2c4'; ctx.fillRect(x, y, w, h); ctx.restore();
      ctx.drawImage(V.vanGiay('rgba(90,60,20,0.08)', 41, 4000), x, y, w, h, x, y, w, h);
      const d = c.du_lieu, m = Math.max(...d), n = d.length, bw = 70, gap = (w - 120 - bw * n) / (n - 1), day = y + h - 90;
      d.forEach((v, i) => { const bh = (h - 220) * v / m * de.ra(doan(p, i * .08, .5 + i * .08)), bx = x + 60 + i * (bw + gap); ctx.fillStyle = '#5a3d22'; ctx.fillRect(bx, day - bh, bw, bh);
        if (c.nhan && c.nhan[i]) V.vietChu(ctx, c.nhan[i], bx + bw / 2, day + 40, { font: 'italic 400 30px "Playfair Display"', mau: '#5a3d22' }); });
    },
    banDo(ctx, ds, vg, p) {
      const x = 90, y = 400, w = 800, h = 900; ctx.save(); ctx.globalAlpha *= kep(p * 3); ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = 30; ctx.fillStyle = '#efe2c4'; ctx.fillRect(x, y, w, h); ctx.restore();
      const mx = x + 60, my = y + 40, mw = 460, mh = 800, d = V.duongVN(mx, my, mw, mh); ctx.fillStyle = 'rgba(90,61,34,.18)'; ctx.fill(d); ctx.strokeStyle = '#5a3d22'; ctx.lineWidth = 2.5; ctx.stroke(d);
      const ds2 = V.viTriBanDo(ds, mx, my, mw, mh, 700, 120); ctx.strokeStyle = '#a3322a'; ctx.lineWidth = 4; ctx.setLineDash([12, 10]); ctx.beginPath();
      ds2.forEach(({ X, Y }, i) => { const q = doan(p, .2 + i * .2, .4 + i * .2); if (q <= 0) return; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke(); ctx.setLineDash([]);
      ds2.forEach(({ d, i, X, Y, lx, ly }) => { const q = doan(p, .2 + i * .2, .4 + i * .2); if (q <= 0) return; ctx.fillStyle = '#a3322a'; ctx.beginPath(); ctx.arc(X, Y, 10, 0, 7); ctx.fill();
        V.vietChu(ctx, d.ten, lx - 60, ly, { font: 'italic 400 44px "Playfair Display"', mau: '#3d2a18', canh: 'left' }); });
    },
    phuDe(ctx, chu, p, v, r) { if (v > 0 && r < 1) { ctx.save(); ctx.globalAlpha = v * (1 - r); const L = V.xepPhuDe(ctx, chu, '600 52px "Be Vietnam Pro"', 820); V.vietChu(ctx, chu, (W - 80) / 2, Math.min(1460, 1530 - L.h / 2), { font: L.font, dong: L.dong, dongCao: L.lh, mau: '#fffaf0', bong: 'rgba(0,0,0,.6)', bongX: 0, bongY: 3 }); ctx.restore(); } },
    phu(ctx, st) {
      const g = ctx.createRadialGradient(W / 2, H / 2, 450, W / 2, H / 2, 1150); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,5,0,.55)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(255,170,90,.06)'; ctx.fillRect(0, 0, W, H); V.hatPhim(ctx, st.t, .06);
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, 150); ctx.fillRect(0, H - 150, W, 150);
      if (Math.floor(st.t * 24) % 37 === 0) { ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect((st.t * 997) % W, 150, 2, H - 300); } // vệt xước phim
    },
  };
})();
