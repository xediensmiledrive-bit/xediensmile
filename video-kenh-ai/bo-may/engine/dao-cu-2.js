// Đạo cụ bổ sung (bản 2.1) cho phong cách 11-15. Cùng chuẩn DAO_CU: kt [rộng, cao], ve(g, t, k) vẽ bằng "bút" theo vai.
// Vai mới: go (gỗ), kim (kim loại), lua / luaTrong (lửa), sang (đèn, màn hình), da (đá), co (cỏ khô), khoi, phu, nhan.
// Phong cách nào không gán màu cho vai mới thì vai đó lấy màu 'khoi' (xem phần cuối tệp).
(function () {
  const V = window.VVC;
  const P = (...d) => 'M' + d.map(([x, y]) => `${x} ${y}`).join(' L') + ' Z';
  const R = (x, y, w, h, r = 0) => r ? `M${x + r} ${y} H${x + w - r} Q${x + w} ${y} ${x + w} ${y + r} V${y + h - r} Q${x + w} ${y + h} ${x + w - r} ${y + h} H${x + r} Q${x} ${y + h} ${x} ${y + h - r} V${y + r} Q${x} ${y} ${x + r} ${y} Z ` : `M${x} ${y} H${x + w} V${y + h} H${x} Z `;
  const C = (x, y, r) => `M${x + r} ${y} A${r} ${r} 0 1 1 ${x - r} ${y} A${r} ${r} 0 1 1 ${x + r} ${y} Z `;
  const lua = (cx, day, w, h, t, s) => { // ngọn lửa uốn theo thời gian
    const a = Math.sin(t * 9 + s) * w * .12, b = Math.sin(t * 13 + s * 2) * w * .1;
    return `M${cx - w / 2} ${day} Q${cx - w * .55} ${day - h * .45} ${cx - w * .15 + b} ${day - h * .7} Q${cx - w * .05} ${day - h * .45} ${cx + a} ${day - h} Q${cx + w * .2} ${day - h * .55} ${cx + w * .25 + b} ${day - h * .62} Q${cx + w * .55} ${day - h * .35} ${cx + w / 2} ${day} Z`;
  };
  Object.assign(V.DAO_CU, {
    'lua': { kt: [140, 150], ve(g, t, k) {
      g.que([[18, 140], [122, 118]], 16, 'go'); g.que([[18, 118], [122, 140]], 16, 'go');
      for (let i = 0; i < 7; i++) g.hinh(C(14 + i * 19, 146, 9), 'soi');
      g.hinh(lua(70, 128, 96, 130 + Math.sin(t * 7) * 8, t, 0), 'lua'); g.hinh(lua(70, 128, 54, 78 + Math.sin(t * 11) * 6, t, 2), 'luaTrong'); } },
    'duoc': { kt: [40, 150], ve(g, t) { g.que([[20, 150], [20, 60]], 9, 'go'); g.hinh(lua(20, 62, 34, 56 + Math.sin(t * 9) * 5, t, 1), 'lua'); g.hinh(lua(20, 62, 16, 30, t, 3), 'luaTrong'); } },
    'tuong-da': { kt: [80, 300], ve(g, t, k) { const n = k.so_hang || 9, h = 300 / n; for (let i = 0; i < n; i++) { const o = i % 2 ? 0 : 8; g.hinh(R(4 + o, i * h + 2, 66, h - 4, 6), 'soi'); } } },
    'giuong-go': { kt: [260, 90], ve(g) { g.hinh(R(0, 20, 260, 26, 6), 'go'); g.que([[14, 46], [14, 90]], 12, 'go'); g.que([[246, 46], [246, 90]], 12, 'go'); g.que([[130, 46], [130, 90]], 10, 'go'); g.hinh('M6 22 Q60 -6 130 8 Q200 -6 254 22 Z', 'co'); } },
    'ke-hang': { kt: [260, 320], ve(g, t, k) { g.que([[10, 320], [10, 0]], 12, 'kim'); g.que([[250, 320], [250, 0]], 12, 'kim'); for (let i = 0; i < 4; i++) { g.hinh(R(0, 70 + i * 80, 260, 10), 'kim'); if (k.day !== false) for (let j = 0; j < 4; j++) g.hinh(R(22 + j * 58, 70 + i * 80 - 44, 44, 44, 6), (i + j) % 3 ? 'phu' : 'nhan'); } } },
    'tru-sac': { kt: [110, 280], ve(g, t, k) { g.hinh(R(10, 0, 90, 260, 18), 'khoi'); g.hinh(R(24, 26, 62, 70, 8), 'sang'); g.hinh(R(0, 256, 110, 24, 6), 'phu');
      g.que([[100, 150], [140, 170], [150, 240], [130, 280]], 8, 'nhan'); if (k.bat !== false) { const q = (t * .8) % 1; g.hinh(R(30, 90 - 56 * q, 50, 56 * q + 2), 'nhan'); } } },
    'quay-thu-ngan': { kt: [300, 150], ve(g) { g.hinh(R(0, 30, 300, 120, 8), 'khoi'); g.hinh(R(-10, 20, 320, 20, 6), 'phu'); g.hinh(R(200, -40, 70, 56, 6), 'sang'); g.que([[235, 16], [235, 20]], 8, 'kim'); } },
    'den-tran': { kt: [100, 200], ve(g, t, k) { g.que([[50, 0], [50, 120]], 4, 'kim'); g.hinh('M10 160 Q50 100 90 160 Z', 'khoi'); if (k.bat !== false) g.hinh(P([14, 160], [86, 160], [130, 200], [-30, 200]), 'quang'); } },
    'cua-cuon': { kt: [360, 300], ve(g, t, k) { const mo = Math.max(0, Math.min(1, k.mo ?? 0)); g.hinh(R(0, 0, 360, 30, 4), 'kim'); const h = 270 * (1 - mo); for (let y = 30; y < 30 + h; y += 18) g.hinh(R(6, y, 348, 14, 3), 'phu'); } },
    'pin-lon': { kt: [170, 320], ve(g, t, k) { const m = Math.max(0, Math.min(1, k.muc ?? .7)); g.hinh(R(55, 0, 60, 26, 8), 'kim'); g.hinh(R(0, 20, 170, 300, 26), 'khoi'); g.hinh(R(14, 34, 142, 272, 18), 'phu');
      const h = 264 * m; g.hinh(R(18, 302 - h, 134, h, 14), m < .25 ? 'loi' : 'nhan'); if (k.set) g.hinh('M96 110 L60 180 H90 L74 250 L120 160 H88 Z', 'sang'); } },
    'banh-xe': { kt: [200, 200], ve(g, t, k) { g.hinh(C(100, 100, 96) + C(100, 100, 70), 'khoi'); g.hinh(C(100, 100, 66), 'phu'); const a = t * (k.quay ?? 2); for (let i = 0; i < 6; i++) { const q = a + i * Math.PI / 3; g.que([[100, 100], [100 + Math.cos(q) * 64, 100 + Math.sin(q) * 64]], 8, 'kim'); } g.hinh(C(100, 100, 20), 'nhan'); } },
    'bua': { kt: [60, 220], ve(g) { g.que([[30, 220], [30, 50]], 16, 'go'); g.hinh(R(-14, 0, 88, 56, 8), 'kim'); g.hinh(R(-14, 0, 88, 14, 6), 'phu'); } },
    'dinh': { kt: [30, 90], ve(g, t, k) { const cong = k.cong || 0; g.hinh(R(0, 0, 30, 8, 3), 'kim'); g.que(cong ? [[15, 8], [15, 40], [15 + cong * 26, 60]] : [[15, 8], [15, 90]], 6, 'kim'); } },
    'tam-go': { kt: [500, 70], ve(g) { g.hinh(R(0, 0, 500, 34, 6), 'go'); g.que([[40, 34], [20, 70]], 10, 'phu'); g.que([[460, 34], [480, 70]], 10, 'phu'); } },
    'xe-dien-2': { kt: [300, 190], ve(g, t, k) { // xe máy điện kiểu tay ga, bánh quay khi k.chay
      const a = k.chay ? t * 8 : 0, banh = (cx) => { g.hinh(C(cx, 150, 38) + C(cx, 150, 24), 'lop'); g.hinh(C(cx, 150, 22), 'kim'); for (let i = 0; i < 5; i++) { const q = a + i * 1.256; g.que([[cx, 150], [cx + Math.cos(q) * 20, 150 + Math.sin(q) * 20]], 3, 'phu'); } };
      banh(62); banh(240);
      g.hinh('M40 120 Q60 70 120 76 L190 76 Q232 70 262 112 L270 138 L206 138 Q196 108 150 112 L120 140 L78 140 Q70 118 40 120 Z', 'khoi');
      g.hinh('M120 76 L150 30 L170 30 L150 76 Z', 'phu'); g.que([[150, 30], [176, 18]], 8, 'kim'); g.hinh(R(120, 62, 80, 16, 8), 'nhan'); g.hinh(C(270, 96, 8), 'sang'); } },
  });
  // Vai mới mà phong cách cũ chưa gán màu: lấy màu 'khoi' cho khỏi mất hình
  const goc = V.taoBut; const MOI = ['go', 'kim', 'lua', 'luaTrong', 'soi', 'co', 'loi', 'lop', 'kinh', 'kinhGong'];
  V.taoBut = function (ctx, mau, p, veDan) { const m2 = (vai) => { const r = mau(vai); if (r || !MOI.includes(vai)) return r; return vai === 'luaTrong' ? mau('sang') || mau('khoi') : mau('khoi'); }; return goc(ctx, m2, p, veDan); };
})();
