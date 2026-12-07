# Sinh kịch bản JSON kênh Thầy Kỳ Tuấn từ file .txt gọn.
# Dòng "@31|3" mở đề 31 khuôn 3. Dòng cảnh: loi|tieu_de|so|ma|chuong|hinh
import json, sys, os, re
CHOT = "Thầy Kỳ Tuấn Xe Điện, muốn đi xa, bán xe thật thà."
# 6 phong cách xoay (anh cho 5-7/kênh, 07/12): mỗi khuôn 1-2 phong cách, xen theo số đề chẵn lẻ
PC = {1: ["02-bang-trang", "01-phim-tu-lieu"], 2: ["04-giay-cat", "04-giay-cat"], 3: ["10-chu-dong-ap-phich", "05-ban-ve-ky-thuat"], 4: ["07-mo-hinh-3d", "07-mo-hinh-3d"]}
TEN_K = {1: "K1 Thầy giảng", 2: "K2 Tình huống", 3: "K3 Ba điều", 4: "K4 Hỏi đáp"}
Y = 0.646
def nguoi(tt, x, vao=0.0, **k): return {"nguoi": tt, "x": x, "y": Y, "co": k.pop("co", 2.25), "vao": vao, **k}
def vat(v, x, vao=0.0, **k): return {"vat": v, "x": x, "y": Y, "co": k.pop("co", 1.0), "vao": vao, **k}
def ma_canh(ma, i):
    bien = "TIỆM XE ĐIỆN"
    M = {
     "T": ("ngay", ["cua-hang", "nguoi"], [vat("cua-hang", .4, co=1.05, bien=bien), nguoi("dung", .76, .2, huong=-1)]),
     "N": ("ngay", ["nguoi", "bong-den"], [nguoi("chi", .3), {"nhan": "Thầy", "x": .3, "y": .38, "vao": .5}]),
     "H": ("sang", ["nguoi", "xe-dien"], [vat("xe-dien", .76, co=.8), nguoi("trao", .3, .1), nguoi("dung", .55, .25, huong=-1, toc=True)]),
     "B": ("chieu", ["nguoi", "dong-ho"], [nguoi("buon", .55), vat("ghe", .22, .2)]),
     "X": ("sang", ["xe-dien", "khien"], [vat("xe-dien", .22, co=.68), vat("xe-dien", .52, .15, co=.68), vat("xe-dien", .82, .3, co=.68)]),
     "XN": ("ngay", ["xe-dien", "nguoi"], [nguoi("dung", .3), vat("xe-dien", .7, .2, co=.85, mau=True)]),
     "D": ("dem", ["cua-hang", "trang"], [vat("cua-hang", .45, co=1.1, bien=bien), vat("den-duong", .86, .2)]),
     "G": ("ngay", ["cua-hang", "muc-tieu"], [vat("cua-hang", .4, co=1.05, bien=bien), nguoi("chi", .78, .25, huong=-1)]),
     "K": ("sang", ["nguoi", "cua-hang"], [vat("cua-hang", .3, co=1.0, bien=bien), nguoi("di", .75, .1, huong=-1)]),
     "P": ("sang", ["dien-thoai", "nguoi"], [vat("ban", .5, co=1.0), vat("laptop", .5, .1, y=0.56, co=.9), nguoi("go-may", .3, .15)]),
     "TI": ("chieu", ["tien", "nguoi"], [nguoi("dung", .4), vat("vali", .72, .2)]),
     "S": ("dem", ["pin", "xe-dien"], [vat("xe-dien", .55, co=.9, mau=True), vat("den-duong", .15, .1)]),
     "O": ("ngay", ["toa-nha", "xe-dien"], [vat("nha-pho", .5, co=1.1, khong_nay=True, xa=True), vat("xe-dien", .3, .2, co=.7), vat("xe-dien", .7, .3, co=.7)]),
     "C": ("dem", ["sao", "nguoi"], [nguoi("buon", .6, co=2.2), vat("xe-dien", .25, .2, co=.75)]),
     "V": ("ngay", ["nguoi", "tim"], [nguoi("vay", .5), vat("cay", .15, .2), vat("cay", .85, .3)]),
     "Q": ("sang", ["cau-thang", "nguoi"], [vat("cau-thang", .5, co=1.0), nguoi("leo", .4, .2, co=2.0)]),
    }
    nen, hinh, dung = M.get(ma, M["N"])
    dung = [dict(d) for d in dung]
    for d in dung:
        if "y" in d and d.get("vat") == "laptop": pass
    return nen, hinh, dung
