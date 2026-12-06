// 11 Mặt cắt sinh tồn: nhìn ngang một khối đất/căn phòng bị cắt đôi, nhân vật nhỏ giải từng vấn đề,
// bối cảnh lớn dần qua từng cảnh (lửa, khói, tường, rãnh nước...). Ánh sáng thật: trong hang tối, nguồn sáng
// khoét quầng sáng ấm. Mưa, ngày/đêm, nhãn hộp cam, mũi tên đứt nét chỉ luồng khí/nước.
// Dựng theo reel anh gửi 07/12 (người tiền sử dựng nhà trong hang). Hợp kể chuyện "dựng từ con số 0":
// mở tiệm, dựng quy trình, giải bài toán từng bước.
// kb.mat_cat: { loai: 'hang' | 'phong', toi: true|false, chu: 'tên trên mặt tiền' }
(function () {
  const V = window.VVC, { W, H, de, doan, kep, lerp } = V;
  const MAT = 700, SAN = 1150, X0 = 150, X1 = 1060; // mặt đất, sàn buồng, hai mép buồng
  const TROI = {
    ngay: ['#7d97ab', '#b8c6cf', '#56708a'], sang: ['#e9b48a', '#f6d7b4', '#8a7a8a'], chieu: ['#c9876c', '#e8b48f', '#6b5566'],
    dem: ['#0c1626', '#1c2b42', '#16223a'], mua: ['#5b6875', '#8b97a1', '#45525e'],
  };
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const tron = (a, b, t) => { const x = hex(a), y = hex(b); return `rgb(${x.map((v, i) => Math.round(lerp(v, y[i], t))).join(',')})`; };
  const r0 = V.ngauNhien(11), THONG = Array.from({ length: 26 }, (_, i) => ({ x: -60 + i * 46 + r0() * 30, h: 170 + r0() * 160, lop: i % 2 }));
  let toi = null, sang = null;

  function thong(ctx, x, day, h, mau, mau2) { // cây thông 4 tầng
    ctx.fillStyle = '#3a2a1e'; ctx.fillRect(x - 6, day - h * .18, 12, h * .18);
    for (let i = 0; i < 4; i++) { const w = h * (.42 - i * .07), y = day - h * .14 - i * h * .21; ctx.fillStyle = i % 2 ? mau2 : mau; ctx.beginPath(); ctx.moveTo(x - w, y); ctx.lineTo(x, y - h * .34); ctx.lineTo(x + w, y); ctx.closePath(); ctx.fill(); }
  }
  function bangMau(st) {
    const k = st.c.nen || 'ngay', cu = (st.kb.canh[st.i - 1] || st.c).nen || 'ngay', q = de.vaoRa(doan(st.lt, 0, 1));
    const a = TROI[cu] || TROI.ngay, b = TROI[k] || TROI.ngay; return a.map((m, i) => tron(m, b[i], q));
  }
  function hop(ctx, x, y, tieu, phu, v, co = 1) { // nhãn hộp tối viền cam như mẫu
    if (v <= 0) return; ctx.save(); ctx.globalAlpha *= kep(v * 2); ctx.translate(x, y); const k = .85 + .15 * de.nay(v); ctx.scale(k * co, k * co);
    ctx.font = '800 40px "Be Vietnam Pro"'; let w = ctx.measureText(tieu.toUpperCase()).width + 70; if (phu) { ctx.font = '600 22px "Be Vietnam Pro"'; w = Math.max(w, ctx.measureText(phu.toUpperCase()).width + 60); } w = Math.min(w, 760);
    const h = phu ? 104 : 74; ctx.fillStyle = 'rgba(14,16,22,.88)'; V.boTron(ctx, -w / 2, -h / 2, w, h, 12); ctx.fill(); ctx.strokeStyle = '#ff9a3c'; ctx.lineWidth = 3; ctx.stroke();
    ctx.strokeStyle = 'rgba(255,154,60,.35)'; ctx.lineWidth = 2; V.boTron(ctx, -w / 2 + 7, -h / 2 + 7, w - 14, h - 14, 8); ctx.stroke();
    V.vietChu(ctx, tieu.toUpperCase(), 0, phu ? -14 : 2, { font: '800 40px "Be Vietnam Pro"', mau: '#ffae4a', vua: w - 50 });
    if (phu) V.vietChu(ctx, phu.toUpperCase(), 0, 26, { font: '600 22px "Be Vietnam Pro"', mau: 'rgba(255,255,255,.8)', vua: w - 40 });
    ctx.restore();
  }
  const MAU = {
    khoi: { to: '#6f5a48' }, phu: { to: '#8c7660' }, nhan: { to: '#e0763a' }, sang: { to: '#ffe7a8' }, quang: { to: 'rgba(255,225,150,.18)' },
    go: { to: '#7a4e2c' }, kim: { to: '#8d949c' }, lua: { to: '#ff8a1e' }, luaTrong: { to: '#ffe36a' }, soi: { to: '#9a9a96' }, co: { to: '#d6b25a' }, loi: { to: '#e0453a' }, lop: { to: '#24262b' },
    quan: { to: '#5a3a26' }, ao: { to: '#a0643a' }, da_: { to: '#e6b089' }, tay: { que: '#e6b089' }, toc: { to: '#2b1d14' }, non: { to: '#c9a24a' }, kinh: { vien: '#222', doVien: 3 }, kinhGong: { que: '#222' },
    bang: { to: '#2d3440' }, bien: { to: '#ffd27a' }, kinh2: { to: '#c9dbe6' },
  };
  const mauVai = (doi) => (vai) => { if (vai === 'da') return MAU.da_; if (doi && vai === 'ao') return { to: doi }; return MAU[vai]; };

  window.PC['11-mat-cat'] = {
    ten: 'Mặt cắt sinh tồn', thoiGianVao: .6, quayNen: true, mauNhan: '#ffc93c',
    mauChuThich: { but: '#ff9a3c', phu: '#55c6ff', nen: '#16181f', vien: '#ff9a3c', chu: '800 {}px "Be Vietnam Pro"', heChu: .8, khoi: 'rgba(205,205,205,1)' },
    boCuc(c, bc) { bc.tieuDe = { x: W / 2 - 30, y: 300 }; bc.so = bc.so && { x: W / 2 - 30, y: 430 }; bc.hinh.forEach((h, i, a) => { h.y = SAN - 120; h.s *= .6; }); bc.nhan.forEach((n, j) => { n.y = 470 + j * 92; n.x = 300 + (j % 2) * 420; }); bc.phuDe = { x: W / 2 - 30, y: 1440 }; return bc; },
    nen(ctx, st) {
      const [a, b, nui] = bangMau(st), dem = (st.c.nen === 'dem');
      const mc = st.kb.mat_cat || {}, loai = mc.loai || 'hang', mat = loai === 'hang' ? MAT : SAN, dy = mat - MAT;
      let g = ctx.createLinearGradient(0, 0, 0, mat); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, mat + 260);
      if (dem) { const r = V.ngauNhien(5); ctx.fillStyle = '#fff'; for (let i = 0; i < 60; i++) { ctx.globalAlpha = .3 + .7 * Math.abs(Math.sin(st.t + i)); ctx.fillRect(r() * W, r() * 420, 2.5, 2.5); } ctx.globalAlpha = 1;
        ctx.fillStyle = '#f2ecd2'; ctx.beginPath(); ctx.arc(200, 170, 46, 0, 7); ctx.fill(); ctx.fillStyle = a; ctx.beginPath(); ctx.arc(222, 158, 42, 0, 7); ctx.fill(); }
      ctx.fillStyle = dem ? 'rgba(60,70,90,.8)' : 'rgba(80,90,100,.55)'; [[230, 150, 1], [700, 110, 1.3], [980, 200, .9]].forEach(([x, y, s2], i) => { const xx = (x + st.t * 12 * (i + 1)) % (W + 300) - 150; ctx.beginPath(); ctx.ellipse(xx, y, 150 * s2, 38 * s2, 0, 0, 7); ctx.ellipse(xx + 60 * s2, y - 22 * s2, 90 * s2, 34 * s2, 0, 0, 7); ctx.fill(); });
      ctx.fillStyle = nui; ctx.beginPath(); ctx.moveTo(-100, mat); [[-100, 480], [160, 330], [380, 470], [600, 300], [860, 450], [1180, 340], [1180, mat]].forEach(([x, y]) => ctx.lineTo(x, y + dy * .6)); ctx.fill();
      const m1 = dem ? '#0f2a24' : '#24503f', m2 = dem ? '#14342c' : '#2e6049';
      THONG.forEach(p => { if (!p.lop) thong(ctx, p.x, mat + 8, p.h, m1, m2); });
      g = ctx.createLinearGradient(0, mat, 0, H); g.addColorStop(0, '#4d3626'); g.addColorStop(.5, '#2f2219'); g.addColorStop(1, '#1d1611'); ctx.fillStyle = g; ctx.fillRect(-200, mat, W + 400, H - mat + 200);
      const rr = V.ngauNhien(3); ctx.fillStyle = 'rgba(0,0,0,.18)'; for (let i = 0; i < 420; i++) { ctx.beginPath(); ctx.arc(rr() * W, mat + 20 + rr() * (H - mat), rr() * 4 + 1, 0, 7); ctx.fill(); }
      ctx.fillStyle = 'rgba(255,220,180,.05)'; for (let i = 0; i < 160; i++) ctx.fillRect(rr() * W, mat + 20 + rr() * (H - mat), 3, 2);
      ctx.fillStyle = dem ? '#2c4a2c' : '#5d8a3e'; ctx.fillRect(-200, mat - 10, W + 400, 18); ctx.fillStyle = dem ? '#22391f' : '#46702f'; for (let x = -200; x < W + 200; x += 9) { ctx.beginPath(); ctx.moveTo(x, mat - 8); ctx.lineTo(x + 4, mat - 20 - (x * 7 % 9)); ctx.lineTo(x + 8, mat - 8); ctx.fill(); }
      const buong = new Path2D(); let TRAN = MAT + 60;
      if (loai === 'hang') { buong.moveTo(X0, SAN); buong.lineTo(X0, MAT + 110); let x = X0; const rh = V.ngauNhien(8); while (x < X1) { x += 60; buong.lineTo(Math.min(x, X1), MAT + 70 + rh() * 40 + Math.sin(x / 140) * 18); } buong.lineTo(X1, SAN); buong.closePath(); }
      else { // căn nhà trên mặt đất, cắt ngang thấy bên trong
        TRAN = mc.tran || 700; ctx.fillStyle = dem ? '#3a3f4a' : '#7f8794'; ctx.fillRect(X0 - 24, TRAN - 110, X1 - X0 + 48, 110); ctx.fillStyle = dem ? '#2b2f38' : '#5f6672'; ctx.fillRect(X0 - 40, TRAN - 124, X1 - X0 + 80, 22);
        ctx.fillStyle = '#2d3440'; ctx.fillRect(X0 + 30, TRAN - 92, X1 - X0 - 60, 64); if (mc.chu) V.vietChu(ctx, mc.chu, (X0 + X1) / 2, TRAN - 59, { font: '800 38px "Be Vietnam Pro"', mau: dem ? '#ffe08a' : '#ffd27a', vua: X1 - X0 - 120 });
        ctx.fillStyle = dem ? '#40464f' : '#9aa1ab'; ctx.fillRect(X0 - 24, TRAN, 24, SAN - TRAN); ctx.fillRect(X1, TRAN, 24, SAN - TRAN);
        buong.rect(X0, TRAN, X1 - X0, SAN - TRAN); }
      st.buong = buong; st.tran = TRAN;
      ctx.save(); ctx.fillStyle = loai === 'hang' ? '#2a1d14' : '#ddd2bd'; ctx.fill(buong); ctx.clip(buong);
      if (loai === 'phong') { ctx.fillStyle = '#d2c5ac'; for (let y = TRAN + 40; y < SAN; y += 46) ctx.fillRect(X0, y, X1 - X0, 2); ctx.fillStyle = '#b3a68f'; ctx.fillRect(X0, SAN - 44, X1 - X0, 44); ctx.fillStyle = '#a0937c'; for (let x = X0; x < X1; x += 70) ctx.fillRect(x, SAN - 44, 2, 44); }
      else { const rh = V.ngauNhien(21); ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 3; for (let i = 0; i < 26; i++) { const x = X0 + rh() * (X1 - X0), y = MAT + 120 + rh() * (SAN - MAT - 160); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 30 + rh() * 40, y + rh() * 10 - 5); ctx.stroke(); } }
      ctx.restore();
      ctx.strokeStyle = loai === 'hang' ? '#1a110b' : '#5b5f66'; ctx.lineWidth = 7; ctx.stroke(buong);
      ctx.fillStyle = loai === 'hang' ? '#3b2a1c' : '#6d7178'; ctx.fillRect(loai === 'hang' ? X0 : -200, SAN, loai === 'hang' ? X1 - X0 : W + 400, 14);
      if (loai === 'phong') { // vỉa hè + lòng đường cho đỡ trống nửa dưới
        ctx.fillStyle = dem ? '#4a4d55' : '#9a9ca3'; ctx.fillRect(-200, SAN + 14, W + 400, 46); ctx.fillStyle = dem ? '#3b3e45' : '#85878e'; for (let x = -200; x < W + 200; x += 90) ctx.fillRect(x, SAN + 14, 3, 46);
        ctx.fillStyle = dem ? '#23252b' : '#3d4047'; ctx.fillRect(-200, SAN + 60, W + 400, 150); ctx.fillStyle = dem ? 'rgba(255,230,150,.55)' : 'rgba(255,255,255,.75)'; for (let x = -200 + (st.t * 0) % 160; x < W + 200; x += 160) ctx.fillRect(x, SAN + 131, 80, 8);
        ctx.fillStyle = dem ? '#4a4d55' : '#9a9ca3'; ctx.fillRect(-200, SAN + 210, W + 400, 30); }
      THONG.forEach(p => { if (p.lop && p.x < X0 - 20 && (loai === 'hang' || p.x < X0 - 120)) thong(ctx, p.x, mat + 10, p.h * 1.15, dem ? '#12302a' : '#2a5a45', dem ? '#173a31' : '#336a51'); });
      st.den = [];
    },
    dung(ctx, e, x, y, v, st, j) {
      if (v <= 0) return;
      if (e.nhan) { hop(ctx, x, y + Math.sin(st.t * 2 + j) * 3, e.nhan, e.phu, v, e.co_nhan || 1); return; }
      if (e.chu) { this.so(ctx, e.chu, { x, y }, v, st); return; }
      const len = e.khong_nay ? 0 : (1 - de.nay(v)) * 70, k = { ...e, chu: e.bien };
      ctx.save(); ctx.globalAlpha *= kep(v * 2.5); if (e.xoay) { ctx.translate(x, y); ctx.rotate(e.xoay); ctx.translate(-x, -y); }
      if (e.nguoi) V.veNguoi(ctx, x, y + len, e.co || 1.6, e.nguoi === true ? 'dung' : e.nguoi, st.t, k, mauVai(e.mau_ao));
      else if (!V.veDaoCu(ctx, e.vat, x, y + len, e.co || 1, st.t, k, mauVai())) { const s = (e.co || 1) * 140; V.veHinh(ctx, e.vat, x, y - s / 2 + len, s, { to: '#e0a050', net: '#2a1d14', chuMau: '#2a1d14' }); }
      ctx.restore();
      if (e.vat === 'lua' || e.vat === 'duoc' || (e.vat === 'den-tran' && e.bat !== false) || e.sang_toa) st.den.push({ x, y: y - (e.vat === 'den-tran' ? 30 : 60) * (e.co || 1), r: (e.sang_toa ? e.sang_toa[0] : e.vat === 'duoc' ? 300 : e.vat === 'den-tran' ? 520 : 470) * (.85 + .15 * Math.sin(st.t * 9 + j)) * kep(v * 2) });
    },
    hinh(ctx, ten, x, y, s, v, st, i) {
      if (v <= 0) return; const k = de.nay(v); ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
      ctx.fillStyle = 'rgba(255,170,80,.18)'; ctx.beginPath(); ctx.arc(0, 0, s * .62, 0, 7); ctx.fill();
      V.veHinh(ctx, ten, 0, 0, s, { to: '#ffb35c', net: '#2a1d14', chuMau: '#2a1d14', font: '800 30px "Be Vietnam Pro"' }); ctx.restore();
      st.den.push({ x, y, r: s * 1.3 });
    },
    rieng(ctx, c, st) {
      // khói đầy buồng
      if (c.khoi_day && st.buong) { const q = kep(c.khoi_day) * de.vaoRa(doan(st.lt, 0, 1.2)); ctx.save(); ctx.clip(st.buong); ctx.globalAlpha = q * .85; const g = ctx.createLinearGradient(0, MAT + 60, 0, SAN); g.addColorStop(0, '#d8d8d6'); g.addColorStop(1, '#a9a9a6'); ctx.fillStyle = g; ctx.fillRect(X0, MAT, X1 - X0, SAN - MAT);
        ctx.globalAlpha = q * .5; ctx.fillStyle = '#eeeeec'; for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.arc(X0 + ((i * 97 + st.t * 30) % (X1 - X0)), MAT + 140 + (i % 4) * 90, 90, 0, 7); ctx.fill(); } ctx.restore(); }
      // ánh sáng: buồng tối, nguồn sáng khoét quầng
      const mc = st.kb.mat_cat || {}; const toiBuong = c.toi ?? mc.toi ?? ((mc.loai || 'hang') === 'hang');
      if (!st.buong) return;
      if (!toi) { toi = document.createElement('canvas'); toi.width = W; toi.height = H; }
      const g2 = toi.getContext('2d'); g2.setTransform(1, 0, 0, 1, 0, 0); g2.clearRect(0, 0, W, H);
      const laPhong = (mc.loai || 'hang') === 'phong', mucToi = toiBuong ? (laPhong ? .7 : .82) : (c.nen === 'dem' ? .35 : 0);
      if (mucToi > 0) { g2.fillStyle = `rgba(6,6,14,${mucToi})`; g2.fill(st.buong); g2.globalCompositeOperation = 'destination-out';
        st.den.forEach(d => { const gr = g2.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.r); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(.55, 'rgba(0,0,0,.75)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g2.fillStyle = gr; g2.fillRect(d.x - d.r, d.y - d.r, d.r * 2, d.r * 2); });
        g2.globalCompositeOperation = 'source-over'; ctx.drawImage(toi, 0, 0); }
      ctx.save(); ctx.clip(st.buong); ctx.globalCompositeOperation = 'lighter';
      st.den.forEach(d => { const gr = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.r * .9); gr.addColorStop(0, laPhong ? 'rgba(255,190,110,.14)' : 'rgba(255,170,70,.32)'); gr.addColorStop(1, 'rgba(255,140,40,0)'); ctx.fillStyle = gr; ctx.fillRect(d.x - d.r, d.y - d.r, d.r * 2, d.r * 2); });
      ctx.restore();
    },
    tieuDe(ctx, chu, p, v) { hop(ctx, p.x, p.y - (1 - de.ra(v)) * 30, chu, null, v, 1.15); },
    chuong(ctx, chu, p, v) { if (v <= 0) return; ctx.save(); ctx.globalAlpha *= kep(v * 2); V.vietChu(ctx, chu.toUpperCase(), 70, 175, { font: '800 28px "Be Vietnam Pro"', mau: 'rgba(255,255,255,.85)', canh: 'left', bong: 'rgba(0,0,0,.4)', bongX: 0, bongY: 3 }); ctx.restore(); },
    so(ctx, chu, p, v) { if (v <= 0) return; const k = de.nay(v); ctx.save(); ctx.translate(p.x, p.y); ctx.scale(k, k); V.vietChu(ctx, chu, 0, 0, { font: '800 104px "Be Vietnam Pro"', mau: '#ffd27a', vien: '#1b1209', doVien: 14, vua: 820 }); ctx.restore(); },
    nhan(ctx, chu, x, y, v, st, j) { hop(ctx, x, y, chu, null, v, .85); },
    duLieu(ctx, c, vg, p) { const d = c.du_lieu, m = Math.max(...d), n = d.length, bw = 70, gap = (X1 - X0 - 120 - bw * n) / Math.max(1, n - 1);
      d.forEach((val, i) => { const h = 300 * val / m * de.ra(doan(p, i * .08, .5 + i * .08)), x = X0 + 60 + i * (bw + gap); ctx.fillStyle = '#ffae4a'; ctx.fillRect(x, SAN - h, bw, h); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(x + bw - 14, SAN - h, 14, h);
        if (c.nhan && c.nhan[i]) V.vietChu(ctx, c.nhan[i], x + bw / 2, SAN + 40, { font: '700 26px "Be Vietnam Pro"', mau: '#ffd9a8' }); }); },
    phuDe(ctx, chu, p, v, r, st) {
      if (v <= 0 || r >= 1) return; ctx.save(); ctx.globalAlpha = v * (1 - r);
      const L = V.xepPhuDe(ctx, chu, '700 48px "Be Vietnam Pro"', 780); const w = L.w + 80, h = L.h + 40, y = Math.min(1450, 1530 - h / 2);
      ctx.fillStyle = 'rgba(16,18,24,.86)'; V.boTron(ctx, p.x - w / 2, y - h / 2, w, h, 16); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.lineWidth = 2; ctx.stroke();
      V.vietPhuDe(ctx, L, p.x, y + 2, { mau: '#ffffff' }); ctx.restore();
    },
    phu(ctx, st) { const g = ctx.createRadialGradient(W / 2, H * .45, 600, W / 2, H * .45, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.45)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); },
  };
})();
