# Chuyển kịch bản gọn (.gon) thành NNN.json + NNN-doc.md (định dạng như 002/030). Dùng: python3 gon2json.py a.gon b.gon ... --ra <thu-muc kich-ban>
# .gon: dòng đầu "!ten=..", "!so_de=..", "!phong_cach=..", "!phu=a,b", "!tren=..", "!duoi=..", "!ghi_chu=..", "!kiem=ý|nguồn"
# "@Tên chương"; cảnh: "Q|lời|english|tựa|hinh1,hinh2|số" (Q = Mỹ Duyên nữ, A = anh Tuấn nam)
import sys, json, re, os
HINH = set("nguoi nguoi-non nha cua-hang xe-dap xe-dien mat-troi trang may sao dong-ho khien tim dia-cau chip-ai bieu-do cau-thang cua tien toa-nha ghim dien-thoai bong-den ten-lua tay pin cay muc-tieu".split())
args = sys.argv[1:]; ra = args[args.index("--ra")+1]; tep = args[:args.index("--ra")]
D = {d["so"]: d for d in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "de-50.json"), encoding="utf-8"))}
loi = []
for t in tep:
    h = {"phu": [], "kiem": []}; canh = []; ch = ""; n = 0
    for d in open(t, encoding="utf-8").read().splitlines():
        d = d.strip()
        if not d: continue
        if d.startswith("!"):
            k, _, v = d[1:].partition("=")
            if k == "kiem": y, _, ng = v.partition("|"); h["kiem"].append({"y": y.strip(), "nguon": ng.strip()})
            elif k == "phu": h["phu"] = [x.strip() for x in v.split(",") if x.strip()]
            else: h[k] = v.strip()
            continue
        if d.startswith("@"): n += 1; ch = f"Khám Phá AI · {n:02d} {d[1:].strip()}"; continue
        p = [x.strip() for x in d.split("|")]
        if p[0] not in ("Q", "A") or len(p) < 4: loi.append(f"{t}: dòng lạ: {d[:60]}"); continue
        c = {"giong": "nu" if p[0] == "Q" else "nam", "loi": p[1], "loi_en": p[2], "tieu_de": p[3]}
        if len(p) > 4 and p[4]:
            hh = [x.strip() for x in p[4].split(",") if x.strip()]
            bad = [x for x in hh if x not in HINH]
            if bad: loi.append(f"{t}: hình lạ {bad}")
            c["hinh"] = [x for x in hh if x in HINH][:3]
        if len(p) > 5 and p[5]: c["so"] = p[5]; c["nhan_manh"] = [p[5]]
        c["chuong"] = ch
        if "—" in c["loi"] + c["tieu_de"] + c["loi_en"]: loi.append(f"{t}: gạch dài")
        if len(c["tieu_de"]) > 22: loi.append(f"{t}: tựa dài: {c['tieu_de']}")
        if len(c["loi"].split()) > 34: loi.append(f"{t}: câu dài: {c['loi'][:50]}")
        if re.search(r"\b0\d{8,10}\b|\d{3,4}[ .]\d{3}[ .]\d{3,4}", c["loi"]): loi.append(f"{t}: nghi số điện thoại")
        if re.search(r"\d+/\d+", c["loi"]): loi.append(f"{t}: có dạng a/b (giọng đọc 'trên'): {c['loi'][:50]}")
        canh.append(c)
    so = int(h["so_de"]); de = D[so]
    chu = sum(len(c["loi"].split()) for c in canh)
    if not any("CoreSol" in c["loi"] for c in canh[-6:]): loi.append(f"{t}: thiếu câu kéo về CoreSol ở kết")
    if not (1250 <= chu <= 1800): loi.append(f"{t}: {chu} chữ (chuẩn 1.450-1.600)")
    kb = {"ten": h.get("ten", de["de"]), "so_de": so, "kenh": "kenh-ai", "ten_kenh": "Khám Phá AI", "loai": "video-dai", "kho": "16:9",
          "phong_cach": h.get("phong_cach", de["phong_cach"]), "phong_cach_phu": h["phu"], "nghi": 0.45,
          "dong_tren": h.get("tren", ""), "dong_duoi": h.get("duoi", ""), "can_cu": de["can_cu"], "nguon_kiem": h["kiem"],
          "ghi_chu": h.get("ghi_chu", "Không số điện thoại, không logo Balamat/hoanhi."), "canh": canh}
    json.dump(kb, open(os.path.join(ra, f"{so:03d}.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    md = [f"# Kịch bản đề {so}: {kb['ten']}", "", f"Khổ 16:9, khuôn chính {kb['phong_cach']}, {len(canh)} cảnh, {chu} chữ, khoảng {chu/3.18/60:.1f} phút. Mỹ Duyên hỏi, anh Tuấn đáp.", ""]
    md.append("**Căn cứ:** " + "; ".join(f"[{c.get('tieu_de','')}]({c['link']}) {c.get('luot_xem','')} view" for c in de["can_cu"]))
    md.append("\n**Nguồn kiểm:** " + "; ".join(f"{k['y']} ({k['nguon']})" for k in h["kiem"]) + "\n")
    cu = None
    for c in canh:
        if c["chuong"] != cu: cu = c["chuong"]; md.append(f"\n### {cu.split('· ')[1]}\n")
        md.append(f"- **{'Mỹ Duyên' if c['giong']=='nu' else 'Anh Tuấn'}:** {c['loi']}  \n  _{c['loi_en']}_")
    open(os.path.join(ra, f"{so:03d}-doc.md"), "w", encoding="utf-8").write("\n".join(md) + "\n")
    print(f"{so:03d}: {len(canh)} cảnh, {chu} chữ, ~{chu/3.18/60:.1f} phút")
print("\n".join(loi) or "ok")
