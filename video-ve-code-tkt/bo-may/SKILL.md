---
name: video-ve-bang-code
description: Dựng video dọc 9:16 vẽ hoàn toàn bằng code (canvas HTML + Playwright + ffmpeg) theo 16 phong cách, từ 1 kịch bản JSON, ghép giọng VieNeu, logo góc phải và đoạn kết theo luật thương hiệu từng kênh.
---

# Video vẽ bằng code: 16 phong cách

**Phiên bản 2.3 (07/12/2026 07h40).** Thêm phong cách 16 Hoạt hình chibi (reel anh gửi 07/12): nhân vật đầu to viền đậm, 7 kiểu mặt, dấu ! ? !? tim tiền bật trên đầu, nền phố/trời/trong tiệm/tia tốc độ, phụ đề chạy từng cụm 2-4 chữ. Mẫu `kich-ban/mau/16-anh-tu-ham-re.json`. **Bản 2.2:** Sửa chữ đè luồng Kênh AI báo: khuôn 05 cảnh có cả `so` lẫn `nhan` thì số nhỏ lại, nằm giữa hình và nhãn; khuôn 14 phụ đề 3 dòng không lấn lên khung tranh và nhãn vàng (huy hiệu kênh hạ xuống 1572); khuôn 13 số to và nhãn hiệp không đè đầu nhân vật/bảng tỷ số. Kịch bản không cần đổi. **Bản 2.1:** Thêm 5 phong cách 11-15 dựng theo 5 reel anh gửi 07/12 (mặt cắt sinh tồn, so kè A/B, sàn đấu tỷ số, thẻ tư duy, kỹ thuật 3D kim loại), mỗi phong cách có kịch bản mẫu trong `kich-ban/mau/`. Sân khấu theo chương (bản 2.0) chính thức: phần tử giữ suốt chương, khung khóa có trường số tự nội suy (`muc`, `goc`, `dien`, `chay`...), thêm chú thích `hat`, `mach-sang`. Đạo cụ mới trong `engine/dao-cu-2.js` (lửa, đuốc, tường đá, giường gỗ, kệ hàng, trụ sạc, quầy thu ngân, đèn trần, cửa cuốn, pin lớn, bánh xe, búa, đinh, tấm gỗ, xe điện 2). Nhân vật có mặt (`k.mat`) và kính (`k.kinh`). Kịch bản 1.x chạy y nguyên.

**Phiên bản 1.6 (07/12/2026 00h25).** Khuôn 10: nhãn xếp cột phải, tự thu chữ, không đè hình/nút/phụ đề; khuôn 02 nhãn không sát phụ đề; trường `nhan_manh` tô màu từ khóa trong phụ đề (mọi khuôn); kiểm can_cu. **Bản 1.5:** Sửa đè chữ: số của khuôn 02 không đè phụ đề; tựa đề dài khuôn 08 không đè nhãn chương, số khuôn 08 không đè đường kẻ phụ đề; khuôn 10 nút mũi tên tự né phụ đề, con dấu có nền và không bị hình đè. Clip không giọng tự gắn đuôi -chua-giong. **Bản 1.4:** Phụ đề song ngữ: trường `loi_en` mỗi cảnh hiện dòng tiếng Anh nhỏ hơn, nhạt hơn ngay dưới dòng Việt ở cả 10 khuôn (giọng chỉ đọc `loi`; `"phu_de_en": false` để tắt). **Bản 1.3:** Phụ đề chữ to 50-52px, câu dài tự xuống 2-3 dòng cân nhau thay vì co nhỏ (`VVC.xepPhuDe`); hình to hơn và hạ xuống giữa khung; khuôn 03 có quầng sáng và đường nối giữa các thẻ, hình tròn trang trí không còn đè tựa đề. Bản 1.2: mở kênh Thầy Kỳ Tuấn. Kịch bản cũ chạy y nguyên, không đổi trường. Dùng được cho các luồng dựng. Có: 10 phong cách, nhân vật có tư thế, đạo cụ, sân khấu `dung`, máy quay `may_quay`, bầu khí `bau_khi`, cổng thương hiệu logo theo nội dung. Đang nâng (bản 2.0): sân khấu giữ suốt chương, khung khóa nhân vật đi lại, ghi chú tay, nét vẽ tuần tự theo độ dài thật. Bản mới sẽ lưu đè vào đây kèm số phiên bản.

