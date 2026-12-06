# Đọc 12 câu "Hành trình Xe Điện Smile" bằng giọng anh Tuấn (VieNeu), dự phòng preset Thái Sơn.
# Dùng: <python venv vieneu-nghe-thu> doc_giong.py
import sys, os, time
import numpy as np, soundfile as sf
RA = r"Y:\CLAUDE\video-ve-code\giong\ve-xe-dien-smile"; os.makedirs(RA, exist_ok=True)
CAU = [
    "Sài Gòn, một tiệm xe đạp nhỏ.",
    "Ba gây dựng tiệm Phượng Hoàng.",
    "Năm hai không mười lăm, ba đi xa.",
    "Năm hai không mười sáu, con trai tiếp quản.",
    "Đổi sang xe điện, đặt tên Smile.",
    "Chỉ bán xe chính hãng.",
    "Bán xe chính hãng, là tôn trọng khách hàng.",
    "Hơn tám năm, từng chiếc xe, từng khách hàng.",
    "Từ một tiệm, thành sáu chi nhánh.",
    "Sài Gòn, Đồng Tháp, Phan Thiết.",
    "Mở cửa từ tám giờ sáng đến chín giờ tối.",
    "Xe Điện Smile, hành trình vẫn tiếp tục.",
]
import vieneu
t0 = time.time()
giong = "anh Tuấn"
try:
    D = r"Y:\Smile OS\TU-HANH\clip-mxd\giong-anh-tuan"; sys.path.insert(0, D)
    import fbank_numpy; fbank_numpy.cai()
    B = r"Y:\Smile OS\TU-HANH\clip-mxd\bo-dung\bo-dung-clip\giong-anh-tuan-v2"
    cen = np.load(B + r"\cen.npy").reshape(-1)
    tts = vieneu.Vieneu()
    emb, codes = tts._enroll_reference(B + r"\mau.wav", denoise=True, use_ref_codes=True)
    V = {"speaker_emb": (cen * np.linalg.norm(emb)).astype(np.float32), "codes": codes}
    def doc(c): return tts.infer(c, voice=V, temperature=1.0)
    doc(CAU[0])  # thử
except Exception as e:
    print("giong anh Tuan loi:", repr(e), "-> doi Thai Son", flush=True)
    giong = "Thái Sơn (preset v3turbo fp32)"
    tts = vieneu.Vieneu(mode="v3turbo", precision="fp32"); V = tts.get_preset_voice("Thái Sơn")
    def doc(c): return tts.infer(c, voice=V)
print("nap xong %.1fs, giong: %s" % (time.time() - t0, giong), flush=True)
for i, c in enumerate(CAU, 1):
    t = time.time()
    a = np.asarray(doc(c), dtype=np.float32)
    if giong == "anh Tuấn": sf.write(os.path.join(RA, "%02d.wav" % i), a, 48000)
    else: tts.save(a, os.path.join(RA, "%02d.wav" % i))
    print("%02d %.1fs dai %.2fs" % (i, time.time() - t, len(a) / 48000), flush=True)
print("GIONG:", giong, "TONG %.1fs" % (time.time() - t0), flush=True)
