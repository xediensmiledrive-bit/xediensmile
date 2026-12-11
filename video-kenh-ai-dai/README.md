# Khám Phá AI: 50 video dài (16:9, 8-12 phút)

- `de_50.py` sinh `de-50.json`, `de-50.csv`, `DE-50.md`: 50 đề, mỗi đề có video thắng thật (link + view) và mức rủi ro lỗi thời.
- `kich-ban/NNN.json`: kịch bản cùng định dạng bộ máy video-kenh-ai (canh: loi, loi_en, giong nu/nam, tieu_de, hinh, so, nhan, chuong), thêm `loai: video-dai`, `kho: 16:9`, `can_cu`, `nguon_kiem`.
- `kich-ban/NNN-doc.md`: bản đọc cho anh duyệt.
- `doc_giong_kb.py`: bản chép từ video-kenh-ai, thêm cách đọc đơn vị (Wh, TWh, GB, ml...) và tên (ChatGPT, OpenAI, GPT, IEA).
- Dựng: bộ máy chung /mnt/project-files/video-ve-code/bo-may/ từ bản 2.4 có khổ ngang 1920x1080 cho cả 16 phong cách; kịch bản đã có "kho": "16:9" (máy nhận) hoặc dùng --kho ngang. Bản riêng kênh AI trên máy nhà có thể còn bản cũ chỉ dọc.
