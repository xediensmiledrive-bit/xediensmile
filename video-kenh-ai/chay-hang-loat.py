#!/usr/bin/env python3
"""Chạy hàng loạt kênh Khám Phá AI trên máy nhà: đọc giọng VieNeu rồi dựng từng kịch bản.
Dùng: python chay-hang-loat.py [--tu 1] [--den 300] [--ra Y:/CLAUDE/video-kenh-ai/ra] [--py-vieneu <python venv>]
- Bỏ qua clip đã có (001.mp4 tồn tại) và kịch bản thiếu can_cu.
- Ghi tiến độ vào <ra>/tien-do.json (xong, lỗi, thời gian) để luồng đọc.
- Có tệp <ra>/DUNG thì dừng sau clip đang làm (dừng khi chạm hạn mức)."""
import argparse, glob, json, os, subprocess, sys, time
GOC = os.path.dirname(os.path.abspath(__file__))
ap = argparse.ArgumentParser()
ap.add_argument("--tu", type=int, default=1); ap.add_argument("--den", type=int, default=300)
ap.add_argument("--ra", default="Y:/CLAUDE/video-kenh-ai/ra")
ap.add_argument("--giong-goc", default="Y:/CLAUDE/video-kenh-ai/giong")
ap.add_argument("--chi-giong", action="store_true", help="chỉ đọc giọng, chưa dựng")
ap.add_argument("--py-vieneu", default="Y:/CLAUDE/vieneu-nghe-thu/venv/Scripts/python.exe")
A = ap.parse_args()
BM = os.path.join(GOC, "bo-may"); os.makedirs(A.ra, exist_ok=True)
TD = os.path.join(A.ra, "tien-do.json")
td = json.load(open(TD, encoding="utf-8")) if os.path.exists(TD) else {"xong": [], "loi": {}}
def luu(): json.dump(td, open(TD, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
for kb in sorted(glob.glob(os.path.join(BM, "kich-ban", "kenh-ai", "*.json"))):
    n = int(os.path.basename(kb)[:3])
    if not A.tu <= n <= A.den: continue
    if os.path.exists(os.path.join(A.ra, "DUNG")): print("Thấy tệp DUNG, dừng."); break
    ra = os.path.join(A.ra, f"{n:03d}.mp4")
    if os.path.exists(ra): continue
    k = json.load(open(kb, encoding="utf-8"))
    if not k.get("can_cu"): td["loi"][str(n)] = "thiếu can_cu"; luu(); continue
    bd = time.time(); gd = os.path.join(A.giong_goc, f"{n:03d}")
    try:
        if len(glob.glob(os.path.join(gd, "*.wav"))) != len(k["canh"]):
            subprocess.run([A.py_vieneu, os.path.join(GOC, "doc_giong_kb.py"), kb, gd], check=True)
        if A.chi_giong: print(f"{n:03d}: đã có giọng"); continue
        subprocess.run(["node", "dung.mjs", kb, "--giong", gd, "--ra", ra], cwd=BM, check=True)
        if not os.path.exists(ra): raise RuntimeError("không thấy tệp ra (có thể bị đổi đuôi -chua-giong/-chua-can-cu)")
        td["xong"].append({"so": n, "giay": round(time.time() - bd), "luc": time.strftime("%H:%M")}); td["loi"].pop(str(n), None)
    except Exception as e:
        td["loi"][str(n)] = str(e)[:200]
    luu(); print(f"{n:03d}: {len(td['xong'])} xong, {len(td['loi'])} lỗi", flush=True)
print("Hết lượt.", len(td["xong"]), "xong")
