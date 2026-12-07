// Ghép một khung hình: nền -> nội dung cảnh -> phụ đề -> lớp phủ. Phong cách chỉ lo phần "nhìn".
(function () {
  const V = window.VVC;
  let kb, S, ctx, cv;

  window.khoiTao = async function (kichBan, gocFont) {
    kb = V.lapThoiGian(kichBan);
    S = window.PC[kb.phong_cach];
    if (!S) throw new Error('Không có phong cách ' + kb.phong_cach + '. Có: ' + Object.keys(window.PC).join(', '));
    await V.napFont(gocFont || '../fonts');
    cv = document.getElementById('c'); ctx = cv.getContext('2d');
    V.SanKhau.chuanBi(kb);
    if (S.khoiTao) S.khoiTao(kb);
    return { tong: kb.tong, canh: kb.canh.map(c => ({ loi: c.loi, bd: +c.bd.toFixed(3), kt: +c.kt.toFixed(3) })) };
  };

  // mốc vào của từng phần tử trong cảnh (giây tính từ đầu cảnh)
  const MOC = { chuong: 0, tieuDe: .1, hinh: .2, buocHinh: .28, so: .45, nhan: .7, buocNhan: .18, bieuDo: .25 };

  window.ve = function (t) {
    const st = V.canhTai(kb, t); st.t = t; st.kb = kb; const c = st.c;
    const san = V.SanKhau.sanCua(kb, st.i); st.san = san; st.giuaSan = !!(san && st.i < san.den); st.dauSan = !san || st.i === san.tu;
    const coDung = !!(S.dung && (c.dung || san)), coDungCu = !!(S.dung && c.dung);
    const bc = st.bc = (S.boCuc ? S.boCuc(c, V.boCuc(c)) : V.boCuc(c)); if (c.vi_tri_so != null && bc.so) bc.so.y = c.vi_tri_so * V.H; if (c.vi_tri_tieu_de != null) bc.tieuDe.y = c.vi_tri_tieu_de * V.H;
    const vao = moc => V.doan(st.lt, moc, moc + (S.thoiGianVao || .55));
    // ra cảnh: mờ dần 0.3s cuối (trừ khi phong cách tự lo chuyển cảnh)
    const ra = S.tuChuyen || st.giuaSan ? 0 : V.doan(.3 - st.conLai, 0, .3);
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
    const qs = V.SanKhau.quaySan(kb, st.i, t);
    const quay = () => { if (qs) { ctx.translate(qs.tam[0] * V.W, qs.tam[1] * V.H); ctx.scale(qs.zoom, qs.zoom); ctx.translate(-qs.tam[0] * V.W, -qs.tam[1] * V.H); return; } const m = c.may_quay; if (!m) return; const q = V.de.vaoRa(st.p), z = V.lerp((m.zoom || [1, 1])[0], (m.zoom || [1, 1])[1], q), tam = m.tam || [.5, .55];
      const lx = V.lerp((m.lia || [0, 0, 0, 0])[0] || 0, (m.lia || [0, 0, 0, 0])[2] || 0, q), ly = V.lerp((m.lia || [0, 0, 0, 0])[1] || 0, (m.lia || [0, 0, 0, 0])[3] || 0, q);
      ctx.translate(tam[0] * V.W + lx, tam[1] * V.H + ly); ctx.scale(z, z); ctx.translate(-tam[0] * V.W, -tam[1] * V.H); };
    ctx.save(); if (S.quayNen) quay(); S.nen(ctx, st); ctx.restore();
    if (S.sauNen) S.sauNen(ctx, st);

    ctx.save(); quay();
    if (S.chuyen) S.chuyen(ctx, { ...st, lt: st.dauSan ? st.lt : 99, conLai: st.giuaSan ? 99 : st.conLai, sau: st.giuaSan ? null : st.sau });
    ctx.globalAlpha = 1 - ra;
    (c.bau_khi || []).filter(b => b !== 'mua').forEach(b => S.bauKhi ? S.bauKhi(ctx, b, st) : V.bauKhi(ctx, b, st.t));
    if (san && S.dung) V.SanKhau.veSan(ctx, S, st);
    if (c.dung && S.dung) c.dung.forEach((e, j) => {
      const moc = e.vao ?? (.1 + j * .22), v = V.doan(st.lt, moc, moc + (e.lau || S.thoiGianVao || .55));
      if (v <= 0 && !e.co_san) return;
      let x = (e.x ?? .5) * V.W, y = (e.y ?? .7) * V.H;
      if (e.den != null) { const q = V.doan(st.lt, moc, moc + (e.di_trong || st.dai)); x = V.lerp(x, e.den * V.W, e.deu ? q : V.de.vaoRa(q)); if (e.den_y != null) y = V.lerp(y, e.den_y * V.H, e.deu ? q : V.de.vaoRa(q)); }
      S.dung(ctx, e, x, y, e.co_san ? 1 : v, st, j);
    });
    if (c.chuong && S.chuong) S.chuong(ctx, c.chuong, bc.chuong, vao(MOC.chuong), st);
    if (c.tieu_de && S.tieuDe) S.tieuDe(ctx, c.tieu_de, bc.tieuDe, vao(MOC.tieuDe), st);
    if (c.ban_do && S.banDo && (!coDungCu || c.giu_ban_do)) S.banDo(ctx, c.ban_do, bc.vung, V.doan(st.lt, MOC.bieuDo, MOC.bieuDo + 1.6), st);
    if (c.du_lieu && S.duLieu && !coDungCu) S.duLieu(ctx, c, bc.vung, V.doan(st.lt, MOC.bieuDo, MOC.bieuDo + 1.4), st);
    (coDung ? [] : c.hinh || []).forEach((ten, i) => { const h = bc.hinh[i]; if (h) S.hinh(ctx, ten, h.x, h.y, h.s, vao(MOC.hinh + i * MOC.buocHinh), st, i); });
    if (c.so && S.so) S.so(ctx, c.so, bc.so, vao(MOC.so), st);
    if (!coDungCu && !c.du_lieu && c.nhan && S.nhan) c.nhan.forEach((n, j) => { const v = bc.nhan[j]; if (v) S.nhan(ctx, n, v.x, v.y, vao(MOC.nhan + j * MOC.buocNhan), st, j); });
    if (S.rieng) S.rieng(ctx, c, st, vao);
    ctx.restore();

    if (c.loi && S.phuDe && kb.phu_de !== false) {
      const pv = V.doan(st.lt, 0, .25), pr = V.doan(.22 - st.conLai, 0, .22);
      V._loiEn = kb.phu_de_en === false ? null : (c.loi_en || null); V._nhanManh = c.nhan_manh || null; V._mauNhan = S.mauNhan || null; S.phuDe(ctx, c.loi, bc.phuDe, pv, pr, st); V._loiEn = null; V._nhanManh = null;
    }
    if ((c.bau_khi || []).includes('mua')) S.bauKhi ? S.bauKhi(ctx, 'mua', st) : V.bauKhi(ctx, 'mua', st.t);
    if (S.phu) S.phu(ctx, st);
    return true;
  };

  window.anhKhung = function (chatLuong) { return cv.toDataURL('image/jpeg', chatLuong || .9); };
})();
