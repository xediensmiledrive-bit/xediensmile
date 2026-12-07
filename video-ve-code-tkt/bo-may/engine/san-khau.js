// Bản 2.0: SÂN KHẤU THEO CHƯƠNG + KHUNG KHÓA + CHÚ THÍCH TAY + CHUYỂN ĐỘNG PHỤ.
// Dùng chung cho mọi phong cách. Kịch bản cũ (chỉ có canh[].dung) chạy y nguyên.
//
// kb.san_khau = [{ tu: 0, den: 1, dung: [...], kf_quay: [[canh, giay, {zoom, tam:[x,y]}], ...] }]
//  - Phần tử trong một sân khấu GIỮ NGUYÊN từ cảnh `tu` tới hết cảnh `den`, không mờ/xóa giữa chừng.
//  - Thời điểm: `canh` (thứ tự cảnh tính từ `tu`, mặc định 0) + `vao` (giây tính từ đầu cảnh đó).
//  - `ra: [canh, giay]` cho phần tử biến mất sớm.
//  - `kf: [[canh, giay, {x, y, tu_the, huong, co}], ...]`: khung khóa. Người đang di chuyển tự đổi tư thế "di"
//    và quay mặt theo hướng đi (trừ khi khung khóa ghi tu_the/huong).
//  - `vet: true` (đi kèm kf): để lại vệt chấm phía sau (máy bay, đường đi).
//  - `ve`: chú thích tay: mui-ten | duong | khoanh | gach | tich | chu-tay | lich | bong-nghi | khoi | tia-sang
(function () {
  const V = window.VVC, { W, H, kep, lerp, de, doan } = V;

  function chuanBi(kb) {
    (kb.san_khau || []).forEach(s => { s.den = Math.min(s.den ?? s.tu, kb.canh.length - 1); s.bd = kb.canh[s.tu].bd; });
  }
  function sanCua(kb, i) { return (kb.san_khau || []).find(s => i >= s.tu && i <= s.den) || null; }
  // giây (tính từ đầu sân khấu) của mốc [canh, giay]
  function moc(kb, s, canh, giay) { const c = kb.canh[Math.min(s.tu + (canh || 0), kb.canh.length - 1)]; return c.bd - s.bd + (giay || 0); }

  function viTri(kb, s, e, tS) {
    const them = {}; let xoay = e.xoay ?? 0, x = e.x ?? .5, y = e.y ?? .7, tu = null, huong = e.huong, co = e.co, dangDi = false;
    if (e.kf && e.kf.length) {
      const k = e.kf.map(([c, g, o]) => ({ t: moc(kb, s, c, g), ...o }));
      let a = k[0], b = k[0];
      for (let i = 0; i < k.length; i++) { if (tS >= k[i].t) { a = k[i]; b = k[i + 1] || k[i]; } }
      if (tS < k[0].t) { a = b = k[0]; }
      const q = b === a ? 1 : kep((tS - a.t) / Math.max(.01, b.t - a.t)), qe = e.deu ? q : de.vaoRa(q);
      const ax = a.x ?? x, ay = a.y ?? y, bx = b.x ?? ax, by = b.y ?? ay;
      x = lerp(ax, bx, qe); y = lerp(ay, by, qe); xoay = lerp(a.xoay ?? e.xoay ?? 0, b.xoay ?? a.xoay ?? e.xoay ?? 0, qe);
      for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) { if (['t', 'x', 'y', 'co', 'xoay', 'huong'].includes(key)) continue; const va = a[key] ?? b[key], vb = b[key] ?? a[key]; if (typeof va === 'number') them[key] = lerp(va, vb, qe); else if (va != null) them[key] = q >= 1 ? vb : va; } co = lerp(a.co ?? co ?? 1, b.co ?? a.co ?? co ?? 1, qe);
      dangDi = b !== a && q > 0 && q < 1 && (Math.abs(bx - ax) + Math.abs(by - ay)) > .005;
      tu = dangDi ? (a.tu_the_di || 'di') : (q >= 1 ? b.tu_the : a.tu_the) || null;
      if (dangDi && a.huong == null) huong = bx < ax ? -1 : 1; else huong = (q >= 1 ? b.huong : a.huong) ?? huong;
    }
    return { x, y, tu, huong, co, dangDi, xoay, them };
  }

  // ---------- chú thích tay ----------
  function doDai(d) { let L = 0; for (let i = 1; i < d.length; i++) L += Math.hypot(d[i][0] - d[i - 1][0], d[i][1] - d[i - 1][1]); return L; }
  function catDuong(d, p) { // trả phần đầu đường gấp khúc theo tỉ lệ p, kèm điểm ngòi bút
    const L = doDai(d) * kep(p); let di = 0; const ra = [d[0]];
    for (let i = 1; i < d.length; i++) { const l = Math.hypot(d[i][0] - d[i - 1][0], d[i][1] - d[i - 1][1]);
      if (di + l >= L) { const f = l ? (L - di) / l : 0; ra.push([lerp(d[i - 1][0], d[i][0], f), lerp(d[i - 1][1], d[i][1], f)]); return ra; }
      di += l; ra.push(d[i]); }
    return ra;
  }
  function run(d, s, seed) { // nét tay hơi rung cho tự nhiên
    const r = V.ngauNhien(seed); return d.map(([x, y], i) => i && i < d.length - 1 ? [x + (r() - .5) * s, y + (r() - .5) * s] : [x, y]);
  }
  function lamMin(d, n = 6) { // làm cong đường gấp khúc (Chaikin)
    let a = d; for (let k = 0; k < n && a.length < 400; k++) { const b = [a[0]]; for (let i = 0; i < a.length - 1; i++) { const [x0, y0] = a[i], [x1, y1] = a[i + 1]; b.push([x0 * .75 + x1 * .25, y0 * .75 + y1 * .25], [x0 * .25 + x1 * .75, y0 * .25 + y1 * .75]); } b.push(a[a.length - 1]); a = b; } return a;
  }
  function veDuong(ctx, d, rong, mau, net) { if (d.length < 2) return; ctx.save(); ctx.strokeStyle = mau; ctx.lineWidth = rong; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (net) ctx.setLineDash(net); ctx.beginPath(); d.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.restore(); }
  function dauMuiTen(ctx, d, rong, mau) { const n = d.length; if (n < 2) return; const [x1, y1] = d[n - 1]; let k = n - 2; while (k > 0 && Math.hypot(x1 - d[k][0], y1 - d[k][1]) < 12) k--; const [x0, y0] = d[k]; const g = Math.atan2(y1 - y0, x1 - x0), s = rong * 4.2;
    ctx.save(); ctx.strokeStyle = mau; ctx.lineWidth = rong; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x1 - Math.cos(g - .5) * s, y1 - Math.sin(g - .5) * s); ctx.lineTo(x1, y1); ctx.lineTo(x1 - Math.cos(g + .5) * s, y1 - Math.sin(g + .5) * s); ctx.stroke(); ctx.restore(); }

  // M: bảng màu chú thích của phong cách { but, phu, chu (font chữ tay), nen (giấy thẻ), vien }
  function veChuThich(ctx, e, v, st, M, ax, j) {
    if (v <= 0) return; const t = st.t, mau = e.mau || (e.vai === 'phu' ? M.phu : M.but), rong = (e.rong || 7) * (M.he || 1), seed = (j + 3) * 17;
    const P = (d) => d.map(([x, y]) => ax(x, y));
    let ngoi = null;
    const loai = e.ve;
    if (loai === 'mui-ten' || loai === 'duong') {
      let d = P(e.diem); if (e.cong !== false) d = lamMin(run(d, 0, seed), 5);
      const c = catDuong(d, v); veDuong(ctx, c, rong, mau, loai === 'duong' || e.net ? [rong * 2.4, rong * 2] : null);
      if (loai === 'mui-ten' && v > .9) dauMuiTen(ctx, d, rong, mau); ngoi = c[c.length - 1];
    } else if (loai === 'khoanh') {
      const [cx, cy] = ax(e.x, e.y), rx = e.w * W / 2, ry = (e.h || e.w * .6) * H / 2, d = [], r = V.ngauNhien(seed);
      for (let i = 0; i <= 48; i++) { const g = -2.2 + i / 48 * Math.PI * 2.15, k = 1 + (r() - .5) * .05 + i / 48 * .06; d.push([cx + Math.cos(g) * rx * k, cy + Math.sin(g) * ry * k]); }
      const c = catDuong(d, v); veDuong(ctx, c, rong, mau); ngoi = c[c.length - 1];
    } else if (loai === 'gach') {
      const [cx, cy] = ax(e.x, e.y), s = (e.co || .06) * W, a = [[cx - s, cy - s], [cx + s, cy + s]], b = [[cx + s, cy - s], [cx - s, cy + s]];
      const c1 = catDuong(a, v * 2), c2 = catDuong(b, v * 2 - 1); veDuong(ctx, c1, rong * 1.3, mau); if (v > .5) veDuong(ctx, c2, rong * 1.3, mau); ngoi = (v > .5 ? c2 : c1).slice(-1)[0];
    } else if (loai === 'tich') {
      const [cx, cy] = ax(e.x, e.y), s = (e.co || .05) * W, d = [[cx - s, cy], [cx - s * .3, cy + s * .7], [cx + s * 1.1, cy - s * .9]];
      const c = catDuong(d, v); veDuong(ctx, c, rong * 1.3, mau); ngoi = c[c.length - 1];
    } else if (loai === 'chu-tay') {
      const [x, y] = ax(e.x, e.y), co = (e.co_chu || 46) * (M.heChu || 1);
      V.vietChu(ctx, V.catChu(e.chu, v * 1.15), x, y, { font: (M.chu || '{}px "Patrick Hand"').replace('{}', co), mau, canh: e.canh || 'center', xoay: e.xoay });
      if (e.gach_duoi && v > .85) { ctx.save(); ctx.font = (M.chu || '{}px "Patrick Hand"').replace('{}', co); const w = ctx.measureText(e.chu).width; ctx.restore(); const x0 = e.canh === 'left' ? x : x - w / 2; veDuong(ctx, catDuong([[x0, y + co * .62], [x0 + w, y + co * .55]], doan(v, .85, 1)), rong * .7, mau); }
      ngoi = [x + (e.canh === 'left' ? 1 : .5) * 0, y]; ngoi = [ax(e.x, e.y)[0] - 80 + 160 * kep(v * 1.15), y];
    } else if (loai === 'lich') {
      const [x, y] = ax(e.x, e.y), s = (e.co || 1) * 190 * (M.he || 1), k = de.nay(v);
      ctx.save(); ctx.translate(x, y); ctx.rotate(e.xoay ?? -.05); ctx.scale(k, k);
      ctx.fillStyle = 'rgba(0,0,0,.18)'; V.boTron(ctx, -s / 2 + 8, -s / 2 + 10, s, s * 1.1, 18); ctx.fill();
      ctx.fillStyle = M.nen || '#fffaf0'; V.boTron(ctx, -s / 2, -s / 2, s, s * 1.1, 18); ctx.fill(); if (M.vien) { ctx.strokeStyle = M.vien; ctx.lineWidth = 4; ctx.stroke(); }
      ctx.fillStyle = e.mau || M.but; V.boTron(ctx, -s / 2, -s / 2, s, s * .3, [18, 18, 0, 0]); ctx.fill();
      for (const dx of [-.25, .25]) { ctx.fillStyle = M.vien || '#333'; ctx.fillRect(dx * s - 5, -s / 2 - 16, 10, 34); }
      V.vietChu(ctx, e.thang || '', 0, -s * .35, { font: `800 ${Math.round(s * .14)}px "Be Vietnam Pro"`, mau: '#fff' });
      V.vietChu(ctx, String(e.so ?? ''), 0, s * .18, { font: `800 ${Math.round(s * .46)}px "Be Vietnam Pro"`, mau: M.vien || '#2a2a2a' });
      ctx.restore();
    } else if (loai === 'bong-nghi') {
      const [x, y] = ax(e.x, e.y), [tx, ty] = e.tu ? ax(e.tu[0], e.tu[1]) : [x - 120, y + 200], s = (e.co || 1) * 150 * (M.he || 1);
      const k = de.nay(v), r = V.ngauNhien(seed);
      ctx.save(); ctx.globalAlpha *= kep(v * 2);
      [[.25, .1], [.5, .16], [.75, .24]].forEach(([f, rr], i) => { if (v > i * .12) { ctx.fillStyle = M.nen || '#fff'; ctx.beginPath(); ctx.arc(lerp(tx, x, f), lerp(ty, y, f) + s * .4 * f, s * rr * k, 0, 7); ctx.fill(); if (M.vien) { ctx.strokeStyle = M.vien; ctx.lineWidth = 3; ctx.stroke(); } } });
      ctx.translate(x, y + Math.sin(t * 2) * 6); ctx.scale(k, k);
      const pa = new Path2D(); for (let i = 0; i < 9; i++) { const g = i / 9 * Math.PI * 2; pa.moveTo(Math.cos(g) * s * 1.05 + s * .42, Math.sin(g) * s * .62); pa.arc(Math.cos(g) * s * 1.05, Math.sin(g) * s * .62, s * (.42 + r() * .08), 0, 7); }
      pa.moveTo(s * 1.1, 0); pa.ellipse(0, 0, s * 1.1, s * .7, 0, 0, 7);
      ctx.fillStyle = M.nen || '#fff'; ctx.shadowColor = 'rgba(0,0,0,.18)'; ctx.shadowOffsetY = 8; ctx.shadowBlur = 12; ctx.fill(pa, 'nonzero'); ctx.shadowColor = 'rgba(0,0,0,0)';
      if (M.vien) { ctx.strokeStyle = M.vien; ctx.lineWidth = 3; ctx.stroke(pa); ctx.fillStyle = M.nen || '#fff'; ctx.beginPath(); ctx.ellipse(0, 0, s * 1.1 - 3, s * .7 - 3, 0, 0, 7); ctx.fill(); }
      if (e.hinh) V.veHinh(ctx, e.hinh, 0, 0, s * 1.05, { to: e.mau || M.but, net: M.nen || '#fff', chuMau: M.nen || '#fff', font: '800 28px "Be Vietnam Pro"' });
      if (e.chu) V.vietChu(ctx, e.chu, 0, 0, { font: (M.chu || '{}px "Patrick Hand"').replace('{}', Math.round(s * .3)), mau: M.vien || '#2a2a2a', vua: s * 1.8 });
      ctx.restore();
    } else if (loai === 'khoi') { // khói bốc lên từ ống khói/xe
      const [x, y] = ax(e.x, e.y), s = (e.co || 1) * 26 * (M.he || 1);
      ctx.save(); ctx.globalAlpha *= kep(v * 2);
      for (let i = 0; i < 6; i++) { const f = (t * .45 + i / 6) % 1; ctx.globalAlpha = kep(v * 2) * (1 - f) * .75; ctx.fillStyle = e.mau || M.khoi || 'rgba(240,240,240,1)'; ctx.beginPath(); ctx.arc(x + Math.sin(f * 5 + i) * 18 + f * 40, y - f * 220, s * (.6 + f * 1.6), 0, 7); ctx.fill(); }
      ctx.restore();
    } else if (loai === 'tia-sang') { // tia lóe quanh một điểm (ý tưởng, điểm nhấn)
      const [x, y] = ax(e.x, e.y), s = (e.co || 1) * 90 * (M.he || 1), k = de.nay(v), n = e.so_tia || 8;
      ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 1.5) * .06);
      for (let i = 0; i < n; i++) { const g = i / n * Math.PI * 2 - Math.PI / 2, nh = 1 + .12 * Math.sin(t * 6 + i); veDuong(ctx, [[Math.cos(g) * s * .7 * k, Math.sin(g) * s * .7 * k], [Math.cos(g) * s * (.7 + .45 * k) * nh, Math.sin(g) * s * (.7 + .45 * k) * nh]], rong * .8, mau); }
      ctx.restore();
    }
    if (ngoi && v < 1) st.tay = { x: ngoi[0], y: ngoi[1] };
  }

  // Vệt chấm sau vật bay theo khung khóa
  function veVet(ctx, kb, s, e, tS, M, ax) {
    const t0 = moc(kb, s, e.kf[0][0], e.kf[0][1]); if (tS <= t0) return; const d = [];
    for (let tt = t0; tt <= tS; tt += .06) { const p = viTri(kb, s, e, tt); d.push(ax(p.x, p.y)); }
    ctx.save(); ctx.fillStyle = e.mau_vet || M.phu || M.but; d.forEach(([x, y], i) => { if (i % 2 || i > d.length - 3) return; ctx.globalAlpha = .35 + .5 * i / d.length; ctx.beginPath(); ctx.arc(x, y + (e.vet_y || 30), 5 * (M.he || 1), 0, 7); ctx.fill(); }); ctx.restore();
  }

  // Vẽ toàn bộ phần tử của sân khấu đang chạy. Trả true nếu có sân khấu.
  function veSan(ctx, S, st) {
    const kb = st.kb, s = sanCua(kb, st.i); if (!s) return false;
    const tS = st.t - s.bd, M = S.mauChuThich || { but: '#e5484d', phu: '#3b6fd8', nen: '#fffaf0', vien: '#2a2a2a' };
    const ax = S.anhXa || ((x, y) => [x * W, y * H]);
    (s.dung || []).forEach((e, j) => {
      const m = moc(kb, s, e.canh, e.vao ?? (.1 + j * .15)); let v = e.co_san ? 1 : doan(tS, m, m + (e.lau || (e.ve ? .9 : S.thoiGianVao || .55)));
      if (v <= 0) return;
      let an = 1; if (e.ra) { const mr = moc(kb, s, e.ra[0], e.ra[1]); an = 1 - doan(tS, mr, mr + .4); if (an <= 0) return; }
      ctx.save(); ctx.globalAlpha *= an;
      if (e.ve) V.SanKhau.veChuThich(ctx, e, v, st, M, ax, j);
      else {
        const p = viTri(kb, s, e, tS); if (e.vet && e.kf) veVet(ctx, kb, s, e, tS, M, ax);
        const e2 = { ...e, ...p.them, co: p.co ?? e.co, xoay: p.xoay }; if (p.huong != null) e2.huong = p.huong;
        if (e.nguoi && p.tu) e2.nguoi = p.tu; if (p.dangDi) e2.pha = st.t * 9;
        if (e.nhay) { const q = Math.sin(st.t * (e.nhay_toc || 3) + j) * e.nhay; p.y -= Math.abs(q) * .004; }
        S.dung(ctx, e2, p.x * W, p.y * H, v, st, 40 + j);
      }
      ctx.restore();
    });
    return true;
  }

  // Máy quay liền mạch trong sân khấu: kf_quay [[canh, giay, {zoom, tam:[x,y]}]]
  function quaySan(kb, i, t) {
    const s = sanCua(kb, i); if (!s || !s.kf_quay) return null; const tS = t - s.bd;
    const k = s.kf_quay.map(([c, g, o]) => ({ t: moc(kb, s, c, g), zoom: o.zoom ?? 1, tam: o.tam || [.5, .55] }));
    let a = k[0], b = k[0]; for (let n = 0; n < k.length; n++) if (tS >= k[n].t) { a = k[n]; b = k[n + 1] || k[n]; }
    const q = b === a ? 1 : de.vaoRa(kep((tS - a.t) / Math.max(.01, b.t - a.t)));
    return { zoom: lerp(a.zoom, b.zoom, q), tam: [lerp(a.tam[0], b.tam[0], q), lerp(a.tam[1], b.tam[1], q)] };
  }

  Object.assign(V, { SanKhau: { chuanBi, sanCua, veSan, quaySan, veChuThich, viTri } });
})();
