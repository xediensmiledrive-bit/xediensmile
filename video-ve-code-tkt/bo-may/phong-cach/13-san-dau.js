// 13 Sàn đấu: hai nhân vật đấu từng hiệp trên sân khấu tối, đèn rọi xanh/đỏ, bảng tỷ số trên cùng,
// thẻ so sánh "ỔN / SAI LỆCH", khán giả bóng đen. Dựng theo reel anh gửi 07/12 (Hùng - Quang).
// Hợp kể chuyện so sánh 2 cách làm: chủ doanh nghiệp A vs B, cách cũ vs cách mới.
// kb.doi = { xanh: 'HÙNG', do: 'QUANG' }; mỗi cảnh: ty_so [a, b], hiep '1/3', den 'xanh'|'do'|'ca-hai'|'tat',
// bang [{ ten, trang: 'on'|'loi', ghi }], phần tử dung có doi: 'xanh'|'do' để mặc áo theo phe.
(function () {
  const V = window.VVC, { W, H, de, doan, kep, lerp } = V;
  const XANH = '#2f6df6', DO = '#ef4444', VANG = '#ffcf3f', NEN = '#0b1330', SAN = 1100;
  const MAU_NV = (doi) => (vai) => ({ da: { to: '#ffd7b0' }, tay: { que: '#ffd7b0' }, toc: { to: '#2a1a12' }, ao: { to: doi === 'do' ? DO : doi === 'xanh' ? XANH : '#f59e0b' },
    quan: { to: '#1f2937' }, non: { to: VANG }, mat: { to: '#1f1f1f', que: '#1f1f1f' }, kinh: { vien: '#111', doVien: 3 }, kinhGong: { que: '#111' } })[vai] || { to: '#e5e7eb' };
  const MAU_VAT = (vai) => ({ khoi: { to: '#f3f4f6' }, phu: { to: '#cbd5e1' }, nhan: { to: VANG }, sang: { to: '#fff7cc' }, bang: { to: '#1e3a8a' }, bien: { to: '#fff' }, kinh: { to: '#93c5fd' },
    quang: { to: 'rgba(255,255,255,.12)' }, go: { to: '#a16207' }, kim: { to: '#9ca3af' }, lop: { to: '#111827' }, loi: { to: DO } })[vai] || { to: '#e5e7eb' };
  const truoc = (st, k, macDinh) => { for (let i = st.i; i >= 0; i--) { const v = st.kb.canh[i][k]; if (v != null) return v; } return macDinh; };

  function denRoi(ctx, x, mau, a) { if (a <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createLinearGradient(0, 0, 0, SAN + 60); g.addColorStop(0, mau + 'aa'); g.addColorStop(1, mau + '10'); ctx.globalAlpha = a; ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(x - 40, -20); ctx.lineTo(x + 40, -20); ctx.lineTo(x + 230, SAN + 40); ctx.lineTo(x - 230, SAN + 40); ctx.closePath(); ctx.fill();
    const r = ctx.createRadialGradient(x, SAN + 10, 10, x, SAN + 10, 260); r.addColorStop(0, mau + '88'); r.addColorStop(1, mau + '00'); ctx.fillStyle = r; ctx.beginPath(); ctx.ellipse(x, SAN + 10, 260, 60, 0, 0, 7); ctx.fill(); ctx.restore(); }
  function the(ctx, x, y, w, h, nen, vien, r = 16) { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 10; ctx.fillStyle = nen; V.boTron(ctx, x, y, w, h, r); ctx.fill(); ctx.restore(); if (vien) { ctx.strokeStyle = vien; ctx.lineWidth = 4; V.boTron(ctx, x, y, w, h, r); ctx.stroke(); } }

  window.PC['13-san-dau'] = {
    ten: 'Sàn đấu', thoiGianVao: .5, mauNhan: VANG,
    mauChuThich: { but: VANG, phu: '#60a5fa', nen: '#ffffff', vien: '#0b1330', chu: '800 {}px "Be Vietnam Pro"', heChu: .8 },
    boCuc(c, bc) { bc.tieuDe = { x: W / 2 - 20, y: 450 }; bc.chuong = { x: W / 2 - 20, y: 420 }; bc.hinh.forEach(h => { h.y = 760; h.s *= .62; }); if (bc.so) { bc.so.y = c.tieu_de ? 575 : 525; bc.so.co = c.tieu_de ? 110 : 125; } bc.nhan.forEach((n, j, a) => { n.y = 650; n.x = W / 2 - 20 + (j - (a.length - 1) / 2) * 300; }); bc.phuDe = { x: W / 2 - 20, y: 1450 }; return bc; },
    nen(ctx, st) {
      const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0d1838'); g.addColorStop(.6, NEN); g.addColorStop(1, '#060a1a'); ctx.fillStyle = g; ctx.fillRect(-100, -100, W + 200, H + 200);
      for (let x = -40; x < W + 40; x += 54) { const gg = ctx.createLinearGradient(x, 0, x + 54, 0); gg.addColorStop(0, 'rgba(30,48,100,.55)'); gg.addColorStop(.5, 'rgba(18,30,70,.25)'); gg.addColorStop(1, 'rgba(30,48,100,.55)'); ctx.fillStyle = gg; ctx.fillRect(x, 300, 54, SAN - 300); }
      const tu = truoc(st, 'den', 'ca-hai'), q = de.vaoRa(doan(st.lt, 0, .6)), xa = W * .32, xd = W * .68;
      denRoi(ctx, xa, '#3b82f6', (tu === 'xanh' || tu === 'ca-hai') ? (tu === 'ca-hai' ? .55 : .9) * q : 0);
      denRoi(ctx, xd, '#ef4444', (tu === 'do' || tu === 'ca-hai') ? (tu === 'ca-hai' ? .55 : .9) * q : 0);
      if (tu === 'trang') denRoi(ctx, W / 2, '#e5e7eb', .7 * q);
      // sân khấu tròn
      ctx.save(); const s = ctx.createRadialGradient(W / 2, SAN, 50, W / 2, SAN, 520); s.addColorStop(0, '#22336a'); s.addColorStop(1, '#101a3c'); ctx.fillStyle = s; ctx.beginPath(); ctx.ellipse(W / 2, SAN, 500, 110, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(147,197,253,.35)'; ctx.lineWidth = 4; ctx.stroke(); ctx.fillStyle = '#0c1430'; ctx.fillRect(W / 2 - 500, SAN, 1000, 36); ctx.beginPath(); ctx.ellipse(W / 2, SAN + 36, 500, 110, 0, 0, Math.PI); ctx.fill(); ctx.restore();
      // khán giả
      const r = V.ngauNhien(13); for (let h = 0; h < 4; h++) for (let i = 0; i < 22; i++) { const x = i * 52 + (h % 2) * 26 - 20 + r() * 10, y = SAN + 150 + h * 64 + Math.sin(st.t * 3 + i + h) * 2; ctx.fillStyle = `rgba(4,7,18,${.85 + h * .04})`; ctx.beginPath(); ctx.arc(x, y, 22, 0, 7); ctx.fill(); ctx.fillRect(x - 30, y + 16, 60, 70); ctx.fillStyle = 'rgba(96,165,250,.12)'; ctx.beginPath(); ctx.arc(x - 6, y - 8, 10, 0, 7); ctx.fill(); }
    },
    sauNen(ctx, st) { // bảng tỷ số
      const doi = st.kb.doi || { xanh: 'A', do: 'B' }, ts = truoc(st, 'ty_so', [0, 0]), hiep = truoc(st, 'hiep', '');
      const y = 250, w = 300, x0 = W / 2 - 20; ctx.save();
      the(ctx, x0 - 90 - w, y, w, 70, XANH, null, 10); the(ctx, x0 + 90, y, w, 70, DO, null, 10); the(ctx, x0 - 90, y - 10, 180, 90, '#0a0f22', VANG, 12);
      V.vietChu(ctx, doi.xanh, x0 - 90 - w / 2, y + 36, { font: '800 36px "Be Vietnam Pro"', mau: '#fff', vua: w - 30 }); V.vietChu(ctx, doi.do, x0 + 90 + w / 2, y + 36, { font: '800 36px "Be Vietnam Pro"', mau: '#fff', vua: w - 30 });
      const doiSo = st.c.ty_so && st.i > 0 && JSON.stringify(st.c.ty_so) !== JSON.stringify(truoc({ ...st, i: st.i - 1 }, 'ty_so', [0, 0])), nay = doiSo ? 1 + .35 * Math.sin(Math.PI * kep(st.lt / .5)) : 1;
      ctx.save(); ctx.translate(x0, y + 28); ctx.scale(nay, nay); V.vietChu(ctx, `${ts[0]} - ${ts[1]}`, 0, 0, { font: '800 46px "Be Vietnam Pro"', mau: '#fff' }); ctx.restore();
      if (hiep) V.vietChu(ctx, 'HIỆP ' + hiep, x0, y + 64, { font: '700 18px "Be Vietnam Pro"', mau: VANG }); ctx.restore();
    },
    dung(ctx, e, x, y, v, st, j) {
      if (v <= 0) return;
      if (e.nhan) { this.nhan(ctx, e.nhan, x, y, v, st, j); return; }
      if (e.chu) { this.so(ctx, e.chu, { x, y }, v, st); return; }
      const len = e.khong_nay ? 0 : (1 - de.nay(v)) * 60; ctx.save(); ctx.globalAlpha *= kep(v * 2.5);
      if (e.nguoi) { ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(x, y + 4, 60 * (e.co || 2) / 2, 12, 0, 0, 7); ctx.fill(); V.veNguoi(ctx, x, y + len, e.co || 2, e.nguoi === true ? 'dung' : e.nguoi, st.t, { ...e, dau: 26, mat: true, toc: e.toc ?? true }, MAU_NV(e.doi)); }
      else if (!V.veDaoCu(ctx, e.vat, x, y + len, e.co || 1, st.t, { ...e, chu: e.bien }, MAU_VAT)) this.hinh(ctx, e.vat, x, y - 80 + len, (e.co || 1) * 160, 1, st, j);
      ctx.restore();
    },
    hinh(ctx, ten, x, y, s, v, st, i) {
      if (v <= 0) return; const k = de.nay(v); ctx.save(); ctx.translate(x, y + Math.sin(st.t * 2 + i) * 5); ctx.scale(k, k);
      the(ctx, -s / 2, -s / 2, s, s, '#ffffff', null, 26); const m = [XANH, DO, VANG, '#22c55e'][(i + st.i) % 4];
      ctx.fillStyle = m + '22'; ctx.beginPath(); ctx.arc(0, 0, s * .36, 0, 7); ctx.fill(); V.veHinh(ctx, ten, 0, 0, s * .62, { to: m, net: '#fff', chuMau: '#fff', font: '800 26px "Be Vietnam Pro"' }); ctx.restore();
    },
    tieuDe(ctx, chu, p, v) {
      if (v <= 0) return; ctx.save(); ctx.globalAlpha *= kep(v * 2); const k = 1 + (1 - de.nay(v)) * .4; ctx.translate(p.x, p.y); ctx.scale(k, k);
      ctx.shadowColor = 'rgba(96,165,250,.8)'; ctx.shadowBlur = 30; V.vietChu(ctx, chu.toUpperCase(), 0, 0, { font: '800 84px "Be Vietnam Pro"', mau: '#fff', rong: 840, dongCao: 92 }); ctx.restore();
    },
    chuong(ctx, chu, p, v) {
      if (v <= 0) return; const tren = doan(1.4 - (v * 2.2), 0, 1); // thẻ hiệp hiện to rồi thu lên
      ctx.save(); ctx.globalAlpha *= kep(v * 3); ctx.font = '800 40px "Be Vietnam Pro"'; const w = ctx.measureText(chu.toUpperCase()).width + 80;
      ctx.translate(p.x, p.y); const k = .9 + .1 * de.nay(v); ctx.scale(k, k);
      const g = ctx.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, XANH); g.addColorStop(1, DO); ctx.fillStyle = '#0a0f22'; V.boTron(ctx, -w / 2, -36, w, 72, 36); ctx.fill(); ctx.strokeStyle = g; ctx.lineWidth = 5; ctx.stroke();
      V.vietChu(ctx, chu.toUpperCase(), 0, 2, { font: '800 40px "Be Vietnam Pro"', mau: VANG }); ctx.restore();
    },
    so(ctx, chu, p, v) { if (v <= 0) return; const k = de.nay(v); ctx.save(); ctx.translate(p.x, p.y); ctx.scale(k, k); ctx.shadowColor = 'rgba(255,207,63,.7)'; ctx.shadowBlur = 40; V.vietChu(ctx, chu, 0, 0, { font: `800 ${p.co || 130}px "Be Vietnam Pro"`, mau: VANG, vua: 860 }); ctx.restore(); },
    nhan(ctx, chu, x, y, v, st, j) {
      if (v <= 0) return; const k = de.nay(v); ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.font = '800 32px "Be Vietnam Pro"'; const w = Math.min(ctx.measureText(chu.toUpperCase()).width + 60, 300);
      ctx.fillStyle = VANG; V.boTron(ctx, -w / 2, -30, w, 60, 30); ctx.fill(); V.vietChu(ctx, chu.toUpperCase(), 0, 2, { font: '800 32px "Be Vietnam Pro"', mau: '#0b1330', vua: w - 36 }); ctx.restore();
    },
    rieng(ctx, c, st, vao) { // thẻ ỔN / SAI LỆCH
      if (!c.bang) return; const n = c.bang.length, cot = n > 2 ? 2 : n, w = 330, h = 120, gap = 26, x0 = W / 2 - 20 - (cot * w + (cot - 1) * gap) / 2, y0 = 640;
      ctx.save(); ctx.fillStyle = 'rgba(10,15,34,.75)'; V.boTron(ctx, x0 - 26, y0 - 26, cot * w + (cot - 1) * gap + 52, Math.ceil(n / cot) * (h + gap) - gap + 52, 22); ctx.fill(); ctx.strokeStyle = 'rgba(34,197,94,.6)'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
      c.bang.forEach((b, i) => { const v = vao(.3 + i * .18); if (v <= 0) return; const x = x0 + (i % cot) * (w + gap), y = y0 + Math.floor(i / cot) * (h + gap), loi = b.trang === 'loi', k = de.nay(v);
        ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.scale(k, k); the(ctx, -w / 2, -h / 2, w, h, loi ? '#ef4444' : '#0f2a1c', loi ? '#fecaca' : '#22c55e', 14);
        V.vietChu(ctx, b.ten.toUpperCase(), 0, -20, { font: '800 32px "Be Vietnam Pro"', mau: '#fff', vua: w - 30 }); V.vietChu(ctx, b.ghi || (loi ? '⚠ SAI LỆCH' : '✓ ỔN'), 0, 26, { font: '700 28px "Be Vietnam Pro"', mau: loi ? '#fff' : '#86efac' });
        if (loi) { const nh = 1 + .05 * Math.sin(st.t * 8); ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 3; ctx.strokeRect(-w / 2 * nh, -h / 2 * nh, w * nh, h * nh); } ctx.restore(); });
    },
    duLieu(ctx, c, vg, p, st) {
      const d = c.du_lieu, m = Math.max(...d), n = d.length, bw = n === 2 ? 170 : 90, gap = n === 2 ? 120 : (760 - bw * n) / Math.max(1, n - 1), x0 = W / 2 - 20 - (bw * n + gap * (n - 1)) / 2, day = 735;
      ctx.save(); ctx.fillStyle = 'rgba(10,15,34,.72)'; V.boTron(ctx, x0 - 50, day - 280, bw * n + gap * (n - 1) + 100, 350, 24); ctx.fill(); ctx.strokeStyle = 'rgba(147,197,253,.3)'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
      d.forEach((val, i) => { const h = 230 * val / m * de.ra(doan(p, i * .1, .6 + i * .1)), x = x0 + i * (bw + gap), mau = n === 2 ? (i ? DO : XANH) : [XANH, DO][i % 2];
        const g = ctx.createLinearGradient(0, day - h, 0, day); g.addColorStop(0, mau); g.addColorStop(1, mau + '66'); ctx.fillStyle = g; V.boTron(ctx, x, day - h, bw, h, 12); ctx.fill();
        const nh = c.nhan && c.nhan[i] || (n === 2 ? [(st.kb.doi || {}).xanh, (st.kb.doi || {}).do][i] : ''); if (nh) V.vietChu(ctx, nh, x + bw / 2, day + 36, { font: '800 30px "Be Vietnam Pro"', mau: '#fff', vua: bw + 60 }); });
    },
    phuDe(ctx, chu, p, v, r) {
      if (v <= 0 || r >= 1) return; ctx.save(); ctx.globalAlpha = v * (1 - r); const L = V.xepPhuDe(ctx, chu, '700 48px "Be Vietnam Pro"', 800); const w = L.w + 80, h = L.h + 40, y = Math.min(1450, 1530 - h / 2);
      ctx.fillStyle = 'rgba(5,8,20,.82)'; V.boTron(ctx, p.x - w / 2, y - h / 2, w, h, 20); ctx.fill(); const g = ctx.createLinearGradient(p.x - w / 2, 0, p.x + w / 2, 0); g.addColorStop(0, XANH); g.addColorStop(1, DO); ctx.strokeStyle = g; ctx.lineWidth = 3; ctx.stroke();
      V.vietPhuDe(ctx, L, p.x, y + 2, { mau: '#fff' }); ctx.restore();
    },
    phu(ctx, st) { const g = ctx.createRadialGradient(W / 2, H * .42, 500, W / 2, H * .42, 1200); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.55)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); },
  };
})();
