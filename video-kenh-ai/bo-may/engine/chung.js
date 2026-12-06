// Bộ máy chung: thời gian, hình biểu tượng, chữ, phụ đề, bố cục cảnh.
// Mỗi phong cách (phong-cach/*.js) đăng ký vào window.PC[id] và chỉ ghi đè phần "nhìn".
(function () {
  const W = 1080, H = 1920;
  // Vùng an toàn 9:16: chừa trên 220, dưới 380, phải 140 (nút TikTok/Reels).
  const AN_TOAN = { tren: 220, duoi: 380, phai: 140, trai: 60 };

  // ---------- toán ----------
  const kep = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const de = {
    ra: t => 1 - Math.pow(1 - kep(t), 3),
    vao: t => Math.pow(kep(t), 3),
    vaoRa: t => { t = kep(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; },
    nay: t => { t = kep(t); const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
    dan: t => { t = kep(t); if (t === 0 || t === 1) return t; return Math.pow(2, -10 * t) * Math.sin((t * 10 - .75) * (2 * Math.PI / 3)) + 1; },
  };
  // đoạn [a,b] của t -> 0..1
  const doan = (t, a, b) => kep((t - a) / (b - a));
  function ngauNhien(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 100000) / 100000; }; }
  function bam(str) { let h = 2166136261; for (const c of String(str)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }

  // ---------- hình biểu tượng (khung 100x100) ----------
  // khoi = hình đặc (đổ màu, bóng giấy), net = nét chi tiết (chỉ vẽ nét), chu = chữ giữa hình.
  const C = (x, y, r) => `M${x + r} ${y} A${r} ${r} 0 1 1 ${x - r} ${y} A${r} ${r} 0 1 1 ${x + r} ${y} Z `;
  const R = (x, y, w, h, r = 0) => r ? `M${x + r} ${y} H${x + w - r} Q${x + w} ${y} ${x + w} ${y + r} V${y + h - r} Q${x + w} ${y + h} ${x + w - r} ${y + h} H${x + r} Q${x} ${y + h} ${x} ${y + h - r} V${y + r} Q${x} ${y} ${x + r} ${y} Z ` : `M${x} ${y} H${x + w} V${y + h} H${x} Z `;
  const P = (...p) => 'M' + p.map(q => q.join(' ')).join(' L') + ' Z ';
  const L = (...p) => 'M' + p.map(q => q.join(' ')).join(' L') + ' ';
  const tia = (cx, cy, r1, r2, n, w = 3) => { let s = ''; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, b = w / r2; s += P([cx + Math.cos(a - b / 2) * r1, cy + Math.sin(a - b / 2) * r1], [cx + Math.cos(a) * r2, cy + Math.sin(a) * r2], [cx + Math.cos(a + b / 2) * r1, cy + Math.sin(a + b / 2) * r1]); } return s; };

  const HINH = {
    'nguoi': { khoi: C(50, 18, 11) + P([36, 33], [64, 33], [68, 66], [60, 66], [58, 97], [51, 97], [50, 70], [49, 97], [42, 97], [40, 66], [32, 66]) },
    'nguoi-non': { khoi: P([28, 16], [50, 2], [72, 16]) + C(50, 22, 9) + P([37, 34], [63, 34], [67, 66], [59, 66], [57, 97], [51, 97], [50, 70], [49, 97], [43, 97], [41, 66], [33, 66]) },
    'nha': { khoi: P([8, 50], [50, 14], [92, 50], [82, 50], [82, 92], [18, 92], [18, 50]), net: R(42, 66, 16, 26) + R(24, 58, 12, 12) + R(64, 58, 12, 12) },
    'cua-hang': { khoi: R(12, 40, 76, 52) + P([6, 40], [14, 18], [86, 18], [94, 40]), net: L([24, 18], [20, 40]) + L([38, 18], [36, 40]) + L([50, 18], [50, 40]) + L([62, 18], [64, 40]) + L([76, 18], [80, 40]) + R(20, 52, 24, 18) + R(54, 52, 20, 40), chu: '' },
    'xe-dap': { khoi: C(24, 68, 18) + C(76, 68, 18) + P([24, 68], [42, 38], [70, 38], [76, 68], [72, 70], [66, 44], [46, 44], [30, 70]) + R(36, 30, 14, 5, 2), net: C(24, 68, 3) + C(76, 68, 3) + L([42, 38], [52, 68], [70, 40]) },
    'xe-dien': { khoi: C(22, 74, 14) + C(80, 74, 14) + P([14, 64], [30, 50], [60, 50], [64, 36], [70, 36], [74, 22], [84, 22], [86, 28], [78, 30], [74, 50], [92, 66], [88, 74], [14, 72]) + R(30, 40, 24, 8, 3), net: C(22, 74, 4) + C(80, 74, 4) + P([46, 58], [52, 58], [48, 64], [54, 64], [44, 72], [48, 64], [42, 64]) },
    'mat-troi': { khoi: C(50, 50, 22) + tia(50, 50, 28, 44, 12, 6) },
    'trang': { khoi: 'M62 14 A38 38 0 1 0 86 64 A30 30 0 1 1 62 14 Z' },
    'may': { khoi: C(32, 62, 16) + C(52, 50, 22) + C(72, 60, 16) + R(30, 56, 44, 22, 8) },
    'sao': { khoi: (() => { const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 18 : 44; p.push([50 + Math.cos(a) * r, 54 + Math.sin(a) * r]); } return P(...p); })() },
    'dong-ho': { khoi: C(50, 50, 40), net: C(50, 50, 32) + L([50, 50], [50, 26]) + L([50, 50], [66, 58]) + C(50, 50, 3) },
    'khien': { khoi: 'M50 6 L88 20 V48 C88 72 70 88 50 96 C30 88 12 72 12 48 V20 Z', net: L([32, 50], [46, 64], [70, 36]) },
    'tim': { khoi: 'M50 88 C16 62 6 44 14 28 C22 12 44 12 50 30 C56 12 78 12 86 28 C94 44 84 62 50 88 Z' },
    'dia-cau': { khoi: C(50, 50, 40), net: 'M50 10 C30 30 30 70 50 90 M50 10 C70 30 70 70 50 90 ' + L([10, 50], [90, 50]) + L([16, 32], [84, 32]) + L([16, 68], [84, 68]) },
    'chip-ai': { khoi: R(24, 24, 52, 52, 6) + (() => { let s = ''; for (let i = 0; i < 4; i++) { const o = 32 + i * 12; s += R(o - 2, 10, 4, 14) + R(o - 2, 76, 4, 14) + R(10, o - 2, 14, 4) + R(76, o - 2, 14, 4); } return s; })(), chu: 'AI' },
    'bieu-do': { khoi: R(12, 60, 16, 30) + R(36, 44, 16, 46) + R(60, 26, 16, 64), net: L([10, 48], [36, 34], [56, 38], [86, 10]) + L([74, 10], [86, 10], [86, 22]) },
    'cau-thang': { khoi: P([8, 92], [8, 72], [30, 72], [30, 52], [52, 52], [52, 32], [74, 32], [74, 12], [92, 12], [92, 92]) },
    'cua': { khoi: R(26, 8, 48, 86, 4), net: R(32, 16, 36, 70, 2) + C(62, 52, 3) },
    'tien': { khoi: C(50, 50, 40), net: C(50, 50, 30), chu: '₫' },
    'toa-nha': { khoi: R(14, 30, 34, 64) + R(52, 10, 34, 84), net: (() => { let s = ''; for (let r = 0; r < 5; r++) for (let c = 0; c < 2; c++) { s += R(20 + c * 13, 38 + r * 11, 8, 6) + R(58 + c * 13, 18 + r * 14, 8, 8); } return s; })() },
    'ghim': { khoi: 'M50 96 C34 70 20 56 20 38 A30 30 0 1 1 80 38 C80 56 66 70 50 96 Z', net: C(50, 38, 11) },
    'dien-thoai': { khoi: R(28, 6, 44, 88, 8), net: R(33, 16, 34, 64, 2) + C(50, 87, 3) },
    'bong-den': { khoi: C(50, 40, 28) + R(38, 62, 24, 22, 3), net: L([38, 70], [62, 70]) + L([38, 77], [62, 77]) + L([44, 40], [50, 50], [56, 40]) },
    'ten-lua': { khoi: 'M50 4 C66 20 70 44 66 70 H34 C30 44 34 20 50 4 Z' + P([34, 56], [20, 80], [34, 74]) + P([66, 56], [80, 80], [66, 74]) + P([42, 74], [50, 96], [58, 74]), net: C(50, 36, 8) },
    'tay': { khoi: 'M30 94 C22 80 18 64 20 50 L22 34 C22 28 30 28 30 34 L31 46 L32 16 C32 9 41 9 41 16 L42 42 L44 10 C44 3 53 3 53 10 L54 42 L56 14 C56 7 65 7 65 14 L65 46 L67 26 C67 19 76 19 76 26 L74 60 C72 76 66 88 60 94 Z' },
    'pin': { khoi: R(18, 26, 60, 48, 6) + R(78, 40, 8, 20, 2), net: R(26, 34, 14, 32) + R(44, 34, 14, 32) },
    'cay': { khoi: C(50, 34, 26) + C(32, 48, 18) + C(68, 48, 18) + R(45, 56, 10, 38) },
    'muc-tieu': { khoi: C(50, 50, 40), net: C(50, 50, 28) + C(50, 50, 16) + C(50, 50, 5) },
  };
  const _p2d = {};
  function duong(ten, loai) { const k = ten + '|' + loai; if (!_p2d[k]) { const h = HINH[ten] || HINH['sao']; _p2d[k] = h[loai] ? new Path2D(h[loai]) : null; } return _p2d[k]; }

  // Vẽ hình biểu tượng tại tâm (x,y), cỡ s (px). kieu: {to, net, doNet, chuMau, font, vien, nhanNet}
  function veHinh(ctx, ten, x, y, s, k = {}) {
    const h = HINH[ten] || HINH['sao'];
    ctx.save(); ctx.translate(x - s / 2, y - s / 2); ctx.scale(s / 100, s / 100);
    const khoi = duong(ten, 'khoi'), net = duong(ten, 'net');
    if (k.to && khoi) { ctx.fillStyle = k.to; ctx.fill(khoi, 'nonzero'); }
    if (k.vien && khoi) { ctx.strokeStyle = k.vien; ctx.lineWidth = k.doVien || 4; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(khoi); }
    if (net && (k.net || k.vien)) { ctx.strokeStyle = k.net || k.vien; ctx.lineWidth = k.doNet || 3.5; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(net); }
    if (h.chu && k.chuMau !== null) { ctx.fillStyle = k.chuMau || k.net || '#fff'; ctx.font = `${k.font || '700 34px "Be Vietnam Pro"'}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(h.chu, 50, 52); }
    ctx.restore();
  }
  // Vẽ dần theo nét (bảng trắng, bản vẽ kỹ thuật): p = 0..1
  function veHinhDan(ctx, ten, x, y, s, p, k = {}) {
    const khoi = duong(ten, 'khoi'), net = duong(ten, 'net'), h = HINH[ten] || HINH['sao'];
    ctx.save(); ctx.translate(x - s / 2, y - s / 2); ctx.scale(s / 100, s / 100);
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    const DAI = 900;
    if (k.to && p > .55) { ctx.globalAlpha = doan(p, .55, 1) * (k.doDuc || .9); ctx.fillStyle = k.to; ctx.fill(khoi); ctx.globalAlpha = 1; }
    ctx.strokeStyle = k.vien || '#222'; ctx.lineWidth = k.doVien || 4;
    ctx.setLineDash([DAI * de.vaoRa(doan(p, 0, .7)), DAI]); ctx.stroke(khoi);
    if (net) { ctx.setLineDash([DAI * de.vaoRa(doan(p, .35, 1)), DAI]); ctx.strokeStyle = k.net || k.vien || '#222'; ctx.lineWidth = k.doNet || 3.2; ctx.stroke(net); }
    ctx.setLineDash([]);
    if (h.chu && p > .6) { ctx.globalAlpha = doan(p, .6, .9); ctx.fillStyle = k.chuMau || k.vien || '#222'; ctx.font = k.font || '34px "Patrick Hand"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(h.chu, 50, 52); }
    ctx.restore();
  }

  // ---------- chữ ----------
  function ngatDong(ctx, chu, rong) {
    const tu = String(chu).split(/\s+/); const dong = []; let d = '';
    for (const w of tu) { const thu = d ? d + ' ' + w : w; if (ctx.measureText(thu).width > rong && d) { dong.push(d); d = w; } else d = thu; }
    if (d) dong.push(d); return dong;
  }
  function vietChu(ctx, chu, x, y, k = {}) {
    ctx.save(); ctx.font = k.font; ctx.textAlign = k.canh || 'center'; ctx.textBaseline = 'middle';
    if (k.vua) { const w = ctx.measureText(chu).width; if (w > k.vua) { const px = parseInt(/(\d+)px/.exec(k.font)[1]); k = { ...k, font: k.font.replace(/\d+px/, Math.floor(px * k.vua / w) + 'px') }; ctx.font = k.font; } }
    const dong = k.dong ? k.dong : k.rong ? ngatDong(ctx, chu, k.rong) : [chu]; const lh = k.dongCao || parseInt(/(\d+)px/.exec(k.font)[1]) * 1.18;
    const y0 = y - (dong.length - 1) * lh / 2;
    dong.forEach((d, i) => {
      const yy = y0 + i * lh;
      if (k.bong) { ctx.fillStyle = k.bong; ctx.fillText(d, x + (k.bongX ?? 6), yy + (k.bongY ?? 6)); }
      if (k.vien) { ctx.strokeStyle = k.vien; ctx.lineWidth = k.doVien || 8; ctx.lineJoin = 'round'; ctx.strokeText(d, x, yy); }
      ctx.fillStyle = k.mau || '#fff'; ctx.fillText(d, x, yy);
    });
    ctx.restore(); return dong.length * lh;
  }
  // Phụ đề: giữ chữ to, câu dài thì xuống 2-3 dòng cân nhau thay vì co nhỏ (bản 1.3).
  // Trả {font, dong, lh, w (dòng dài nhất), h (tổng cao), px}
  function xepPhuDe(ctx, chu, font, rong, toiDaDong = 3, coToiThieu = .82) {
    ctx.save(); const px0 = parseInt(/(\d+)px/.exec(font)[1]);
    const thu = (px, n) => { const f = font.replace(/\d+px/, px + 'px'); ctx.font = f; const tong = ctx.measureText(chu).width;
      if (n === 1) return { f, dong: [chu], w: tong };
      const tu = chu.split(' '), muc = tong / n; const dong = []; let cur = '';
      for (const w of tu) { const thuD = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(thuD).width > muc * 1.08 && dong.length < n - 1) { dong.push(cur); cur = w; } else cur = thuD; }
      dong.push(cur); return { f, dong, w: Math.max(...dong.map(d => ctx.measureText(d).width)) }; };
    let kq = null;
    for (let n = 1; n <= toiDaDong && !kq; n++) { const r = thu(px0, n); if (r.w <= rong) kq = { ...r, px: px0 }; }
    if (!kq) { for (let px = px0; px >= Math.floor(px0 * coToiThieu) && !kq; px -= 2) { const r = thu(px, toiDaDong); if (r.w <= rong) kq = { ...r, px }; } }
    if (!kq) { const r = thu(px0, toiDaDong); const px = Math.floor(px0 * rong / r.w); kq = { ...thu(px, toiDaDong), px }; }
    ctx.restore(); const lh = Math.round(kq.px * 1.22);
    const L = { font: kq.f, dong: kq.dong, lh, w: kq.w, h: lh * kq.dong.length, px: kq.px, hVi: lh * kq.dong.length };
    // Bản 1.4: phụ đề song ngữ. Khung đặt VVC._loiEn = c.loi_en trước khi gọi phuDe.
    const en = window.VVC && window.VVC._loiEn;
    if (en) { const pe = Math.max(26, Math.round(px0 * .72)), fe = font.replace(/\b(700|800|900|600)\b/, '500').replace(/\d+px/, pe + 'px');
      ctx.save(); ctx.font = fe; const de2 = ngatDong(ctx, en, rong).slice(0, 2); const we = Math.max(...de2.map(d => ctx.measureText(d).width)); ctx.restore();
      const lhe = Math.round(pe * 1.2), gap = Math.round(px0 * .28); L.en = { dong: de2, font: fe, lh: lhe, gap }; L.w = Math.max(L.w, Math.min(we, rong)); L.h += gap + lhe * de2.length; }
    return L;
  }
  // Vẽ khối phụ đề (Việt + Anh nếu có) căn giữa theo y. k như vietChu; k.dong thay dòng Việt (gõ chữ dần).
  // Tô màu từ khóa (c.nhan_manh) trong một dòng: vẽ từng đoạn
  function vietDongNhan(ctx, d, x, y, k, tu, mauNhan) {
    ctx.save(); ctx.font = k.font; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; const W0 = ctx.measureText(d).width; let x0 = (k.canh || 'center') === 'center' ? x - W0 / 2 : k.canh === 'right' ? x - W0 : x;
    const thap = d.toLowerCase(); const doan2 = []; let i = 0;
    while (i < d.length) { let hit = null; for (const w of tu) { const j = thap.indexOf(w.toLowerCase(), i); if (j >= 0 && (!hit || j < hit[0])) hit = [j, w.length]; } if (!hit) { doan2.push([d.slice(i), 0]); break; } if (hit[0] > i) doan2.push([d.slice(i, hit[0]), 0]); doan2.push([d.slice(hit[0], hit[0] + hit[1]), 1]); i = hit[0] + hit[1]; }
    for (const [s, nh] of doan2) { if (k.bong) { ctx.fillStyle = k.bong; ctx.fillText(s, x0 + (k.bongX ?? 6), y + (k.bongY ?? 6)); } if (k.vien) { ctx.strokeStyle = k.vien; ctx.lineWidth = k.doVien || 8; ctx.lineJoin = 'round'; ctx.strokeText(s, x0, y); } ctx.fillStyle = nh ? mauNhan : (k.mau || '#fff'); ctx.fillText(s, x0, y); x0 += ctx.measureText(s).width; }
    ctx.restore();
  }
  function vietPhuDe(ctx, L, x, y, k = {}) {
    const top = y - L.h / 2, tu = (window.VVC._nhanManh || []).filter(Boolean);
    if (tu.length) { const dong = k.dong || L.dong, y0 = top + L.lh / 2; dong.forEach((d, i) => vietDongNhan(ctx, d, x, y0 + i * L.lh, { ...k, font: L.font }, tu, k.mauNhan || window.VVC._mauNhan || '#ffcc33')); }
    else vietChu(ctx, '', x, top + L.hVi / 2, { ...k, font: L.font, dong: k.dong || L.dong, dongCao: L.lh });
    if (L.en) { ctx.save(); ctx.globalAlpha *= k.doMoEn ?? .78; vietChu(ctx, '', x, top + L.hVi + L.en.gap + L.en.lh * L.en.dong.length / 2, { ...k, font: L.en.font, dong: L.en.dong, dongCao: L.en.lh, mau: k.mauEn || k.mau }); ctx.restore(); }
  }
  // Chữ hiện dần theo ký tự (gõ máy / viết tay)
  function catChu(chu, p) { const a = Array.from(chu); return a.slice(0, Math.round(a.length * kep(p))).join(''); }
  function boTron(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }

  // ---------- nhiễu, giấy ----------
  const _ket = {};
  function vanGiay(mau = 'rgba(0,0,0,0.05)', seed = 7, mat = 9000) {
    const k = mau + seed + mat; if (_ket[k]) return _ket[k];
    const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); const r = ngauNhien(seed);
    for (let i = 0; i < mat; i++) { g.fillStyle = mau; const s = r() * 2.4 + .4; g.fillRect(r() * W, r() * H, s, s); }
    for (let i = 0; i < 60; i++) { g.strokeStyle = mau; g.lineWidth = .6; g.beginPath(); const x = r() * W, y = r() * H; g.moveTo(x, y); g.lineTo(x + r() * 40 - 20, y + r() * 6); g.stroke(); }
    return (_ket[k] = c);
  }
  function hatPhim(ctx, t, doManh = .08) { // hạt phim đổi theo khung
    const c = vanGiay('rgba(255,255,255,1)', (Math.floor(t * 24) % 6) + 11, 5000); ctx.save(); ctx.globalAlpha = doManh; ctx.drawImage(c, 0, 0); ctx.restore();
  }

  // ---------- dòng thời gian ----------
  // Chuẩn hoá kịch bản: mỗi cảnh có bd (bắt đầu), kt (kết thúc).
  function soAmTiet(s) { return String(s || '').trim().split(/\s+/).filter(Boolean).length; }
  function lapThoiGian(kb) {
    const canh = kb.canh; let t = kb.mo_dau ?? 0.4;
    for (const c of canh) {
      if (c.bat_dau != null && c.ket_thuc != null) { c.bd = c.bat_dau; c.kt = c.ket_thuc; t = c.kt; continue; }
      const dai = c.thoi_luong || Math.max(2.4, soAmTiet(c.loi) * 0.32 + 1.0);
      c.bd = t; c.kt = t + dai; t = c.kt;
    }
    kb.tong = kb.tong || (canh[canh.length - 1].kt + (kb.ket_dem ?? 0.8));
    return kb;
  }
  function canhTai(kb, t) {
    const ds = kb.canh; let i = 0;
    for (let j = 0; j < ds.length; j++) if (t >= ds[j].bd - 0.0001) i = j;
    const c = ds[i]; const ke = ds[i + 1];
    const kt = ke ? ke.bd : kb.tong; // cảnh giữ hình tới khi cảnh sau vào
    return { c, i, lt: t - c.bd, dai: kt - c.bd, p: kep((t - c.bd) / Math.max(.01, kt - c.bd)), conLai: kt - t, sau: ke };
  }

  // ---------- bố cục chung ----------
  // Trả về vị trí cho các phần tử của cảnh, để mọi phong cách dùng chung một kịch bản.
  function boCuc(c) {
    const n = (c.hinh || []).length;
    const coSo = !!c.so, coBD = !!(c.du_lieu || c.ban_do), coNhan = (c.nhan || []).length > 0;
    const cx = (W - AN_TOAN.phai + AN_TOAN.trai) / 2; // lệch trái chút vì chừa nút bên phải
    const r = { cx, tieuDe: { x: cx, y: 420 }, chuong: { x: 90, y: 270 }, phuDe: { x: cx, y: 1450 }, hinh: [], so: null, nhan: [], vung: { x: 90, y: 560, w: W - 90 - AN_TOAN.phai - 40, h: 760 } };
    const sz = n <= 1 ? 460 : n === 2 ? 360 : 280; // bản 1.3: hình to hơn, hạ xuống giữa khung cho đỡ trống nửa dưới
    const yH = coSo || coBD ? 800 : 960;
    for (let i = 0; i < n; i++) {
      const off = (i - (n - 1) / 2) * (sz * 1.05);
      r.hinh.push({ x: cx + off, y: yH + (n === 3 && i === 1 ? -40 : 0), s: (coSo || coBD) && n ? sz * .7 : sz });
    }
    if (coSo) r.so = { x: cx, y: coBD ? 440 : n ? 1180 : 960 };
    if (coNhan) { const m = c.nhan.length; for (let i = 0; i < m; i++) r.nhan.push({ x: cx + (i - (m - 1) / 2) * Math.min(280, 820 / m), y: coSo ? 1300 : 1260 }); }
    return r;
  }

  // ---------- bản đồ Việt Nam (rất giản lược, khung 0..1) ----------
  const VN = [[.36, 0], [.47, .03], [.58, .06], [.55, .11], [.47, .14], [.44, .2], [.5, .27], [.58, .33], [.66, .4], [.72, .47], [.74, .54], [.72, .61], [.66, .67], [.58, .72], [.46, .78], [.36, .84], [.3, .9], [.26, 1], [.2, .95], [.24, .86], [.32, .79], [.46, .71], [.56, .64], [.6, .56], [.56, .47], [.48, .39], [.38, .31], [.32, .23], [.3, .14], [.26, .06]];
  const DIA_DANH = { 'ha-noi': [.42, .12], 'thanh-hoa': [.42, .19], 'da-nang': [.64, .43], 'nha-trang': [.72, .6], 'phan-thiet': [.62, .7], 'tp-hcm': [.5, .76], 'dong-thap': [.4, .8], 'can-tho': [.38, .85] };
  function duongVN(x, y, w, h) { const p = new Path2D(); VN.forEach(([a, b], i) => { const X = x + a * w, Y = y + b * h; i ? p.lineTo(X, Y) : p.moveTo(X, Y); }); p.closePath(); return p; }

  // Nhãn bản đồ: xếp thành cột bên phải, không đè nhau; trả [{X,Y (ghim), lx, ly (nhãn)}]
  function viTriBanDo(ds, x, y, w, h, cotX, khoang = 120) {
    const ra = ds.map((d, i) => { const [a, b] = DIA_DANH[d.noi] || d.noi; return { d, i, X: x + a * w, Y: y + b * h }; });
    const xep = [...ra].sort((p, q) => p.Y - q.Y); const giua = xep.reduce((s, p) => s + p.Y, 0) / xep.length;
    xep.forEach((p, k) => { p.lx = cotX; p.ly = giua + (k - (xep.length - 1) / 2) * khoang; });
    return ra;
  }
  // ---------- bút vẽ đạo cụ / nhân vật ----------
  // mau(vai) -> { to, vien, doVien, que (màu tay chân), font, an } ; p: tiến độ vẽ dần (0..1) cho phong cách nét
  function taoBut(ctx, mau, p = 1, veDan = false) {
    const DAI = 1400; let thu = 0;
    const dash = () => { if (!veDan) return; const k = kep(p * 1.25 - (thu++ % 7) * .03); ctx.setLineDash([DAI * de.vaoRa(k), DAI]); };
    return {
      hinh(d, vai) { const m = mau(vai); if (!m || m.an) return; const pa = new Path2D(d);
        if (m.to && (!veDan || p > .45)) { ctx.save(); if (veDan) ctx.globalAlpha *= doan(p, .45, .9); if (m.mo) ctx.filter = `blur(${m.mo}px)`; ctx.fillStyle = m.to; ctx.fill(pa, 'evenodd'); ctx.restore(); }
        if (m.vien) { ctx.save(); dash(); ctx.strokeStyle = m.vien; ctx.lineWidth = m.doVien || 4; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(pa); ctx.restore(); } },
      que(diem, rong, vai) { const m = mau(vai); if (!m || m.an) return; ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round'; dash();
        const pa = new Path2D(); diem.forEach(([x, y], i) => i ? pa.lineTo(x, y) : pa.moveTo(x, y));
        if (m.vien) { ctx.strokeStyle = m.vien; ctx.lineWidth = rong + 2 * (m.doVien || 3); ctx.stroke(pa); }
        ctx.strokeStyle = m.que || m.to || m.vien; ctx.lineWidth = rong; ctx.stroke(pa); ctx.restore(); },
      chu(chu, x, y, co, vai) { const m = mau(vai); if (!m || m.an) return; ctx.save(); if (veDan) ctx.globalAlpha *= doan(p, .5, 1); ctx.font = (m.font || '700 {}px "Be Vietnam Pro"').replace('{}', co); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        const w = ctx.measureText(chu).width; const he = m.toiDa && w > m.toiDa ? m.toiDa / w : 1; ctx.translate(x, y); ctx.scale(he, 1); ctx.fillStyle = m.to || '#fff'; ctx.fillText(chu, 0, 2); ctx.restore(); },
    };
  }
  // Vẽ một phần tử sân khấu: đạo cụ (tên trong DAO_CU), nhân vật, hoặc hình biểu tượng
  function veDaoCu(ctx, ten, x, y, co, t, k, mau, p = 1, veDan = false) {
    const dc = window.VVC.DAO_CU[ten]; if (!dc) return false; const [w, h] = dc.kt;
    ctx.save(); ctx.translate(x, y); ctx.scale(co * (k.huong || 1), co); ctx.translate(-w / 2, -h); dc.ve(window.VVC.taoBut(ctx, mau, p, veDan), t, k); ctx.restore(); return true;
  }
  function veNguoi(ctx, x, y, co, tu, t, k, mau, p = 1, veDan = false) {
    ctx.save(); ctx.translate(x, y); ctx.scale(co * (k.huong || 1), co); const r = window.VVC.nhanVat(window.VVC.taoBut(ctx, mau, p, veDan), tu, t, k); ctx.restore(); return r;
  }
  // Bầu không khí dùng chung
  function bauKhi(ctx, loai, t, mau = 'rgba(255,255,255,.5)') {
    const r = ngauNhien(loai.length * 7 + 3);
    if (loai === 'mua') { ctx.strokeStyle = mau; ctx.lineWidth = 2.2; for (let i = 0; i < 140; i++) { const x = (r() * W * 1.3 + t * 60) % (W * 1.3) - 100, y = (r() * H + t * 1500 * (.7 + r() * .5)) % H; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 10, y + 44); ctx.stroke(); } }
    if (loai === 'sao') { for (let i = 0; i < 110; i++) { const x = r() * W, y = r() * H * .55, s = r() * 3 + 1.5; ctx.globalAlpha = .45 + .55 * Math.abs(Math.sin(t * 1.7 + i)); ctx.fillStyle = mau; ctx.fillRect(x, y, s, s); } ctx.globalAlpha = 1; }
    if (loai === 'bui') { ctx.fillStyle = mau; for (let i = 0; i < 40; i++) { const x = (r() * W + t * 14 * (r() + .3)) % W, y = (r() * H - t * 18 * r() + H) % H; ctx.beginPath(); ctx.arc(x, y, r() * 2.5 + 1, 0, 7); ctx.fill(); } }
  }
  // ---------- khung chạy ----------
  const FONT = [
    ['Be Vietnam Pro', 'BeVietnamPro-Bold.ttf', '700'], ['Be Vietnam Pro', 'BeVietnamPro-ExtraBold.ttf', '800'], ['Be Vietnam Pro', 'BeVietnamPro-Medium.ttf', '500'],
    ['Patrick Hand', 'PatrickHand-Regular.ttf', '400'], ['Itim', 'Itim-Regular.ttf', '400'], ['Lora', 'Lora.ttf', '400 700'],
    ['Playfair Display', 'PlayfairDisplay.ttf', '400 900'], ['Anton', 'Anton-Regular.ttf', '400'], ['VT323', 'VT323-Regular.ttf', '400'],
    ['JetBrains Mono', 'JetBrainsMono.ttf', '100 800'], ['Bungee', 'Bungee-Regular.ttf', '400'],
  ];
  async function napFont(goc) {
    await Promise.all(FONT.map(async ([ten, tep, nang]) => { const f = new FontFace(ten, `url(${goc}/${tep})`, { weight: nang }); await f.load(); document.fonts.add(f); }));
  }

  window.VVC = { W, H, AN_TOAN, kep, lerp, de, doan, ngauNhien, bam, HINH, veHinh, veHinhDan, ngatDong, vietChu, xepPhuDe, vietPhuDe, catChu, boTron, vanGiay, hatPhim, lapThoiGian, canhTai, boCuc, duongVN, DIA_DANH, viTriBanDo, taoBut, veDaoCu, veNguoi, bauKhi, napFont, soAmTiet };
  window.PC = window.PC || {};
})();
