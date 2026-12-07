// 16 Hoạt hình chibi kể chuyện: nhân vật đầu to viền đậm, mặt biểu cảm (vui, ngạc nhiên, sợ, khóc, gian),
// biểu tượng phản ứng bật trên đầu (! ? !? tim tiền), cảnh đổi nhanh theo từng câu, nền đường phố / trời / trong tiệm /
// tia tốc độ kiểu truyện tranh, phụ đề chạy từng cụm 2-4 chữ to giữa khung. Dựng theo reel anh gửi 07/12 (chuyện đua ngựa).
// Hợp kể chuyện tình huống, bài học, "anh Tư mua xe..." cho Smile, Thầy Kỳ Tuấn, CoreSol.
// Mỗi cảnh: boi_canh 'pho'|'dem'|'troi'|'cua-hang'|'toc-do' (giữ cảnh trước nếu bỏ trống), mau_toc (màu nền tia tốc độ),
// tiem {chu, dong} (tiệm giữa phố: mở hay đóng cửa cuốn), bien_tuong (chữ trên tường trong tiệm).
// Phần tử dung: chibi: true + mat, tu_the, toc, mu, ao, ghile, quan, da, rau, kinh, cam, mo_hoi; vat 'xe' (mau, chay, khoi), 'coc-tien', 'bang' (chu); nhan (nhãn giấy dán).
(function () {
  const V = window.VVC, { W, H, de, doan, kep, lerp } = V;
  const OL = '#2a1c15', VANG = '#ffd23f', DO = '#ef4444', DAT = 1080;
  const truoc = (st, k, mac) => { for (let i = st.i; i >= 0; i--) { const v = st.kb.canh[i][k]; if (v != null) return v; } return mac; };
  const elip = (ctx, x, y, rx, ry) => { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 7); };
  const tron = (ctx, x, y, r) => { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); };
  function vien(ctx, fill, w = 6) { ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = w; ctx.strokeStyle = OL; ctx.lineJoin = 'round'; ctx.stroke(); }
  function may(ctx, x, y, s, a = .95) { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#ffffff'; [[0, 0, 60], [55, -18, 70], [115, 0, 55], [55, 18, 50]].forEach(([dx, dy, r]) => { tron(ctx, x + dx * s, y + dy * s, r * s); ctx.fill(); }); ctx.restore(); }

  // ---------- nền ----------
  function nenTroi(ctx, st, dem) {
    const g = ctx.createLinearGradient(0, 0, 0, DAT); if (dem) { g.addColorStop(0, '#0e1636'); g.addColorStop(1, '#2b3a6b'); } else { g.addColorStop(0, '#6ec6ff'); g.addColorStop(1, '#d9f1ff'); }
    ctx.fillStyle = g; ctx.fillRect(-100, -100, W + 200, DAT + 200);
    if (dem) { const r = V.ngauNhien(7); for (let i = 0; i < 60; i++) { ctx.fillStyle = `rgba(255,255,255,${.4 + .5 * Math.abs(Math.sin(st.t * 2 + i))})`; tron(ctx, r() * W, r() * 700, 1.5 + r() * 2); ctx.fill(); } ctx.fillStyle = '#fff6c9'; tron(ctx, 840, 230, 60); ctx.fill(); ctx.fillStyle = '#0e1636'; tron(ctx, 815, 215, 52); ctx.fill(); }
    else [[80, 220, .9], [620, 140, 1.1], [380, 380, .7]].forEach(([x, y, s], i) => may(ctx, ((x + st.t * (12 + i * 6)) % (W + 300)) - 150, y, s));
  }
  function nenCo(ctx, st) {
    nenTroi(ctx, st, false);
    ctx.fillStyle = '#8fd17a'; ctx.beginPath(); ctx.moveTo(-50, DAT - 120); ctx.quadraticCurveTo(250, DAT - 300, 560, DAT - 110); ctx.quadraticCurveTo(820, DAT - 260, W + 60, DAT - 120); ctx.lineTo(W + 60, DAT); ctx.lineTo(-50, DAT); ctx.fill();
    [[120, DAT - 40], [940, DAT - 30], [760, DAT - 60]].forEach(([x, y]) => { ctx.fillStyle = '#7a4b2a'; ctx.fillRect(x - 10, y - 90, 20, 90); ctx.beginPath(); ctx.moveTo(x, y - 260); ctx.lineTo(x + 70, y - 70); ctx.lineTo(x - 70, y - 70); ctx.closePath(); vien(ctx, '#3fa34d', 5); });
    const g = ctx.createLinearGradient(0, DAT, 0, H); g.addColorStop(0, '#6cc04a'); g.addColorStop(1, '#3f8f2e'); ctx.fillStyle = g; ctx.fillRect(-100, DAT, W + 200, H - DAT + 100);
    for (let i = 0; i < 9; i++) { ctx.fillStyle = i % 2 ? 'rgba(255,255,255,.06)' : 'rgba(0,0,0,.04)'; ctx.beginPath(); ctx.moveTo(W / 2 + (i - 4.5) * 40, DAT); ctx.lineTo(W / 2 + (i - 3.5) * 40, DAT); ctx.lineTo(W / 2 + (i - 3.5) * 420, H); ctx.lineTo(W / 2 + (i - 4.5) * 420, H); ctx.fill(); }
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-20, DAT + 40); ctx.lineTo(W + 20, DAT + 40); ctx.moveTo(-20, DAT + 80); ctx.lineTo(W + 20, DAT + 80); ctx.stroke(); for (let x = 20; x < W; x += 110) { ctx.fillStyle = '#fff'; ctx.fillRect(x, DAT + 20, 12, 90); }
  }
  const NHA = [['#f6c28b', 'TẠP HÓA'], ['#9fd8cb', 'PHỞ'], ['#f7a6a6', null], ['#c3b1e1', 'SỬA KHÓA'], ['#ffe08a', 'CÀ PHÊ']];
  function nenPho(ctx, st, dem) {
    nenTroi(ctx, st, dem); const tiem = truoc(st, 'tiem', null);
    const ws = [250, 230, 300, 230, 250]; let x = -60;
    ws.forEach((w, i) => { const h = [600, 700, 640, 560, 660][i], top = DAT - h, [mau, bien] = NHA[i], giua = i === 2;
      ctx.beginPath(); ctx.rect(x, top, w, h); vien(ctx, dem ? shade(mau, .55) : mau, 6);
      ctx.fillStyle = 'rgba(0,0,0,.08)'; ctx.fillRect(x + w - 26, top, 26, h);
      for (let f = 0; f < 3; f++) { const y = top + 60 + f * 150; if (y > DAT - 300) break; for (let c = 0; c < 2; c++) { ctx.beginPath(); ctx.rect(x + 30 + c * (w - 60) / 2, y, (w - 60) / 2 - 20, 90); vien(ctx, dem ? (Math.sin(i * 3 + f + c) > -.3 ? '#ffd879' : '#3a4566') : '#bfe6ff', 4); }
        ctx.fillStyle = OL; ctx.fillRect(x + 20, y + 100, w - 40, 8); for (let b = x + 30; b < x + w - 20; b += 22) ctx.fillRect(b, y + 92, 4, 16); }
      const yb = DAT - 280; const chu = giua && tiem ? tiem.chu : bien;
      if (chu) { ctx.beginPath(); ctx.rect(x + 14, yb, w - 28, 66); vien(ctx, giua ? '#1f6feb' : '#fff8e7', 5); V.vietChu(ctx, chu, x + w / 2, yb + 34, { font: '800 34px "Be Vietnam Pro"', mau: giua ? '#fff' : OL, vua: w - 50 }); }
      ctx.beginPath(); ctx.rect(x + 22, DAT - 200, w - 44, 200); vien(ctx, giua && tiem && tiem.dong ? '#9aa3ad' : (dem ? '#ffcf73' : '#6b4a2f'), 5);
      if (giua && tiem && tiem.dong) { ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 3; for (let y = DAT - 190; y < DAT; y += 16) { ctx.beginPath(); ctx.moveTo(x + 24, y); ctx.lineTo(x + w - 24, y); ctx.stroke(); }
        ctx.save(); ctx.translate(x + w / 2, DAT - 110); ctx.rotate(-.06); ctx.beginPath(); ctx.rect(-80, -40, 160, 80); vien(ctx, '#fffdf2', 4); V.vietChu(ctx, 'SANG NHƯỢNG', 0, 2, { font: '800 26px "Be Vietnam Pro"', mau: DO, vua: 140 }); ctx.restore(); }
      else if (!dem) { ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(x + 30, DAT - 190, 30, 180); }
      // mái hiên sọc
      for (let s = 0; s < 6; s++) { ctx.fillStyle = s % 2 ? '#fff' : ['#ef4444', '#16a34a', '#2563eb', '#f97316', '#db2777'][i]; ctx.fillRect(x + 10 + s * (w - 20) / 6, DAT - 230, (w - 20) / 6, 30); } ctx.strokeStyle = OL; ctx.lineWidth = 5; ctx.strokeRect(x + 10, DAT - 230, w - 20, 30);
      x += w; });
    const g = ctx.createLinearGradient(0, DAT, 0, H); g.addColorStop(0, dem ? '#5b5f73' : '#e9e1d4'); g.addColorStop(1, dem ? '#33364a' : '#cfc3b1'); ctx.fillStyle = g; ctx.fillRect(-100, DAT, W + 200, H - DAT + 100);
    ctx.strokeStyle = 'rgba(0,0,0,.08)'; ctx.lineWidth = 3; for (let i = 0; i < 8; i++) { const y = DAT + Math.pow(i / 8, 1.6) * (H - DAT); ctx.beginPath(); ctx.moveTo(-20, y); ctx.lineTo(W + 20, y); ctx.stroke(); }
    for (let i = -6; i <= 6; i++) { ctx.beginPath(); ctx.moveTo(W / 2 + i * 90, DAT); ctx.lineTo(W / 2 + i * 400, H); ctx.stroke(); }
    ctx.fillStyle = dem ? '#4a4e63' : '#bdb2a0'; ctx.fillRect(-20, DAT, W + 40, 16);
    if (dem) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const r = ctx.createRadialGradient(900, 700, 10, 900, 700, 420); r.addColorStop(0, 'rgba(255,214,120,.35)'); r.addColorStop(1, 'rgba(255,214,120,0)'); ctx.fillStyle = r; ctx.fillRect(400, 300, 900, 1300); ctx.restore(); ctx.fillStyle = '#2b2f40'; ctx.fillRect(960, 640, 14, DAT - 640); ctx.fillRect(900, 640, 74, 12); ctx.fillStyle = '#ffe9a8'; tron(ctx, 905, 662, 16); ctx.fill(); }
  }
  function shade(hex, k) { const n = parseInt(hex.slice(1), 16); const r = (n >> 16) * k, g = ((n >> 8) & 255) * k, b = (n & 255) * k; return `rgb(${r | 0},${g | 0},${b | 0})`; }
  function nenTiem(ctx, st) {
    const g = ctx.createLinearGradient(0, 0, 0, DAT); g.addColorStop(0, '#fff3dc'); g.addColorStop(1, '#ffe4b8'); ctx.fillStyle = g; ctx.fillRect(-100, -100, W + 200, DAT + 200);
    ctx.beginPath(); ctx.rect(80, 300, W - 160, 380); vien(ctx, '#bde7ff', 6); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.moveTo(140, 680); ctx.lineTo(300, 300); ctx.lineTo(380, 300); ctx.lineTo(220, 680); ctx.fill(); ctx.strokeStyle = OL; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(W / 2, 300); ctx.lineTo(W / 2, 680); ctx.stroke();
    may(ctx, 220 + Math.sin(st.t * .3) * 20, 420, .6); may(ctx, 640, 380, .5);
    const bt = truoc(st, 'bien_tuong', null); if (bt) { ctx.beginPath(); ctx.roundRect(W / 2 - 330, 150, 660, 110, 18); vien(ctx, '#1f6feb', 6); V.vietChu(ctx, bt, W / 2, 207, { font: '800 56px "Be Vietnam Pro"', mau: '#fff', vua: 600 }); }
    for (let i = 0; i < 3; i++) { const x = 200 + i * 340; ctx.strokeStyle = OL; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 70); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - 50, 110); ctx.quadraticCurveTo(x, 50, x + 50, 110); ctx.closePath(); vien(ctx, '#ffd23f', 4);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; const r = ctx.createRadialGradient(x, 120, 5, x, 120, 300); r.addColorStop(0, 'rgba(255,230,150,.35)'); r.addColorStop(1, 'rgba(255,230,150,0)'); ctx.fillStyle = r; ctx.fillRect(x - 300, 0, 600, 500); ctx.restore(); }
    const f = ctx.createLinearGradient(0, DAT, 0, H); f.addColorStop(0, '#d9c7a8'); f.addColorStop(1, '#b89f7a'); ctx.fillStyle = f; ctx.fillRect(-100, DAT, W + 200, H - DAT + 100);
    ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = 3; for (let i = 0; i < 8; i++) { const y = DAT + Math.pow(i / 8, 1.5) * (H - DAT); ctx.beginPath(); ctx.moveTo(-20, y); ctx.lineTo(W + 20, y); ctx.stroke(); } for (let i = -6; i <= 6; i++) { ctx.beginPath(); ctx.moveTo(W / 2 + i * 100, DAT); ctx.lineTo(W / 2 + i * 380, H); ctx.stroke(); }
    ctx.fillStyle = '#8a6a48'; ctx.fillRect(-20, DAT - 14, W + 40, 18);
  }
  function nenTocDo(ctx, st) {
    const mau = truoc(st, 'mau_toc', '#ffd23f'); ctx.fillStyle = mau; ctx.fillRect(-100, -100, W + 200, H + 200);
    const cx = W / 2, cy = 860, r = V.ngauNhien(31 + st.i); ctx.save(); ctx.translate(cx, cy); ctx.rotate(st.t * .15);
    for (let i = 0; i < 70; i++) { const a = r() * Math.PI * 2, w = .012 + r() * .03, r0 = 260 + r() * 160; ctx.fillStyle = `rgba(255,255,255,${.35 + r() * .5})`; ctx.beginPath(); ctx.moveTo(Math.cos(a - w) * r0, Math.sin(a - w) * r0); ctx.lineTo(Math.cos(a) * 1800, Math.sin(a) * 1800); ctx.lineTo(Math.cos(a + w) * r0, Math.sin(a + w) * r0); ctx.fill(); }
    ctx.restore(); const g = ctx.createRadialGradient(cx, cy, 100, cx, cy, 700); g.addColorStop(0, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }

  // ---------- nhân vật chibi ----------
  const TAY = { // điểm bàn tay [trái, phải] tính từ vai, đơn vị khung nhân vật
    dung: [[-50, -92], [50, -92]], vay: [[-50, -92], [78, -228]], chi: [[-50, -92], [108, -160]], 'om-dau': [[-56, -246], [56, -246]],
    'gio-tay': [[-92, -262], [92, -262]], khoanh: [[18, -118], [-18, -112]], 'cam-tien': [[-50, -92], [82, -128]], 'chong-nanh': [[-62, -110], [62, -110]],
  };
  function chibi(ctx, x, y, s, e, t, v) {
    const tu = e.tu_the || (e.nguoi && e.nguoi !== true ? e.nguoi : 'dung'), di = tu === 'di', pha = e.pha || t * 8;
    const tho = Math.sin(t * 3.2 + x * .01) * 2.5, nay = di ? Math.abs(Math.sin(pha)) * -8 : 0, da = e.da || '#f7d6b5';
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.2)'; elip(ctx, 0, 2, 70, 13); ctx.fill();
    ctx.translate(0, nay); ctx.scale(e.huong || 1, 1);
    // chân
    const lg = di ? Math.sin(pha) * 16 : 0; [[-17, lg], [17, -lg]].forEach(([dx, o]) => { ctx.lineCap = 'round'; ctx.strokeStyle = OL; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(dx, -74); ctx.lineTo(dx + o, -8); ctx.stroke(); ctx.strokeStyle = e.quan || '#3b3f55'; ctx.lineWidth = 15; ctx.stroke(); elip(ctx, dx + o + 6, -4, 20, 11); vien(ctx, '#2b2b33', 4); });
    // thân
    const T = -160 + tho; ctx.beginPath(); ctx.moveTo(-36, T); ctx.lineTo(36, T); ctx.quadraticCurveTo(48, -110, 46, -70); ctx.lineTo(-46, -70); ctx.quadraticCurveTo(-48, -110, -36, T); ctx.closePath(); vien(ctx, e.ao || '#e8eef5', 6);
    if (e.ghile) { ctx.save(); ctx.clip(); ctx.fillStyle = e.ghile; ctx.fillRect(-60, T - 5, 44, 100); ctx.fillRect(16, T - 5, 44, 100); ctx.restore(); ctx.strokeStyle = OL; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-16, T); ctx.lineTo(-16, -70); ctx.moveTo(16, T); ctx.lineTo(16, -70); ctx.stroke(); }
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(-16, T); ctx.lineTo(0, T + 24); ctx.lineTo(16, T); ctx.fill(); ctx.strokeStyle = OL; ctx.lineWidth = 3; ctx.stroke();
    if (e.ca_vat) { ctx.beginPath(); ctx.moveTo(0, T + 18); ctx.lineTo(-7, T + 52); ctx.lineTo(0, T + 62); ctx.lineTo(7, T + 52); ctx.closePath(); vien(ctx, e.ca_vat, 3); }
    // tay
    const ds = TAY[tu] || TAY.dung, vay = tu === 'vay' ? Math.sin(t * 9) * 14 : 0;
    ds.forEach(([hx, hy], i) => { const sx = i ? 34 : -34, sy = T + 14; let tx = hx, ty = hy + tho; if (di) { tx += (i ? -1 : 1) * Math.sin(pha) * 22; } if (i === 1) tx += vay;
      ctx.lineCap = 'round'; ctx.strokeStyle = OL; ctx.lineWidth = 24; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo((sx + tx) / 2 + (i ? 12 : -12), (sy + ty) / 2, tx, ty); ctx.stroke(); ctx.strokeStyle = e.ao || '#e8eef5'; ctx.lineWidth = 14; ctx.stroke();
      tron(ctx, tx, ty, 13); vien(ctx, da, 4); });
    if (tu === 'cam-tien') { ctx.save(); ctx.translate(98, -136 + tho); ctx.rotate(-.3); ctx.beginPath(); ctx.rect(-26, -16, 52, 32); vien(ctx, '#6fcf72', 4); ctx.fillStyle = '#2f8f3a'; tron(ctx, 0, 0, 8); ctx.fill(); ctx.restore(); }
    // đầu
    const hy = -232 + tho, R = 70;
    [[-R + 4, 1], [R - 4, 1]].forEach(([ex]) => { tron(ctx, ex, hy + 8, 15); vien(ctx, da, 5); });
    tron(ctx, 0, hy, R); vien(ctx, da, 6);
    ctx.save(); tron(ctx, 0, hy, R - 3); ctx.clip(); ctx.fillStyle = 'rgba(160,90,50,.13)'; tron(ctx, 22, hy + 20, R); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.22)'; tron(ctx, -26, hy - 30, 26); ctx.fill(); ctx.restore();
    toc(ctx, e, hy, R);
    mat(ctx, e, hy, t);
    if (e.rau) { ctx.fillStyle = '#5a3a22'; ctx.beginPath(); ctx.moveTo(0, hy + 26); ctx.quadraticCurveTo(-30, hy + 18, -40, hy + 34); ctx.quadraticCurveTo(-18, hy + 38, 0, hy + 31); ctx.quadraticCurveTo(18, hy + 38, 40, hy + 34); ctx.quadraticCurveTo(30, hy + 18, 0, hy + 26); ctx.fill(); }
    if (e.kinh) { ctx.strokeStyle = OL; ctx.lineWidth = 4; tron(ctx, -26, hy, 18); ctx.stroke(); tron(ctx, 26, hy, 18); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-8, hy); ctx.lineTo(8, hy); ctx.stroke(); }
    if (e.mu) mu(ctx, e.mu, hy, R);
    if (e.mo_hoi || e.mat === 'so') { const k = (t * 1.2) % 1; ctx.save(); ctx.translate(R * .78, hy - 30 + k * 30); ctx.globalAlpha *= 1 - k * .6; ctx.beginPath(); ctx.moveTo(0, -18); ctx.quadraticCurveTo(13, 2, 0, 10); ctx.quadraticCurveTo(-13, 2, 0, -18); vien(ctx, '#7cc8ff', 3); ctx.restore(); }
    ctx.restore();
    if (e.cam) camXuc(ctx, e.cam, x + (e.huong || 1) * s * 60, y + (nay - 330 + tho) * s, s, t, e.cam_vao ?? v);
  }
  function toc(ctx, e, hy, R) {
    const kieu = e.toc || 'ngan', mau = e.mau_toc || '#3a2418';
    if (kieu === 'hoi') { ctx.fillStyle = '#d8d8d8'; [[-1], [1]].forEach(([k]) => { elip(ctx, k * (R - 8), hy - 8, 16, 26); ctx.fill(); ctx.strokeStyle = OL; ctx.lineWidth = 4; ctx.stroke(); }); return; }
    ctx.save(); ctx.beginPath();
    if (kieu === 'xoan') { for (let i = 0; i < 11; i++) { const a = Math.PI * (1.02 + i * .096); tron(ctx, Math.cos(a) * R * .93, hy + Math.sin(a) * R * .93, 24); } ctx.fillStyle = mau; ctx.strokeStyle = OL; ctx.lineWidth = 5; for (let i = 0; i < 11; i++) { const a = Math.PI * (1.02 + i * .096); tron(ctx, Math.cos(a) * R * .93, hy + Math.sin(a) * R * .93, 24); ctx.fill(); ctx.stroke(); } ctx.restore(); return; }
    ctx.moveTo(-R - 4, hy + (kieu === 'dai' ? 70 : 2)); ctx.quadraticCurveTo(-R - 6, hy - R - 14, 0, hy - R - 10); ctx.quadraticCurveTo(R + 6, hy - R - 14, R + 4, hy + (kieu === 'dai' ? 70 : 2));
    if (kieu === 'dai') { ctx.lineTo(R - 18, hy + 70); ctx.lineTo(R - 22, hy - 20); } ctx.quadraticCurveTo(R * .3, hy - R * .55, -R * .1, hy - R * .42); ctx.quadraticCurveTo(-R * .6, hy - R * .3, -R + 14, hy - 4); if (kieu === 'dai') { ctx.lineTo(-R + 18, hy + 70); } ctx.closePath();
    vien(ctx, mau, 5); ctx.restore();
  }
  function mu(ctx, k, hy, R) {
    if (k === 'coi') { elip(ctx, 0, hy - R + 18, R + 34, 18); vien(ctx, '#e9c46a', 5); ctx.beginPath(); ctx.rect(-R * .62, hy - R - 26, R * 1.24, 44); vien(ctx, '#e9c46a', 5); ctx.fillStyle = DO; ctx.fillRect(-R * .62 + 3, hy - R + 2, R * 1.24 - 6, 12); }
    else if (k === 'luoi-trai') { ctx.beginPath(); ctx.moveTo(-R - 2, hy - 14); ctx.quadraticCurveTo(0, hy - R * 1.55, R + 2, hy - 14); ctx.closePath(); vien(ctx, '#1f6feb', 5); ctx.beginPath(); ctx.ellipse(R * .55, hy - 14, R * .75, 13, 0, 0, 7); vien(ctx, '#1a56c4', 5); }
    else if (k === 'bao-hiem') { ctx.beginPath(); ctx.arc(0, hy - 6, R + 10, Math.PI, 0); ctx.closePath(); vien(ctx, '#ef4444', 6); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(-R * .6, hy - R * .8, R * .4, 12); }
  }
  function mat(ctx, e, hy, t) {
    const m = e.mat || 'binh', ey = hy + 2, chop = (t + (e.x || 0) * 3) % 3.4 < .12 && (m === 'binh' || m === 'vui-nhe');
    ctx.save(); ctx.strokeStyle = OL; ctx.fillStyle = OL; ctx.lineCap = 'round'; ctx.lineWidth = 5;
    const may = (dy, nghieng) => { [-1, 1].forEach(k => { ctx.beginPath(); ctx.moveTo(k * 36, ey - 30 + dy - k * 0 + nghieng * (k > 0 ? 1 : 1)); ctx.lineTo(k * 14, ey - 30 + dy - nghieng); ctx.stroke(); }); };
    if (m === 'vui') { [-1, 1].forEach(k => { ctx.beginPath(); ctx.arc(k * 25, ey + 4, 11, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }); ctx.beginPath(); ctx.arc(0, hy + 24, 20, .1 * Math.PI, .9 * Math.PI); ctx.closePath(); ctx.fillStyle = '#7a2c22'; ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,120,120,.45)'; tron(ctx, -44, hy + 22, 11); ctx.fill(); tron(ctx, 44, hy + 22, 11); ctx.fill(); }
    else if (m === 'ngac' || m === 'so') { [-1, 1].forEach(k => { tron(ctx, k * 25, ey, 15); ctx.fillStyle = '#fff'; ctx.fill(); ctx.stroke(); ctx.fillStyle = OL; tron(ctx, k * 25, ey + (m === 'so' ? 2 : 0), m === 'so' ? 4 : 6); ctx.fill(); }); may(-6, -6);
      if (m === 'ngac') { elip(ctx, 0, hy + 36, 10, 14); ctx.fillStyle = '#7a2c22'; ctx.fill(); ctx.stroke(); } else { ctx.beginPath(); ctx.moveTo(-18, hy + 36); for (let i = 0; i <= 6; i++) ctx.lineTo(-18 + i * 6, hy + 36 + (i % 2 ? -5 : 4)); ctx.stroke(); } }
    else if (m === 'buon') { [-1, 1].forEach(k => { tron(ctx, k * 25, ey + 4, 6); ctx.fill(); ctx.beginPath(); ctx.moveTo(k * 38, ey - 12); ctx.lineTo(k * 14, ey - 22); ctx.stroke(); }); ctx.beginPath(); ctx.arc(0, hy + 44, 14, 1.15 * Math.PI, 1.85 * Math.PI); ctx.stroke(); }
    else if (m === 'khoc') { [-1, 1].forEach(k => { ctx.beginPath(); ctx.arc(k * 25, ey, 11, .15 * Math.PI, .85 * Math.PI); ctx.stroke(); ctx.beginPath(); ctx.moveTo(k * 38, ey - 14); ctx.lineTo(k * 14, ey - 24); ctx.stroke(); });
      const q = (t * 2) % 1; ctx.fillStyle = 'rgba(110,190,255,.9)'; [-1, 1].forEach(k => { ctx.beginPath(); ctx.moveTo(k * 18, ey + 10); ctx.quadraticCurveTo(k * 26, ey + 50, k * 22, ey + 74 + q * 10); ctx.lineTo(k * 34, ey + 74 + q * 10); ctx.quadraticCurveTo(k * 36, ey + 40, k * 32, ey + 10); ctx.fill(); });
      ctx.beginPath(); ctx.ellipse(0, hy + 40, 16, 11 + Math.sin(t * 14) * 3, 0, 0, 7); ctx.fillStyle = '#7a2c22'; ctx.fill(); ctx.stroke(); }
    else if (m === 'gian') { [-1, 1].forEach(k => { ctx.beginPath(); ctx.moveTo(k * 38, ey - 2); ctx.lineTo(k * 12, ey + 2); ctx.stroke(); tron(ctx, k * 24, ey + 8, 5); ctx.fill(); ctx.beginPath(); ctx.moveTo(k * 40, ey - 26); ctx.lineTo(k * 12, ey - 14); ctx.stroke(); }); ctx.beginPath(); ctx.moveTo(-16, hy + 32); ctx.quadraticCurveTo(6, hy + 42, 22, hy + 26); ctx.stroke(); }
    else { [-1, 1].forEach(k => { if (chop) { ctx.beginPath(); ctx.moveTo(k * 32, ey); ctx.lineTo(k * 18, ey); ctx.stroke(); } else { tron(ctx, k * 25, ey, 7); ctx.fill(); ctx.fillStyle = '#fff'; tron(ctx, k * 25 - 2, ey - 3, 2.5); ctx.fill(); ctx.fillStyle = OL; } });
      ctx.beginPath(); ctx.arc(0, hy + 26, 13, .15 * Math.PI, .85 * Math.PI); ctx.stroke(); }
    ctx.restore();
  }
  function camXuc(ctx, k, x, y, s, t, v) {
    if (v <= 0) return; const q = de.nay(kep(v * 1.4)), lac = Math.sin(t * 6) * .08; ctx.save(); ctx.translate(x, y - Math.abs(Math.sin(t * 4)) * 8 * s); ctx.scale(q * s, q * s); ctx.rotate(lac);
    const chu = (c, dx, mau = VANG) => V.vietChu(ctx, c, dx, 0, { font: '900 120px "Be Vietnam Pro"', mau, vien: OL, doVien: 14 });
    if (k === '!') chu('!', 0); else if (k === '?') chu('?', 0); else if (k === '!?') { chu('!', -22, DO); chu('?', 26); }
    else if (k === 'tim') { ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-70, -20, -30, -70, 0, -30); ctx.bezierCurveTo(30, -70, 70, -20, 0, 30); vien(ctx, '#ff4d6d', 7); }
    else if (k === 'tien') { [-1, 1].forEach((d, i) => { ctx.save(); ctx.translate(d * 30, Math.sin(t * 5 + i) * 10); ctx.rotate(d * .3); ctx.beginPath(); ctx.rect(-36, -22, 72, 44); vien(ctx, '#6fcf72', 6); ctx.fillStyle = '#2f8f3a'; tron(ctx, 0, 0, 10); ctx.fill(); ctx.restore(); }); }
    else if (k === '...') chu('...', 0, '#fff');
    ctx.restore();
  }
  // ---------- đạo cụ ----------
  function xe(ctx, x, y, s, e, t) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (e.huong || 1), s); const mau = e.mau || '#22a6f2', q = e.chay ? t * 10 : 0;
    ctx.fillStyle = 'rgba(0,0,0,.2)'; elip(ctx, 0, 2, 170, 14); ctx.fill();
    [[-110], [110]].forEach(([dx]) => { tron(ctx, dx, -46, 46); vien(ctx, '#2b2b33', 6); tron(ctx, dx, -46, 20); vien(ctx, '#cfd6de', 4); ctx.strokeStyle = OL; ctx.lineWidth = 4; for (let i = 0; i < 3; i++) { const a = q + i * 2.1; ctx.beginPath(); ctx.moveTo(dx, -46); ctx.lineTo(dx + Math.cos(a) * 20, -46 + Math.sin(a) * 20); ctx.stroke(); } });
    ctx.beginPath(); ctx.moveTo(-160, -70); ctx.quadraticCurveTo(-170, -140, -100, -150); ctx.lineTo(10, -150); ctx.quadraticCurveTo(40, -100, 70, -96); ctx.lineTo(110, -96); ctx.lineTo(140, -230); ctx.lineTo(170, -230); ctx.lineTo(160, -70); ctx.quadraticCurveTo(0, -60, -160, -70); ctx.closePath(); vien(ctx, mau, 6);
    ctx.beginPath(); ctx.roundRect(-150, -178, 150, 32, 14); vien(ctx, '#2b2b33', 5); ctx.strokeStyle = OL; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(150, -232); ctx.lineTo(120, -262); ctx.moveTo(150, -232); ctx.lineTo(186, -246); ctx.stroke();
    tron(ctx, 176, -200, 13); vien(ctx, '#fff3a8', 4); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(-120, -132, 90, 10);
    if (e.pin_phong) { ctx.beginPath(); ctx.ellipse(-50, -88, 54, 30 + Math.sin(t * 6) * 3, 0, 0, 7); vien(ctx, '#9aa3ad', 5); V.vietChu(ctx, '⚠', -50, -86, { font: '800 34px "Be Vietnam Pro"', mau: DO }); }
    if (e.khoi) for (let i = 0; i < 5; i++) { const k = ((t * .7 + i * .2) % 1); ctx.fillStyle = `rgba(90,90,100,${.55 * (1 - k)})`; tron(ctx, -40 + Math.sin(i * 2 + t) * 20, -110 - k * 260, 26 + k * 50); ctx.fill(); }
    ctx.restore();
  }
  function cocTien(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (let i = 0; i < 4; i++) for (let j = 0; j <= 3 - i; j++) { const bx = -90 + j * 60 + i * 30, by = -i * 30; ctx.beginPath(); ctx.rect(bx - 28, by - 26, 56, 26); vien(ctx, '#6fcf72', 4); ctx.fillStyle = '#2f8f3a'; ctx.fillRect(bx - 6, by - 26, 12, 26); } ctx.restore(); }
  function bang(ctx, x, y, s, e) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#7a4b2a'; ctx.fillRect(-8, -150, 16, 150); ctx.strokeStyle = OL; ctx.lineWidth = 4; ctx.strokeRect(-8, -150, 16, 150); ctx.beginPath(); ctx.roundRect(-150, -290, 300, 150, 14); vien(ctx, e.nen || '#fffdf2', 6); V.vietChu(ctx, e.chu || '', 0, -215, { font: '800 44px "Be Vietnam Pro"', mau: e.mau_chu || DO, rong: 260, dongCao: 50, vua: 270 }); ctx.restore(); }

  window.PC['16-hoat-hinh-chibi'] = {
    ten: 'Hoạt hình chibi', thoiGianVao: .35, tuChuyen: true, mauNhan: VANG,
    mauChuThich: { but: DO, phu: '#1f6feb', nen: '#fffdf2', vien: OL, chu: '800 {}px "Be Vietnam Pro"', heChu: .8 },
    boCuc(c, bc) { bc.tieuDe = { x: W / 2, y: 330 }; bc.chuong = { x: 70, y: 150 }; if (bc.so) { bc.so.x = W / 2; bc.so.y = c.tieu_de ? 520 : 420; } bc.nhan.forEach((n, j, a) => { n.y = 640 + (j % 2) * 40; n.x = W / 2 + (j - (a.length - 1) / 2) * 310; }); bc.hinh.forEach(h => { h.y = 860; h.s = Math.min(h.s, 300); }); bc.phuDe = { x: W / 2, y: 1555 }; return bc; },
    nen(ctx, st) { const b = truoc(st, 'boi_canh', 'pho'); if (b === 'troi') nenCo(ctx, st); else if (b === 'dem') nenPho(ctx, st, true); else if (b === 'cua-hang') nenTiem(ctx, st); else if (b === 'toc-do') nenTocDo(ctx, st); else nenPho(ctx, st, false); },
    chuyen(ctx, st) { // cắt cảnh nhanh có cú "đẩy máy" nhẹ
      if (st.lt > .3) return; const z = 1 + .06 * (1 - de.ra(doan(st.lt, 0, .3))); ctx.translate(W / 2, H * .55); ctx.scale(z, z); ctx.translate(-W / 2, -H * .55);
    },
    dung(ctx, e, x, y, v, st, j) {
      if (v <= 0) return;
      if (e.nhan) { this.nhan(ctx, e.nhan, x, y, v, st, j); return; }
      if (e.chu && !e.vat) { this.so(ctx, e.chu, { x, y }, v, st); return; }
      const len = e.khong_nay ? 0 : (1 - de.nay(kep(v))) * 50, co = e.co || 1.6; ctx.save(); ctx.globalAlpha *= kep(v * 3);
      if (e.chibi || e.nguoi) chibi(ctx, x, y + len, co, e, st.t, doan(st.lt, (e.vao ?? 0) + .25, (e.vao ?? 0) + .6));
      else if (e.vat === 'xe') xe(ctx, x, y + len, e.co || 1.2, e, st.t);
      else if (e.vat === 'coc-tien') cocTien(ctx, x, y + len, e.co || 1.2, st.t);
      else if (e.vat === 'bang') bang(ctx, x, y + len, e.co || 1, e);
      else if (!V.veDaoCu(ctx, e.vat, x, y + len, e.co || 1, st.t, e, (vai) => ({ khoi: { to: '#e8eef5', net: OL }, phu: { to: '#9aa3ad' }, nhan: { to: VANG }, sang: { to: '#fff3a8' }, kim: { to: '#b8c0c8' }, go: { to: '#a0662f' }, lop: { to: '#2b2b33' }, bien: { to: '#fff' }, bang: { to: '#1f6feb' }, loi: { to: DO } })[vai] || { to: '#e8eef5' })) this.hinh(ctx, e.vat, x, y - 100 + len, (e.co || 1) * 200, 1, st, j);
      ctx.restore();
    },
    hinh(ctx, ten, x, y, s, v, st, i) { if (v <= 0) return; const k = de.nay(v); ctx.save(); ctx.translate(x, y + Math.sin(st.t * 3 + i) * 6); ctx.scale(k, k); tron(ctx, 0, 0, s * .55); vien(ctx, '#fffdf2', 7); V.veHinh(ctx, ten, 0, 0, s * .62, { to: ['#1f6feb', DO, '#16a34a'][i % 3], net: OL, chuMau: '#fff', font: '800 26px "Be Vietnam Pro"' }); ctx.restore(); },
    tieuDe(ctx, chu, p, v) { if (v <= 0) return; const k = de.nay(v); ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(-.04); ctx.scale(k, k); V.vietChu(ctx, chu.toUpperCase(), 0, 0, { font: '900 92px "Be Vietnam Pro"', mau: VANG, vien: OL, doVien: 18, rong: 900, dongCao: 100, bong: 'rgba(0,0,0,.25)', bongX: 0, bongY: 10 }); ctx.restore(); },
    chuong(ctx, chu, p, v) { if (v <= 0) return; ctx.save(); ctx.globalAlpha *= kep(v * 2); ctx.font = '800 28px "Be Vietnam Pro"'; const w = ctx.measureText(chu.toUpperCase()).width + 44; ctx.beginPath(); ctx.roundRect(p.x, p.y - 26, w, 52, 26); vien(ctx, '#fffdf2', 4); V.vietChu(ctx, chu.toUpperCase(), p.x + w / 2, p.y + 1, { font: '800 28px "Be Vietnam Pro"', mau: OL }); ctx.restore(); },
    so(ctx, chu, p, v) { if (v <= 0) return; const k = de.nay(v); ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(.05); ctx.scale(k, k); ctx.font = `900 ${p.co || 110}px "Be Vietnam Pro"`; const w = Math.min(ctx.measureText(chu).width + 90, 960);
      ctx.beginPath(); ctx.roundRect(-w / 2, -(p.co || 110) * .72, w, (p.co || 110) * 1.44, 30); vien(ctx, DO, 9); V.vietChu(ctx, chu, 0, 4, { font: `900 ${p.co || 110}px "Be Vietnam Pro"`, mau: '#fff', vien: OL, doVien: 10, vua: w - 60 }); ctx.restore(); },
    nhan(ctx, chu, x, y, v, st, j) { if (v <= 0) return; const k = de.nay(v); ctx.save(); ctx.translate(x, y); ctx.rotate(j % 2 ? .06 : -.06); ctx.scale(k, k); ctx.font = '800 40px "Be Vietnam Pro"'; const w = Math.min(ctx.measureText(chu.toUpperCase()).width + 60, 320);
      ctx.beginPath(); ctx.rect(-w / 2, -38, w, 76); vien(ctx, j % 3 === 2 ? '#ffb4c2' : '#fff59d', 6); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fillRect(-30, -50, 60, 22); V.vietChu(ctx, chu.toUpperCase(), 0, 2, { font: '800 40px "Be Vietnam Pro"', mau: OL, vua: w - 30 }); ctx.restore(); },
    phuDe(ctx, chu, p, v, r, st) { // phụ đề chạy từng cụm 2-4 chữ, cụm mới nảy lên; dòng Anh nhỏ cố định bên dưới
      if (v <= 0) return; const tu = chu.split(/\s+/), cum = []; let cur = [];
      const doan_ = []; tu.forEach((w, i) => { cur.push(w); if (/[.!?:;]$/.test(w) || (/,$/.test(w) && cur.length >= 2) || i === tu.length - 1) { doan_.push(cur); cur = []; } });
      doan_.forEach(d => { const n = Math.ceil(d.length / 4), m = Math.ceil(d.length / n); for (let i = 0; i < d.length; i += m) cum.push(d.slice(i, i + m)); }); // cụm cân nhau, không vắt qua dấu câu
      const noi = Math.max(.6, (st ? st.dai : 3) - (st && st.kb.nghi != null ? st.kb.nghi : .45)), q = st ? kep(st.lt / noi) : 1;
      let tong = 0; const moc = cum.map(c => (tong += c.length)); const vt = q * tong; let k = moc.findIndex(m => vt < m); if (k < 0) k = cum.length - 1;
      const batDau = k ? moc[k - 1] / tong * noi : 0, nayV = st ? de.nay(doan(st.lt, batDau, batDau + .22)) : 1;
      const nm = new Set((V._nhanManh || []).join(' ').toLowerCase().replace(/[,.!?]/g, '').split(/\s+/).filter(Boolean));
      ctx.save(); ctx.globalAlpha = v; ctx.translate(p.x, p.y); const s = .85 + .15 * nayV; ctx.scale(s, s);
      ctx.font = '900 76px "Be Vietnam Pro"'; const ws = cum[k].map(w => ctx.measureText(w + ' ').width), tw = ws.reduce((a, b) => a + b, 0) - ctx.measureText(' ').width, sc = Math.min(1, 900 / tw);
      ctx.scale(sc, sc); let xx = -tw / 2; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
      cum[k].forEach((w, i) => { ctx.lineWidth = 16; ctx.strokeStyle = OL; ctx.strokeText(w, xx, 0); ctx.fillStyle = nm.has(w.toLowerCase().replace(/[,.!?]/g, '')) ? VANG : '#fff'; ctx.fillText(w, xx, 0); xx += ws[i]; });
      ctx.restore();
      if (V._loiEn) { ctx.save(); ctx.globalAlpha = v * .95; const L = V.xepPhuDe(ctx, V._loiEn, '700 36px "Be Vietnam Pro"', 880, 2); V.vietChu(ctx, '', 0, 0, { font: '700 36px "Be Vietnam Pro"' }); L.dong.forEach((d, i) => V.vietChu(ctx, d, p.x, p.y + 92 + i * 44, { font: L.font, mau: '#ffffff', vien: OL, doVien: 8 })); ctx.restore(); }
    },
    phu(ctx, st) { const q = doan(.1 - st.lt, 0, .1); if (q > 0 && st.i > 0) { ctx.fillStyle = `rgba(255,255,255,${q * .5})`; ctx.fillRect(0, 0, W, H); } const g = ctx.createRadialGradient(W / 2, H * .45, 600, W / 2, H * .45, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.28)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); },
  };
})();
