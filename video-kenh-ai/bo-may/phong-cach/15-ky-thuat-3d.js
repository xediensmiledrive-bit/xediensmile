// 15 Kỹ thuật 3D: phòng chụp tối có lưới sàn phối cảnh, linh kiện kim loại đổ bóng như dựng 3D,
// dòng hạt phát sáng chạy theo đường (điện, khí, nước), mạch vàng phát sáng tự vẽ, nhãn kính mờ có dây chỉ.
// Dựng theo video anh gửi 07/12 (họng ga, kim phun, hạt khí xanh). Hợp giải thích "bên trong máy móc":
// xe điện (pin, bộ điều khiển, động cơ), quy trình, dòng tiền chạy qua doanh nghiệp.
// Linh kiện riêng: vat 'pin-3d' | 'dieu-khien-3d' | 'dong-co-3d' | 'tay-ga-3d' | 'hop-3d' (k.chu = chữ trên hộp).
// Chú thích riêng: ve 'hat' (diem, mau, mat_do, toc_do), ve 'mach-sang' (diem), nhan kính có day: [x, y] chỉ vào linh kiện.
(function () {
  const V = window.VVC, { W, H, de, doan, kep, lerp } = V;
  const KIM = ['#3f454d', '#a9b0b8', '#5d646c', '#e6e9ec', '#6b7178', '#2c3036'];
  function gradKim(ctx, x0, y0, x1, y1, toi = 0) { const g = ctx.createLinearGradient(x0, y0, x1, y1); KIM.forEach((m, i) => g.addColorStop(i / (KIM.length - 1), m)); if (toi) { /* tối hơn */ } return g; }
  function hop3d(ctx, x, y, w, h, d, mat = {}) { // x,y = giữa đáy mặt trước
    const ox = d * .55, oy = -d * .38, L = x - w / 2, T = y - h;
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 26;
    ctx.fillStyle = mat.truoc || gradKim(ctx, L, T, L + w, y); ctx.fillRect(L, T, w, h); ctx.restore();
    ctx.fillStyle = mat.tren || '#d5dade'; ctx.beginPath(); ctx.moveTo(L, T); ctx.lineTo(L + ox, T + oy); ctx.lineTo(L + w + ox, T + oy); ctx.lineTo(L + w, T); ctx.closePath(); ctx.fill();
    ctx.fillStyle = mat.ben || '#4a5058'; ctx.beginPath(); ctx.moveTo(L + w, T); ctx.lineTo(L + w + ox, T + oy); ctx.lineTo(L + w + ox, y + oy); ctx.lineTo(L + w, y); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(L, T); ctx.lineTo(L + w, T); ctx.lineTo(L + w + ox, T + oy); ctx.stroke();
    return { L, T, ox, oy };
  }
  function vienSang(ctx, f, mau, blur = 30) { ctx.save(); ctx.shadowColor = mau; ctx.shadowBlur = blur; f(); ctx.restore(); }
  const BO = {
    'pin-3d'(ctx, x, y, k, t) { const s = k.co || 1, w = 330 * s, h = 190 * s, d = 150 * s;
      const g = ctx.createLinearGradient(0, y - h, 0, y); g.addColorStop(0, '#2a6df0'); g.addColorStop(1, '#173f93');
      const { L, T, ox, oy } = hop3d(ctx, x, y, w, h, d, { truoc: g, tren: '#3a4048', ben: '#10285e' });
      // cell tròn trên mặt
      for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) { const cx = L + 28 * s + c * (w - 56 * s) / 6 + ox * (r + .5) / 3, cy = T + oy * (r + .5) / 3; const gg = ctx.createRadialGradient(cx - 4 * s, cy - 3 * s, 1, cx, cy, 15 * s); gg.addColorStop(0, '#f2f4f6'); gg.addColorStop(1, '#6d747c'); ctx.fillStyle = gg; ctx.beginPath(); ctx.ellipse(cx, cy, 14 * s, 8 * s, 0, 0, 7); ctx.fill(); }
      ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(L, T, w, h * .18);
      V.vietChu(ctx, k.chu || '48V · 20Ah', x, y - h * .45, { font: `800 ${Math.round(40 * s)}px "Be Vietnam Pro"`, mau: '#fff', vua: w - 40 });
      const m = kep(k.muc ?? 1); ctx.fillStyle = 'rgba(0,0,0,.35)'; V.boTron(ctx, L + 30 * s, y - h * .25, w - 60 * s, 16 * s, 8 * s); ctx.fill(); vienSang(ctx, () => { ctx.fillStyle = '#7CFF9B'; V.boTron(ctx, L + 30 * s, y - h * .25, (w - 60 * s) * m, 16 * s, 8 * s); ctx.fill(); }, '#7CFF9B', 16);
      return { x, y: y - h / 2 }; },
    'dieu-khien-3d'(ctx, x, y, k, t) { const s = k.co || 1, w = 240 * s, h = 120 * s, d = 120 * s;
      const { L, T, ox, oy } = hop3d(ctx, x, y, w, h, d);
      ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 3; for (let i = 1; i < 9; i++) { const xx = L + i * w / 9; ctx.beginPath(); ctx.moveTo(xx, T + 8); ctx.lineTo(xx, y - 8); ctx.stroke(); }
      for (let i = 0; i < 8; i++) { const xx = L + 14 * s + i * (w - 28 * s) / 7; ctx.fillStyle = '#9aa1a9'; ctx.beginPath(); ctx.moveTo(xx, T); ctx.lineTo(xx + ox, T + oy); ctx.lineTo(xx + ox + 6 * s, T + oy); ctx.lineTo(xx + 6 * s, T); ctx.fill(); }
      if (k.sang) { const q = .6 + .4 * Math.sin(t * 6); vienSang(ctx, () => { ctx.fillStyle = `rgba(255,200,80,${q})`; ctx.fillRect(x - 26 * s, y - h * .6, 52 * s, 30 * s); }, '#ffc84a', 40); }
      return { x, y: y - h / 2 }; },
    'dong-co-3d'(ctx, x, y, k, t) { const R = 175 * (k.co || 1), goc = (k.goc ?? 0) + (k.quay || 0) * t;
      ctx.save(); ctx.translate(x, y); ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 30;
      const g = ctx.createRadialGradient(-R * .3, -R * .3, R * .1, 0, 0, R); g.addColorStop(0, '#e6e9ec'); g.addColorStop(.6, '#7d838b'); g.addColorStop(1, '#2c3036'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.fill(); ctx.restore();
      ctx.save(); ctx.translate(x, y);
      ctx.fillStyle = '#15181c'; ctx.beginPath(); ctx.arc(0, 0, R * .88, 0, 7); ctx.fill();
      // nam châm quay (đỏ/xanh)
      ctx.save(); ctx.rotate(goc); for (let i = 0; i < 16; i++) { ctx.save(); ctx.rotate(i * Math.PI / 8); ctx.fillStyle = i % 2 ? '#d64545' : '#3d6fd6'; ctx.fillRect(R * .74, -R * .08, R * .12, R * .16); ctx.restore(); } ctx.restore();
      // cuộn đồng đứng yên
      const dien = kep(k.dien || 0);
      for (let i = 0; i < 12; i++) { ctx.save(); ctx.rotate(i * Math.PI / 6); const gg = ctx.createLinearGradient(R * .3, 0, R * .66, 0); gg.addColorStop(0, '#7a3e12'); gg.addColorStop(.5, '#e08a3c'); gg.addColorStop(1, '#8a4a18'); ctx.fillStyle = gg;
        if (dien > 0) { ctx.shadowColor = `rgba(255,160,60,${dien})`; ctx.shadowBlur = 30 * dien; } V.boTron(ctx, R * .3, -R * .09, R * .36, R * .18, 6); ctx.fill(); ctx.restore(); }
      const gt = ctx.createRadialGradient(-6, -6, 2, 0, 0, R * .22); gt.addColorStop(0, '#f2f4f6'); gt.addColorStop(1, '#5d646c'); ctx.fillStyle = gt; ctx.beginPath(); ctx.arc(0, 0, R * .2, 0, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, R * .97, -2.6, -1.2); ctx.stroke();
      ctx.restore(); return { x, y }; },
    'tay-ga-3d'(ctx, x, y, k, t) { const s = k.co || 1; ctx.save(); ctx.translate(x, y); ctx.rotate(k.xoay || -.2);
      const g = ctx.createLinearGradient(0, -30 * s, 0, 30 * s); g.addColorStop(0, '#3a3f45'); g.addColorStop(.5, '#1a1d21'); g.addColorStop(1, '#0d0f11'); ctx.fillStyle = g; V.boTron(ctx, -150 * s, -30 * s, 220 * s, 60 * s, 30 * s); ctx.fill();
      ctx.fillStyle = gradKim(ctx, 70 * s, -16 * s, 70 * s, 16 * s); ctx.fillRect(70 * s, -16 * s, 120 * s, 32 * s); ctx.strokeStyle = 'rgba(255,255,255,.08)'; ctx.lineWidth = 3; for (let i = -130; i < 60; i += 18) { ctx.beginPath(); ctx.moveTo(i * s, -26 * s); ctx.lineTo(i * s, 26 * s); ctx.stroke(); } ctx.restore(); return { x, y }; },
    'hop-3d'(ctx, x, y, k, t) { const s = k.co || 1, w = 260 * s, h = 160 * s; hop3d(ctx, x, y, w, h, 120 * s, k.mau ? { truoc: k.mau, tren: '#d5dade', ben: '#30353b' } : {}); if (k.chu) V.vietChu(ctx, k.chu, x, y - h / 2, { font: `800 ${Math.round(34 * s)}px "Be Vietnam Pro"`, mau: '#fff', vua: w - 30 }); return { x, y: y - h / 2 }; },
  };
  function hat(ctx, d, v, t, e) { // dòng hạt cầu phát sáng chạy theo đường
    const L = []; let tong = 0; for (let i = 1; i < d.length; i++) { const l = Math.hypot(d[i][0] - d[i - 1][0], d[i][1] - d[i - 1][1]); L.push(l); tong += l; }
    const diem = (f) => { let di = f * tong; for (let i = 0; i < L.length; i++) { if (di <= L[i]) { const q = di / L[i]; return [lerp(d[i][0], d[i + 1][0], q), lerp(d[i][1], d[i + 1][1], q)]; } di -= L[i]; } return d[d.length - 1]; };
    const n = Math.round((e.mat_do || 1) * tong / 26), r0 = V.ngauNhien(7), mau = e.mau || '#4fb3ff', toc = (e.toc_do || 1) * 160 / tong;
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < n; i++) { const f0 = i / n, f = (f0 + t * toc) % 1; if (f > v) continue; const [x, y] = diem(f), lech = (r0() - .5) * (e.rong || 34), lech2 = (r0() - .5) * (e.rong || 34); const r = (e.co_hat || 10) * (.7 + r0() * .6);
      const g = ctx.createRadialGradient(x + lech - r * .3, y + lech2 - r * .3, 1, x + lech, y + lech2, r * 2.2); g.addColorStop(0, '#ffffff'); g.addColorStop(.25, mau); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x + lech, y + lech2, r * 2.2, 0, 7); ctx.fill(); }
    ctx.restore();
  }
  function machSang(ctx, d, v, t) { // mạch vàng vuông góc, vẽ dần, có nút
    const c = []; for (let i = 0; i < d.length; i++) { c.push(d[i]); if (i < d.length - 1) c.push([d[i + 1][0], d[i][1]]); }
    let tong = 0; for (let i = 1; i < c.length; i++) tong += Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1]);
    ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    for (const [rong, mau, blur] of [[16, 'rgba(255,190,60,.25)', 30], [6, '#ffd36a', 14], [2, '#fff6d8', 0]]) { ctx.shadowColor = '#ffb030'; ctx.shadowBlur = blur; ctx.strokeStyle = mau; ctx.lineWidth = rong; ctx.setLineDash([tong * kep(v), tong + 10]); ctx.beginPath(); c.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); }
    ctx.setLineDash([]); ctx.shadowBlur = 20; ctx.fillStyle = '#ffe9a8'; c.forEach(([x, y], i) => { if (i % 2 === 0 && v > i / c.length) { ctx.beginPath(); ctx.arc(x, y, 7, 0, 7); ctx.fill(); } });
    const xung = (t * .7) % 1; if (v >= 1) { let di = xung * tong; for (let i = 1; i < c.length; i++) { const l = Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1]); if (di <= l) { const q = di / l; ctx.fillStyle = '#fff'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.arc(lerp(c[i - 1][0], c[i][0], q), lerp(c[i - 1][1], c[i][1], q), 10, 0, 7); ctx.fill(); break; } di -= l; } }
    ctx.restore();
  }
  function nhanKinh(ctx, chu, phu, x, y, v, day) {
    if (v <= 0) return; ctx.save(); ctx.globalAlpha *= kep(v * 2);
    if (day) { ctx.strokeStyle = 'rgba(180,220,255,.8)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(day[0], day[1]); const q = de.ra(kep(v * 1.5)); ctx.lineTo(lerp(day[0], x, q), lerp(day[1], y, q)); ctx.stroke(); ctx.fillStyle = '#bfe3ff'; ctx.beginPath(); ctx.arc(day[0], day[1], 7, 0, 7); ctx.fill(); }
    ctx.font = '800 36px "Be Vietnam Pro"'; let w = ctx.measureText(chu.toUpperCase()).width + 60; if (phu) { ctx.font = '500 24px "Be Vietnam Pro"'; w = Math.max(w, ctx.measureText(phu).width + 50); } w = Math.min(w, 520); const h = phu ? 100 : 66;
    ctx.fillStyle = 'rgba(20,30,44,.62)'; V.boTron(ctx, x - w / 2, y - h / 2, w, h, 14); ctx.fill(); ctx.strokeStyle = 'rgba(180,220,255,.55)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.1)'; V.boTron(ctx, x - w / 2 + 3, y - h / 2 + 3, w - 6, h * .42, 12); ctx.fill();
    V.vietChu(ctx, chu.toUpperCase(), x, y - (phu ? 16 : 0), { font: '800 36px "Be Vietnam Pro"', mau: '#ffffff', vua: w - 40 }); if (phu) V.vietChu(ctx, phu, x, y + 24, { font: '500 24px "Be Vietnam Pro"', mau: 'rgba(200,230,255,.9)', vua: w - 30 });
    ctx.restore();
  }
  const MAU_VAT = (vai) => ({ khoi: { to: '#8d949c' }, phu: { to: '#5d646c' }, nhan: { to: '#4fb3ff' }, sang: { to: '#ffd36a' }, kim: { to: '#b8bcc2' }, lop: { to: '#15181c' }, go: { to: '#6b4a2c' }, loi: { to: '#ff5a5a' },
    quang: { to: 'rgba(255,255,255,.08)' }, da: { to: '#d8b494' }, tay: { que: '#d8b494' }, ao: { to: '#2b3a4f' }, quan: { to: '#1b2230' }, toc: { to: '#1a1a1a' }, bang: { to: '#1d2733' }, bien: { to: '#cfe6ff' }, kinh: { to: '#9fd2ff' } })[vai] || { to: '#8d949c' };

  window.PC['15-ky-thuat-3d'] = {
    ten: 'Kỹ thuật 3D', thoiGianVao: .6, quayNen: false, mauNhan: '#7cc8ff',
    mauChuThich: { but: '#ffd36a', phu: '#4fb3ff', nen: '#1d2733', vien: '#bfe3ff', chu: '800 {}px "Be Vietnam Pro"', heChu: .8, khoi: 'rgba(170,190,210,1)' },
    boCuc(c, bc) { bc.tieuDe = { x: W / 2 - 20, y: 330 }; bc.hinh.forEach(h => { h.y = 900; }); if (bc.so) bc.so.y = c.tieu_de ? 470 : 420; bc.phuDe = { x: W / 2 - 20, y: 1450 }; return bc; },
    nen(ctx, st) {
      const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#20262e'); g.addColorStop(.55, '#151a20'); g.addColorStop(1, '#0a0c10'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      const r = ctx.createRadialGradient(W * .5, H * .38, 50, W * .5, H * .38, 900); r.addColorStop(0, 'rgba(120,150,190,.22)'); r.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = r; ctx.fillRect(0, 0, W, H);
    },
    sauNen(ctx, st) { // lưới sàn phối cảnh (đi theo máy quay nhẹ)
      const hz = 760, vx = W / 2; ctx.save(); ctx.strokeStyle = 'rgba(140,170,210,.14)'; ctx.lineWidth = 1.5;
      for (let i = -14; i <= 14; i++) { ctx.beginPath(); ctx.moveTo(vx + i * 30, hz); ctx.lineTo(vx + i * 260, H); ctx.stroke(); }
      for (let k = 0; k < 14; k++) { const y = hz + Math.pow(k / 14, 1.8) * (H - hz) + ((st.t * 20) % 40) * (k / 14); ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      const m = ctx.createLinearGradient(0, hz - 40, 0, hz + 220); m.addColorStop(0, 'rgba(21,26,32,1)'); m.addColorStop(1, 'rgba(21,26,32,0)'); ctx.fillStyle = m; ctx.fillRect(0, hz - 40, W, 260); ctx.restore();
    },
    dung(ctx, e, x, y, v, st, j) {
      if (v <= 0) return;
      if (e.nhan) { nhanKinh(ctx, e.nhan, e.phu, x, y, v, e.day ? [e.day[0] * W, e.day[1] * H] : null); return; }
      if (e.chu) { this.so(ctx, e.chu, { x, y }, v, st); return; }
      const nay = e.khong_nay ? 0 : (1 - de.ra(v)) * 80; ctx.save(); ctx.globalAlpha *= kep(v * 2);
      const ve = BO[e.vat]; if (ve) { // bóng sàn
        ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.filter = 'blur(14px)'; ctx.beginPath(); ctx.ellipse(x + 30, y + (e.vat === 'dong-co-3d' ? 190 * (e.co || 1) : 14), 200 * (e.co || 1), 30 * (e.co || 1), 0, 0, 7); ctx.fill(); ctx.restore();
        ve(ctx, x, y + nay, e, st.t); }
      else if (e.nguoi) V.veNguoi(ctx, x, y + nay, e.co || 1.6, e.nguoi === true ? 'dung' : e.nguoi, st.t, { ...e, mat: true }, MAU_VAT);
      else if (!V.veDaoCu(ctx, e.vat, x, y + nay, e.co || 1, st.t, e, MAU_VAT)) V.veHinh(ctx, e.vat, x, y - 80 + nay, (e.co || 1) * 160, { to: '#9aa1a9', net: '#15181c', chuMau: '#15181c' });
      ctx.restore();
    },
    rieng(ctx, c, st) { },
    hinh(ctx, ten, x, y, s, v, st, i) { if (v <= 0) return; const k = de.nay(v); ctx.save(); ctx.translate(x, y); ctx.scale(k, k); hop3d(ctx, 0, s * .4, s * .8, s * .8, s * .4, {}); V.veHinh(ctx, ten, 0, 0, s * .45, { to: '#4fb3ff', net: '#15181c', chuMau: '#fff' }); ctx.restore(); },
    tieuDe(ctx, chu, p, v) { if (v <= 0) return; ctx.save(); ctx.globalAlpha *= kep(v * 2); const y = p.y + (1 - de.ra(v)) * 30; V.vietChu(ctx, chu.toUpperCase(), p.x, y, { font: '800 70px "Be Vietnam Pro"', mau: '#ffffff', rong: 860, dongCao: 80, bong: 'rgba(79,179,255,.35)', bongX: 0, bongY: 0 });
      ctx.fillStyle = '#4fb3ff'; ctx.fillRect(p.x - 60 * de.ra(v), y + 62, 120 * de.ra(v), 5); ctx.restore(); },
    chuong(ctx, chu, p, v) { if (v > 0) V.vietChu(ctx, chu.toUpperCase(), 70, 250, { font: '700 26px "JetBrains Mono"', mau: 'rgba(160,200,240,.85)', canh: 'left' }); },
    so(ctx, chu, p, v) { if (v <= 0) return; const k = de.nay(v); ctx.save(); ctx.translate(p.x, p.y); ctx.scale(k, k); ctx.shadowColor = '#4fb3ff'; ctx.shadowBlur = 40; V.vietChu(ctx, chu, 0, 0, { font: '800 120px "Be Vietnam Pro"', mau: '#e9f5ff', vua: 860 }); ctx.restore(); },
    nhan(ctx, chu, x, y, v) { nhanKinh(ctx, chu, null, x, y, v); },
    phuDe(ctx, chu, p, v, r) {
      if (v <= 0 || r >= 1) return; ctx.save(); ctx.globalAlpha = v * (1 - r); const L = V.xepPhuDe(ctx, chu, '700 48px "Be Vietnam Pro"', 800); const w = L.w + 80, h = L.h + 40, y = Math.min(1450, 1530 - h / 2);
      ctx.fillStyle = 'rgba(14,20,28,.72)'; V.boTron(ctx, p.x - w / 2, y - h / 2, w, h, 18); ctx.fill(); ctx.strokeStyle = 'rgba(180,220,255,.3)'; ctx.lineWidth = 2; ctx.stroke();
      V.vietPhuDe(ctx, L, p.x, y + 2, { mau: '#fff' }); ctx.restore();
    },
    phu(ctx, st) { const g = ctx.createRadialGradient(W / 2, H * .45, 500, W / 2, H * .45, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.55)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); },
  };
  // chú thích riêng của phong cách này: gắn vào bộ vẽ chú thích chung
  const goc = V.SanKhau.veChuThich;
  V.SanKhau.veChuThich = function (ctx, e, v, st, M, ax, j) {
    if (e.ve === 'hat') { if (v > 0) hat(ctx, e.diem.map(([x, y]) => ax(x, y)), Math.min(1, v * 1.2), st.t, e); return; }
    if (e.ve === 'mach-sang') { if (v > 0) machSang(ctx, e.diem.map(([x, y]) => ax(x, y)), v, st.t); return; }
    return goc(ctx, e, v, st, M, ax, j);
  };
})();
