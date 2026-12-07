#!/usr/bin/env node
// Dựng video dọc 9:16 vẽ hoàn toàn bằng code từ 1 kịch bản JSON.
// node dung.mjs <kich-ban.json> [--pc 04-giay-cat] [--ra ra/x.mp4] [--fps 30] [--giong tep.wav | thư mục giọng từng câu]
//                [--logo logo.png] [--ket ket.mp4] [--nhap] [--tu 0 --den 12] [--anh 3.5]
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { spawn, execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const GOC = path.dirname(fileURLToPath(import.meta.url));
const a = process.argv.slice(2);
const tham = (k, mac) => { const i = a.indexOf('--' + k); return i < 0 ? mac : (a[i + 1] && !a[i + 1].startsWith('--') ? a[i + 1] : true); };
if (!a[0] || a[0].startsWith('--')) { console.error('Dùng: node dung.mjs <kich-ban.json> [--pc ...] [--ra ...]'); process.exit(2); }
const kb = JSON.parse(fs.readFileSync(a[0], 'utf8'));
if (tham('pc')) kb.phong_cach = tham('pc');
const FPS = +tham('fps', kb.fps || 30);
let RA = path.resolve(tham('ra', path.join(GOC, 'ra', `${kb.phong_cach}.mp4`)));
fs.mkdirSync(path.dirname(RA), { recursive: true });
const TAM = fs.mkdtempSync(path.join(path.dirname(RA), '.tam-'));
const ff = (...x) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...x], { stdio: ['ignore', 'inherit', 'inherit'] });
const doDai = f => +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString().trim();

// ---------- cổng thương hiệu (luật anh) ----------
const TH = JSON.parse(fs.readFileSync(path.join(GOC, 'thuong-hieu.json'), 'utf8'));
const kenh = TH[kb.kenh] || TH['khac'];
const logo = tham('logo', kb.logo || kenh.logo);
const ket = tham('ket', kb.ket || kenh.ket);
const loi = [];
if (kenh.cam_dung) loi.push(`Kênh ${kb.kenh}: ${kenh.cam_dung}`);
if (kenh.can_logo && !logo) loi.push(`Kênh ${kb.kenh} phải có logo góc phải (--logo).`);
if (kenh.can_ket && !ket) loi.push(`Kênh ${kb.kenh} phải chèn đoạn kết ${kenh.ten_ket} (--ket).`);
if (kenh.cam_moi_logo && logo) loi.push(`Kênh ${kb.kenh}: không được gắn logo góc (luật kênh).`);
if (kenh.cam_moi_ket && ket) loi.push(`Kênh ${kb.kenh}: không được chèn đoạn kết thương hiệu (luật kênh).`);
if (kenh.cau_chot && !JSON.stringify(kb).normalize('NFC').includes(kenh.cau_chot.normalize('NFC'))) loi.push(`Kênh ${kb.kenh}: kịch bản thiếu câu chốt "${kenh.cau_chot}".`);
if (kenh.can_loi_en) { const thieu = kb.canh.map((c, i) => c.loi && !c.loi_en ? i + 1 : 0).filter(Boolean); if (thieu.length) console.warn(`CẢNH BÁO kênh ${kb.kenh}: phụ đề song ngữ bắt buộc, cảnh thiếu loi_en: ${thieu.join(', ')}`); }
const choPhep = kb.cho_balamat === true; // chỉ khi anh dặn đúng lượt đó
if (kenh.cam_ket && ket && ket !== true && new RegExp(kenh.cam_ket, 'i').test(ket) && !choPhep) loi.push(`Kênh ${kb.kenh}: đoạn kết "${path.basename(ket)}" sai thương hiệu (luật logo theo nội dung, anh chỉnh 06/12).`);
if (kenh.cam_logo && logo && logo !== true && new RegExp(kenh.cam_logo, 'i').test(logo) && !choPhep) loi.push(`Kênh ${kb.kenh}: logo "${path.basename(logo)}" sai thương hiệu (luật logo theo nội dung, anh chỉnh 06/12).`);
for (const f of [logo, ket]) if (f && f !== true && !fs.existsSync(f)) loi.push('Không thấy tệp ' + f);
if (loi.length && !tham('nhap')) { console.error('CỔNG THƯƠNG HIỆU CHẶN:\n- ' + loi.join('\n- ') + '\n(--nhap để dựng bản nháp xem thử, không đăng)'); process.exit(3); }
if (loi.length) console.warn('Bản nháp, chưa đạt luật thương hiệu:\n- ' + loi.join('\n- '));

