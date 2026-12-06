#!/usr/bin/env python3
"""Đổi tệp kịch bản gọn (nguon/*.txt) thành JSON cho bộ máy vẽ code.
Dòng '## 001 | Đề | [khuôn]' mở clip. Mỗi cảnh: 'A: câu | english | tiêu đề | hinh,hinh | nhãn;nhãn | số'
A = giọng nam (clone anh Tuấn), B = giọng nữ. Các trường sau câu là tuỳ chọn."""
import json, re, sys, glob, os, csv
GOC = os.path.dirname(os.path.abspath(__file__))
# Kênh AI giữ 10, 06, 05 + 11-14 (CoreSol giữ 01, 02, 03, 07, 08, 09; 04 để Smile). Chưa có 11-14 thì lùi về 3 khuôn.
CO = sorted(f[:-3] for f in os.listdir(os.path.join(GOC, "bo-may", "phong-cach")) if f.endswith(".js"))
KHUON7 = ["10-chu-dong-ap-phich", "06-tro-choi-dien-tu", "05-ban-ve-ky-thuat"] + [x for x in CO if x[:2] in ("14", "15")]
KHUON = KHUON7
HINH = set("nguoi nguoi-non nha cua-hang xe-dap xe-dien mat-troi trang may sao dong-ho khien tim dia-cau chip-ai bieu-do cau-thang cua tien toa-nha ghim dien-thoai bong-den ten-lua tay pin cay muc-tieu".split())
TU = [("chi phí|tiền|giá|đồng|tín dụng|thu nhập|bán|kiếm", "tien"), ("giờ|đêm|phút|ngày|lịch|giây|sáng", "dong-ho"),
      ("an toàn|chặn|cổng|bảo mật|khóa|luật|quyền", "khien"), ("ý tưởng|bài học|mẹo|nghĩ|hiểu", "bong-den"),
      ("điện thoại|app|zalo|tiktok|facebook|telegram|tin nhắn", "dien-thoai"), ("số liệu|lượt xem|báo cáo|đo|bảng|tăng", "bieu-do"),
      ("doanh nghiệp|công ty|coresol|văn phòng", "toa-nha"), ("mục tiêu|đúng|chọn", "muc-tieu"), ("nhanh|ra mắt|mở rộng|phát triển", "ten-lua"),
      ("bạn|người|khách|mình", "nguoi"), ("web|mạng|internet|đăng", "dia-cau"), ("máy|ai|agent|code|giọng", "chip-ai"),
      ("theo dõi|cộng đồng|thích|cảm ơn", "tim"), ("bước|lộ trình|học", "cau-thang")]
de = {r["so"]: r for r in csv.DictReader(open(os.path.join(GOC, "..", "de.csv") if os.path.exists(os.path.join(GOC, "..", "de.csv")) else "/mnt/project-files/video-chu-de/kenh-ai-300-de.csv", encoding="utf-8-sig"), delimiter=";")}
def tu_hinh(cau):
    s = cau.lower(); r = []
    for k, h in TU:
        if re.search(k, s) and h not in r: r.append(h)
        if len(r) == 2: break
    return r or ["sao"]
