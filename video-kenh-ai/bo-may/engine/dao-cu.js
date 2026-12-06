// Kho đạo cụ + nhân vật có khung xương, vẽ qua "bút" g để mỗi phong cách tự quyết cách tô.
// g.hinh(d, vai)  : hình kín (chuỗi path SVG), vai = khoi | phu | net | sang | nhan | ao | da | quan | non | toc
// g.que(diem, rong, vai): đoạn thẳng dày (tay chân, cột)
// g.chu(chu, x, y, co, vai): chữ (bảng hiệu)
// Đạo cụ: khung riêng [rong, cao], gốc trên-trái; khi vẽ, đáy-giữa đặt tại điểm neo.
(function () {
  const C = (x, y, r) => `M${x + r} ${y} A${r} ${r} 0 1 1 ${x - r} ${y} A${r} ${r} 0 1 1 ${x + r} ${y} Z `;
  const R = (x, y, w, h, r = 0) => r ? `M${x + r} ${y} H${x + w - r} Q${x + w} ${y} ${x + w} ${y + r} V${y + h - r} Q${x + w} ${y + h} ${x + w - r} ${y + h} H${x + r} Q${x} ${y + h} ${x} ${y + h - r} V${y + r} Q${x} ${y} ${x + r} ${y} Z ` : `M${x} ${y} H${x + w} V${y + h} H${x} Z `;
  const P = (...p) => 'M' + p.map(q => q.join(' ')).join(' L') + ' Z ';
  const L = (...p) => 'M' + p.map(q => q.join(' ')).join(' L') + ' ';

  const DAO_CU = {
    'ban': { kt: [260, 120], ve(g) { g.hinh(R(0, 0, 260, 14, 4), 'khoi'); g.que([[20, 14], [20, 120]], 10, 'khoi'); g.que([[240, 14], [240, 120]], 10, 'khoi'); } },
    'ghe': { kt: [90, 150], ve(g) { g.hinh(R(0, 70, 90, 12, 3), 'khoi'); g.que([[8, 82], [8, 150]], 8, 'khoi'); g.que([[82, 82], [82, 150]], 8, 'khoi'); g.que([[8, 0], [8, 72]], 8, 'khoi'); } },
    'laptop': { kt: [150, 110], ve(g, t) { g.hinh(P([30, 100], [130, 0], [138, 4], [40, 104]), 'khoi'); g.hinh(P([34, 94], [128, 6], [132, 8], [38, 98]), 'sang'); g.hinh(R(0, 100, 150, 10, 3), 'khoi'); } },
    'cua-so': { kt: [200, 240], ve(g, t, k) { g.hinh(R(0, 0, 200, 240, 4) + R(14, 14, 80, 100) + R(106, 14, 80, 100) + R(14, 126, 80, 100) + R(106, 126, 80, 100), 'khoi'); if (k.trang) g.hinh('M150 50 A34 34 0 1 0 172 102 A26 26 0 1 1 150 50 Z', 'sang'); } },
    'cua': { kt: [150, 260], ve(g, t, k) { g.hinh(R(0, 0, 150, 260, 6), 'khoi'); g.hinh(R(14, 14, 122, 246, 4), k.sang ? 'sang' : 'kinh'); g.hinh(C(116, 140, 7), 'khoi'); } },
    'vali': { kt: [120, 130], ve(g) { g.hinh(R(0, 30, 120, 100, 12), 'khoi'); g.hinh(R(38, 0, 44, 36, 8) + R(48, 10, 24, 26), 'khoi'); g.que([[30, 40], [30, 120]], 5, 'net'); g.que([[90, 40], [90, 120]], 5, 'net'); } },
    'cau-thang': { kt: [420, 300], ve(g, t, k) { g.hinh(P([0, 300], [0, 220], [140, 220], [140, 140], [280, 140], [280, 60], [420, 60], [420, 300]), 'khoi'); (k.nhan || []).forEach((n, i) => g.chu(n, 70 + i * 140, 250 - i * 80, 30, 'nhan')); } },
    'xe-dap': { kt: [240, 150], ve(g) {
      g.hinh(C(52, 104, 46) + C(52, 104, 38), 'khoi'); g.hinh(C(188, 104, 46) + C(188, 104, 38), 'khoi');
      g.que([[52, 104], [100, 50], [170, 50], [188, 104]], 9, 'khoi'); g.que([[100, 50], [120, 104], [170, 50]], 9, 'khoi'); g.que([[52, 104], [120, 104]], 9, 'khoi');
      g.que([[90, 36], [110, 36]], 12, 'khoi'); g.que([[100, 36], [100, 50]], 7, 'khoi'); g.que([[170, 50], [178, 22], [196, 18]], 8, 'khoi'); } },
    'xe-dien': { kt: [280, 190], ve(g, t, k) {
      g.hinh(C(54, 150, 38) + C(54, 150, 22), 'khoi'); g.hinh(C(226, 150, 38) + C(226, 150, 22), 'khoi');
      g.hinh('M40 130 C40 100 70 90 100 90 L170 90 L182 40 L196 40 L206 96 C236 104 262 120 262 150 L200 150 C196 128 182 120 160 120 L110 120 C96 120 86 130 84 150 L40 150 Z', 'khoi');
      g.hinh(R(80, 66, 90, 26, 12), k.mau ? 'nhan' : 'phu'); g.que([[186, 40], [176, 10], [200, 6]], 8, 'khoi'); g.hinh(C(214, 34, 9), 'sang');
      g.hinh(P([128, 98], [138, 98], [132, 108], [142, 108], [124, 122], [130, 110], [120, 110]), 'nhan'); } },
    'cua-hang': { kt: [420, 380], ve(g, t, k) {
      g.hinh(R(20, 120, 380, 260), 'khoi');
      g.hinh(R(0, 40, 420, 74, 8), 'bang'); g.chu(k.chu || 'CỬA HÀNG', 210, 78, k.coChu || 36, 'bien');
      for (let i = 0; i < 7; i++) g.hinh(P([i * 60, 114], [i * 60 + 60, 114], [i * 60 + 54, 150], [i * 60 + 6, 150]), i % 2 ? 'nhan' : 'phu');
      g.hinh(R(46, 180, 150, 120, 4), k.sang ? 'sang' : 'kinh'); g.hinh(R(236, 180, 130, 200, 4), k.sang ? 'sang' : 'kinh'); } },
    'nha-pho': { kt: [900, 520], ve(g, t, k) { const ds = [[0, 220, 170], [176, 120, 150], [332, 260, 190], [528, 160, 160], [694, 240, 206]];
      ds.forEach(([x, y, w], i) => { g.hinh(R(x, y, w, 520 - y), 'phu'); for (let yy = y + 30; yy < 470; yy += 70) for (let c = 0; c < 2; c++) g.hinh(R(x + 22 + c * (w / 2), yy, w / 2 - 40, 38), (i + c + Math.floor(yy / 70)) % 3 === 0 && k.dem ? 'sang' : 'net'); }); } },
    'thanh-pho': { kt: [1000, 600], ve(g, t, k) { let x = 0, i = 0; while (x < 1000) { const w = 70 + (i * 37) % 80, h = 200 + (i * 91) % 380; g.hinh(R(x, 600 - h, w, h), 'phu'); for (let yy = 600 - h + 20; yy < 580; yy += 34) for (let c = 10; c < w - 14; c += 22) if ((i * 7 + yy + c) % 5 < 2) g.hinh(R(x + c, yy, 10, 16), k.dem ? 'sang' : 'net'); x += w + 6; i++; } } },
    'cay-tre': { kt: [200, 900], ve(g, t) { const lac = Math.sin(t * 1.3) * 6; for (let i = 0; i < 6; i++) g.hinh(R(92 + lac * i / 6, 900 - (i + 1) * 150, 16, 144), 'khoi');
      for (let i = 1; i < 6; i++) { const y = 900 - i * 150 - 10, d = i % 2 ? 1 : -1; for (let k = 0; k < 3; k++) { const a = d * (.5 + k * .4), x = 100 + lac * i / 6; g.hinh(`M${x} ${y} Q${x + d * 50} ${y - 30 + k * 20} ${x + d * 110} ${y - 10 + k * 28} Q${x + d * 50} ${y + 8 + k * 6} ${x} ${y} Z`, 'khoi'); } } } },
    'cay': { kt: [200, 300], ve(g) { g.hinh(R(90, 170, 20, 130), 'khoi'); g.hinh(C(100, 110, 80) + C(50, 150, 50) + C(150, 150, 50), 'khoi'); } },
    'den-duong': { kt: [120, 420], ve(g, t, k) { g.que([[30, 420], [30, 30], [80, 30]], 10, 'khoi'); g.hinh(P([60, 30], [110, 30], [100, 56], [70, 56]), 'khoi'); if (k.bat !== false) g.hinh(P([70, 56], [100, 56], [130, 300], [40, 300]), 'quang'); } },
    'may-bay': { kt: [220, 80], ve(g) { g.hinh('M0 40 Q10 28 40 28 L170 28 Q210 30 220 40 Q210 50 170 52 L40 52 Q10 52 0 40 Z', 'khoi'); g.hinh(P([90, 28], [140, -10], [156, -10], [130, 28]), 'khoi'); g.hinh(P([90, 52], [140, 90], [156, 90], [130, 52]), 'khoi'); g.hinh(P([0, 40], [12, 6], [30, 6], [34, 28]), 'nhan'); } },
    'chim': { kt: [120, 40], ve(g, t) { for (let i = 0; i < 3; i++) { const x = i * 40, y = (i % 2) * 14, v = Math.sin(t * 8 + i) * 8; g.hinh(`M${x} ${y + 10} Q${x + 10} ${y + v} ${x + 20} ${y + 10} Q${x + 30} ${y + v} ${x + 40} ${y + 10} Q${x + 30} ${y + 4 + v / 2} ${x + 20} ${y + 14} Q${x + 10} ${y + 4 + v / 2} ${x} ${y + 10} Z`, 'khoi'); } } },
    'o': { kt: [160, 200], ve(g) { g.hinh('M0 70 Q80 -20 160 70 Q140 58 120 70 Q100 58 80 70 Q60 58 40 70 Q20 58 0 70 Z', 'khoi'); g.que([[80, 70], [80, 190], [96, 196]], 6, 'khoi'); } },
    'bang-hieu': { kt: [300, 240], ve(g, t, k) { g.que([[40, 240], [40, 90]], 10, 'khoi'); g.que([[260, 240], [260, 90]], 10, 'khoi'); g.hinh(R(0, 0, 300, 110, 10), 'bang'); g.chu(k.chu || '', 150, 56, k.coChu || 40, 'bien'); } },
    'chia-khoa': { kt: [120, 60], ve(g) { g.hinh(C(30, 30, 28) + C(30, 30, 12), 'nhan'); g.hinh(P([56, 24], [120, 24], [120, 40], [110, 40], [110, 50], [100, 50], [100, 40], [56, 40]), 'nhan'); } },
    'trang': { kt: [140, 140], ve(g) { g.hinh('M84 6 A64 64 0 1 0 134 96 A52 52 0 1 1 84 6 Z', 'sang'); } },
    'mat-troi': { kt: [200, 200], ve(g) { g.hinh(C(100, 100, 70), 'sang'); } },
    'ban-do-giay': { kt: [600, 900], ve(g) { g.hinh(R(0, 0, 600, 900, 10), 'phu'); } },
  };

  // ---------- nhân vật ----------
  // tu_the: dung | di | ngoi | go-may | chi | trao | leo | vay | lai-xe | buon
  // k: { non, balo, huong (1 phải, -1 trái), dau (bán kính đầu), pha (nhịp đi) }
  const TU_THE = {
    dung: () => ({ c: [.05, 0, -.05, 0], t: [.18, .12, -.18, -.12] }),
    buon: () => ({ c: [.03, 0, -.03, 0], t: [.08, .05, -.08, -.05], cui: .35 }),
    di: (f) => { const s = Math.sin(f); return { c: [.42 * s, -Math.max(0, s) * .7, -.42 * s, -Math.max(0, -s) * .7], t: [-.4 * s, .25, .4 * s, .25], nay: Math.abs(Math.cos(f)) * 4 }; },
    ngoi: () => ({ c: [1.5, -1.5, 1.45, -1.45], t: [.5, .6, .4, .5], ngoi: true }),
    'go-may': (f) => ({ c: [1.5, -1.5, 1.45, -1.45], t: [1.25 + Math.sin(f * 3) * .06, .2, 1.15 + Math.cos(f * 3) * .06, .25], ngoi: true }),
    'lai-xe': () => ({ c: [1.1, -.6, 1.0, -.5], t: [1.2, .2, 1.1, .2], ngoi: true }),
    chi: () => ({ c: [.05, 0, -.05, 0], t: [-.15, -.1, 2.3, 0] }),
    trao: () => ({ c: [.05, 0, -.05, 0], t: [-.1, -.1, 1.45, .1] }),
    leo: (f) => { const s = Math.sin(f); return { c: [.9 + .2 * s, -1.2, -.1 - .1 * s, .1], t: [-.6, .3, .9, .2], nay: Math.max(0, s) * 6 }; },
    vay: (f) => ({ c: [.05, 0, -.05, 0], t: [.1, .1, 2.7 + Math.sin(f * 2) * .25, .3] }),
  };
  function chi(goc, dai, x, y) { return [x + Math.sin(goc) * dai, y + Math.cos(goc) * dai]; }
  function nhanVat(g, tu, t, k = {}) {
    const f = (k.pha || 0) + t * 7, tt = (TU_THE[tu] || TU_THE.dung)(f), cui = tt.cui || 0;
    const hong = [0, -84 - (tt.nay || 0)], vai = [Math.sin(cui) * 30, hong[1] - 62 * Math.cos(cui) * .99];
    const dau = k.dau || 21, cDau = [vai[0] + Math.sin(cui) * 24, vai[1] - dau - 4];
    // chân (sau rồi trước)
    const chan = (a, b) => { const g1 = chi(a, 42, hong[0], hong[1]), g2 = chi(a + b, 40, g1[0], g1[1]); g.que([hong, g1, g2], 15, 'quan'); g.que([g2, [g2[0] + 13, g2[1]]], 12, 'quan'); };
    const tay = (a, b) => { const g1 = chi(a, 32, vai[0], vai[1] + 6), g2 = chi(a + b, 30, g1[0], g1[1]); g.que([[vai[0], vai[1] + 6], g1, g2], 12, 'tay'); };
    chan(tt.c[2], tt.c[3]); tay(tt.t[2], tt.t[3]);
    if (k.balo) g.hinh(R(vai[0] - 34, vai[1] + 4, 22, 46, 7), 'nhan');
    g.hinh(`M${vai[0] - 20} ${vai[1] + 8} Q${vai[0] - 20} ${vai[1] - 2} ${vai[0] - 8} ${vai[1] - 2} L${vai[0] + 8} ${vai[1] - 2} Q${vai[0] + 20} ${vai[1] - 2} ${vai[0] + 20} ${vai[1] + 8} L${hong[0] + 17} ${hong[1] + 8} L${hong[0] - 17} ${hong[1] + 8} Z`, 'ao');
    chan(tt.c[0], tt.c[1]); tay(tt.t[0], tt.t[1]);
    g.hinh(C(cDau[0], cDau[1], dau), 'da');
    if (k.toc) g.hinh(`M${cDau[0] - dau} ${cDau[1]} A${dau} ${dau} 0 0 1 ${cDau[0] + dau} ${cDau[1]} Q${cDau[0]} ${cDau[1] - dau * .4} ${cDau[0] - dau} ${cDau[1]} Z`, 'toc');
    if (k.mat) { const ex = dau * .36, ey = cDau[1] - dau * .08, buon = tu === 'buon'; g.hinh(C(cDau[0] - ex, ey, dau * .11) + C(cDau[0] + ex, ey, dau * .11), 'mat');
      g.que(buon ? [[cDau[0] - dau * .3, cDau[1] + dau * .5], [cDau[0], cDau[1] + dau * .36], [cDau[0] + dau * .3, cDau[1] + dau * .5]] : [[cDau[0] - dau * .32, cDau[1] + dau * .34], [cDau[0], cDau[1] + dau * .52], [cDau[0] + dau * .32, cDau[1] + dau * .34]], dau * .09, 'mat'); }
    if (k.kinh) { const r = dau * .32, yk = cDau[1] - dau * .05; g.hinh(C(cDau[0] - dau * .38, yk, r) + C(cDau[0] + dau * .38, yk, r), 'kinh'); g.que([[cDau[0] - dau * .06, yk], [cDau[0] + dau * .06, yk]], 2.5, 'kinhGong'); }
    if (k.non) g.hinh(P([cDau[0] - dau * 2, cDau[1] - dau * .35], [cDau[0], cDau[1] - dau * 1.9], [cDau[0] + dau * 2, cDau[1] - dau * .35]), 'non');
    return { dau: cDau, tay: chi(tt.t[2], 60, vai[0], vai[1]), ngoi: !!tt.ngoi };
  }

  window.VVC.DAO_CU = DAO_CU; window.VVC.nhanVat = nhanVat; window.VVC.TU_THE = TU_THE;
})();
