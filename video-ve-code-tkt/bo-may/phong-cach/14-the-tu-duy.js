// 14 Thẻ tư duy: khung cố định kiểu thẻ meme tạo động lực. Nền xám, tựa 2 dòng to (vàng trên, đỏ dưới,
// viền đen dày), khung tranh 16:9 giữa màn hình vẽ cảnh u tối có một nguồn sáng ấm, nhân vật đầu trắng
// đeo kính mặc vest đen, câu chữ to bên dưới, huy hiệu kênh cuối khung. Dựng theo reel anh gửi 07/12.
// Hợp kênh tư duy kinh doanh, dòng tiền, thói quen chủ doanh nghiệp (CoreSol, Kênh AI).
// kb.dong_tren / kb.dong_duoi: tựa cố định (cảnh có tieu_de_tren / tieu_de_duoi thì đổi theo cảnh).
// kb.ten_kenh: chữ huy hiệu cuối khung. Phần tử dung: tọa độ y tính TRONG khung tranh (0 = mép trên, 1 = mép dưới).
(function () {
  const V = window.VVC, { W, H, de, doan, kep, lerp } = V;
  const KY = 560, KH = 608, VANG = '#ffe14a', DO = '#ff2a2a';
  const MAU_NV = (vai) => ({ da: { to: '#f4f4f2' }, tay: { que: '#f4f4f2' }, ao: { to: '#16191e' }, quan: { to: '#16191e' }, toc: { to: '#16191e' }, non: { to: '#16191e' },
    kinh: { vien: '#101215', doVien: 3.2 }, kinhGong: { que: '#101215' }, mat: { to: '#101215', que: '#101215' } })[vai];
  const MAU_VAT = (vai) => ({ khoi: { to: '#2b3138' }, phu: { to: '#3c444d' }, nhan: { to: '#d9a441' }, sang: { to: '#ffd27a' }, quang: { to: 'rgba(255,200,120,.16)' }, bang: { to: '#20252b' }, bien: { to: '#d9a441' }, kinh: { to: '#ffcf7a' },
    go: { to: '#4a3a2c' }, kim: { to: '#5b636c' }, lop: { to: '#111' }, loi: { to: '#b33' }, co: { to: '#7a6a4a' } })[vai] || { to: '#2b3138' };
  const yK = (y0) => KY + (y0 / H) * KH;
  function tua(ctx, chu, y, mau, co, v) { if (!chu || v <= 0) return; ctx.save(); ctx.translate(W / 2, y); ctx.transform(1, 0, -.1, 1, 0, 0); const k = .9 + .1 * de.nay(v); ctx.scale(k, k); ctx.globalAlpha *= kep(v * 2);
    V.vietChu(ctx, chu.toUpperCase(), 0, 0, { font: `800 ${co}px "Be Vietnam Pro"`, mau, vien: '#0a0a0a', doVien: 16, vua: 940, bong: 'rgba(0,0,0,.45)', bongX: 0, bongY: 8 }); ctx.restore(); }

  window.PC['14-the-tu-duy'] = {
    ten: 'Thẻ tư duy', thoiGianVao: .45, tuChuyen: true, mauNhan: VANG,
    anhXa: (x, y) => [x * W, KY + y * KH],
    mauChuThich: { but: VANG, phu: '#ffffff', nen: '#f4f4f2', vien: '#16191e', chu: '800 {}px "Be Vietnam Pro"', heChu: .8, khoi: 'rgba(200,200,200,1)' },
    boCuc(c, bc) { bc.hinh.forEach((h, i, a) => { h.y = KY + KH * .55; h.x = W / 2 + (i - (a.length - 1) / 2) * 260; h.s = Math.min(h.s, 240); }); if (bc.so) bc.so = { x: W / 2, y: KY + KH * .5 }; bc.nhan.forEach((n, j, a) => { n.y = KY + KH - 70; n.x = W / 2 + (j - (a.length - 1) / 2) * 290; }); bc.phuDe = { x: W / 2, y: 1330 }; return bc; },
    nen(ctx, st) {
      ctx.fillStyle = '#4a4f57'; ctx.fillRect(0, 0, W, H); ctx.drawImage(V.vanGiay('rgba(255,255,255,0.025)', 9, 9000), 0, 0);
      const g = ctx.createRadialGradient(W / 2, H * .45, 300, W / 2, H * .45, 1100); g.addColorStop(0, 'rgba(255,255,255,.05)'); g.addColorStop(1, 'rgba(0,0,0,.35)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      const c = st.c, kb = st.kb; tua(ctx, c.tieu_de_tren || kb.dong_tren, 300, VANG, 92, 1); tua(ctx, c.tieu_de_duoi || kb.dong_duoi, 410, DO, 92, 1);
      // khung tranh: cảnh tối, xa sáng
      ctx.save(); ctx.beginPath(); ctx.rect(0, KY, W, KH); ctx.clip();
      const z = 1 + .05 * st.p; ctx.translate(W / 2, KY + KH / 2); ctx.scale(z, z); ctx.translate(-W / 2, -(KY + KH / 2));
      const bg = ctx.createLinearGradient(0, KY, 0, KY + KH); bg.addColorStop(0, c.nen === 'sang' ? '#56606a' : '#323a43'); bg.addColorStop(.72, c.nen === 'sang' ? '#3c444c' : '#232930'); bg.addColorStop(.72, '#1b2026'); bg.addColorStop(1, '#14181d'); ctx.fillStyle = bg; ctx.fillRect(0, KY, W, KH);
      const sx = (c.anh_sang ?? .72) * W, sy = KY + KH * (c.anh_sang_y ?? .35), r = ctx.createRadialGradient(sx, sy, 20, sx, sy, 520); r.addColorStop(0, 'rgba(255,190,110,.42)'); r.addColorStop(1, 'rgba(255,170,90,0)'); ctx.fillStyle = r; ctx.fillRect(0, KY, W, KH);
      st.trongKhung = true;
    },
    sauNen(ctx, st) { st.sx = (st.c.anh_sang ?? .72) * W; },
    dung(ctx, e, x0, y0, v, st, j) {
      if (v <= 0) return; const x = x0, y = yK(y0);
      ctx.save(); ctx.beginPath(); ctx.rect(0, KY, W, KH); ctx.clip();
      if (e.nhan) { this.nhan(ctx, e.nhan, x, y, v, st, j); ctx.restore(); return; }
      if (e.chu) { this.so(ctx, e.chu, { x, y }, v, st); ctx.restore(); return; }
      const co = e.co || 1, k = { ...e, chu: e.bien, kinh: e.nguoi ? (e.kinh ?? true) : e.kinh, mat: false, dau: 30 };
      ctx.globalAlpha *= kep(v * 3);
      // bóng đổ dài ngược phía nguồn sáng
      ctx.save(); const huongBong = x < st.sx ? -1 : 1; ctx.translate(x, y); ctx.transform(1, 0, huongBong * 1.4, .25, 0, 0); ctx.globalAlpha *= .45; ctx.translate(-x, -y);
      const den = () => ({ to: '#0c0f12', que: '#0c0f12', vien: null });
      if (e.nguoi) V.veNguoi(ctx, x, y, co * 1.6, e.nguoi === true ? 'dung' : e.nguoi, st.t, k, den); else V.veDaoCu(ctx, e.vat, x, y, co, st.t, k, den); ctx.restore();
      if (e.nguoi) V.veNguoi(ctx, x, y, co * 1.6, e.nguoi === true ? 'dung' : e.nguoi, st.t, k, MAU_NV);
      else if (!V.veDaoCu(ctx, e.vat, x, y, co, st.t, k, MAU_VAT)) { const s = co * 160; ctx.save(); if (e.sang) { ctx.shadowColor = 'rgba(255,200,120,.9)'; ctx.shadowBlur = 40; } V.veHinh(ctx, e.vat, x, y - s / 2, s, { to: e.sang ? '#ffd27a' : '#2b3138', net: e.sang ? '#3a2a14' : '#59626b', chuMau: '#f4f4f2', font: '800 28px "Be Vietnam Pro"' }); ctx.restore(); }
      ctx.restore();
    },
    hinh(ctx, ten, x, y, s, v, st, i) {
      if (v <= 0) return; const k = de.nay(v); ctx.save(); ctx.beginPath(); ctx.rect(0, KY, W, KH); ctx.clip(); ctx.translate(x, y); ctx.scale(k, k);
      ctx.shadowColor = 'rgba(255,190,110,.8)'; ctx.shadowBlur = 50; V.veHinh(ctx, ten, 0, 0, s, { to: i % 2 ? '#e8e8e6' : '#ffd27a', net: '#232930', chuMau: '#232930', font: '800 28px "Be Vietnam Pro"' }); ctx.restore();
    },
    chuyen(ctx, st) { /* cắt cứng như mẫu: không trượt */ },
    tieuDe() { }, chuong() { },
    so(ctx, chu, p, v) { if (v <= 0) return; const k = de.nay(v); ctx.save(); ctx.translate(p.x, p.y); ctx.scale(k, k); ctx.shadowColor = 'rgba(255,200,110,.9)'; ctx.shadowBlur = 50; V.vietChu(ctx, chu.toUpperCase(), 0, 0, { font: '800 120px "Be Vietnam Pro"', mau: VANG, vien: '#0a0a0a', doVien: 12, vua: 900 }); ctx.restore(); },
    nhan(ctx, chu, x, y, v, st, j) { if (v <= 0) return; const k = de.nay(v); ctx.save(); ctx.translate(x, y); ctx.rotate(j % 2 ? .04 : -.04); ctx.scale(k, k); ctx.font = '800 34px "Be Vietnam Pro"'; const w = Math.min(ctx.measureText(chu.toUpperCase()).width + 50, 280);
      ctx.fillStyle = '#0a0a0a'; V.boTron(ctx, -w / 2 + 5, -27, w, 58, 10); ctx.fill(); ctx.fillStyle = VANG; V.boTron(ctx, -w / 2, -32, w, 58, 10); ctx.fill(); V.vietChu(ctx, chu.toUpperCase(), 0, -2, { font: '800 34px "Be Vietnam Pro"', mau: '#0a0a0a', vua: w - 30 }); ctx.restore(); },
    duLieu(ctx, c, vg, p) { const d = c.du_lieu, m = Math.max(...d), n = d.length, bw = 80, gap = (760 - bw * n) / Math.max(1, n - 1), day = KY + KH - 80;
      d.forEach((val, i) => { const h = 380 * val / m * de.ra(doan(p, i * .08, .5 + i * .08)), x = 160 + i * (bw + gap); ctx.save(); ctx.shadowColor = 'rgba(255,190,110,.7)'; ctx.shadowBlur = 30; ctx.fillStyle = i === n - 1 ? '#ffd27a' : '#8a939c'; ctx.fillRect(x, day - h, bw, h); ctx.restore(); }); },
    phuDe(ctx, chu, p, v, r) {
      if (v <= 0) return; ctx.save(); const L = V.xepPhuDe(ctx, chu.toUpperCase(), '800 56px "Be Vietnam Pro"', 880); const y = Math.max(KY + KH + 26 + L.h / 2, Math.min(p.y, 1515 - L.h / 2)); // 2.2: phụ đề 3 dòng không lấn lên khung tranh/nhãn
      V.vietPhuDe(ctx, L, p.x, y, { mau: '#ffffff', vien: '#0a0a0a', doVien: 12, mauNhan: VANG }); ctx.restore();
    },
    phu(ctx, st) {
      ctx.strokeStyle = 'rgba(0,0,0,.6)'; ctx.lineWidth = 6; ctx.strokeRect(0, KY, W, KH);
      const ten = st.kb.ten_kenh; if (ten) { ctx.save(); ctx.globalAlpha = .9; const y = 1572; ctx.font = '700 30px "Be Vietnam Pro"'; const w = ctx.measureText(ten).width; const x = W / 2 - (w + 70) / 2;
        ctx.fillStyle = '#0f1216'; ctx.beginPath(); ctx.arc(x + 24, y, 26, 0, 7); ctx.fill(); ctx.strokeStyle = VANG; ctx.lineWidth = 3; ctx.stroke(); V.vietChu(ctx, ten[0], x + 24, y + 1, { font: '800 26px "Be Vietnam Pro"', mau: VANG });
        V.vietChu(ctx, ten, x + 64, y, { font: '700 30px "Be Vietnam Pro"', mau: 'rgba(255,255,255,.85)', canh: 'left' }); ctx.restore(); }
      // chớp cắt cảnh ngắn
      const q = doan(.12 - st.lt, 0, .12); if (q > 0 && st.i > 0) { ctx.fillStyle = `rgba(255,255,255,${q * .25})`; ctx.fillRect(0, KY, W, KH); }
    },
  };
})();
