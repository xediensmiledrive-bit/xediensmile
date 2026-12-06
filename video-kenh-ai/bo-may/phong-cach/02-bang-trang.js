// 02 Bảng trắng và nét vẽ tay: bảng trắng có khay, tay cầm bút vẽ dần từng nét, chữ viết tay,
// cuối cảnh có miếng lau bảng quét qua. Dựng lại theo video mẫu thứ hai anh gửi.
(function () {
  const V = window.VVC, { W, H, de, doan, kep } = V;
  const BANG = { x: 40, y: 190, w: 860, h: 1150 }; // chừa mép phải cho nút mạng xã hội
  const BUT = ['#2f55a4', '#e0473c', '#2e9b4f', '#e8892b'];
  const NHAT = ['#dbe6fb', '#fde0dc', '#dcf3e2', '#fdebd6'];
  function tay(ctx, x, y, t) { // bàn tay cầm bút lông
    ctx.save(); ctx.translate(x, y); ctx.rotate(-.5 + Math.sin(t * 9) * .04);
    ctx.fillStyle = '#1f2a44'; V.boTron(ctx, -8, -16, 150, 32, 10); ctx.fill(); // thân bút
    ctx.fillStyle = '#c9cdd6'; ctx.beginPath(); ctx.moveTo(-8, -10); ctx.lineTo(-30, 0); ctx.lineTo(-8, 10); ctx.fill();
    ctx.fillStyle = '#f4c7a1'; ctx.beginPath(); ctx.ellipse(70, 22, 60, 34, .2, 0, 7); ctx.fill();
    ctx.fillStyle = '#efb98f'; ctx.beginPath(); ctx.ellipse(40, 34, 26, 14, .5, 0, 7); ctx.fill();
    ctx.fillStyle = '#26324f'; V.boTron(ctx, 110, -6, 200, 70, 18); ctx.fill(); // tay áo
    ctx.restore();
  }
  function lau(ctx, x, y) { ctx.save(); ctx.translate(x, y); ctx.fillStyle = '#20263a'; V.boTron(ctx, -70, -26, 140, 40, 8); ctx.fill(); ctx.fillStyle = '#f2f2f2'; V.boTron(ctx, -70, 14, 140, 18, 4); ctx.fill(); ctx.restore(); }
  function gach(ctx, x1, y1, x2, y2, p, mau, rong = 5) { ctx.strokeStyle = mau; ctx.lineWidth = rong; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 + (x2 - x1) * p, y1 + (y2 - y1) * p); ctx.stroke(); }

  const MAU_BT = { khoi: { to: '#ffffff', vien: '#22283a', doVien: 4 }, phu: { to: '#eef0f4', vien: '#22283a', doVien: 3.5 }, kinh: { to: '#dbe6fb', vien: '#22283a', doVien: 3 },
    bang: { to: '#ffffff', vien: '#22283a', doVien: 4 }, bien: { to: '#2f55a4', font: '{}px "Patrick Hand"', toiDa: 380 }, sang: { to: '#fff1a8', vien: '#22283a', doVien: 3.5 },
    nhan: { to: '#e0473c', vien: '#22283a', doVien: 3 }, net: { vien: '#2f55a4', doVien: 2.5 }, quang: { to: 'rgba(255,236,150,.35)' },
    ao: { to: '#4a72c8', vien: '#22283a', doVien: 3 }, da: { to: '#f6d3b3', vien: '#22283a', doVien: 3 }, toc: { to: '#2b2b2b' }, quan: { que: '#6b7080', vien: '#22283a', doVien: 2.5 },
    tay: { que: '#f6d3b3', vien: '#22283a', doVien: 2.5 }, non: { to: '#f5c84c', vien: '#22283a', doVien: 3 } };
  const mauBT = v => MAU_BT[v] || MAU_BT.khoi;

  window.PC['02-bang-trang'] = {
    anhXa: (x, y) => [BANG.x + 20 + x * W * .78, 190 + y * H * .84],
    mauChuThich: { but: '#e5484d', phu: '#2f6fe0', nen: '#ffffff', vien: '#22283a', chu: '{}px "Patrick Hand"', he: .9 },
    dung(ctx, e, x0, y0, v, st, j) {
      if (v <= 0) return; const x = BANG.x + 20 + x0 * .78, y = 190 + y0 * .84; e = { ...e, co: (e.co || (e.nguoi ? 2.2 : 1)) * .86 };
      if (e.nhan) { const m = BUT[(j + 1) % 4]; V.vietChu(ctx, V.catChu(e.nhan, v * 1.3), x, y, { font: `${e.co_chu ? e.co_chu * 1.3 : 50}px "Patrick Hand"`, mau: m, vua: 400 }); if (v > .7) { ctx.save(); ctx.font = '50px "Patrick Hand"'; const w = Math.min(ctx.measureText(e.nhan).width, 400) / 2; ctx.restore(); gach(ctx, x - w, y + 32, x + w, y + 30, doan(v, .7, 1), m, 4); } if (v < 1) st.tay = { x: x - 60 + 120 * v, y }; return; }
      if (e.chu) { this.so(ctx, e.chu, { x, y }, v, st); return; }
      const k = { ...e, chu: e.bien, dau: 27 };
      if (e.nguoi) { const tu = e.nguoi === true ? 'dung' : e.nguoi, co = (e.co || 2.2) * .85; V.veNguoi(ctx, x, y, co, tu, st.t, k, mauBT, v, true); if (v < 1) st.tay = { x: x + 40, y: y - 120 * co * v }; }
      else if (V.veDaoCu(ctx, e.vat, x, y, e.co || 1, st.t, k, mauBT, v, true)) { if (v < 1) st.tay = { x: x + Math.cos(v * 12) * 80 * (e.co || 1), y: y - 100 * (e.co || 1) + Math.sin(v * 9) * 60 }; }
      else { const s = (e.co || 1) * 200; this.hinh(ctx, e.vat, x, y - s / 2, s, v, st, j); }
    },
    ten: 'Bảng trắng và nét vẽ tay', thoiGianVao: 1.1, tuChuyen: true,
    boCuc(c, bc) { const cx = BANG.x + BANG.w / 2; bc.cx = cx; bc.tieuDe = { x: cx, y: 380 }; bc.chuong = { x: 40, y: 140 }; bc.phuDe = { x: cx, y: 1440 };
      bc.hinh.forEach(h => { h.x = cx + (h.x - (W - 140 + 60) / 2) * .92; h.s *= .9; }); if (bc.so) bc.so.x = cx; bc.nhan.forEach(n => n.x = cx + (n.x - (W - 80) / 2) * .9); bc.vung = { x: 110, y: 520, w: 720, h: 700 }; if (c.dung && bc.so) bc.so.y = c.tieu_de ? 540 : 400; if (bc.so) bc.so.y = Math.min(bc.so.y, c.hinh && c.hinh.length ? 1110 : 960); bc.nhan.forEach(n => { n.y = Math.min(n.y, bc.so ? 1225 : 1190); }); return bc; },
    nen(ctx, st) {
      ctx.fillStyle = '#e4ded4'; ctx.fillRect(0, 0, W, H);
      ctx.save(); ctx.shadowColor = 'rgba(60,50,40,.25)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 12;
      ctx.fillStyle = '#c3c8d0'; V.boTron(ctx, BANG.x - 14, BANG.y - 14, BANG.w + 28, BANG.h + 28, 26); ctx.fill(); ctx.restore();
      ctx.fillStyle = '#fbfcfd'; V.boTron(ctx, BANG.x, BANG.y, BANG.w, BANG.h, 18); ctx.fill();
      ctx.fillStyle = '#b5bbc4'; V.boTron(ctx, BANG.x - 4, BANG.y + BANG.h + 14, BANG.w + 8, 26, 6); ctx.fill(); // khay
      // vết lau cũ mờ
      const r = V.ngauNhien(21); ctx.strokeStyle = 'rgba(120,130,150,.06)'; ctx.lineCap = 'round';
      for (let i = 0; i < 6; i++) { ctx.lineWidth = 30 + r() * 30; ctx.beginPath(); const x = BANG.x + 80 + r() * 600, y = BANG.y + 100 + r() * 1000; ctx.moveTo(x, y); ctx.lineTo(x + 200 + r() * 200, y + r() * 20 - 10); ctx.stroke(); }
    },
    sauNen(ctx, st) { ctx.save(); V.boTron(ctx, BANG.x, BANG.y, BANG.w, BANG.h, 18); ctx.clip(); st.dangCat = true; },
    hinh(ctx, ten, x, y, s, v, st, i) {
      if (v <= 0) return; const m = (st.i + i) % BUT.length;
      V.veHinhDan(ctx, ten, x, y, s, v, { vien: '#22283a', net: BUT[m], to: NHAT[m], doVien: 4.5, doNet: 4, font: '38px "Patrick Hand"', chuMau: BUT[1] });
      if (v < 1) st.tay = { x: x + Math.cos(v * 14) * s * .32, y: y + Math.sin(v * 11) * s * .32 };
    },
    tieuDe(ctx, chu, p, v, st) {
      if (v <= 0) return; const ky = V.catChu(chu, v * 1.15);
      ctx.save(); ctx.font = '84px "Patrick Hand"'; const w = Math.min(ctx.measureText(chu).width, 760); ctx.restore();
      V.vietChu(ctx, ky, p.x - w / 2, p.y, { font: '84px "Patrick Hand"', mau: BUT[0], canh: 'left', vua: 760 });
      gach(ctx, p.x - w / 2, p.y + 54, p.x + w / 2, p.y + 50, doan(v, .75, 1), BUT[1], 6);
      if (v < 1) st.tay = { x: p.x - w / 2 + w * Math.min(1, v * 1.15), y: p.y + 10 };
    },
    chuong(ctx, chu, p, v) {
      if (v <= 0) return; const [so, ...ten] = chu.split(' ');
      ctx.save(); ctx.globalAlpha *= kep(v * 2); ctx.restore();
    },
    so(ctx, chu, p, v, st) {
      if (v <= 0) return; V.vietChu(ctx, V.catChu(chu, v * 1.3), p.x, p.y, { font: '150px "Patrick Hand"', mau: BUT[1], vua: 700 });
      const q = doan(v, .55, 1); if (q > 0) { ctx.save(); ctx.font = '150px "Patrick Hand"'; const rx = Math.min(390, ctx.measureText(chu).width / 2 + 80); ctx.strokeStyle = BUT[1]; ctx.lineWidth = 6; ctx.setLineDash([2800 * q, 4000]); ctx.beginPath(); ctx.ellipse(p.x, p.y + 6, rx, 100, -.04, -1.6, 5); ctx.stroke(); ctx.restore(); }
      if (v < 1) st.tay = { x: p.x - 200 + 400 * v, y: p.y + 20 };
    },
    nhan(ctx, chu, x, y, v, st, j) {
      if (v <= 0) return; V.vietChu(ctx, V.catChu(chu, v * 1.3), x, y, { font: '50px "Patrick Hand"', mau: BUT[(j + 2) % 4], vua: 250 });
      gach(ctx, x - 70, y + 34, x + 70, y + 32, doan(v, .7, 1), BUT[(j + 2) % 4], 4);
    },
    duLieu(ctx, c, vg, p, st) {
      const d = c.du_lieu, m = Math.max(...d), n = d.length, bw = 84, gap = (vg.w - bw * n) / (n - 1), day = vg.y + vg.h - 60;
      gach(ctx, vg.x - 20, day, vg.x + vg.w + 20, day, de.ra(doan(p, 0, .3)), '#22283a', 5);
      d.forEach((v, i) => { const q = de.ra(doan(p, .15 + i * .1, .45 + i * .1)); if (q <= 0) return; const h = (vg.h - 220) * v / m * q, x = vg.x + i * (bw + gap);
        ctx.fillStyle = NHAT[i % 4]; ctx.fillRect(x, day - h, bw, h); ctx.strokeStyle = '#22283a'; ctx.lineWidth = 4.5; ctx.strokeRect(x, day - h, bw, h);
        ctx.save(); ctx.beginPath(); ctx.rect(x, day - h, bw, h); ctx.clip(); ctx.strokeStyle = BUT[i % 4]; ctx.lineWidth = 3; for (let k = -bw; k < h + bw; k += 22) { ctx.beginPath(); ctx.moveTo(x, day - k); ctx.lineTo(x + bw, day - k - bw); ctx.stroke(); } ctx.restore();
        if (c.nhan && c.nhan[i]) V.vietChu(ctx, c.nhan[i], x + bw / 2, day + 40, { font: '36px "Patrick Hand"', mau: '#22283a' });
        if (q < 1) st.tay = { x: x + bw, y: day - h }; });
    },
    banDo(ctx, ds, vg, p, st) {
      const w = 470, h = 760, x = 100, y = 470; const d = V.duongVN(x, y, w, h);
      ctx.save(); ctx.fillStyle = `rgba(219,230,251,${doan(p, .4, .8)})`; ctx.fill(d); ctx.strokeStyle = BUT[0]; ctx.lineWidth = 5; ctx.setLineDash([3200 * de.vaoRa(doan(p, 0, .5)), 4000]); ctx.stroke(d); ctx.restore();
      if (p < .5) st.tay = { x: x + w * .5, y: y + h * p * 2 };
      V.viTriBanDo(ds, x, y, w, h, 700, 120).forEach(({ d, i, X, Y, lx, ly }) => { const q = doan(p, .45 + i * .15, .7 + i * .15); if (q <= 0) return;
        ctx.strokeStyle = BUT[1]; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(X, Y, 16, 0, 7 * q); ctx.stroke();
        ctx.save(); ctx.setLineDash([10, 9]); gach(ctx, X + 18, Y, lx - 130, ly, q, BUT[0], 3); ctx.restore();
        V.vietChu(ctx, V.catChu(d.ten + (d.so ? ` (${d.so})` : ''), q * 1.3), lx - 120, ly, { font: '46px "Patrick Hand"', mau: '#22283a', canh: 'left' }); });
    },
    phuDe(ctx, chu, p, v, r, st) {
      if (st.dangCat) { ctx.restore(); st.dangCat = false; }
      ctx.save(); ctx.globalAlpha = v * (1 - r); const L = V.xepPhuDe(ctx, chu, '700 50px "Be Vietnam Pro"', 800); const w = L.w + 90, h = L.h + 34, y = Math.min(1460, 1530 - h / 2);
      ctx.fillStyle = '#1e2235'; V.boTron(ctx, p.x - w / 2, y - h / 2, w, h, Math.min(44, h / 2)); ctx.fill();
      V.vietPhuDe(ctx, L, p.x, y + 2, { mau: '#fff' }); ctx.restore();
    },
    phu(ctx, st) {
      if (st.dangCat) { ctx.restore(); st.dangCat = false; }
      // nhãn chương: ô vàng số + chữ in nhỏ, đặt trên bảng
      const ch = [...st.kb.canh].slice(0, st.i + 1).reverse().find(c => c.chuong);
      if (ch) { const [so, ...ten] = ch.chuong.split(' '); ctx.fillStyle = '#f5c84c'; V.boTron(ctx, 48, 120, 64, 52, 10); ctx.fill(); ctx.strokeStyle = '#22283a'; ctx.lineWidth = 3; ctx.stroke();
        V.vietChu(ctx, so, 80, 147, { font: '800 30px "Be Vietnam Pro"', mau: '#22283a' }); V.vietChu(ctx, ten.join(' ').toUpperCase(), 130, 147, { font: '700 26px "Be Vietnam Pro"', mau: '#3b4150', canh: 'left' }); }
      // miếng lau quét qua cuối cảnh
      const q = st.sau && !st.giuaSan ? doan(.45 - st.conLai, 0, .45) : 0;
      if (q > 0) { const x = BANG.x + (BANG.w + 160) * de.vaoRa(q) - 80; ctx.save(); V.boTron(ctx, BANG.x, BANG.y, BANG.w, BANG.h, 18); ctx.clip(); ctx.fillStyle = '#fbfcfd'; ctx.fillRect(BANG.x, BANG.y, x - BANG.x, BANG.h); ctx.restore(); lau(ctx, x, BANG.y + BANG.h * .5 + Math.sin(q * 20) * 300); }
      else if (st.tay) tay(ctx, st.tay.x, st.tay.y, st.t);
    },
  };
})();