def doc(tep):
    ds, cur = [], None
    for ln in open(tep, encoding="utf-8"):
        ln = ln.rstrip("\n").strip()
        if not ln or ln.startswith("#"): continue
        if ln.startswith("@"):
            so, k = ln[1:].split("|")[:2]; cur = {"so": int(so), "k": int(k), "canh": []}; ds.append(cur); continue
        if ln.startswith("!"):  # !link|nen_tang|view|ghi chú : căn cứ content thắng
            p = [x.strip() for x in ln[1:].split("|")] + [""] * 4
            cur.setdefault("can_cu", []).append({"link": p[0], "nen_tang": p[1], "view": p[2], "ghi_chu": p[3]}); continue
        if ln.startswith(">"): cur["canh"][-1].append("EN:" + ln[1:].strip()); continue
        cur["canh"].append(ln.split("|"))
    return ds
def tao(d, ten_de, nhom):
    canh = []
    for i, f in enumerate(d["canh"]):
        en = next((x[3:] for x in f if x.startswith("EN:")), ""); f = [x for x in f if not x.startswith("EN:")]
        f += [""] * (6 - len(f)); loi, td, so, ma, ch, hi = [x.strip() for x in f[:6]]
        nen, hinh, dung = ma_canh(ma or "N", i)
        c = {"loi": loi, "nen": nen, "hinh": hi.split(",") if hi else hinh, "dung": dung}
        if en: c["loi_en"] = en
        if td: c["tieu_de"] = td
        if so: c["so"] = so
        if i == 0: c["chuong"] = "Thầy Kỳ Tuấn Xe Điện"
        if ch: c["chuong"] = ch
        canh.append(c)
    # Giọng: nam = giọng clone anh (Thầy), nu = giọng nữ chốt của kênh (khách, học trò, người kể)
    k = d["k"]; thay_vao = False
    for i, c in enumerate(canh):
        if k == 4: c["giong_doc"] = "nu" if (i == 0 or c["loi"].startswith("Thầy ơi")) else "nam"
        elif k == 2:
            if "Thầy" in c["loi"]: thay_vao = True
            c["giong_doc"] = "nam" if thay_vao else "nu"
        else: c["giong_doc"] = "nam"
    canh.append({"loi": CHOT, "giong_doc": "nam", "nen": "sang", "tieu_de": "Thầy Kỳ Tuấn Xe Điện", "loi_en": "Thay Ky Tuan EV: to go far, sell bikes honestly.", "ket": True, "hinh": ["xe-dien"],
                 "dung": [{"vat": "chim", "x": .15, "y": .2, "co": 1.3, "vao": 0, "khong_nay": True}, vat("xe-dien", .55, co=.95), {"nguoi": "lai-xe", "x": .55, "y": .62, "co": 2.2, "vao": .2}]})
    return {"ten": f"Đề {d['so']} - {ten_de}", "nhom": nhom, "nguon": "Kinh nghiệm mở tiệm (không số liệu)", "kenh": "thay-ky-tuan",
            "phong_cach": PC[d["k"]][d["so"] % 2 if d["so"] != 31 else 0], "khuon": TEN_K[d["k"]], "nghi": 0.45, "giong": f"giong/tkt-{d['so']}", "can_cu": d.get("can_cu", []), "canh": canh}

