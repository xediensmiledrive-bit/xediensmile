# Đọc giọng VieNeu cho một kịch bản JSON (bộ máy video vẽ bằng code).
# Dùng: <venv vieneu-nghe-thu>\python.exe doc_giong_kb.py <kich-ban.json> <thư mục ra> [--giong nam|nu] [--chi-cau N]
# Mỗi câu "loi" -> 01.wav, 02.wav... đúng thứ tự cảnh, cắt lặng đầu cuối giữ 0,05 giây.
# Cảnh có "giong": "nam"|"nu" thì đọc đúng giọng đó (đối đáp 2 giọng); không có thì dùng --giong.
# Chế độ lô (nạp máy 1 lần, nhanh hơn ~25 giây mỗi đề):
#   doc_giong_kb.py <thư mục kịch bản> <thư mục giọng gốc> --tu 1 --den 140
#   Đề đã có giọng khớp lời (doc.json) thì bỏ qua.
# Số và ký hiệu được đổi sang chữ để đọc đúng; phụ đề trên hình vẫn giữ chữ gốc.
import sys, os, re, json, time, argparse
import numpy as np, soundfile as sf

ap = argparse.ArgumentParser()
ap.add_argument("kich_ban"); ap.add_argument("ra")
ap.add_argument("--giong", default="nam", help="nam|nu: giọng mặc định cho cảnh không có trường giong")
ap.add_argument("--chi-cau", type=int, default=0, help="chỉ đọc N câu đầu (nghe thử)")
ap.add_argument("--tu", type=int, default=None, help="chế độ lô: kich_ban là thư mục kịch bản, ra là thư mục giọng gốc")
ap.add_argument("--den", type=int, default=999)
A = ap.parse_args()

# ---------- đổi số sang chữ ----------
CS = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín"]

def _ba_so(n, day):  # 0..999; day=True khi có hàng nghìn phía trước
    tr, ch, dv = n // 100, (n // 10) % 10, n % 10
    w = []
    if tr or day:
        w += [CS[tr], "trăm"]
    if ch == 0:
        if dv and (tr or day): w.append("lẻ")
    elif ch == 1:
        w.append("mười")
    else:
        w += [CS[ch], "mươi"]
    if dv:
        if dv == 1 and ch > 1: w.append("mốt")
        elif dv == 5 and ch > 0: w.append("lăm")
        elif dv == 4 and ch > 1: w.append("tư")
        else: w.append(CS[dv])
    return w

def doc_so(n):
    n = int(n)
    if n == 0: return "không"
    if n < 0: return "âm " + doc_so(-n)
    don = ["", "nghìn", "triệu", "tỷ"]
    nhom = []
    while n: nhom.append(n % 1000); n //= 1000
    w = []
    for i in range(len(nhom) - 1, -1, -1):
        g = nhom[i]
        if g == 0: continue
        w += _ba_so(g, day=(i < len(nhom) - 1))
        if don[i]: w.append(don[i])
    return " ".join(w)

def doc_thap_phan(m):
    a, b = m.group(1), m.group(2)
    return doc_so(a) + " phẩy " + (" ".join(CS[int(c)] for c in b) if b.startswith("0") else doc_so(b))

TU = [  # (mẫu, thay) - theo thứ tự
    (r"\bChatGPT\b", "Chát Gi Pi Ti"), (r"\bOpenAI\b", "Âu pần ây ai"), (r"\bEpoch AI\b", "Ê pốc ây ai"),
    (r"\bCoreSol\b", "Co Sôn"), (r"\bVieNeu\b", "Vi Niu"), (r"\bAI\b", "ây ai"),
    (r"\bLUFS\b", "L U F S"), (r"\bKPI\b", "K P I"), (r"\bSEO\b", "S E O"),
    (r"\bAPI\b", "A P I"), (r"\bGPU\b", "G P U"), (r"\bCPU\b", "C P U"),
    (r"\bTWh\b", "tê ra oát giờ"), (r"\bGWh\b", "ghi ga oát giờ"), (r"\bMWh\b", "mê ga oát giờ"),
    (r"\bkWh\b", "ki lô oát giờ"), (r"\bWh\b", "oát giờ"), (r"(\d)\s*W\b", r"\1 oát"),
    (r"\bGB\b", "ghi ga bai"), (r"\bml\b", "mi li lít"), (r"\bLED\b", "lét"), (r"\bCO2e?\b", "xê o hai"),
    (r"\bGPT\b", "Gi Pi Ti"), (r"\bIEA\b", "I E A"), (r"\bo1\b", "âu oan"), (r"\bR1\b", "a oan"),
    (r"\bEpoch AI\b", "Ê pốc ây ai"), (r"\bOpenAI\b", "Âu pần ây ai"), (r"\bChatGPT\b", "Chát Gi Pi Ti"),
    (r"\bmp4\b", "em pê bốn"), (r"\bapp\b", "áp"), (r"\bApp\b", "Áp"),
]

