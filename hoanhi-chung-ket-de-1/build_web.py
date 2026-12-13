import html,re,sys,json
sys.path.insert(0,'/tmp/da'); from de1 import Q
E=html.escape
s=open('/tmp/web/dethay.html').read()
OLD_URL='https://hoanhi.vn/phat-su/on-thi-cuoc-doi-duc-phat/thi-thu-de-thay/'
URL='https://hoanhi.vn/phat-su/on-thi-cuoc-doi-duc-phat/chung-ket-de-1/'
title='Đáp án Vòng chung kết Đề số 1: 80 câu cuộc đời Đức Phật · Hoan Hỉ'
desc='Đề số 1 vòng chung kết thi Tìm hiểu cuộc đời Đức Phật (Chùa An Lạc, 13/12/2026): đủ 80 câu, đáp án và giải thích dưới từng câu theo sách 500 câu hỏi. Có bản PDF để tải.'
s=s.replace(OLD_URL,URL)
s=re.sub(r'<title>.*?</title>',f'<title>{E(title)}</title>',s)
s=re.sub(r'(<meta (?:name="description"|property="og:description") content=")[^"]*',lambda m:m.group(1)+E(desc),s)
s=re.sub(r'(<meta property="og:title" content=")[^"]*',lambda m:m.group(1)+E(title),s)
# ld+json
i=s.find('<script type="application/ld+json">')+len('<script type="application/ld+json">'); j=s.find('</script>',i)
ld=json.loads(s[i:j]); a=ld['@graph'][0]; a['headline']='Đáp án Vòng chung kết Đề số 1: 80 câu cuộc đời Đức Phật'; a['description']=desc; a['datePublished']=a['dateModified']='2026-12-13'
ld['@graph'][1]['itemListElement'][3]['name']='Chung kết Đề số 1'
s=s[:i]+json.dumps(ld,ensure_ascii=False)+s[j:]
css='''<style>
.cd-q{padding:14px 0 16px;border-bottom:1px dashed #d9c9a8}
.cd-h{display:flex;gap:10px;align-items:flex-start;margin:0 0 8px;font-weight:600;line-height:1.5}
.cd-n{flex:none;background:#3a2216;color:#fff;border-radius:14px;min-width:32px;height:26px;line-height:26px;text-align:center;font-size:14px}
.cd-o{display:flex;gap:9px;align-items:flex-start;margin:4px 0 4px 40px;padding:5px 9px;border-radius:7px;line-height:1.5}
.cd-l{flex:none;width:22px;height:22px;line-height:20px;border:1.5px solid #3a2216;border-radius:50%;text-align:center;font-size:12px;font-weight:700;color:#3a2216;margin-top:1px}
.cd-o.dung{background:#fdeeb0;font-weight:600}.cd-o.dung .cd-l{background:#3a2216;color:#fff}
.cd-o .cd-t{flex:1}.cd-ck{color:#2d6a3e;font-weight:700}
.cd-g{margin:8px 0 0 40px;padding:8px 12px;background:#f5efe3;border-left:3px solid #b9780c;border-radius:4px;font-size:15px;line-height:1.55}
.cd-w{margin:6px 0 0 40px;padding:7px 12px;background:#fff4e0;border-left:3px solid #d98a00;border-radius:4px;font-size:15px}
.cd-bang{border-collapse:collapse;width:100%;margin:8px 0}.cd-bang td{border:1px solid #d9c9a8;text-align:center;padding:6px 2px;font-size:15px}.cd-bang small{color:#8a7a66}
@media(max-width:560px){.cd-o,.cd-g,.cd-w{margin-left:0}}
</style>'''
s=s.replace('</head>',css+'</head>',1)
items=''
for k,q in enumerate(Q,1):
    o=''.join((f'<div class="cd-o dung"><span class="cd-l">{L}</span><span class="cd-t">{E(t)}</span><span class="cd-ck">✓</span></div>' if L==q[2] else f'<div class="cd-o"><span class="cd-l">{L}</span><span class="cd-t">{E(t)}</span></div>') for L,t in zip('ABCD',q[1]))
    w=f'<div class="cd-w">⚠ {E(q[4])}</div>' if len(q)>4 else ''
    items+=f'<div class="cd-q" id="cau-{k}"><div class="cd-h"><span class="cd-n">{k}</span><span>{E(q[0])}</span></div>{o}<div class="cd-g"><b>Giải thích:</b> {E(q[3])}</div>{w}</div>'
bang='<table class="cd-bang">'+''.join('<tr>'+''.join(f'<td><a href="#cau-{i+1}"><small>{i+1}</small> <b>{Q[i][2]}</b></a>{"*" if len(Q[i])>4 else ""}</td>' for i in range(r,r+5))+'</tr>' for r in range(0,80,5))+'</table>'
PDF='/assets/tai-lieu/chung-ket-de-so-1-dap-an-giai-thich.pdf'
art=f'''<article class="post"><header class="kh"><span class="tag dark">Ôn thi cuộc đời Đức Phật</span><h1>Vòng chung kết: Đề số 1 có đáp án</h1><div class="ot-luu-y" style="margin:12px 0 16px;padding:12px 14px;background:#fff6d6;border:1px solid #ecd58a;border-left:4px solid #d9a521;border-radius:8px;color:#4a3a10;font-weight:600;line-height:1.55;font-size:15px;box-sizing:border-box;max-width:100%;overflow-wrap:anywhere">Lưu ý: Đề do Ban tổ chức ra ngày 13/12/2026. Đáp án và giải thích ở đây do Hoan Hỉ soạn, dò theo tài liệu 500 Câu Hỏi Về Cuộc Đời Đức Phật (bản hiệu chỉnh 2), không phải đáp án chính thức của Ban tổ chức. Hai câu 23 và 44 còn có thể bàn, có ghi chú riêng dưới câu.</div><p class="lead">Đủ 80 câu Đề số 1 vòng chung kết thi Tìm hiểu cuộc đời Đức Phật tại Chùa An Lạc, sáng Chủ nhật 13/12/2026. Đáp án tô vàng, giải thích nằm ngay dưới từng câu, kèm số câu trong sách 500 câu (C.xx) để quý đạo hữu mở ra đọc lại.</p></header>
<p><a class="ot-btn" href="{PDF}" download>Tải bản PDF có đáp án và giải thích (A4)</a></p>
<h2>Bảng đáp án</h2><p class="ot-ghi">Bấm vào số câu để xem giải thích. Dấu * là câu còn có thể bàn.</p>{bang}
<h2>80 câu và giải thích</h2>{items}
<div class="ot-thi" style="margin-top:18px"><a class="ot-btn phu" href="/phat-su/on-thi-cuoc-doi-duc-phat/">‹ Về trang ôn thi</a><a class="ot-btn" href="{PDF}" download>Tải bản PDF</a></div>
'''
i=s.find('<article'); j=s.find('<!--moi-tiep-->')
s=s[:i]+art+s[j:]
s=s.replace('<script src="/assets/on-thi/thi-thu.js?v=2" defer></script>\n','').replace('<span>Thi thử theo đề Thầy</span>','<span>Chung kết Đề số 1</span>')
open('/tmp/web/index.html','w').write(s)
print(len(s))