# 16-hoat-hinh-chibi (bo-may 2.3): K2 đề lẻ từ 201 trở đi (đề dưới 200 đã dựng rồi, giữ nguyên)
def dung_chibi(kb, d):
    nu = d["canh"][0][0].strip().split()[0] in ("Chị", "Cô", "Bà", "Em")
    KH = {"chibi": True, "toc": "dai" if nu else "ngan", "ao": "#f4a259" if not nu else "#ff8fab", "quan": "#3b5b9a"}
    TH = {"chibi": True, "toc": "ngan", "mau_toc": "#8a8a8a", "kinh": True, "rau": True, "ao": "#ffffff", "ghile": "#7a5230", "quan": "#3b3f55"}
    M = {  # ma: (boi_canh, mat, tu_the, cam, xe)
     "T": ("pho", "vui", "vay", "tim", 0), "H": ("cua-hang", "vui", "gio-tay", "tim", 1), "B": ("dem", "buon", "om-dau", "?", 0),
     "X": ("pho", "vui", "chi", "!", 1), "XN": ("cua-hang", "binh", "chi", "?", 1), "D": ("dem", "binh", "khoanh", "", 0),
     "G": ("cua-hang", "vui", "cam-tien", "tien", 0), "K": ("pho", "ngac", "di", "?", 0), "P": ("cua-hang", "binh", "chi", "!", 0),
     "TI": ("cua-hang", "binh", "cam-tien", "tien", 0), "S": ("toc-do", "ngac", "om-dau", "!", 0), "O": ("pho", "vui", "chi", "", 0),
     "C": ("dem", "so", "om-dau", "!?", 0), "V": ("troi", "vui", "vay", "tim", 0), "Q": ("troi", "vui", "gio-tay", "!", 0), "N": ("cua-hang", "binh", "chi", "!", 0)}
    thay = False
    for c, f in zip(kb["canh"], d["canh"]):
        f = [x for x in f if not x.startswith("EN:")] + [""] * 6
        ma = (f[3].strip() or "N")
        bc, mat, tt, cam, xe = M.get(ma, M["N"])
        if "Thầy" in c["loi"]: thay = True
        la_thay = thay and c.get("giong_doc") == "nam" and ("Thầy" in c["loi"] or ma in ("N", "P", "TI", "G", "D", "XN"))
        nv = dict(TH if la_thay else KH)
        if ma in ("S", "C") and not la_thay: nv.update(x=.5, y=.95, co=2.9)  # cận mặt
        elif xe: nv.update(x=.3, y=.75, co=1.75); 
        else: nv.update(x=.5, y=.73, co=1.9)
        nv.update(mat=mat, tu_the=tt, vao=.08)
        if cam: nv["cam"] = cam
        if ma == "C": nv["mo_hoi"] = True
        dung = [nv]
        if xe: dung.insert(0, {"vat": "xe", "x": .7, "y": .75, "co": 1.05, "mau": "#22a6f2", "huong": -1, "vao": .15})
        if ma == "TI": dung.append({"vat": "coc-tien", "x": .78, "y": .78, "co": 1.0, "vao": .2})
        if ma in ("T", "O"): c["tiem"] = {"chu": "TIỆM XE ĐIỆN", "dong": False}
        if ma == "S": c["mau_toc"] = "#ffd23f"
        c["boi_canh"] = bc; c["dung"] = dung; c.pop("nen", None)
    k = kb["canh"][-1]  # cảnh chốt
    k["boi_canh"] = "troi"; k.pop("nen", None)
    k["dung"] = [{"vat": "xe", "x": .66, "y": .76, "co": 1.2, "mau": "#22a6f2", "chay": True, "vao": .05}, dict(TH, x=.3, y=.77, co=1.85, mat="vui", tu_the="vay", vao=.15)]
    kb["phong_cach"] = "16-hoat-hinh-chibi"
if __name__ == "__main__":
    de = {}
    for ln in open("/mnt/project-files/video-chu-de/thay-ky-tuan-mo-tiem-300-de.csv", encoding="utf-8-sig").read().splitlines()[1:]:
        s, n, t = ln.split(";", 2); de[int(s)] = (t, n)
    V = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "de-v2.json"), encoding="utf-8"))
    for k, v in V.items(): de[int(k)] = (v["de"], v["nhom"])
    ra = sys.argv[2]; os.makedirs(ra, exist_ok=True)
    for d in doc(sys.argv[1]):
        t, n = de[d["so"]]
        if not d.get("can_cu"): d["can_cu"] = V[str(d["so"])]["can_cu"]
        kb = tao(d, t, n)
        if d["k"] == 2 and d["so"] > 200 and (d["so"] % 2 if d["so"] <= 270 else (d["so"] // 4) % 2 == 0): dung_chibi(kb, d)
        kb["trang_thai_de"] = V[str(d["so"])]["trang_thai"]
        assert 6 <= len(kb["canh"]) <= 14, d["so"]
        if not kb["can_cu"]: print("THIEU CAN CU", d["so"])
        miss = [c["loi"] for c in kb["canh"] if not c.get("loi_en")]
        if miss: print("THIEU EN", d["so"], len(miss))
        for c in kb["canh"]: assert "—" not in c["loi"] and len(c["loi"].split()) <= 16, (d["so"], c["loi"])
        json.dump(kb, open(f"{ra}/tkt-{d['so']}.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
        open(f"{ra}/tkt-{d['so']}.loi.txt", "w", encoding="utf-8").write("\n".join(f"{i+1:02d}. {c['loi']}" for i, c in enumerate(kb["canh"])) + "\n")
        print(d["so"], kb["phong_cach"], len(kb["canh"]))
