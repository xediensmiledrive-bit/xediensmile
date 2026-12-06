// 04 Thủ công giấy cắt: lớp giấy chồng, bóng đổ, mặt trời quầng, người bóng đen, nhãn giấy viền khâu.
// Dựng lại theo video mẫu thứ nhất anh gửi (chuyện chàng trai Thanh Hóa).
(function () {
  const V = window.VVC, { W, H, de, doan, lerp, kep } = V;
  const BANG = {
    ngay: { troi: ['#f0b35a', '#e9a04a'], dat: ['#d88a3e', '#c47532', '#a95f28'], vat: '#3a2418', mt: '#f8ecd0', sao: 0 },
    sang: { troi: ['#f6c9a8', '#eeb08f'], dat: ['#e29a7a', '#cf8366', '#b66a52'], vat: '#3b2420', mt: '#fff3df', sao: 0 },
    chieu: { troi: ['#e8b2a2', '#c98a88'], dat: ['#b9707a', '#9d5a68', '#7f4757'], vat: '#2c1824', mt: '#fbe5d2', sao: 0 },
    dem: { troi: ['#2c3566', '#3e4a86'], dat: ['#2a3160', '#222852', '#1a1f42'], vat: '#121530', mt: '#f4e9b8', sao: 1 },
  };
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const tron = (a, b, t) => { const x = hex(a), y = hex(b); return `rgb(${x.map((v, i) => Math.round(lerp(v, y[i], t))).join(',')})`; };
  function bang(st) {
    const cu = BANG[(st.kb.canh[st.i - 1] || st.c).nen] || BANG.ngay, moi = BANG[st.c.nen] || BANG.ngay;
    const t = de.vaoRa(doan(st.lt, 0, .8));
    return { troi: [tron(cu.troi[0], moi.troi[0], t), tron(cu.troi[1], moi.troi[1], t)], dat: moi.dat.map((m, i) => tron(cu.dat[i], m, t)), vat: tron(cu.vat, moi.vat, t), mt: tron(cu.mt, moi.mt, t), sao: lerp(cu.sao, moi.sao, t), dem: moi.sao > .5 };
  }
  const MAT = 1240; // đường đất
  function bong(ctx, f, dx = 8, dy = 10, a = .28) { ctx.save(); ctx.shadowColor = `rgba(40,20,10,${a})`; ctx.shadowOffsetX = dx; ctx.shadowOffsetY = dy; ctx.shadowBlur = 10; f(); ctx.restore(); }
  function doi(ctx, y, bien, pha, mau, t) {
    ctx.beginPath(); ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 20) ctx.lineTo(x, y + Math.sin(x / 260 + pha + t * .05) * bien + Math.sin(x / 90 + pha * 2) * bien * .25);
    ctx.lineTo(W, H); ctx.closePath(); ctx.fillStyle = mau; ctx.fill();
  }
  function may(ctx, x, y, s, mau) { bong(ctx, () => { ctx.fillStyle = mau; ctx.beginPath(); ctx.arc(x, y, 40 * s, Math.PI, 0); ctx.arc(x + 55 * s, y + 5 * s, 30 * s, Math.PI, 0); ctx.arc(x - 50 * s, y + 8 * s, 26 * s, Math.PI, 0); ctx.closePath(); ctx.fill(); }, 5, 6, .18); }
  function tre(ctx, x, t, mau) {
    const lac = Math.sin(t * 1.3 + x) * .02; ctx.save(); ctx.translate(x, H); ctx.rotate(lac);
    ctx.fillStyle = mau; for (let i = 0; i < 9; i++) { ctx.fillRect(-7, -i * 150 - 145, 14, 140); ctx.fillRect(-10, -i * 150 - 150, 20, 7); }
    for (let i = 2; i < 9; i++) { const y = -i * 150 - 140, d = i % 2 ? 1 : -1; for (let k = 0; k < 3; k++) { ctx.save(); ctx.translate(0, y); ctx.rotate(d * (.5 + k * .35) + Math.sin(t * 2 + i + k) * .05); ctx.beginPath(); ctx.ellipse(d * 70, 0, 75, 14, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); } }
    ctx.restore();
  }
  function nhanGiay(ctx, chu, x, y, k) {
    if (k.boDong) { const L = V.xepPhuDe(ctx, chu, k.font, k.toiDa - k.dem * 2); const w = L.w + k.dem * 2, h = L.h + (k.cao - L.lh);
      ctx.save(); ctx.translate(x, y); ctx.rotate(k.xoay || 0); ctx.scale(k.co || 1, k.co || 1);
      bong(ctx, () => { ctx.fillStyle = k.nen || '#f7eedb'; V.boTron(ctx, -w / 2, -h / 2, w, h, 8); ctx.fill(); }, 5, 7, .3);
      ctx.setLineDash([7, 6]); ctx.strokeStyle = 'rgba(90,60,40,.45)'; ctx.lineWidth = 2.2; V.boTron(ctx, -w / 2 + 8, -h / 2 + 8, w - 16, h - 16, 5); ctx.stroke(); ctx.setLineDash([]);
      V.vietPhuDe(ctx, L, 0, 3, { mau: k.mau || '#3a2418' }); ctx.restore(); return h; }
    ctx.save(); ctx.font = k.font; let w = ctx.measureText(chu).width + k.dem * 2; const h = k.cao; if (k.toiDa && w > k.toiDa) { const px = parseInt(/(\d+)px/.exec(k.font)[1]); ctx.font = k.font.replace(/\d+px/, Math.floor(px * (k.toiDa - k.dem * 2) / (w - k.dem * 2)) + 'px'); w = k.toiDa; }
    ctx.translate(x, y); ctx.rotate(k.xoay || 0); ctx.scale(k.co || 1, k.co || 1);
    bong(ctx, () => { ctx.fillStyle = k.nen || '#f7eedb'; V.boTron(ctx, -w / 2, -h / 2, w, h, 8); ctx.fill(); }, 5, 7, .3);
    ctx.setLineDash([7, 6]); ctx.strokeStyle = 'rgba(90,60,40,.45)'; ctx.lineWidth = 2.2; V.boTron(ctx, -w / 2 + 8, -h / 2 + 8, w - 16, h - 16, 5); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = k.mau || '#3a2418'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(chu, 0, 3); ctx.restore();
  }

  let hoaTiet = null; // áo chấm bi như mẫu
  function aoCham(ctx, mau) { const c = document.createElement('canvas'); c.width = c.height = 16; const g = c.getContext('2d'); g.fillStyle = mau; g.fillRect(0, 0, 16, 16); g.fillStyle = 'rgba(255,240,215,.85)'; g.beginPath(); g.arc(4, 4, 2.2, 0, 7); g.arc(12, 12, 2.2, 0, 7); g.fill(); return ctx.createPattern(c, 'repeat'); }
  function mauGiay(ctx, st, xa) { const dem = st.b && st.b.dem, vat = xa ? (st.b.dat[0]) : st.mauVat;
    if (!hoaTiet || hoaTiet.m !== vat) hoaTiet = { m: vat, p: aoCham(ctx, vat) }; if (xa) return v => ({ to: v === 'sang' ? '#ffe2a0' : v === 'net' ? 'rgba(255,240,215,.25)' : vat });
    const M = { khoi: { to: vat }, quan: { to: vat }, tay: { to: vat }, da: { to: vat }, toc: { to: vat }, ao: { to: hoaTiet.p },
      phu: { to: xa ? st.b.dat[1] : dem ? '#2b3058' : 'rgba(70,40,25,.85)' }, bang: { to: dem ? '#0d1026' : '#2a160e' }, kinh: { to: dem ? 'rgba(120,130,200,.25)' : 'rgba(255,235,200,.2)' }, net: { to: 'rgba(255,240,215,.28)' }, sang: { to: '#ffe2a0' }, nhan: { to: '#b8352b' },
      non: { to: '#f3e6c8' }, bien: { to: '#f7eedb', font: '700 {}px Lora', toiDa: 380 }, quang: { to: 'rgba(255,226,160,.22)', mo: 8 } };
    return v => M[v] || M.khoi; }
  function nhanGiay2(ctx, chu, x, y, co) { return nhanGiay(ctx, chu, x, y, { font: `700 ${co || 40}px Lora`, dem: 24, cao: (co || 40) * 1.75, xoay: -.03, toiDa: 860 }); }

  window.PC['04-giay-cat'] = {
    quayNen: true,
    mauChuThich: { but: '#c8452f', phu: '#fff4dc', nen: '#f7eedb', vien: '#3a2418', chu: '700 {}px Lora', heChu: .85, khoi: 'rgba(250,240,225,1)' },
    dung(ctx, e, x, y, v, st, j) {
      if (e.nhan) { if (v > 0) { ctx.save(); ctx.globalAlpha *= kep(v * 2); nhanGiay(ctx, e.nhan, x, y + Math.sin(st.t * 2 + j) * 4 - (1 - de.ra(v)) * 40, { font: `700 ${e.co_chu || 38}px Lora`, dem: 24, cao: (e.co_chu || 38) * 1.8, xoay: e.xoay ?? (j % 2 ? .04 : -.04), co: de.nay(v), toiDa: 860 }); ctx.restore(); } return; }
      if (e.chu) { this.so(ctx, e.chu, { x, y }, v, st); return; }
      const len = e.khong_nay ? 0 : (1 - de.nay(v)) * 160, mau = mauGiay(ctx, st, e.xa);
      ctx.save(); ctx.globalAlpha *= kep(v * 3); ctx.shadowColor = 'rgba(40,20,10,.32)'; ctx.shadowOffsetX = 9; ctx.shadowOffsetY = 11; ctx.shadowBlur = 10;
      if (e.sang_toa) { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0)'; const g = ctx.createRadialGradient(x, y - e.sang_toa[1], 10, x, y - e.sang_toa[1], e.sang_toa[0]); g.addColorStop(0, 'rgba(255,225,150,.55)'); g.addColorStop(1, 'rgba(255,225,150,0)'); ctx.fillStyle = g; ctx.fillRect(x - e.sang_toa[0], y - e.sang_toa[1] - e.sang_toa[0], e.sang_toa[0] * 2, e.sang_toa[0] * 2); ctx.restore(); }
      const k = { ...e, chu: e.bien };
      if (e.nguoi) V.veNguoi(ctx, x, y + len, e.co || 2.2, e.nguoi === true ? 'dung' : e.nguoi, st.t, k, mau);
      else if (!V.veDaoCu(ctx, e.vat, x, y + len, e.co || 1, st.t, k, mau)) { const s = (e.co || 1) * 200; V.veHinh(ctx, e.vat, x, y - s / 2 + len, s, { to: st.mauVat, net: 'rgba(255,240,215,.55)', chuMau: '#f7eedb' }); }
      ctx.restore();
    },
    ten: 'Thủ công giấy cắt', thoiGianVao: .7,
    boCuc(c, bc) { bc.hinh.forEach(h => { h.s *= .95; h.y = MAT - h.s / 2 + 12; }); if (bc.so) bc.so.y = 640; bc.nhan.forEach(n => n.y = 760); return bc; },
    nen(ctx, st) {
      const b = st.b = bang(st), t = st.t;
      const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, b.troi[0]); g.addColorStop(1, b.troi[1]); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // sao đêm
      if (b.sao > .01) { const r = V.ngauNhien(3); ctx.fillStyle = `rgba(255,250,220,${b.sao})`; for (let i = 0; i < 90; i++) { const x = r() * W, y = r() * 900, s = r() * 3 + 1; ctx.globalAlpha = b.sao * (.5 + .5 * Math.sin(t * 2 + i)); ctx.fillRect(x, y, s, s); } ctx.globalAlpha = 1; }
      // mặt trời / trăng: quầng tròn + tia mờ
      const sx = 700, sy = 470;
      ctx.save(); ctx.translate(sx, sy); ctx.rotate(t * .04); ctx.fillStyle = 'rgba(255,255,255,.07)';
      for (let i = 0; i < 12; i++) { ctx.rotate(Math.PI / 6); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1100, -40); ctx.lineTo(1100, 40); ctx.fill(); } ctx.restore();
      [230, 175].forEach((r, i) => { ctx.fillStyle = `rgba(255,255,255,${.08 + i * .06})`; ctx.beginPath(); ctx.arc(sx, sy, r + Math.sin(t * 1.5) * 4, 0, 7); ctx.fill(); });
      bong(ctx, () => { ctx.fillStyle = b.mt; ctx.beginPath(); ctx.arc(sx, sy, 120, 0, 7); ctx.fill(); }, 0, 0, .2);
      if (b.sao > .02) { ctx.save(); ctx.globalAlpha = b.sao; ctx.fillStyle = b.troi[0]; ctx.beginPath(); ctx.arc(sx + 52, sy - 30, 105, 0, 7); ctx.fill(); ctx.restore(); }
      // mây giấy trôi
      const mm = b.dem ? 'rgba(80,90,150,.9)' : 'rgba(225,140,80,.85)';
      may(ctx, ((t * 18) % (W + 400)) - 200, 260, 1.4, mm); may(ctx, W - ((t * 11 + 300) % (W + 400)) + 200, 380, 1, mm);
      // đồi lớp giấy
      bong(ctx, () => doi(ctx, 980, 40, 1, b.dat[0], t), 0, -6, .18);
      bong(ctx, () => doi(ctx, 1100, 30, 3, b.dat[1], t), 0, -8, .22);
      bong(ctx, () => { ctx.fillStyle = b.dat[2]; ctx.fillRect(0, MAT, W, H - MAT); }, 0, -10, .25);
      // bụi bay
      const r = V.ngauNhien(9); ctx.fillStyle = 'rgba(255,245,220,.5)';
      for (let i = 0; i < 30; i++) { const x = (r() * W + t * 14 * (r() + .3)) % W, y = (r() * H - t * 20 * r() + H) % H; ctx.beginPath(); ctx.arc(x, y, r() * 2.5 + 1, 0, 7); ctx.fill(); }
      st.mauVat = b.vat; if (!st.c.dung) tre(ctx, 64, t, b.vat);
    },
    hinh(ctx, ten, x, y, s, v, st, i) {
      if (v <= 0) return; const len = de.nay(v), nhun = Math.sin(st.t * 2 + i) * 4;
      ctx.save(); ctx.globalAlpha *= kep(v * 3);
      bong(ctx, () => V.veHinh(ctx, ten, x, y + (1 - len) * 140 + nhun, s, { to: st.mauVat, net: 'rgba(255,240,215,.55)', chuMau: '#f7eedb' }), 10, 12, .3);
      if (ten.startsWith('nguoi')) { const r = V.ngauNhien(i + 5); ctx.fillStyle = 'rgba(255,240,215,.8)'; for (let k = 0; k < 14; k++) { ctx.beginPath(); ctx.arc(x + (r() - .5) * s * .22, y - s * .08 + r() * s * .28 + (1 - len) * 140 + nhun, 3, 0, 7); ctx.fill(); } }
      ctx.restore();
    },
    tieuDe(ctx, chu, p, v, st) { if (v > 0) nhanGiay(ctx, chu, p.x, p.y - (1 - de.ra(v)) * 60, { font: '700 62px Lora', dem: 40, cao: 104, xoay: -.035, co: de.nay(v) }); },
    chuong(ctx, chu, p, v) { if (v > 0) nhanGiay(ctx, chu, p.x + 150, p.y, { font: '700 32px Lora', dem: 24, cao: 62, xoay: .03, co: de.nay(v), nen: '#efe2c6' }); },
    so(ctx, chu, p, v) { if (v <= 0) return; ctx.save(); ctx.globalAlpha *= kep(v * 2); V.vietChu(ctx, chu, p.x, p.y - (1 - de.ra(v)) * 50, { font: '700 150px Lora', mau: '#fbf1dc', bong: 'rgba(60,30,15,.35)', bongX: 8, bongY: 10, vua: 860 }); ctx.restore(); },
    nhan(ctx, chu, x, y, v, st, j) { if (v > 0) nhanGiay(ctx, chu, x, y + Math.sin(st.t * 2 + j) * 5 - (1 - de.ra(v)) * 40, { font: '700 40px Lora', dem: 26, cao: 72, xoay: (j % 2 ? .05 : -.05), co: de.nay(v) }); },
    duLieu(ctx, c, vung, p, st) {
      const d = c.du_lieu, m = Math.max(...d), n = d.length, bw = 112, gap = (vung.w - bw * n) / (n - 1);
      d.forEach((v, i) => { const h = 400 * v / m * de.ra(doan(p, i / n * .6, i / n * .6 + .4)); const x = vung.x + i * (bw + gap);
        bong(ctx, () => { ctx.fillStyle = i === n - 1 ? '#f7eedb' : st.mauVat; ctx.fillRect(x, MAT - h, bw, h); }, 8, 0, .3);
        ctx.fillStyle = 'rgba(255,240,215,.5)'; for (let k = 0; k < h / 40 - 1; k++) { ctx.fillRect(x + 22, MAT - h + 20 + k * 40, 22, 16); ctx.fillRect(x + 68, MAT - h + 20 + k * 40, 22, 16); }
        if (c.nhan && c.nhan[i]) nhanGiay(ctx, c.nhan[i], x + bw / 2, MAT + 60, { font: '700 30px Lora', dem: 12, cao: 52, xoay: i % 2 ? .04 : -.04 }); });
    },
    banDo(ctx, ds, vung, p, st) {
      const w = 520, h = 840, x = 90, y = 360;
      bong(ctx, () => { ctx.fillStyle = '#f2e4c6'; ctx.fill(V.duongVN(x, y, w, h)); }, 10, 12, .3);
      ds.forEach((d, i) => { const q = de.nay(doan(p, .2 + i * .2, .6 + i * .2)); if (q <= 0) return; const [a, b] = V.DIA_DANH[d.noi] || d.noi; const X = x + a * w, Y = y + b * h;
        ctx.save(); ctx.translate(X, Y); ctx.scale(q, q); V.veHinh(ctx, 'ghim', 0, -36, 72, { to: '#b8352b', net: '#f7eedb' }); ctx.restore(); });
      V.viTriBanDo(ds, x, y, w, h, 800, 130).forEach(({ d, i, X, Y, lx, ly }) => { const q = de.nay(doan(p, .2 + i * .2, .6 + i * .2)); if (q <= 0) return;
        ctx.save(); ctx.globalAlpha *= kep(q); ctx.setLineDash([8, 7]); ctx.strokeStyle = '#f7eedb'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(X, Y - 36); ctx.lineTo(lx - 120, ly); ctx.stroke(); ctx.restore();
        nhanGiay(ctx, d.ten + (d.so ? ` · ${d.so}` : ''), lx, ly, { font: '700 36px Lora', dem: 20, cao: 62, xoay: -.03, co: q }); });
    },
    phuDe(ctx, chu, p, v, r) { if (v <= 0 || r >= 1) return; ctx.save(); ctx.globalAlpha = v * (1 - r); nhanGiay(ctx, chu, p.x, Math.min(p.y, 1500 - 60), { font: '700 52px Lora', dem: 36, cao: 100, toiDa: 880, co: .9 + .1 * de.nay(v), boDong: true }); ctx.restore(); },
    phu(ctx, st) {
      ctx.fillStyle = st.mauVat; for (let x = 0; x < W; x += 14) { const h = 30 + Math.sin(x * 1.7) * 18; ctx.beginPath(); ctx.moveTo(x, H); ctx.lineTo(x + 5, H - h); ctx.lineTo(x + 10, H); ctx.fill(); }
      ctx.drawImage(V.vanGiay('rgba(60,30,10,0.07)', 4, 16000), 0, 0);
      const g = ctx.createRadialGradient(W / 2, H / 2, 500, W / 2, H / 2, 1200); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(30,10,0,.35)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    },
  };
})();
