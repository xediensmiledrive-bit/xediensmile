// 12 So kè A/B: nền đen, hai mô phỏng chồng trên/dưới chạy song song: trên là cách SAI (nhãn đỏ),
// dưới là cách ĐÚNG (nhãn trắng), có bộ đếm dưới mỗi khung, câu chốt gõ chữ máy ở trên cùng.
// Dựng theo reel anh gửi 07/12 (búa đóng đinh: không học từ lỗi / học từ lỗi). Hợp ẩn dụ ngắn 10-30 giây.
// Mỗi cảnh: tren { nhan, dem }, duoi { nhan, dem } (giữ từ cảnh trước nếu bỏ trống); tieu_de = câu chốt gõ máy.
// Phần tử dung: o 'tren' | 'duoi', y tính TRONG khung (0 mép trên, 1 mép dưới khung).
(function () {
  const V = window.VVC, { W, H, de, doan, kep, lerp } = V;
  const KHUNG = { tren: { y: 300, h: 390 }, duoi: { y: 830, h: 390 } }, DO = '#ff4d4d';
  const MONO = (px, w = 700) => `${w} ${px}px "JetBrains Mono"`;
  const MAU = (vai) => ({ khoi: { to: '#d9d9d9' }, phu: { to: '#8a8a8a' }, nhan: { to: '#4ade80' }, loi: { to: DO }, sang: { to: '#fde047' }, kim: { to: '#b8bcc2' }, go: { to: '#a0662f' }, lop: { to: '#1a1a1a' },
    quang: { to: 'rgba(255,255,255,.08)' }, da: { to: '#e8c4a0' }, tay: { que: '#e8c4a0' }, ao: { to: '#9ca3af' }, quan: { to: '#4b5563' }, toc: { to: '#222' }, bang: { to: '#333' }, bien: { to: '#eee' }, kinh: { to: '#9cc' }, mat: { to: '#111', que: '#111' } })[vai] || { to: '#d9d9d9' };
  const truoc = (st, k) => { for (let i = st.i; i >= 0; i--) { const v = st.kb.canh[i][k]; if (v != null) return v; } return {}; };

  window.PC['12-so-ke'] = {
    ten: 'So kè A/B', thoiGianVao: .4, tuChuyen: true, mauNhan: '#fde047',
    mauChuThich: { but: '#fde047', phu: DO, nen: '#1a1a1a', vien: '#e5e5e5', chu: '700 {}px "JetBrains Mono"', heChu: .7 },
    anhXa: (x, y) => [x * W, y * H],
    boCuc(c, bc) { bc.tieuDe = { x: W / 2 - 20, y: 215 }; bc.phuDe = { x: W / 2 - 20, y: 1440 }; return bc; },
    nen(ctx, st) {
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
      for (const o of ['tren', 'duoi']) { const k = KHUNG[o], g = ctx.createRadialGradient(W / 2, k.y + k.h * .55, 40, W / 2, k.y + k.h * .55, 620); g.addColorStop(0, 'rgba(255,255,255,.085)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(0, k.y - 60, W, k.h + 120);
        ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.fillRect(40, k.y + k.h, W - 80, 2); }
    },
    sauNen(ctx, st) {
      for (const o of ['tren', 'duoi']) { const d = truoc(st, o), k = KHUNG[o], sai = o === 'tren';
        if (d.nhan) V.vietChu(ctx, d.nhan.toUpperCase(), W / 2 - 20, k.y + k.h + 42, { font: MONO(36, 800), mau: sai ? DO : '#f5f5f5', vua: 900 });
        if (d.dem) V.vietChu(ctx, d.dem.toUpperCase(), W / 2 - 20, k.y + k.h + 86, { font: MONO(27, 500), mau: sai ? 'rgba(255,120,120,.8)' : 'rgba(255,255,255,.7)', vua: 900 }); }
    },
    dung(ctx, e, x, y0, v, st, j) {
      if (v <= 0) return; const k = KHUNG[e.o || 'tren'], y = k.y + (y0 / H) * k.h;
      ctx.save(); ctx.beginPath(); ctx.rect(0, k.y - 40, W, k.h + 40); ctx.clip(); ctx.globalAlpha *= kep(v * 3);
      if (e.nhan) { V.vietChu(ctx, e.nhan, x, y, { font: MONO(e.co_chu || 34, 800), mau: e.mau || (e.o === 'duoi' ? '#4ade80' : DO) }); ctx.restore(); return; }
      if (e.xoay) { ctx.translate(x, y); ctx.rotate(e.xoay); ctx.translate(-x, -y); }
      ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 10;
      if (e.nguoi) V.veNguoi(ctx, x, y, e.co || 1.4, e.nguoi === true ? 'dung' : e.nguoi, st.t, { ...e, mat: true }, MAU);
      else if (!V.veDaoCu(ctx, e.vat, x, y, e.co || 1, st.t, e, MAU)) V.veHinh(ctx, e.vat, x, y - (e.co || 1) * 70, (e.co || 1) * 140, { to: '#d9d9d9', net: '#111', chuMau: '#111' });
      ctx.restore();
      if (e.vo && v > .2) { ctx.save(); ctx.strokeStyle = DO; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x - 30, y - 200 * (e.co || 1)); ctx.lineTo(x + 10, y - 150 * (e.co || 1)); ctx.lineTo(x - 15, y - 110 * (e.co || 1)); ctx.lineTo(x + 25, y - 60 * (e.co || 1)); ctx.stroke(); ctx.restore(); }
    },
    hinh(ctx, ten, x, y, s, v, st, i) { if (v <= 0) return; V.veHinh(ctx, ten, x, y, s * .6, { to: '#d9d9d9', net: '#111', chuMau: '#111' }); },
    tieuDe(ctx, chu, p, v, st) { // câu chốt gõ máy, giữ nguyên tới hết
      const n = Array.from(chu).length, hien = V.catChu(chu, kep(st.lt / Math.max(.8, n * .045)));
      const L = V.xepPhuDe(ctx, chu.toUpperCase(), MONO(40, 800), 900, 3); ctx.save(); ctx.font = L.font; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#f5f5f5';
      let dem = 0; const up = hien.toUpperCase(); L.dong.forEach((d, i) => { const lay = Math.max(0, Math.min(d.length, up.length - dem)); ctx.fillText(d.slice(0, lay), p.x, p.y - (L.dong.length - 1) * L.lh / 2 + i * L.lh); dem += d.length + 1; });
      if (Math.floor(st.t * 2.5) % 2) { ctx.fillRect(p.x + 4 + ctx.measureText(L.dong[L.dong.length - 1]).width / 2 * (up.length >= chu.length ? 1 : 0), p.y + (L.dong.length - 1) * L.lh / 2 - 20, 18, 40); } ctx.restore();
    },
    chuong() { },
    so(ctx, chu, p, v) { if (v <= 0) return; V.vietChu(ctx, chu, W / 2 - 20, 600, { font: MONO(110, 800), mau: '#fde047', vua: 900 }); },
    nhan(ctx, chu, x, y, v) { if (v > 0) V.vietChu(ctx, chu.toUpperCase(), x, y, { font: MONO(30, 700), mau: '#f5f5f5', vua: 300 }); },
    phuDe(ctx, chu, p, v, r) {
      if (v <= 0 || r >= 1) return; ctx.save(); ctx.globalAlpha = v * (1 - r); const L = V.xepPhuDe(ctx, chu, '600 44px "Be Vietnam Pro"', 860); const y = Math.max(1325 + L.h / 2, Math.min(p.y, 1535 - L.h / 2));
      V.vietPhuDe(ctx, L, p.x, y, { mau: '#f5f5f5', mauEn: 'rgba(255,255,255,.75)' }); ctx.restore();
    },
    phu(ctx, st) { const g = ctx.createRadialGradient(W / 2, H / 2, 600, W / 2, H / 2, 1200); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.6)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); V.hatPhim && V.hatPhim(ctx, st.t, .03); },
  };
})();