Dùng khi cần clip dọc giải thích, kể chuyện, số liệu mà KHÔNG cần quay hay tạo ảnh AI: kênh CoreSol, Kênh AI, Smile (kể chuyện thương hiệu, số liệu), hoanhi. Mọi hình, chữ, biểu đồ, bản đồ, chuyển cảnh đều là code nên dựng lại y hệt mỗi lần, đổi phong cách chỉ đổi 1 chữ.

Bộ máy: `Y:\CLAUDE\video-ve-code\` (bản chép: `/mnt/project-files/video-ve-code/bo-may/`).

## 10 phong cách (`--pc`)
| Mã | Phong cách | Hợp nhất với |
|---|---|---|
| 01-phim-tu-lieu | Phim tư liệu: phong cảnh tranh, nước phản chiếu, Ken Burns, viền phim, hạt phim | kể chuyện thương hiệu, hành trình |
| 02-bang-trang | Bảng trắng, tay cầm bút vẽ dần, chữ viết tay, lau bảng chuyển cảnh (dựng lại video mẫu 2 của anh) | giải thích, dạy, CoreSol |
| 03-do-hoa-chuyen-dong | Đồ họa chuyển động: nền xanh đậm, thẻ trắng nảy, số đếm lên, biểu đồ kính mờ | CoreSol dòng tiền, KPI |
| 04-giay-cat | Thủ công giấy cắt: lớp giấy, bóng đổ, mặt trời quầng, người bóng đen, nhãn giấy viền khâu (dựng lại video mẫu 1) | kể chuyện cảm xúc |
| 05-ban-ve-ky-thuat | Bản vẽ kỹ thuật: lưới xanh, nét trắng vẽ dần, đường kích thước, khung tên | Kênh AI sơ đồ, cấu tạo xe |
| 06-tro-choi-dien-tu | Pixel game: HUD điểm/xu/mạng, xu xoay, hộp thoại, chuyển cảnh ô vuông | Kênh AI, nội dung trẻ |
| 07-mo-hinh-3d | Phố mô hình thu nhỏ, tilt-shift, xe tí hon, hình đùn khối, cột 3D | cửa hàng, chuỗi chi nhánh |
| 08-du-lieu-ban-do | Trang báo đồ họa dữ liệu: tít có chân, biểu đồ vùng có chú thích, bản đồ chấm | CoreSol số liệu, báo cáo |
| 09-giao-dien-ung-dung | Màn hình app: widget, vòng tiến độ, công tắc, thông báo làm phụ đề, con trỏ bấm | App Core OS, Kênh AI |
| 10-chu-dong-ap-phich | Áp phích chữ động: chữ khổng lồ đập vào, dải đỏ chéo, hình dán | câu chốt mạnh, hook |

| 11-mat-cat | Mặt cắt sinh tồn: khối đất/căn tiệm bị cắt đôi, nhân vật nhỏ giải từng bước, ánh sáng thật trong tối, nhãn hộp cam | kể chuyện "dựng từ số 0": mở tiệm, dựng quy trình |
| 12-so-ke | So kè A/B nền đen: khung trên SAI (nhãn đỏ), khung dưới ĐÚNG, bộ đếm, câu chốt gõ máy | ẩn dụ ngắn 10-30 giây, mẹo dùng xe, thói quen |
| 13-san-dau | Sàn đấu: hai nhân vật đấu từng hiệp, đèn rọi xanh/đỏ, bảng tỷ số, thẻ "ỔN / SAI LỆCH" | so sánh 2 cách làm, chủ A vs chủ B (CoreSol) |
| 14-the-tu-duy | Thẻ tư duy: tựa vàng/đỏ viền đen, khung tranh 16:9 giữa, nhân vật đầu trắng vest đen, huy hiệu kênh | tư duy kinh doanh, dòng tiền (CoreSol, Kênh AI) |
| 16-hoat-hinh-chibi | Hoạt hình chibi kể chuyện: nhân vật đầu to biểu cảm, dấu ! ? bật trên đầu, tia tốc độ, cắt cảnh nhanh, phụ đề chạy từng cụm | chuyện tình huống, bài học, "anh Tư mua xe" (Smile, Thầy Kỳ Tuấn, CoreSol) |
| 15-ky-thuat-3d | Kỹ thuật 3D: linh kiện kim loại đổ bóng, hạt sáng chạy theo đường, mạch vàng, nhãn kính mờ có dây chỉ | "bên trong máy móc": pin, động cơ, quy trình, App Core OS |

Gợi ý xoay theo kênh: CoreSol 02, 03, 08, 13, 14 (+09, 10). Kênh AI 05, 06, 09, 14, 15. Thầy Kỳ Tuấn (Mở tiệm) 04, 11, 12, 15 (+01). Smile 01, 04, 07, 11, 12, 15.

### Trường riêng phong cách 11-15 (đặt ở gốc kịch bản hoặc từng cảnh; mẫu đầy đủ trong `kich-ban/mau/`)
- **11**: gốc `"mat_cat": {"loai": "hang"|"phong", "chu": "chữ biển hiệu", "toi": true}`; cảnh `"khoi_day": true` (khói mù). Phần tử sáng (lửa, đèn) tự khoét quầng sáng. Nhãn hộp cam dùng `e.nhan`, `e.phu` trên phần tử.
- **12**: cảnh `"tren": {"nhan": "SẠC SAI CÁCH", "dem": "..."}, "duoi": {...}` (bỏ trống thì giữ cảnh trước); `tieu_de` = câu chốt gõ máy; phần tử `dung` có `"o": "tren"|"duoi"`, `y` tính trong khung (0..1).
- **13**: gốc `"doi": {"xanh": "HÙNG", "do": "QUANG"}`; cảnh `"ty_so": [1,0], "hiep": "1/3", "den": "xanh"|"do"|"ca-hai"|"trang", "bang": [{"ten": "...", "trang": "on"|"loi"}]`; phần tử có `"doi": "xanh"|"do"` để mặc áo theo phe.
- **14**: gốc `"dong_tren"`, `"dong_duoi"` (tựa 2 dòng, cảnh có `tieu_de_tren/duoi` thì đổi), `"ten_kenh"` (huy hiệu); cảnh `"anh_sang": [x, y]` nguồn sáng ấm; `y` phần tử tính trong khung tranh.
- **16**: cảnh `"boi_canh": "pho"|"dem"|"troi"|"cua-hang"|"toc-do"` (giữ cảnh trước nếu bỏ trống), `"mau_toc"` (màu nền tia tốc độ), `"tiem": {"chu", "dong"}` (tiệm giữa phố, đóng thì hạ cửa cuốn), `"bien_tuong"` (biển trong tiệm). Phần tử `"chibi": true` + `mat` (binh, vui, ngac, so, buon, khoc, gian), `tu_the` (dung, vay, chi, om-dau, gio-tay, khoanh, cam-tien, chong-nanh, di), `toc` (ngan, xoan, hoi, dai), `mu` (coi, luoi-trai, bao-hiem), `ao`, `ghile`, `quan`, `rau`, `kinh`, `ca_vat`, `cam` (! ? !? tim tien ...), `mo_hoi`. Đạo cụ `vat`: `xe` (mau, chay, khoi, pin_phong), `coc-tien`, `bang` (chu). Cận mặt: `y` .95, `co` 2,9. Không cần `thoi_luong`.
- **15**: `vat`: `pin-3d` (`k.muc` 0..1), `dieu-khien-3d` (`k.sang`), `dong-co-3d` (`k.goc`, `k.dien`), `tay-ga-3d`, `hop-3d` (`k.chu`); chú thích `"ve": "hat"` (`diem`, `mau`, `mat_do`, `toc_do`), `"ve": "mach-sang"` (`diem`); nhãn kính có `"day": [x, y]` chỉ vào linh kiện. Giữ zoom máy quay ≤ 1,06 khi có nhãn sát mép.

Kênh nên xoay 4-5 phong cách (luật YouTube 16/7/2026: khuôn lặp không kiếm tiền được).

## Kịch bản (`kich-ban/*.json`)
```json
{ "ten": "...", "nguon": "https://...", "kenh": "smile|coresol|kenh-ai|hoanhi",
  "phong_cach": "04-giay-cat", "giong": "giong/<ten>", "nghi": 0.45,
  "canh": [ { "loi": "câu đọc = phụ đề", "loi_en": "English subtitle line (tùy chọn, không đọc)", "nhan_manh": ["từ tô vàng trong phụ đề"], "chuong": "01 Tên chương", "nen": "ngay|sang|chieu|dem",
              "tieu_de": "...", "hinh": ["cua-hang","xe-dien"], "so": "2016",
              "nhan": ["JVC","DK Bike"], "du_lieu": [1,2,6], "bieu_do": "cot",
              "ban_do": [{"ten":"TP.HCM","noi":"tp-hcm","so":4}] } ] }
```
- Mỗi cảnh 1 câu ngắn (5-12 chữ). Tối đa 3 `hinh`. Chỉ dùng 1 trong `du_lieu` / `ban_do` mỗi cảnh.
- `hinh` có sẵn: nguoi, nguoi-non, nha, cua-hang, xe-dap, xe-dien, mat-troi, trang, may, sao, dong-ho, khien, tim, dia-cau, chip-ai, bieu-do, cau-thang, cua, tien, toa-nha, ghim, dien-thoai, bong-den, ten-lua, tay, pin, cay, muc-tieu (thêm hình: `engine/chung.js` mục HINH, khung 100x100).
- `noi` bản đồ có sẵn: ha-noi, thanh-hoa, da-nang, nha-trang, phan-thiet, tp-hcm, dong-thap, can-tho, hoặc `[x,y]` 0..1.
- Số liệu, tên, địa chỉ chỉ lấy từ nguồn thật (`nguon`). Không bịa số.

## Giọng VieNeu (máy nhà)
1. Mỗi câu `loi` đọc thành 1 tệp `01.wav, 02.wav...` đúng thứ tự cảnh, cắt lặng đầu cuối (giữ 0,05 giây). Số viết thành chữ khi đọc ("hai không mười sáu").
2. Script mẫu: `Y:\CLAUDE\video-ve-code\giong\doc_giong.py` (giọng anh Tuấn cho Smile, venv `Y:\CLAUDE\vieneu-nghe-thu\venv`). Hoanhi dùng giọng nữ miền Nam "Thục Đoan".
3. `"giong": "<thư mục>"` trong kịch bản: máy tự khớp thời lượng từng cảnh theo câu đọc + `nghi`, chuẩn -14 LUFS. Một tệp cả bài cũng được (chia theo số chữ, kém khớp hơn).

## Lệnh
```
node dung.mjs kich-ban/x.json --pc 02-bang-trang --soat      # tờ soát 12 khung, xem trước khi xuất
node dung.mjs kich-ban/x.json --pc 02-bang-trang              # xuất ra/02-bang-trang.mp4
./xuat-ca-bo.sh kich-ban/x.json                               # cả 10 phong cách, 3 luồng song song
```
Cần: Node 18+, `npm i playwright` (hoặc Playwright có sẵn), ffmpeg/ffprobe trong PATH, phông trong `fonts/`. Khoảng 2,5 phút cho clip 35 giây trên 4 lõi.

## Sân khấu theo chương (chính thức từ 2.1)
Trường tùy chọn `san_khau` ở đầu kịch bản, kịch bản cũ không cần đổi. Xem mẫu `kich-ban/ve-xe-dien-smile-v2.json` và chú thích đầu `engine/san-khau.js`.
- `{ "tu": 0, "den": 2, "dung": [...], "kf_quay": [[canh, giay, {"zoom", "tam"}]] }`: phần tử giữ suốt cảnh 0 tới 2, không mờ/xóa giữa chừng, máy quay chạy liền mạch.
- Mỗi phần tử: `canh` + `vao` (giây từ đầu cảnh đó), `ra: [canh, giay]` để rút sớm, `kf` khung khóa (người đang đi tự đổi tư thế "di", quay mặt theo hướng đi), `vet: true` để lại vệt chấm.
- Chú thích tay `ve`: mui-ten, duong, khoanh, gach, tich, chu-tay, lich, bong-nghi, khoi, tia-sang, hat, mach-sang. Trong `kf`, mọi trường số thêm vào (vd `{"muc": .3}` cho pin) được nội suy theo thời gian. Mỗi khuôn có bảng màu `mauChuThich`; bảng trắng tự vẽ tay theo nét.
- Cảnh có `ban_do` trong sân khấu thì thêm `"giu_ban_do": true`.

## Luật thương hiệu (cổng tự chặn, `thuong-hieu.json`)
- Logo chỉ góc phải trên. Logo và đoạn kết đi theo THƯƠNG HIỆU CLIP NÓI TỚI, không gắn Balamat/hoanhi mọi clip (anh chỉnh 23:49 06/12/2026).
- Clip về Xe Điện Smile (`kenh: smile`): KHÔNG logo, KHÔNG đoạn kết Balamat. Có logo thì chỉ logo Xe Điện Smile. Gắn Balamat là máy chặn, trừ khi kịch bản có `"cho_balamat": true` vì anh dặn đúng lượt đó.
- `balamat`: clip nói về Chân Thật Balamat mới dùng logo + kết Balamat.
- `hoanhi`: chỉ logo hoanhi, có Balamat là chặn. `coresol`, `kenh-ai`: chặn logo Balamat/hoanhi.
- `thay-ky-tuan`: dựng bằng bộ máy này để đăng xen kẽ với clip Google Flow (anh nhắn 23:55 06/12). Máy chặn mọi logo góc, mọi đoạn kết, và chặn kịch bản thiếu câu chốt "Thầy Kỳ Tuấn Xe Điện, muốn đi xa, bán xe thật thà".
- `coresol`, `kenh-ai`: phụ đề song ngữ bắt buộc (anh dặn 07/12). Cảnh có `loi` mà thiếu `loi_en` thì máy in CẢNH BÁO.
- `--nhap` chỉ để xem thử, KHÔNG đăng bản nháp.

## Cổng kiểm trước khi gửi anh
0b. Kịch bản phải dựa trên content thắng dò từ Reels/TikTok/X/IG/Shorts (anh chỉnh 07/12 0h15): trường `"can_cu": [{"link", "nen_tang", "luot_xem"}]`. Kênh coresol, kenh-ai, thay-ky-tuan thiếu can_cu thì máy gắn đuôi `-chua-can-cu.mp4` và cảnh báo không xuất bản thật.
0. Chỉ gửi anh clip HOÀN CHỈNH: có giọng, phụ đề Việt (+ Anh với CoreSol/Kênh AI), đúng khuôn (anh chỉnh 07/12 0h05). Xuất không có giọng thì máy tự đổi tên `-chua-giong.mp4` và in "BẢN NÀY CHƯA CÓ GIỌNG, KHÔNG GỬI ANH": tệp đó chỉ để mình soát.
1. Chạy `--soat`, nhìn đủ 12 khung: chữ không tràn, không đè, đúng dấu tiếng Việt, không có dấu gạch dài.
2. Sau khi xuất: ffprobe 1080x1920, có tiếng; đo loudness khoảng -14 LUFS; xem khung cuối là đoạn kết đúng kênh.
3. Nghe lại ít nhất 2 câu giọng VieNeu (máy chỉ đo độ dài, chưa nghe).

## Bài học
- Phụ đề co theo bề ngang làm câu dài còn ~18px (luồng CoreSol soát ra 07/12). Luôn dùng `V.xepPhuDe` để xuống dòng, không dùng `vua` cho phụ đề.
- Câu VieNeu ngắn (1,2-2,9 giây) làm cảnh ngắn: để `nghi` 0,45 cho hình kịp vào.
- Đừng ghi số giả lên widget (bản đầu phong cách 09 ghi 72% cố định, đã bỏ).
- Phông Pixelify Sans thiếu dấu tiếng Việt, dùng VT323.
- Chú thích `tich`/`gach` cùng màu với vật bên dưới thì chìm mất (mẫu 12: dấu tích xanh trên pin xanh). Đặt chú thích ra vùng nền trống cạnh vật.
- Khuôn nào tự đặt vị trí nhãn/số riêng thì phải thử cảnh có ĐỦ so + nhan + phụ đề 3 dòng + loi_en (lỗi 05/14 bản 2.1 lọt vì mẫu không có tổ hợp đó).
- Zoom máy quay cao cắt mất nhãn kính sát mép (mẫu 15). Nhãn để x .2-.8, zoom ≤ 1,06.
- Ghi đè hàm vẽ phải đi qua `window.VVC.taoBut` / `V.SanKhau.veChuThich`, không gọi tên hàm nội bộ, nếu không phong cách riêng không ăn.
