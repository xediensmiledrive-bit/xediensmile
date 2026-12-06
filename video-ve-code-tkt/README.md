# Kênh Thầy Kỳ Tuấn Xe Điện - loạt Mở tiệm (vẽ code)

Chỉ DỰNG, KHÔNG ĐĂNG. Bộ máy: Y:\CLAUDE\video-ve-code (cần bản 1.4 trở lên: có trường `loi_en`, cổng kênh `thay-ky-tuan` bắt buộc câu chốt). Nếu máy nhà còn bản cũ, chép bản 1.4 từ nhánh này: thư mục `bo-may-1.4/`.

## Mỗi đề
- `kich-ban/tkt-<so>.json`: kịch bản, phong cách đã chọn sẵn (4 khuôn xoay: 02-bang-trang, 04-giay-cat, 07-mo-hinh-3d, 10-chu-dong-ap-phich).
- `kich-ban/tkt-<so>.loi.txt`: danh sách câu đọc, đúng thứ tự cảnh.
- Mỗi cảnh có `giong_doc`: `nam` = giọng clone anh (giọng anh Tuấn đã chốt, như đề 31), `nu` = giọng nữ đã chốt của kênh.

## Dây chuyền trên máy nhà (3 luồng song song)
1. Đọc VieNeu từng câu -> `giong/tkt-<so>/01.wav ...` (cắt lặng đầu cuối giữ 0,05 giây), đúng giọng theo `giong_doc`.
2. `node dung.mjs <kich-ban/tkt-so.json> --giong giong/tkt-<so>` -> `ra/thay-ky-tuan/tkt-<so>.mp4`.
3. Soát: 1080x1920, có tiếng, loudness quanh -14 LUFS, cảnh cuối là câu chốt.
4. Ghi tiến độ vào `ra/thay-ky-tuan/BAO-CAO.md`.

Sinh lại JSON từ txt: `python gen.py txt/<tep>.txt kich-ban` (cần CSV đề: sửa đường dẫn trong gen.py).
