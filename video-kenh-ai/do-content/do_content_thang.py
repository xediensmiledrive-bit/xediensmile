#!/usr/bin/env python3
"""Dò content thắng trên YouTube (Shorts + video) cho từng đề kênh Khám Phá AI, không tốn token.
Chạy: python do_content_thang.py [de.csv] [ra.json]   (cần: pip install yt-dlp)
Mỗi đề tìm 2 truy vấn (đề gốc + từ khóa ngắn), lấy 20 kết quả/truy vấn: tiêu đề, link, lượt xem, độ dài, kênh, ngày.
Ghi dần vào ra.json (chạy lại thì bỏ qua đề đã có)."""
import csv, json, os, re, subprocess, sys, time
GOC = os.path.dirname(os.path.abspath(__file__))
DE = sys.argv[1] if len(sys.argv) > 1 else os.path.join(GOC, "kenh-ai-300-de.csv")
RA = sys.argv[2] if len(sys.argv) > 2 else os.path.join(GOC, "content-thang.json")
kq = json.load(open(RA, encoding="utf-8")) if os.path.exists(RA) else {}
BO = set("của mình bạn cho và là có không được thế nào như sao khi một những với từ trong để thì bị ra đi gì nên hay".split())
def ngan(de):
    w = [x for x in re.split(r"[\s:,.?!]+", de.lower()) if x and x not in BO]
    return " ".join(w[:5])
def tim(q, n=20):
    try:
        out = subprocess.run([sys.executable, "-m", "yt_dlp", f"ytsearch{n}:{q}", "--flat-playlist", "-J", "--no-warnings"],
                             capture_output=True, text=True, timeout=120).stdout
        d = json.loads(out or "{}")
    except Exception as e:
        print("lỗi", q, e); return []
    r = []
    for e in d.get("entries") or []:
        r.append({"tieu_de": e.get("title"), "link": e.get("url") or f"https://www.youtube.com/watch?v={e.get('id')}",
                  "view": e.get("view_count"), "giay": e.get("duration"), "kenh": e.get("channel") or e.get("uploader")})
    return r
rows = list(csv.DictReader(open(DE, encoding="utf-8-sig"), delimiter=";"))
for i, r in enumerate(rows):
    so = r["so"]
    if so in kq: continue
    ds = tim(r["de"]) + tim(ngan(r["de"]))
    seen, uniq = set(), []
    for x in sorted(ds, key=lambda x: -(x["view"] or 0)):
        if x["link"] in seen: continue
        seen.add(x["link"]); uniq.append(x)
    kq[so] = {"de": r["de"], "nhom": r["nhom"], "truy_van": [r["de"], ngan(r["de"])], "top": uniq[:8],
              "tong_view_top5": sum((x["view"] or 0) for x in uniq[:5])}
    json.dump(kq, open(RA, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"{so}/{len(rows)} {r['de'][:40]} -> top {uniq[0]['view'] if uniq else 0}", flush=True)
    time.sleep(1.5)
print("xong", len(kq))
