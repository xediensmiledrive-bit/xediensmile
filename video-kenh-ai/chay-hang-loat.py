#!/usr/bin/env python3
"""Chạy hàng loạt kênh Khám Phá AI trên máy nhà: đọc giọng VieNeu rồi dựng từng kịch bản.
Dùng: python chay-hang-loat.py [--tu 1] [--den 300] [--ra Y:/CLAUDE/video-kenh-ai/ra] [--py-vieneu <python venv>]
- Bỏ qua clip đã có (001.mp4 tồn tại) và kịch bản thiếu can_cu.
- Ghi tiến độ vào <ra>/tien-do.json (xong, lỗi, thời gian) để luồng đọc.
- Có tệp <ra>/DUNG thì dừng sau clip đang làm (dừng khi chạm hạn mức).
- Chạy song song với lô đọc giọng: python chay-hang-loat.py --tu 1 --den 300 --chi-dung --cho-ffmpeg --lap"""
import argparse, glob, json, os, subprocess, sys, time
GOC = os.path.dirname(os.path.abspath(__file__))
ap = argparse.ArgumentParser()
ap.add_argument("--tu", type=int, default=1); ap.add_argument("--den", type=int, default=300)
ap.add_argument("--ra", default="Y:/CLAUDE/video-kenh-ai/ra")
ap.add_argument("--giong-goc", default="Y:/CLAUDE/video-kenh-ai/giong")
ap.add_argument("--chi-giong", action="store_true", help="chỉ đọc giọng, chưa dựng")
ap.add_argument("--py-vieneu", default="Y:/CLAUDE/vieneu-nghe-thu/venv/Scripts/python.exe")
ap.add_argument("--chi-dung", action="store_true",
                help="chỉ dựng clip đã có giọng khớp lời (doc.json), không tự đọc giọng; dùng khi lô đọc giọng chạy riêng")
ap.add_argument("--cho-ffmpeg", action="store_true",
                help="trước mỗi clip chờ tới khi máy không còn ffmpeg của luồng khác (luật máy nhà: không chạy 2 ffmpeg cùng lúc)")
ap.add_argument("--lap", action="store_true", help="quét lại tới khi dựng đủ (chờ giọng đọc xong dần)")
ap.add_argument("--so-le", action="store_true",
                help="chạy so le với lô đọc giọng: lô giọng còn chạy hoặc RAM trống < 3 GB thì chờ (quét 60 giây)")
ap.add_argument("--theo-tai", action="store_true",
                help="tự chọn theo tải máy trước mỗi clip: RAM trống >= 6 GB và tổng ffmpeg <= 2 thì dựng song song; "
                     "RAM trống < 4 GB thì chờ máy hết ffmpeg; ở giữa thì giữ chế độ đang dùng")
ap.add_argument("--bo-khuon", default="", help="tạm bỏ qua các khuôn này, cách nhau dấu phẩy, vd 05,14 (đang chờ sửa lỗi khuôn)")
A = ap.parse_args()

def giong_san(k, gd):
    p = os.path.join(gd, "doc.json")
    if not os.path.exists(p): return False
    try: cu = [c["goc"] for c in json.load(open(p, encoding="utf-8"))["cau"]]
    except Exception: return False
    return cu == [c["loi"] for c in k["canh"]] and len(glob.glob(os.path.join(gd, "*.wav"))) == len(k["canh"])

def cho_ffmpeg():
    dau = time.time(); bao = False
    while True:
        out = subprocess.run(["tasklist", "/FI", "IMAGENAME eq ffmpeg.exe", "/NH"], capture_output=True, text=True).stdout
        if "ffmpeg.exe" not in out.lower(): break
        if not bao: print("  chờ ffmpeg luồng khác...", flush=True); bao = True
        time.sleep(5)
    if bao: print("  đã chờ %.0fs" % (time.time() - dau), flush=True)

def ram_trong_gb():
    out = subprocess.run(["powershell", "-NoProfile", "-Command", "(Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory"],
                         capture_output=True, text=True).stdout.strip()
    try: return int(out) / 1048576
    except ValueError: return 99.0

def so_ffmpeg():
    out = subprocess.run(["tasklist", "/FI", "IMAGENAME eq ffmpeg.exe", "/NH"], capture_output=True, text=True).stdout.lower()
    return out.count("ffmpeg.exe")

def dang_doc_giong():
    out = subprocess.run(["powershell", "-NoProfile", "-Command",
                          "@(Get-CimInstance Win32_Process -Filter \"Name='python.exe'\" | ?{$_.CommandLine -match 'doc_giong_kb'}).Count"],
                         capture_output=True, text=True).stdout.strip()
    try: return int(out or 0) > 0
    except ValueError: return False

