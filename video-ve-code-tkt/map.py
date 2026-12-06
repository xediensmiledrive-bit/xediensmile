import csv, json, glob, re, sys
R=[x for x in csv.DictReader(open('content-thang.csv',encoding='utf-8-sig'),delimiter=';')]
R=[x for x in R if not re.search(r'iPhone|OPPO|ô tô|VF3|Thuê Xe Máy|Long Châu|duocsi|AI được phép', x['tieu_de_hoac_caption'], re.I)]
# chủ đề -> từ khóa trong đề, từ khóa trong content
T={
 'thue':(r'thuế|hóa đơn|sổ thu chi|chuyển khoản|tài khoản|kế toán', r'thuế|hóa đơn|tài khoản|kế toán'),
 'matbang':(r'mặt bằng|thuê|hẻm|mặt tiền|biển hiệu|chợ|trường học|vị trí|địa điểm|kho', r'mặt bằng'),
 'pin':(r'pin|sạc|bình', r'pin|bình|sạc'),
 'chay':(r'cháy|an toàn|ngập|mưa', r'cháy|nổ'),
 'sua':(r'sửa|thợ|kỹ thuật|bảo dưỡng|phụ tùng|hậu mãi|cứu hộ|lỗi|hỏng', r'sửa|thợ|nghề|bệnh|ca này|động cơ|ECU'),
 'mo':(r'mở tiệm|mở cửa hàng|nghỉ|làm thuê|chi nhánh|khai trương|kế hoạch|đam mê|tuổi|quê|hùn|vợ chồng|khảo sát', r'Mở cửa hàng xe điện|cửa hàng xe điện|KHAI TRƯƠNG'),
 'hocsinh':(r'học sinh|con đi học|tựu trường|phụ huynh|trường', r'học sinh|tựu trường|sinh viên|học trò'),
 'gop':(r'góp|trả trước|công ty tài chính|nợ|cọc', r'góp|nợ'),
 'gia':(r'giá|lời|giảm|quà|khuyến mãi|phá giá', r'giá|lời|Lãi'),
 'tragia':(r'trả giá|khó tính|chốt|khách', r'trả giá|thao túng'),
 'hang':(r'hãng|nhà cung cấp|đại lý|nguồn hàng|nhập|mẫu|lô', r'hãng|về hàng|mẫu|Dibao|VinFast|Yadea|ra mắt|nhà máy'),
 'von':(r'vốn|dự phòng|vay|tiền|dòng tiền|chi phí', r'vốn|thiếu vốn'),
 'nhanvien':(r'nhân viên|quản lý|tuyển|thử việc|lương', r'nhân viên|nhân sự|quản lý'),
 'ton':(r'tồn|kiểm kê|kho', r'tồn kho|xuất nhập'),
 'quangba':(r'quảng|livestream|mạng|đăng|video', r'LIVESTREAM|quảng'),
 'muavu':(r'mùa|Tết|tháng mười', r'mùa|TẾT|tựu trường'),
}
def refs_for(text):
    out=[]
    for k,(a,b) in T.items():
        if re.search(a,text,re.I):
            out+= [(k,x) for x in R if re.search(b,x['tieu_de_hoac_caption'],re.I)]
    seen=set(); res=[]
    for k,x in sorted(out,key=lambda z:-int(z[1]['view'] or 0)):
        if x['link'] in seen: continue
        seen.add(x['link']); res.append((k,x))
    return res
if __name__=='__main__':
    de={}
    for ln in open('/mnt/project-files/video-chu-de/thay-ky-tuan-mo-tiem-300-de.csv',encoding='utf-8-sig').read().splitlines()[1:]:
        s,n,t=ln.split(';',2); de[int(s)]=(t,n)
    ok=bad=0; badl=[]
    for s,(t,n) in sorted(de.items()):
        r=refs_for(t)
        if r: ok+=1
        else: bad+=1; badl.append(f"{s} {n[:12]} | {t}")
    print(ok,bad); print('\n'.join(badl))
