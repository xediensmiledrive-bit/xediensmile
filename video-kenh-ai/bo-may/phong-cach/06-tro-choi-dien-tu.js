// 06 Trò chơi điện tử (pixel): vẽ ở độ phân giải thấp rồi phóng to giữ ô vuông, thanh HUD điểm/xu/mạng,
// xu xoay, khung hội thoại kiểu game nhập vai, chuyển cảnh bằng ô vuông.
(function () {
  const V = window.VVC, { W, H, de, doan, kep } = V;
  const PX = 6, LW = W / PX, LH = H / PX; // 180 x 320 ô
  let lo, g, tam, tg;
  const TROI = ['#2a1b4f', '#3d2468', '#5a2d7a', '#863a86', '#c4527e', '#f08a6c'];
  const MAU = ['#ffcf3f', '#4fd26b', '#5ab8ff', '#ff5d5d'];
  const VT = s => `${s}px VT323`;
  function veO(ctx, x, y, w, h, mau) { ctx.fillStyle = mau; ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }

  window.PC['06-tro-choi-dien-tu'] = {
    ten: 'Trò chơi điện tử', thoiGianVao: .5, tuChuyen: true,
    khoiTao() { lo = document.createElement('canvas'); lo.width = LW; lo.height = LH; g = lo.getContext('2d'); tam = document.createElement('canvas'); tam.width = 120; tam.height = 120; tg = tam.getContext('2d'); },
    nen(ctx, st) {
      const t = st.t; g.imageSmoothingEnabled = false;
      TROI.forEach((m, i) => veO(g, 0, i * 34, LW, 35, m));
      const r = V.ngauNhien(5); for (let i = 0; i < 60; i++) { const x = r() * LW, y = r() * 150; if ((Math.floor(t * 3) + i) % 7) veO(g, x, y, 1, 1, '#fff6c8'); }
      veO(g, 132, 30, 18, 18, '#fff2a8'); veO(g, 130, 33, 22, 12, '#fff2a8'); veO(g, 135, 28, 12, 22, '#fff2a8'); // trăng ô vuông
      // núi bậc thang
      for (let x = 0; x < LW; x += 4) { const h = 40 + Math.round(Math.abs(Math.sin(x * .035 + 1)) * 50); veO(g, x, 220 - h, 4, h + 10, '#3a2060'); }
      for (let x = 0; x < LW; x += 4) { const h = 20 + Math.round(Math.abs(Math.sin(x * .05 + 3)) * 34); veO(g, x, 232 - h, 4, h + 10, '#24164a'); }
      // nhà phố pixel
      for (let k = 0; k < 6; k++) { const x = (k * 34 + 8 - (t * 6) % 34 + LW) % (LW + 34) - 20, h = 26 + (k * 13) % 30; veO(g, x, 230 - h, 22, h, '#1a1036'); for (let j = 4; j < h - 4; j += 7) { veO(g, x + 4, 230 - h + j, 3, 3, (k + j) % 3 ? '#ffcf3f' : '#3a2a60'); veO(g, x + 14, 230 - h + j, 3, 3, (k * j) % 4 ? '#ffcf3f' : '#3a2a60'); } }
      // đất: cỏ + gạch
      veO(g, 0, 230, LW, 4, '#4fd26b'); veO(g, 0, 234, LW, 2, '#2f9a45');
      for (let y = 236; y < LH; y += 6) for (let x = (y / 6 % 2) * 6; x < LW; x += 12) { veO(g, x, y, 11, 5, '#8a4a2a'); veO(g, x, y, 11, 1, '#b5683b'); }
      ctx.imageSmoothingEnabled = false; ctx.drawImage(lo, 0, 0, W, H); ctx.imageSmoothingEnabled = true;
    },
    boCuc(c, bc) { bc.hinh.forEach(h => { h.s *= 1.05; h.y = 230 * PX - h.s / 2 - 10; }); if (bc.so && !c.du_lieu) bc.so.y = bc.hinh.length ? 620 : 900; bc.nhan.forEach(n => n.y = 1000); return bc; },
    hinh(ctx, ten, x, y, s, v, st, i) {
      if (v <= 0) return; const n = Math.round(s / PX); tg.clearRect(0, 0, 120, 120); tg.imageSmoothingEnabled = false;
      V.veHinh(tg, ten, n / 2 + 1, n / 2 + 1, n, { to: MAU[(i + st.i) % 4], net: '#1a1036', doNet: 6, vien: '#1a1036', doVien: 5, chuMau: '#1a1036', font: '30px VT323' });
      const nhay = Math.abs(Math.sin(st.t * 4 + i)) * 24 * (v >= 1 ? 1 : 0), vao = (1 - de.nay(v)) * 400;
      ctx.imageSmoothingEnabled = false; ctx.drawImage(tam, 0, 0, n + 2, n + 2, Math.round((x - s / 2) / PX) * PX, Math.round((y - s / 2 - nhay - vao) / PX) * PX, (n + 2) * PX, (n + 2) * PX); ctx.imageSmoothingEnabled = true;
      // xu xoay phía trên
      const xx = x, yy = y - s / 2 - 120 + Math.sin(st.t * 3 + i) * 12, w = Math.abs(Math.cos(st.t * 4 + i)) * 36 + 6;
      ctx.fillStyle = '#ffcf3f'; ctx.fillRect(Math.round((xx - w / 2) / PX) * PX, Math.round(yy / PX) * PX, Math.round(w / PX) * PX || PX, 48); ctx.fillStyle = '#c98a10'; ctx.fillRect(Math.round((xx - w / 2) / PX) * PX, Math.round(yy / PX) * PX + 42, Math.round(w / PX) * PX || PX, 6);
    },
    tieuDe(ctx, chu, p, v) {
      if (v <= 0) return; const C = chu.toUpperCase(); ctx.save(); ctx.font = VT(110); const w = Math.min(ctx.measureText(C).width + 80, 920); ctx.restore();
      const y = p.y + (1 - de.nay(v)) * -300;
      ctx.fillStyle = '#1a1036'; ctx.fillRect(p.x - w / 2 + 12, y - 62 + 12, w, 124); ctx.fillStyle = '#ffcf3f'; ctx.fillRect(p.x - w / 2, y - 62, w, 124); ctx.fillStyle = '#c98a10'; ctx.fillRect(p.x - w / 2, y + 50, w, 12);
      V.vietChu(ctx, C, p.x, y, { font: VT(110), mau: '#1a1036', vua: w - 60 });
    },
    chuong(ctx, chu, p, v) { if (v > 0 && Math.floor(v * 8) % 2 === 0 || v >= 1) V.vietChu(ctx, 'MÀN ' + chu.toUpperCase(), W / 2 - 40, 330, { font: VT(56), mau: '#fff', bong: '#1a1036', bongX: 6, bongY: 6 }); },
    so(ctx, chu, p, v, st) {
      if (v <= 0) return; const m = /^(\d{1,3})(.*)$/.exec(chu); const hien = m && !/[.,]\d/.test(chu) ? Math.round(+m[1] * de.ra(v)) + m[2] : chu;
      V.vietChu(ctx, hien, p.x, p.y, { font: VT(190), mau: '#fff', bong: '#ff5d5d', bongX: 10, bongY: 10, vua: 860 });
    },
    nhan(ctx, chu, x, y, v, st, j) {
      if (v <= 0) return; const s = 220, yy = y - (1 - de.nay(v)) * 120 - (v < 1 ? Math.sin(v * Math.PI) * 30 : 0);
      ctx.fillStyle = '#1a1036'; ctx.fillRect(x - s / 2 + 8, yy - 50 + 8, s, 100); ctx.fillStyle = '#ffcf3f'; ctx.fillRect(x - s / 2, yy - 50, s, 100);
      ctx.fillStyle = '#c98a10'; [[6, 6], [s - 18, 6], [6, 82], [s - 18, 82]].forEach(([a, b]) => ctx.fillRect(x - s / 2 + a, yy - 50 + b, 12, 12));
      V.vietChu(ctx, chu.toUpperCase(), x, yy, { font: VT(54), mau: '#1a1036', vua: s - 40 });
    },
    duLieu(ctx, c, vg, p) {
      const d = c.du_lieu, m = Math.max(...d), n = d.length, bw = 96, x0 = 110, gap = (800 - bw * n) / (n - 1), day = 230 * PX, o = 48;
      d.forEach((v, i) => { const so = Math.round(v / m * 11 * de.ra(doan(p, i * .1, .5 + i * .1))), bx = x0 + i * (bw + gap);
        for (let k = 0; k < so; k++) { ctx.fillStyle = '#1a1036'; ctx.fillRect(bx, day - (k + 1) * o, bw, o); ctx.fillStyle = k === so - 1 && i === n - 1 ? '#ffcf3f' : '#b5683b'; ctx.fillRect(bx + 4, day - (k + 1) * o + 4, bw - 8, o - 8); }
        if (c.nhan && c.nhan[i]) V.vietChu(ctx, c.nhan[i], bx + bw / 2, day - so * o - 36, { font: VT(40), mau: '#fff', bong: '#1a1036', bongX: 4, bongY: 4 }); });
    },
    banDo(ctx, ds, vg, p) {
      const w = 90, h = 150, x = 14, y = 60; g.clearRect(0, 0, LW, LH); g.fillStyle = '#4fd26b'; g.fill(V.duongVN(x, y, w, h));
      ctx.save(); ctx.globalAlpha *= kep(p * 3); ctx.imageSmoothingEnabled = false; ctx.drawImage(lo, 0, 0, W, H); ctx.restore();
      V.viTriBanDo(ds, x * PX, y * PX, w * PX, h * PX, 760, 130).forEach(({ d, i, X, Y, lx, ly }) => { const q = doan(p, .3 + i * .15, .6 + i * .15); if (q <= 0) return;
        const fy = Y - 70 * de.nay(q); ctx.fillStyle = '#fff'; ctx.fillRect(X - 3, fy, 6, Y - fy); ctx.fillStyle = '#ff5d5d'; ctx.fillRect(X + 3, fy, 36, 24);
        V.vietChu(ctx, (d.ten + (d.so ? ' x' + d.so : '')).toUpperCase(), lx - 20, ly, { font: VT(48), mau: '#fff', bong: '#1a1036', bongX: 4, bongY: 4, vua: 300 }); });
    },
    phuDe(ctx, chu, p, v, r, st) {
      if (v <= 0) return; const L = V.xepPhuDe(ctx, chu, VT(60), 760); const x = 60, w = 840, h = Math.max(150, L.h + 60), y = Math.min(1390, 1540 - h);
      ctx.fillStyle = '#0c0820'; ctx.fillRect(x, y, w, h); ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; ctx.strokeRect(x + 8, y + 8, w - 16, h - 16);
      const n = Array.from(chu).length, hien = Math.round(n * kep(doan(st.lt, 0, .9))); let dem = 0; const dong = L.dong.map(d => { const a = Array.from(d); const lay = Math.max(0, Math.min(a.length, hien - dem)); dem += a.length + 1; return a.slice(0, lay).join(''); });
      V.vietChu(ctx, chu, x + 36, y + h / 2, { font: L.font, dong, dongCao: L.lh, mau: '#fff', canh: 'left' });
      if (Math.floor(st.t * 3) % 2) { ctx.fillStyle = '#ffcf3f'; ctx.beginPath(); ctx.moveTo(x + w - 50, y + h - 42); ctx.lineTo(x + w - 26, y + h - 42); ctx.lineTo(x + w - 38, y + h - 28); ctx.fill(); }
    },
    phu(ctx, st) {
      const diem = String(st.i * 250 + Math.floor(st.lt * 40)).padStart(6, '0');
      for (let k = 0; k < 3; k++) { const x = 70 + k * 58, y = 120; ctx.fillStyle = '#ff5d5d'; ctx.fillRect(x, y, 18, 18); ctx.fillRect(x + 24, y, 18, 18); ctx.fillRect(x - 6, y + 6, 54, 18); ctx.fillRect(x, y + 24, 42, 12); ctx.fillRect(x + 12, y + 36, 18, 10); }
      V.vietChu(ctx, 'ĐIỂM ' + diem, 900, 130, { font: VT(48), mau: '#fff', canh: 'right', bong: '#1a1036', bongX: 4, bongY: 4 });
      V.vietChu(ctx, `XU x ${String(st.i * 3 + 1).padStart(2, '0')}   MÀN 1-${st.i + 1}`, 900, 178, { font: VT(38), mau: '#ffcf3f', canh: 'right' });
      const q = st.sau ? doan(.4 - st.conLai, 0, .4) : 0; // chuyển cảnh ô vuông
      if (q > 0) { const o = 60, r = V.ngauNhien(st.i + 1); ctx.fillStyle = '#0c0820'; for (let y = 0; y < H; y += o) for (let x = 0; x < W; x += o) if (r() < q) ctx.fillRect(x, y, o, o); }
      const q2 = doan(st.lt, 0, .3); if (st.i > 0 && q2 < 1) { const o = 60, r = V.ngauNhien(st.i + 99); ctx.fillStyle = '#0c0820'; for (let y = 0; y < H; y += o) for (let x = 0; x < W; x += o) if (r() > q2) ctx.fillRect(x, y, o, o); }
    },
  };
})();