def cho_so_le():
    """Kênh AI mỗi lúc chỉ 1 việc nặng: chờ lô đọc giọng xong; RAM trống dưới 3 GB thì chờ (quét 60 giây)."""
    dau = time.time(); bao = ""
    while True:
        if dang_doc_giong(): ly_do = "đang đọc giọng"
        elif ram_trong_gb() < 3: ly_do = "RAM trống dưới 3 GB"
        else: break
        if ly_do != bao: print(f"  tạm chờ: {ly_do}", flush=True); bao = ly_do
        time.sleep(60)
    if bao: print("  hết chờ sau %.0f phút" % ((time.time() - dau) / 60), flush=True)

CHE_DO = {"song_song": False}
def theo_tai():
    ram, ff = ram_trong_gb(), so_ffmpeg()
    cu = CHE_DO["song_song"]
    if ram >= 6 and ff <= 2: CHE_DO["song_song"] = True
    elif ram < 4: CHE_DO["song_song"] = False
    if CHE_DO["song_song"] != cu:
        print(f"  ĐỔI CHẾ ĐỘ: {'song song' if CHE_DO['song_song'] else 'chờ'} (RAM trống {ram:.1f} GB, {ff} ffmpeg)", flush=True)
    if not CHE_DO["song_song"]:
        cho_ffmpeg()
        # chờ xong mà RAM vẫn quá thấp thì đợi thêm
        while ram_trong_gb() < 2: time.sleep(10)
BM = os.path.join(GOC, "bo-may"); os.makedirs(A.ra, exist_ok=True)
TD = os.path.join(A.ra, "tien-do.json")
td = json.load(open(TD, encoding="utf-8")) if os.path.exists(TD) else {"xong": [], "loi": {}}
def luu(): json.dump(td, open(TD, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
def mot_luot():
    """Trả về số clip còn chờ giọng (0 = hết việc)."""
    con_cho = 0
    for kb in sorted(glob.glob(os.path.join(BM, "kich-ban", "kenh-ai", "*.json"))):
        n = int(os.path.basename(kb)[:3])
        if not A.tu <= n <= A.den: continue
        if os.path.exists(os.path.join(A.ra, "DUNG")): print("Thấy tệp DUNG, dừng."); return -1
        ra = os.path.join(A.ra, f"{n:03d}.mp4")
        if os.path.exists(ra): continue
        k = json.load(open(kb, encoding="utf-8"))
        if not k.get("can_cu"): td["loi"][str(n)] = "thiếu can_cu"; luu(); continue
        if A.bo_khuon and str(k.get("phong_cach", ""))[:2] in A.bo_khuon.split(","): continue
        if str(n) in td["loi"] and A.lap and td["loi"][str(n)] != "thiếu can_cu" and td.get("thu", {}).get(str(n), 0) >= 2: continue
        bd = time.time(); gd = os.path.join(A.giong_goc, f"{n:03d}")
        if A.chi_dung and not giong_san(k, gd): con_cho += 1; continue
        try:
            if not A.chi_dung and len(glob.glob(os.path.join(gd, "*.wav"))) != len(k["canh"]):
                subprocess.run([A.py_vieneu, os.path.join(GOC, "doc_giong_kb.py"), kb, gd], check=True)
            if A.chi_giong: print(f"{n:03d}: đã có giọng"); continue
            if A.so_le: cho_so_le()
            if A.theo_tai: theo_tai()
            elif A.cho_ffmpeg: cho_ffmpeg()
            subprocess.run(["node", "dung.mjs", kb, "--giong", gd, "--ra", ra], cwd=BM, check=True)
            if not os.path.exists(ra): raise RuntimeError("không thấy tệp ra (có thể bị đổi đuôi -chua-giong/-chua-can-cu)")
            td["xong"].append({"so": n, "giay": round(time.time() - bd), "luc": time.strftime("%H:%M")}); td["loi"].pop(str(n), None)
        except Exception as e:
            td["loi"][str(n)] = str(e)[:200]
            td.setdefault("thu", {})[str(n)] = td.get("thu", {}).get(str(n), 0) + 1
        luu(); print(f"{n:03d}: {len(td['xong'])} xong, {len(td['loi'])} lỗi", flush=True)
    return con_cho

while True:
    c = mot_luot()
    if c <= 0 or not A.lap: break
    print(f"Còn {c} clip chờ giọng, quét lại sau 60 giây.", flush=True); time.sleep(60)
print("Hết lượt.", len(td["xong"]), "xong")