def chuan_hoa(s):
    for m, t in TU: s = re.sub(m, t, s)
    s = re.sub(r"(?<![\w])-(\d)", r"trừ \1", s)                      # -14 -> trừ 14
    s = re.sub(r"(\d+)%", r"\1 phần trăm", s)
    s = re.sub(r"(\d+)\s*/\s*(\d+)", r"\1 trên \2", s)                # 177/200
    s = re.sub(r"(\d+)\s*/\s*(giờ|ngày|tháng|năm|clip)", r"\1 mỗi \2", s)
    s = re.sub(r"(\d+)[.](\d{3})(?!\d)", r"\1\2", s)                  # 1.000 -> 1000
    s = re.sub(r"(\d+),(\d+)", doc_thap_phan, s)                      # 2,5 -> hai phẩy năm
    s = re.sub(r"\d+", lambda m: doc_so(m.group()), s)
    s = s.replace("&", " và ").replace("+", " cộng ")
    return re.sub(r"\s+", " ", s).strip()

def cat_lang(a, sr, giu=0.05, nguong=0.01):
    if a.ndim > 1: a = a.mean(axis=1)
    idx = np.where(np.abs(a) > nguong * max(1e-9, np.abs(a).max()))[0]
    if not len(idx): return a
    g = int(giu * sr)
    return a[max(0, idx[0] - g): min(len(a), idx[-1] + g + 1)]

# ---------- giọng ----------
# nam = clone anh Tuấn (mẫu giong-anh-tuan-v2 bên Smile OS, cách nạp như giong\doc_giong.py), dự phòng preset Thái Sơn
# nu  = preset "Mỹ Duyên" (nữ miền Nam, anh chọn 02/12/2026 cho kênh Mê Xe Điện), dự phòng preset Thục Đoan
D_FBANK = r"Y:\Smile OS\TU-HANH\clip-mxd\giong-anh-tuan"
B_TUAN = r"Y:\Smile OS\TU-HANH\clip-mxd\bo-dung\bo-dung-clip\giong-anh-tuan-v2"
DICH_RMS = 0.08  # chuẩn âm lượng từng câu (RMS) để 2 giọng bằng nhau; dung.mjs chuẩn -14 LUFS cả bài

def nap_giong(tts, loai):
    if loai == "nam":
        try:
            sys.path.insert(0, D_FBANK); import fbank_numpy; fbank_numpy.cai()
            cen = np.load(B_TUAN + r"\cen.npy").reshape(-1)
            emb, codes = tts._enroll_reference(B_TUAN + r"\mau.wav", denoise=True, use_ref_codes=True)
            V = {"speaker_emb": (cen * np.linalg.norm(emb)).astype(np.float32), "codes": codes}
            tts.infer("Thử giọng.", voice=V, temperature=1.0)
            return "anh Tuấn (clone)", V, {"temperature": 1.0}
        except Exception as e:
            print("giong anh Tuan loi:", repr(e), "-> Thai Son", flush=True)
            return "Thái Sơn (dự phòng)", tts.get_preset_voice("Thái Sơn"), {}
    try:
        return "Mỹ Duyên", tts.get_preset_voice("Mỹ Duyên"), {}
    except Exception as e:
        print("Mỹ Duyên loi:", repr(e), "-> Thục Đoan", flush=True)
        return "Thục Đoan (dự phòng)", tts.get_preset_voice("Thục Đoan"), {}

