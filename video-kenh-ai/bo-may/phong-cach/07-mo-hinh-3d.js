// 07 3D và mô hình thu nhỏ: phố mô hình nhìn nghiêng, mờ trên mờ dưới (tilt-shift), xe tí hon chạy,
// hình nổi khối có độ dày, cột 3D, chữ đùn khối.
(function () {
  const V = window.VVC, { W, H, de, doan, kep, lerp } = V;
  const MAU = ['#ff7a59', '#3fb6a8', '#ffc145', '#6c8cff'];
  const TOI = { '#ff7a59': '#c2502f', '#3fb6a8': '#23807a', '#ffc145': '#c78d14', '#6c8cff': '#3f5cc4' };
  let pho; // nền phố vẽ sẵn 1 lần (đã làm mờ)
  function nhaPho() {
    const c = document.createElement('canvas'); c.width = W + 400; c.height = 560; const g = c.getContext('2d'); const r = V.ngauNhien(12);
    const mau = ['#f4b6a0', '#f7d58a', '#a8d8cf', '#f2a7b8', '#c9c3f0', '#f6c48f', '#b9dfa9'];
    let x = 0; while (x < c.width) { const w = 150 + r() * 90, h = 300 + r() * 200, m = mau[Math.floor(r() * mau.length)];
      g.fillStyle = m; g.fillRect(x, 560 - h, w, h); g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(x + w - 12, 560 - h, 12, h);
      for (let y = 560 - h + 30; y < 470; y += 70) for (let k = 0; k < 3; k++) { g.fillStyle = '#fff8ea'; g.fillRect(x + 18 + k * (w - 40) / 3, y, (w - 60) / 3, 40); g.fillStyle = 'rgba(80,60,60,.25)'; g.fillRect(x + 18 + k * (w - 40) / 3, y + 30, (w - 60) / 3, 10); }
      g.fillStyle = ['#d9534f', '#2f8f83', '#e0a526'][Math.floor(r() * 3)]; g.beginPath(); g.moveTo(x + 6, 480); g.lineTo(x + w - 6, 480); g.lineTo(x + w + 6, 520); g.lineTo(x - 6, 520); g.fill();
      x += w + 6; }
    const m = document.createElement('canvas'); m.width = c.width; m.height = c.height; const mg = m.getContext('2d'); mg.filter = 'blur(7px)'; mg.drawImage(c, 0, 0); return m;
  }
  function khoi(ctx, ten, x, y, s, mau, sau = 22) { // hình đùn khối: mặt bên tối lặp lệch chéo, mặt trước sáng
    for (let k = sau; k > 0; k -= 2) V.veHinh(ctx, ten, x + k * .6, y + k, s, { to: TOI[mau] || '#555', chuMau: null });
    V.veHinh(ctx, ten, x, y, s, { to: mau, net: 'rgba(255,255,255,.85)', doNet: 4, chuMau: '#fff', font: '800 30px "Be Vietnam Pro"' });
  }
  function chuKhoi(ctx, chu, x, y, co, mau, sau = 16) {
    ctx.save(); ctx.font = `800 ${co}px "Be Vietnam Pro"`; const he = Math.min(1, 880 / ctx.measureText(chu).width); ctx.font = `800 ${Math.floor(co * he)}px "Be Vietnam Pro"`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; for (let k = sau; k > 0; k--) { ctx.fillStyle = TOI[mau] || '#444'; ctx.fillText(chu, x + k * .5, y + k); }
    ctx.fillStyle = '#fff'; ctx.fillText(chu, x, y); ctx.restore();
  }
  function bong(ctx, x, y, w) { ctx.fillStyle = 'rgba(40,40,60,.25)'; ctx.beginPath(); ctx.ellipse(x, y, w, w * .22, 0, 0, 7); ctx.fill(); }
  function xeNho(ctx, x, y, mau, huong) { ctx.save(); ctx.translate(x, y); ctx.scale(huong, 1); bong(ctx, 0, 26, 46); ctx.fillStyle = TOI[mau]; V.boTron(ctx, -44, -6, 88, 30, 10); ctx.fill(); ctx.fillStyle = mau; V.boTron(ctx, -44, -16, 88, 30, 10); ctx.fill(); ctx.fillStyle = '#e8f4ff'; V.boTron(ctx, -10, -32, 40, 22, 6); ctx.fill(); ctx.fillStyle = '#222'; ctx.beginPath(); ctx.arc(-26, 18, 10, 0, 7); ctx.arc(26, 18, 10, 0, 7); ctx.fill(); ctx.restore(); }

  window.PC['07-mo-hinh-3d'] = {
    ten: '3D và mô hình thu nhỏ', thoiGianVao: .7,
    khoiTao() { pho = nhaPho(); },
    boCuc(c, bc) { bc.hinh.forEach(h => { h.s *= .78; h.y = 1180 - h.s / 2 + 30; }); if (bc.so && !c.du_lieu) bc.so.y = 700; bc.nhan.forEach(n => n.y = 1350); return bc; },
    nen(ctx, st) {
      const t = st.t, dx = Math.sin(t * .2) * 60 - 200;
      const g = ctx.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, '#cfe3ef'); g.addColorStop(1, '#f3e6d4'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.drawImage(pho, dx, 380);
      ctx.fillStyle = '#e8ddd0'; ctx.fillRect(0, 940, W, 90); ctx.fillStyle = '#cfc3b5'; ctx.fillRect(0, 1020, W, 14);
      ctx.fillStyle = '#8f949c'; ctx.fillRect(0, 1034, W, 420);
      ctx.fillStyle = '#f5f5f5'; for (let x = -((t * 120) % 140); x < W; x += 140) ctx.fillRect(x, 1236, 80, 12);
      ctx.fillStyle = '#e8ddd0'; ctx.fillRect(0, 1454, W, 120); ctx.fillStyle = '#cfc3b5'; ctx.fillRect(0, 1454, W, 14);
      // cây tròn hai bên vỉa hè trên
      for (let k = 0; k < 5; k++) { const x = ((k * 260 + dx * .5) % (W + 200) + W + 200) % (W + 200) - 100; bong(ctx, x, 1010, 50); ctx.fillStyle = '#7a5a3a'; ctx.fillRect(x - 6, 940, 12, 70); ctx.fillStyle = '#5fb36b'; ctx.beginPath(); ctx.arc(x, 920, 52, 0, 7); ctx.fill(); ctx.fillStyle = '#7fcf86'; ctx.beginPath(); ctx.arc(x - 16, 904, 22, 0, 7); ctx.fill(); }
      // xe tí hon chạy
      for (let k = 0; k < 3; k++) { const x = ((t * (90 + k * 30) + k * 400) % (W + 300)) - 150; xeNho(ctx, x, 1120 + k * 6, MAU[k], 1); }
      for (let k = 0; k < 2; k++) { const x = W - (((t * (110 + k * 20) + k * 500) % (W + 300)) - 150); xeNho(ctx, x, 1360, MAU[k + 2], -1); }
    },
    hinh(ctx, ten, x, y, s, v, st, i) {
      if (v <= 0) return; const roi = de.nay(v), yy = y - (1 - roi) * 700, ep = v < 1 ? 1 + Math.sin(v * Math.PI) * .06 : 1;
      bong(ctx, x, y + s / 2 + 6, s * .45 * kep(v * 1.5)); ctx.save(); ctx.translate(x, yy + s / 2); ctx.scale(ep, 1 / ep); ctx.translate(-x, -(yy + s / 2));
      khoi(ctx, ten, x, yy + Math.sin(st.t * 2 + i) * 4, s, MAU[(i + st.i) % 4]); ctx.restore();
    },
    tieuDe(ctx, chu, p, v) { if (v > 0) { ctx.save(); ctx.globalAlpha *= kep(v * 2); chuKhoi(ctx, chu, p.x, p.y + (1 - de.nay(v)) * -120, 96, MAU[0]); ctx.restore(); } },
    chuong(ctx, chu, p, v) { if (v <= 0) return; ctx.save(); ctx.globalAlpha *= kep(v * 2); ctx.font = '800 30px "Be Vietnam Pro"'; const w = ctx.measureText(chu).width + 50; ctx.fillStyle = '#c2502f'; V.boTron(ctx, p.x, p.y - 22, w, 56, 14); ctx.fill(); ctx.fillStyle = '#ff7a59'; V.boTron(ctx, p.x, p.y - 30, w, 56, 14); ctx.fill(); ctx.restore(); V.vietChu(ctx, chu, p.x + w / 2, p.y - 2, { font: '800 30px "Be Vietnam Pro"', mau: '#fff' }); },
    so(ctx, chu, p, v) { if (v > 0) { ctx.save(); ctx.translate(p.x, p.y); const k = de.nay(v); ctx.scale(k, k); chuKhoi(ctx, chu, 0, 0, 170, MAU[3], 20); ctx.restore(); } },
    nhan(ctx, chu, x, y, v, st, j) {
      if (v <= 0) return; const k = de.nay(v); ctx.save(); ctx.translate(x, y); ctx.scale(k, k); bong(ctx, 0, 70, 40);
      ctx.fillStyle = '#6b6f78'; ctx.fillRect(-5, -10, 10, 80); ctx.font = '800 36px "Be Vietnam Pro"'; const w = Math.min(ctx.measureText(chu).width + 50, 260);
      ctx.fillStyle = TOI[MAU[j % 4]]; V.boTron(ctx, -w / 2, -64, w, 70, 12); ctx.fill(); ctx.fillStyle = MAU[j % 4]; V.boTron(ctx, -w / 2, -72, w, 70, 12); ctx.fill();
      V.vietChu(ctx, chu, 0, -36, { font: '800 36px "Be Vietnam Pro"', mau: '#fff', vua: w - 30 }); ctx.restore();
    },
    duLieu(ctx, c, vg, p) {
      const d = c.du_lieu, m = Math.max(...d), n = d.length, bw = 90, x0 = 120, gap = (780 - bw * n) / (n - 1), day = 1250, sau = 40;
      d.forEach((v, i) => { const h = 560 * v / m * de.nay(doan(p, i * .08, .5 + i * .08)), x = x0 + i * (bw + gap), mau = MAU[i % 4];
        bong(ctx, x + bw / 2 + 20, day + 10, bw * .8);
        ctx.fillStyle = TOI[mau]; ctx.beginPath(); ctx.moveTo(x + bw, day); ctx.lineTo(x + bw + sau * .6, day - sau * .5); ctx.lineTo(x + bw + sau * .6, day - h - sau * .5); ctx.lineTo(x + bw, day - h); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.globalAlpha *= .9; ctx.beginPath(); ctx.moveTo(x, day - h); ctx.lineTo(x + sau * .6, day - h - sau * .5); ctx.lineTo(x + bw + sau * .6, day - h - sau * .5); ctx.lineTo(x + bw, day - h); ctx.fill(); ctx.globalAlpha /= .9;
        ctx.fillStyle = mau; ctx.fillRect(x, day - h, bw, h);
        if (c.nhan && c.nhan[i]) V.vietChu(ctx, c.nhan[i], x + bw / 2, day + 50, { font: '800 30px "Be Vietnam Pro"', mau: '#fff', bong: 'rgba(0,0,0,.35)', bongX: 2, bongY: 3 }); });
    },
    banDo(ctx, ds, vg, p) {
      const w = 520, h = 820, x = 120, y = 420; ctx.save(); ctx.globalAlpha *= kep(p * 3);
      ctx.translate(0, 0); const d = V.duongVN(x, y, w, h); for (let k = 24; k > 0; k -= 2) { ctx.save(); ctx.translate(k * .5, k); ctx.fillStyle = '#23807a'; ctx.fill(d); ctx.restore(); }
      ctx.fillStyle = '#3fb6a8'; ctx.fill(d); ctx.restore();
      V.viTriBanDo(ds, x, y, w, h, 800, 140).forEach(({ d, i, X, Y, lx, ly }) => { const q = de.nay(doan(p, .3 + i * .15, .6 + i * .15)); if (q <= 0) return;
        const cao = 90 * q; ctx.fillStyle = '#c2502f'; ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X - 18, Y - cao); ctx.lineTo(X + 18, Y - cao); ctx.fill(); ctx.fillStyle = '#ff7a59'; ctx.beginPath(); ctx.arc(X, Y - cao, 26, 0, 7); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(X + 26, Y - cao); ctx.lineTo(lx - 140, ly); ctx.stroke();
        ctx.save(); ctx.translate(lx, ly); ctx.font = '800 34px "Be Vietnam Pro"'; ctx.fillStyle = '#c78d14'; V.boTron(ctx, -140, -30, 280, 70, 14); ctx.fill(); ctx.fillStyle = '#ffc145'; V.boTron(ctx, -140, -38, 280, 70, 14); ctx.fill(); ctx.restore();
        V.vietChu(ctx, d.ten + (d.so ? ' · ' + d.so : ''), lx, ly - 2, { font: '800 34px "Be Vietnam Pro"', mau: '#3a2a10', vua: 250 }); });
    },
    phuDe(ctx, chu, p, v, r) {
      if (v <= 0 || r >= 1) return; ctx.save(); ctx.globalAlpha = v * (1 - r); const L = V.xepPhuDe(ctx, chu, '800 50px "Be Vietnam Pro"', 800); const w = L.w + 90, h = L.h + 36, y = Math.min(1480, 1520 - h / 2) + (1 - de.nay(v)) * 30;
      ctx.fillStyle = '#b9b0a4'; V.boTron(ctx, p.x - w / 2, y - h / 2 + 12, w, h, 22); ctx.fill(); ctx.fillStyle = '#fffaf2'; V.boTron(ctx, p.x - w / 2, y - h / 2, w, h, 22); ctx.fill();
      V.vietChu(ctx, chu, p.x, y + 2, { font: L.font, dong: L.dong, dongCao: L.lh, mau: '#33302c' }); ctx.restore();
    },
    phu(ctx) { // làm tối bốn góc cho cảm giác ống kính mô hình
      const g = ctx.createRadialGradient(W / 2, 1150, 400, W / 2, 1150, 1300); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(20,20,40,.35)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    },
  };
})();