// ---------- giọng VieNeu ----------
// (1) --giong thư mục: mỗi câu 1 tệp 01.wav, 02.wav... (khớp thứ tự cảnh) -> khớp thời gian chính xác.
// (2) --giong tệp: 1 tệp cả bài -> chia thời lượng theo số âm tiết mỗi câu.
let giong = tham('giong', kb.giong);
const NGHI = kb.nghi ?? 0.3, MO = kb.mo_dau ?? 0.4;
if (giong && fs.existsSync(giong) && fs.statSync(giong).isDirectory()) {
  const tep = fs.readdirSync(giong).filter(f => /\.(wav|mp3|m4a)$/i.test(f)).sort();
  if (tep.length !== kb.canh.length) { console.error(`Thư mục giọng có ${tep.length} tệp, kịch bản có ${kb.canh.length} cảnh.`); process.exit(4); }
  let t = MO; const ds = [];
  kb.canh.forEach((c, i) => { const f = path.join(giong, tep[i]); const d = doDai(f); c.bat_dau = t; c.ket_thuc = t + d + NGHI; ds.push({ f, ms: Math.round(t * 1000) }); t = c.ket_thuc; });
  const ghep = path.join(TAM, 'giong.wav');
  const vao = ds.flatMap(d => ['-i', d.f]);
  const loc = ds.map((d, i) => `[${i}:a]aresample=48000,adelay=${d.ms}|${d.ms}[a${i}]`).join(';') + ';' + ds.map((_, i) => `[a${i}]`).join('') + `amix=inputs=${ds.length}:normalize=0[o]`;
  ff(...vao, '-filter_complex', loc, '-map', '[o]', ghep); giong = ghep;
} else if (giong && fs.existsSync(giong) && !kb.canh.every(c => c.bat_dau != null)) {
  const tong = doDai(giong); const so = kb.canh.map(c => Math.max(2, c.loi.split(/\s+/).length));
  const tg = so.reduce((x, y) => x + y, 0); let t = MO;
  kb.canh.forEach((c, i) => { c.bat_dau = t; c.ket_thuc = t + (tong - MO) * so[i] / tg; t = c.ket_thuc; });
} else if (giong && giong !== true && !fs.existsSync(giong)) { console.error('Không thấy giọng ' + giong); process.exit(4); }

// Luật 07/12 0h15: kịch bản phải dựa trên content thắng (Reels/TikTok/X/IG/Shorts): trường can_cu [{link, nen_tang, luot_xem}].
const CHUA_CAN_CU = !(Array.isArray(kb.can_cu) && kb.can_cu.some(x => x && x.link)) && !['smile', 'balamat', 'hoanhi', 'khac'].includes(kb.kenh) && /\.mp4$/i.test(RA);
if (CHUA_CAN_CU) { if (!/-chua-can-cu/i.test(RA)) RA = RA.replace(/\.mp4$/i, '-chua-can-cu.mp4'); console.warn('\n!!! KỊCH BẢN THIẾU can_cu (link content thắng), KHÔNG XUẤT BẢN THẬT. Tệp ra: ' + path.basename(RA) + '\n'); }
// Luật 07/12 0h05: chỉ gửi anh clip HOÀN CHỈNH (giọng + phụ đề Việt/Anh + đúng khuôn). Không giọng thì đổi tên và cảnh báo.
const CHUA_GIONG = !(giong && giong !== true) && /\.mp4$/i.test(RA);
if (CHUA_GIONG) { if (!/-chua-giong\.mp4$/i.test(RA)) RA = RA.replace(/\.mp4$/i, '-chua-giong.mp4'); console.warn('\n!!! BẢN NÀY CHƯA CÓ GIỌNG, KHÔNG GỬI ANH. Tệp ra: ' + path.basename(RA) + '\n'); }

// ---------- vẽ khung ----------
const trinh = await chromium.launch({ args: ['--allow-file-access-from-files', '--disable-web-security'] });
const trang = await trinh.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
trang.on('pageerror', e => { console.error('Lỗi trang:', e.message); });
await trang.goto(pathToFileURL(path.join(GOC, 'engine', 'khung.html')).href);
const tt = await trang.evaluate(([k, f]) => window.khoiTao(k, f), [kb, pathToFileURL(path.join(GOC, 'fonts')).href]);
let tong = tt.tong; if (giong && giong !== true) tong = Math.max(tong, doDai(giong) + 0.3);
const TU = +tham('tu', 0), DEN = Math.min(+tham('den', tong), tong);