CT = os.path.join(GOC, "do-content", "content-thang.json")
ct = json.load(open(CT, encoding="utf-8")) if os.path.exists(CT) else {}
TAY = os.path.join(GOC, "do-content", "can-cu-tay.json")
tay = json.load(open(TAY, encoding="utf-8")) if os.path.exists(TAY) else {}
THAY = os.path.join(GOC, "do-content", "de-thay.json")   # đề thay (không có căn cứ thì thay): {số: nhóm mới}
thay = json.load(open(THAY, encoding="utf-8")) if os.path.exists(THAY) else {}
loi = []; ra = os.path.join(GOC, "bo-may", "kich-ban", "kenh-ai"); os.makedirs(ra, exist_ok=True); dem = 0
for tep in sorted(glob.glob(os.path.join(GOC, "nguon", "*.txt"))):
    clip = None
    def xong(c):
        global dem
        if not c: return
        n = int(c["so_de"]); nhom = thay.get(str(n)) or de.get(str(n), {}).get("nhom", "")
        if not 6 <= len(c["canh"]) <= 14: loi.append(f"{n}: {len(c['canh'])} cảnh")
        c["canh"][0]["chuong"] = "Khám Phá AI · " + nhom
        if c["phong_cach"].startswith("14"):
            t = c["ten"]; w = t.split(":", 1) if ":" in t else None
            if not w: x = t.split(); h = (len(x) + 1) // 2; w = [" ".join(x[:h]), " ".join(x[h:])]
            c["dong_tren"], c["dong_duoi"] = w[0].strip(), w[1].strip(); c["ten_kenh"] = "Khám Phá AI"
        cc = ct.get(str(n))
        if str(n) in tay: c["can_cu"] = [dict(x, nen_tang="YouTube") for x in tay[str(n)]]
        elif cc and False: c["can_cu"] = [{"link": x["link"], "nen_tang": "YouTube Shorts" if (x.get("giay") or 999) <= 180 else "YouTube", "luot_xem": x["view"], "tieu_de": x["tieu_de"]} for x in cc["top"][:3] if x.get("view")]
        else: loi.append(f"{n}: chưa có căn cứ content thắng")
        KET = [("Theo dõi Khám Phá AI để xem tiếp nhé.", "Follow Khám Phá AI for more."), ("Mình là Khám Phá AI, hẹn bạn clip sau.", "This is Khám Phá AI. See you next time."),
               ("Khám Phá AI, chuyện thật về AI mỗi ngày.", "Khám Phá AI: real AI stories, daily.")]
        v, e = KET[n % 3]; c["canh"].append({"loi": v, "loi_en": e, "giong": "nam" if c["canh"][-1]["giong"] == "nu" else "nu", "tieu_de": "Khám Phá AI", "hinh": ["chip-ai", "tim"]})
        json.dump(c, open(os.path.join(ra, f"{n:03d}.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1); dem += 1
    for dong in open(tep, encoding="utf-8"):
        dong = dong.strip()
        if not dong or dong.startswith("#!"): continue
        if "—" in dong or "–" in dong: loi.append(f"gạch dài: {dong[:40]}")
        if dong.startswith("##"):
            xong(clip); p = [x.strip() for x in dong[2:].split("|")]; n = int(p[0])
            k = KHUON[(n - 1) % len(KHUON)] if len(p) < 3 or not p[2] else next(x for x in KHUON if x.startswith(p[2]))
            clip = {"ten": p[1], "so_de": n, "kenh": "kenh-ai", "ten_kenh": "Khám Phá AI", "nguon": "kinh nghiệm hệ thống thật của anh Tuấn; số liệu chỉ lấy từ bàn giao/hệ thống",
                    "phong_cach": k, "nghi": 0.4, "canh": []}; continue
        m = re.match(r"([AB]):\s*(.*)", dong)
        if not m: loi.append("dòng lạ: " + dong[:50]); continue
        f = [x.strip() for x in m.group(2).split("|")] + [""] * 6
        c = {"loi": f[0], "giong": "nam" if m.group(1) == "A" else "nu"}
        if f[1]: c["loi_en"] = f[1]
        c["tieu_de"] = f[2] or " ".join(f[0].split()[:3]).rstrip(",.:?!")
        h = [x for x in f[3].split(",") if x] or tu_hinh(f[0])
        bad = [x for x in h if x not in HINH]
        if bad: loi.append(f"hình lạ {bad} ở: {f[0][:30]}"); h = [x for x in h if x in HINH] or ["sao"]
        c["hinh"] = h[:3]
        if f[4]: c["nhan"] = [x for x in f[4].split(";") if x][:3]
        if f[5]: c["so"] = f[5]
        if len(f[0].split()) > 16: loi.append(f"câu dài: {f[0][:40]}")
        clip["canh"].append(c)
    xong(clip)
print(f"{dem} kịch bản"); print("\n".join(loi) or "không lỗi")