def chuan_am_luong(a):
    r = float(np.sqrt(np.mean(a ** 2))) if len(a) else 0
    if r < 1e-6: return a
    a = a * (DICH_RMS / r)
    p = np.abs(a).max()
    return a * (0.97 / p) if p > 0.97 else a

# ---------- chạy ----------
import vieneu
t0 = time.time()
tts = vieneu.Vieneu()
SR = getattr(tts, "sample_rate", None) or 48000
GIONG = {}  # nạp 1 lần, dùng cho mọi kịch bản

def canh_cua(kb):
    mac_dinh = "nu" if A.giong.lower() in ("nu", "nữ") else "nam"
    return [(c["loi"], ("nu" if str(c.get("giong", mac_dinh)).lower() in ("nu", "nữ") else "nam")) for c in kb["canh"]]

def da_doc_dung(kb, ra):
    """Đã đủ tệp giọng và lời trong doc.json khớp lời kịch bản thì bỏ qua."""
    p = os.path.join(ra, "doc.json")
    if not os.path.exists(p): return False
    try: cu = [c["goc"] for c in json.load(open(p, encoding="utf-8"))["cau"]]
    except Exception: return False
    return cu == [c for c, _ in canh_cua(kb)] and all(os.path.exists(os.path.join(ra, "%02d.wav" % i)) for i in range(1, len(cu) + 1))

def doc_mot(kich_ban, ra, chi_cau=0):
    kb = json.load(open(kich_ban, encoding="utf-8"))
    CANH = canh_cua(kb)
    if chi_cau: CANH = CANH[:chi_cau]
    os.makedirs(ra, exist_ok=True)
    for loai in sorted(set(l for _, l in CANH)):
        if loai not in GIONG:
            GIONG[loai] = nap_giong(tts, loai)
            print("nap giong %s: %s (%.1fs)" % (loai, GIONG[loai][0], time.time() - t0), flush=True)
    t1 = time.time(); nhat_ky = []
    for i, (c, loai) in enumerate(CANH, 1):
        ten, V, kw = GIONG[loai]
        d = chuan_hoa(c); t = time.time()
        a = chuan_am_luong(cat_lang(np.asarray(tts.infer(d, voice=V, **kw), dtype=np.float32), SR))
        sf.write(os.path.join(ra, "%02d.wav" % i), a, SR)
        nhat_ky.append({"so": i, "giong": ten, "goc": c, "doc": d, "giay": round(len(a) / SR, 2)})
        print("%02d [%s] %.1fs dai %.2fs | %s" % (i, loai, time.time() - t, len(a) / SR, d), flush=True)
    json.dump({"giong": {k: GIONG[k][0] for k in sorted(set(l for _, l in CANH))}, "cau": nhat_ky},
              open(os.path.join(ra, "doc.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    return time.time() - t1

if A.tu is None:  # 1 kịch bản
    doc_mot(A.kich_ban, A.ra, A.chi_cau)
else:  # lô: kich_ban = thư mục kịch bản, ra = thư mục giọng gốc (mỗi đề 1 thư mục NNN)
    import glob
    xong = 0; tong = 0.0
    for kb_p in sorted(glob.glob(os.path.join(A.kich_ban, "*.json"))):
        try: n = int(os.path.basename(kb_p)[:3])
        except ValueError: continue
        if not A.tu <= n <= A.den: continue
        ra = os.path.join(A.ra, "%03d" % n)
        kb = json.load(open(kb_p, encoding="utf-8"))
        if da_doc_dung(kb, ra): print("%03d: da co giong, bo qua" % n, flush=True); continue
        try:
            g = doc_mot(kb_p, ra); xong += 1; tong += g
            print("%03d: XONG %.0fs | lo %d de, tb %.0fs/de" % (n, g, xong, tong / xong), flush=True)
        except Exception as e:
            print("%03d: LOI %r" % (n, e), flush=True)
print("TONG %.1fs" % (time.time() - t0), flush=True)