if (tham('soat')) { // tờ soát: 1 khung giữa mỗi cảnh, ghép lưới 6 cột
  const ds = tt.canh.map(c => Math.min(c.bd + 1.8, (c.kt + c.bd) / 2 + .6));
  for (const [i, t] of ds.entries()) { await trang.evaluate(t => window.ve(t), t); const b64 = (await trang.evaluate(() => window.anhKhung(.85))).split(',')[1]; fs.writeFileSync(path.join(TAM, `s${String(i).padStart(2, '0')}.jpg`), Buffer.from(b64, 'base64')); }
  await trinh.close(); const cot = 6, hang = Math.ceil(ds.length / cot);
  ff('-framerate', '1', '-i', path.join(TAM, 's%02d.jpg'), '-vf', `scale=270:480,tile=${cot}x${hang}:padding=6:color=white`, '-frames:v', '1', RA.replace(/\.mp4$/, '-soat.jpg'));
  fs.rmSync(TAM, { recursive: true }); process.exit(0);
}
if (tham('anh')) { // chụp 1 khung để soát
  const t = +tham('anh'); await trang.evaluate(t => window.ve(t), t);
  const b64 = (await trang.evaluate(() => window.anhKhung(.92))).split(',')[1];
  fs.writeFileSync(RA.replace(/\.mp4$/, `-${t}s.jpg`), Buffer.from(b64, 'base64')); await trinh.close(); fs.rmSync(TAM, { recursive: true }); process.exit(0);
}

const hinh = path.join(TAM, 'hinh.mp4');
const ma = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', hinh], { stdio: ['pipe', 'inherit', 'inherit'] });
const soKhung = Math.round((DEN - TU) * FPS); const bd = Date.now();
for (let f = 0; f < soKhung; f++) {
  const b64 = await trang.evaluate(t => { window.ve(t); return window.anhKhung(.92); }, TU + f / FPS);
  if (!ma.stdin.write(Buffer.from(b64.split(',')[1], 'base64'))) await new Promise(r => ma.stdin.once('drain', r));
  if (f % 150 === 0) process.stdout.write(`\r${kb.phong_cach}: ${f}/${soKhung} khung`);
}
ma.stdin.end(); await new Promise(r => ma.on('close', r)); await trinh.close();
console.log(`\r${kb.phong_cach}: ${soKhung} khung trong ${((Date.now() - bd) / 1000).toFixed(0)} giây`);

// ---------- ghép giọng, logo góc phải, đoạn kết ----------
const vao = ['-i', hinh]; let loc = '[0:v]null[v0]'; let am = null;
if (giong && giong !== true) { vao.push('-ss', String(TU), '-t', String(DEN - TU), '-i', giong); am = `[1:a]aresample=48000,loudnorm=I=-14:TP=-1:LRA=11,apad[a0]`; }
if (logo && logo !== true) {
  const i = vao.filter(x => x === '-i').length; vao.push('-loop', '1', '-i', logo);
  const S = kenh.co_logo || 150, LE = kenh.le_logo || 48;
  loc = `[${i}:v]scale=${S}:${S}:force_original_aspect_ratio=decrease,format=rgba` + (kenh.logo_tron ? `,geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':a='if(lte(hypot(X-W/2,Y-H/2),W/2-1),255,0)'` : '') +
    `[lg];[0:v][lg]overlay=W-w-${LE}:${kenh.logo_tren || 70}:shortest=1[v0]`;
}
const than = path.join(TAM, 'than.mp4');
if (!am) { const i = vao.filter(x => x === '-i').length; vao.push('-f', 'lavfi', '-t', String(DEN - TU), '-i', 'anullsrc=r=48000:cl=stereo'); am = `[${i}:a]anull[a0]`; }
ff(...vao, '-filter_complex', loc + ';' + am, '-map', '[v0]', '-map', '[a0]', '-t', String(DEN - TU), '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(FPS), '-c:a', 'aac', '-b:a', '192k', than);
if (ket && ket !== true && !tham('khong-ket')) {
  ff('-i', than, '-i', ket, '-filter_complex', `[1:v]scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:(ow-iw)/2:(oh-ih)/2,fps=${FPS},format=yuv420p,setsar=1[k];[1:a]aresample=48000[ka];[0:v]setsar=1[t];[t][0:a][k][ka]concat=n=2:v=1:a=1[v][a]`, '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', RA);
} else fs.copyFileSync(than, RA);
fs.rmSync(TAM, { recursive: true });
fs.writeFileSync(RA.replace(/\.mp4$/, '.thoi-gian.json'), JSON.stringify(tt.canh, null, 1));
console.log('Xong:', RA, `(${doDai(RA).toFixed(1)} giây)`);
if (CHUA_GIONG) console.warn('!!! BẢN NÀY CHƯA CÓ GIỌNG, KHÔNG GỬI ANH.');
