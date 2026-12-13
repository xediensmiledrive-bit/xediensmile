import html,sys
sys.path.insert(0,'/tmp/da')
from de1 import Q
assert len(Q)==80
E=html.escape
items=''
for i,q in enumerate(Q,1):
    qs,opts,ans,gt=q[0],q[1],q[2],q[3]
    note=q[4] if len(q)>4 else ''
    o=''
    for L,t in zip('ABCD',opts):
        if L==ans: o+=f'<div class="op ok"><span class="lt f">{L}</span><span class=t>{E(t)}</span><span class=ck>✓</span></div>'
        else: o+=f'<div class=op><span class=lt>{L}</span><span class=t>{E(t)}</span></div>'
    n=f'<div class=warn>⚠ {E(note)}</div>' if note else ''
    items+=f'<div class=q><div class=qh><span class=no>{i}</span><span class=qt>{E(qs)}</span></div>{o}<div class=gt><b>Giải thích:</b> {E(gt)}</div>{n}</div>'
grid=''.join('<tr>'+''.join(f'<td><span class=n>{i+1}</span> <b>{Q[i][2]}</b>{"*" if len(Q[i])>4 else ""}</td>' for i in range(r,r+10))+'</tr>' for r in range(0,80,10))
H=f'''<!DOCTYPE html><html lang=vi><meta charset=utf-8><style>
@page{{size:A4;margin:14mm 13mm 16mm}}
body{{font-family:"Liberation Serif","DejaVu Serif",serif;color:#1d2a24;font-size:12.5pt}}
.cover{{text-align:center;padding-top:40mm;page-break-after:always}}
.cover .ch{{font-size:13pt;letter-spacing:2px;color:#1f5c45}}
.cover h1{{font-size:28pt;color:#1f5c45;margin:18px 0 6px}} .cover h2{{font-size:18pt;margin:0 0 20px;font-weight:normal}}
.cover p{{color:#555;font-size:12pt}}
.hd{{text-align:center;font-style:italic;color:#1f5c45;font-size:10.5pt;border-bottom:1px solid #9bbcae;padding-bottom:5px;margin-bottom:12px}}
.q{{padding:10px 0 12px;border-bottom:1px dashed #b9d3c7;page-break-inside:avoid}}
.qh{{display:flex;gap:10px;align-items:flex-start;margin-bottom:6px}}
.no{{background:#1f5c45;color:#fff;border-radius:14px;min-width:30px;height:24px;line-height:24px;text-align:center;font:bold 11pt sans-serif;flex:none}}
.qt{{font-weight:bold}}
.op{{display:flex;gap:9px;align-items:flex-start;margin:3px 0 3px 38px;padding:3px 8px;border-radius:6px}}
.lt{{border:1.5px solid #1f5c45;color:#1f5c45;border-radius:50%;width:19px;height:19px;line-height:19px;text-align:center;font:bold 9.5pt sans-serif;flex:none;margin-top:2px}}
.lt.f{{background:#1f5c45;color:#fff}}
.op.ok{{background:#fdf0a6;font-weight:bold;color:#14432f}} .t{{flex:1}} .ck{{color:#1f5c45;font-weight:bold}}
.gt{{margin:7px 0 0 38px;padding:6px 10px;background:#eef6f1;border-left:3px solid #1f5c45;font-size:11pt;line-height:1.4}}
.warn{{margin:5px 0 0 38px;padding:5px 10px;background:#fff4e0;border-left:3px solid #d98a00;font-size:11pt}}
table{{border-collapse:collapse;width:100%;margin-top:8px}} td{{border:1px solid #b9d3c7;text-align:center;padding:6px 2px;font-size:13pt}}
.n{{font-size:9.5pt;color:#666}}
</style><body>
<div class=cover><div class=ch>CHÙA AN LẠC · HOAN HỈ</div><h1>Vòng Chung Kết</h1><h2>Đề số 1 · 80 câu · Bản có đáp án và giải thích</h2>
<p>Thi ngày Chủ nhật 13/12/2026<br>Đáp án và giải thích dựa theo <i>500 Câu Hỏi Về Cuộc Đời Đức Phật</i> (bản Hiệu chỉnh 2).<br>"C.xx" là số câu trong sách 500 câu để quý vị mở ra đọc thêm.</p>
<p style="margin-top:30px">Câu đánh dấu * (câu 23, 44) là câu còn có thể bàn, xem phần ghi chú dưới câu.</p></div>
<div class=hd>Vòng Chung Kết · Đề số 1 · Bản có đáp án</div>
{items}
<div style="page-break-before:always" class=hd>Vòng Chung Kết · Đề số 1 · Bảng đáp án</div>
<h3 style="text-align:center;color:#1f5c45">BẢNG ĐÁP ÁN</h3><p style="text-align:center;font-size:10.5pt;color:#555">Số nhỏ là số câu, chữ đậm là đáp án đúng. * là câu còn có thể bàn.</p>
<table>{grid}</table>
</body></html>'''
open('/tmp/da/de1.html','w').write(H)
