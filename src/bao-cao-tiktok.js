// Xuất danh sách TikTok: tải ảnh bìa + video đạt về máy, ghi ket-qua/tiktok.js (trang xem đọc file này)
// và file Excel ket-qua/danh-sach-tiktok.xlsx. Máy săn TikTok chỉ ghi file của mình.
import { tenNgach } from './ngach.js';
import fs from 'node:fs';
import path from 'node:path';
import { once } from 'node:events';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import ExcelJS from 'exceljs';
import { THU_MUC, gioVN } from './tien-ich.js';
import { NHAN_TIKTOK } from './cham-diem-tiktok.js';
import { linkVideoTiktok, linkTacGiaTiktok } from './quet-tiktok.js';
import { UA_PAO } from './trinh-duyet-pao.js';

export const FILE_DU_LIEU_TIKTOK = path.join(THU_MUC.ketQua, 'tiktok.js');
const FILE_EXCEL = path.join(THU_MUC.ketQua, 'danh-sach-tiktok.xlsx');
const VIDEO_TOI_DA = 200 * 1024 * 1024;
const chayLenh = promisify(execFile);
// Cookie tt_chain_token lấy từ trình duyệt của PAO (Safari): tải file kèm đúng tên trình duyệt đó
const UA = UA_PAO;

export const fileAnhTiktok = (id) => path.join(THU_MUC.anhTiktok, id + '.jpg');
export const fileVideoTiktok = (id) => path.join(THU_MUC.videoTiktok, id + '.mp4');

/** Chỉ tải từ máy chủ ảnh/video của TikTok (ảnh: *.tiktokcdn.com; video: v16-webapp….tiktok.com) */
export function linkTiktokHopLe(url) {
  try {
    const u = new URL(url);
    const h = u.hostname;
    return (
      u.protocol === 'https:' &&
      (h.endsWith('.tiktokcdn.com') || h.endsWith('.tiktokcdn-us.com') || h.endsWith('.ibyteimg.com') || /^v\d+[a-z0-9-]*\.tiktok\.com$/.test(h))
    );
  } catch {
    return false;
  }
}

// cookie: file video TikTok chỉ tải được khi kèm cookie tt_chain_token của trình duyệt đã mở trang (xem cookieVideoTiktok)
async function taiVe(url, file, { loai, toiDa, cookie = '' }) {
  if (!linkTiktokHopLe(url)) throw new Error('Link không phải của TikTok');
  const headers = { 'User-Agent': UA, Referer: 'https://www.tiktok.com/' };
  if (cookie) headers.Cookie = cookie;
  const r = await fetch(url, { headers, signal: AbortSignal.timeout(120_000) });
  if (!r.ok) throw new Error(`TikTok trả lỗi ${r.status}`);
  if (!String(r.headers.get('content-type') || '').startsWith(loai)) throw new Error('TikTok không trả về đúng loại file');
  if (Number(r.headers.get('content-length') || 0) > toiDa) throw new Error('File quá lớn');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tam = file + '.dang-tai';
  const ghi = fs.createWriteStream(tam);
  let tong = 0;
  try {
    for await (const manh of r.body) {
      tong += manh.length;
      if (tong > toiDa) throw new Error('File quá lớn');
      if (!ghi.write(manh)) await once(ghi, 'drain');
    }
    ghi.end();
    await once(ghi, 'finish');
  } catch (e) {
    ghi.destroy();
    fs.rmSync(tam, { force: true });
    throw e;
  }
  fs.renameSync(tam, file);
  return file;
}

async function chaySongSong(ds, soLuong, viec) {
  let i = 0;
  await Promise.all(
    Array.from({ length: soLuong }, async () => {
      while (i < ds.length) await viec(ds[i++]);
    })
  );
}

/** Ảnh bìa (link TikTok chỉ sống vài giờ nên tải về ngay) */
export async function taiAnhTiktok(ds) {
  const can = ds.filter((b) => b.anh_url && !fs.existsSync(fileAnhTiktok(b.id)));
  let n = 0;
  await chaySongSong(can, 6, async (b) => {
    try {
      const f = await taiVe(b.anh_url, fileAnhTiktok(b.id), { loai: 'image/', toiDa: 10 * 1024 * 1024 });
      await chayLenh('sips', ['-s', 'format', 'jpeg', '-Z', '480', f]).catch(() => {});
      n++;
    } catch {}
  });
  return n;
}

/** Video điểm cao nhất, tối đa soToiDa video mới mỗi lần (link video TikTok chỉ sống vài giờ) */
export async function taiVideoTiktok(ds, soToiDa, cookie) {
  if (!cookie) return 0;
  const bayGio = Date.now() / 1000;
  const can = ds
    .filter((b) => b.video_url && !fs.existsSync(fileVideoTiktok(b.id)) && (!b.video_het || b.video_het > bayGio + 60))
    .slice(0, soToiDa);
  let n = 0;
  await chaySongSong(can, 3, async (b) => {
    try {
      await taiVe(b.video_url, fileVideoTiktok(b.id), { loai: 'video/', toiDa: VIDEO_TOI_DA, cookie });
      n++;
    } catch {}
  });
  return n;
}

/** Lưu video một bài về máy (máy chủ dùng khi anh bấm xem hoặc đánh dấu bài chưa có video trên máy) */
export async function taiVideoMotBai(id, url, cookie) {
  if (fs.existsSync(fileVideoTiktok(id))) return fileVideoTiktok(id);
  return taiVe(url, fileVideoTiktok(id), { loai: 'video/', toiDa: VIDEO_TOI_DA, cookie });
}

const rutGon = (s, n) => {
  const t = String(s || '').trim();
  return t.length > n ? t.slice(0, n) + '…' : t;
};
const ngayDang = (s) => (s ? new Date(s * 1000).toLocaleDateString('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' }) : '');

export function xuatDuLieuTiktok(dsDat, thongTin) {
  const ds = dsDat.map((b) => ({
    id: b.id,
    moTa: rutGon(b.mo_ta, 1500),
    hashtag: b.hashtag,
    tacGia: b.tac_gia || b.tac_gia_id || '',
    tacGiaId: b.tac_gia_id || '',
    linkTacGia: linkTacGiaTiktok(b.tac_gia_id),
    soFan: b.so_fan,
    xem: b.luot_xem,
    like: b.luot_thich,
    likeTruoc: b.like_truoc,
    luu: b.luot_luu,
    luuTruoc: b.luu_truoc,
    chiaSe: b.chia_se,
    binhLuan: b.binh_luan,
    likeNgay: b.like_ngay,
    ngayDang: b.ngay_dang || 0,
    thoiLuong: b.thoi_luong,
    doc: b.cao && b.rong ? b.cao >= b.rong : true,
    quangCao: !!b.quang_cao,
    nganh: b.nganh,
    diem: b.diem,
    diemChiTiet: b.diem_chi_tiet,
    nhan: b.nhan,
    anh: fs.existsSync(fileAnhTiktok(b.id)) ? 'anh-tiktok/' + b.id + '.jpg' : '',
    anhGoc: b.anh_url || '',
    video: true, // chưa lưu về máy thì máy chủ tự lấy link mới từ trang công khai của video
    videoLuu: fs.existsSync(fileVideoTiktok(b.id)) ? 'video-tiktok/' + b.id + '.mp4' : '',
    linkTikTok: linkVideoTiktok(b.id, b.tac_gia_id),
    loai: b.loai_claude || '', // Claude lọc: sp, khong (không bán hàng), lung (chưa rõ), rỗng (chưa chấm)
    sanPham: b.sp_claude || '',
    canNang: b.can_nang > 0 ? b.can_nang : null, // kg, Claude ước từ mô tả
    lanDau: b.lan_dau_thay,
    lanCuoi: b.lan_cuoi_thay,
  }));
  const json = (o) => JSON.stringify(o).replace(/</g, '\\u003c').replace(/[\u2028\u2029]/g, '');
  const noiDung = 'window.SAN_HANG_TIKTOK = ' + json({ ds, thongTin: { ...thongTin, nguon: 'de-xuat', capNhat: gioVN(), nhan: NHAN_TIKTOK } }) + ';\n';
  const tam = FILE_DU_LIEU_TIKTOK + '.tam';
  fs.writeFileSync(tam, noiDung);
  fs.renameSync(tam, FILE_DU_LIEU_TIKTOK);
}

const lienKet = (text, url) => (url ? { text, hyperlink: url } : '');

export async function xuatExcelTiktok(dsDat) {
  const wb = new ExcelJS.Workbook();
  wb.creator = 'San hang win';
  const ws = wb.addWorksheet('TikTok nhiều like', { views: [{ state: 'frozen', ySplit: 1 }] });
  ws.columns = [
    { header: 'Hạng', key: 'hang', width: 6 },
    { header: 'Ảnh', key: 'anh', width: 12 },
    { header: 'Điểm', key: 'diem', width: 7 },
    { header: 'Nhãn', key: 'nhan', width: 11 },
    { header: 'Lượt thích', key: 'like', width: 11 },
    { header: 'Lượt lưu', key: 'luu', width: 10 },
    { header: 'Chia sẻ', key: 'cs', width: 9 },
    { header: 'Bình luận', key: 'bl', width: 10 },
    { header: 'Lượt xem', key: 'xem', width: 12 },
    { header: 'Like mỗi ngày', key: 'lnd', width: 10 },
    { header: 'Ngày đăng', key: 'dang', width: 11 },
    { header: 'Ngành', key: 'nganh', width: 11 },
    { header: 'Claude lọc', key: 'claude', width: 18 },
    { header: 'Mô tả', key: 'mt', width: 55 },
    { header: 'Tác giả', key: 'tg', width: 18 },
    { header: 'Fan', key: 'fan', width: 10 },
    { header: 'Quảng cáo', key: 'qc', width: 9 },
    { header: 'Xem trên TikTok', key: 'link', width: 15 },
    { header: 'Phát hiện lần đầu', key: 'dau', width: 12 },
    { header: 'Thấy lần cuối', key: 'cuoi', width: 12 },
    { header: 'Mã video', key: 'id', width: 21 },
  ];
  dsDat.forEach((b, i) => {
    const row = ws.addRow({
      hang: i + 1,
      diem: b.diem,
      nhan: NHAN_TIKTOK[b.nhan],
      like: b.luot_thich,
      luu: b.luot_luu ?? '',
      cs: b.chia_se ?? '',
      bl: b.binh_luan ?? '',
      xem: b.luot_xem ?? '',
      lnd: b.like_ngay ?? '',
      dang: ngayDang(b.ngay_dang),
      nganh: tenNgach(b.nganh),
      claude: b.loai_claude === 'sp' ? b.sp_claude || 'Bán hàng' : b.loai_claude === 'lung' ? 'Chưa rõ' : b.loai_claude === 'khong' ? 'Không bán hàng' : '',
      mt: rutGon(b.mo_ta, 600),
      tg: b.tac_gia || b.tac_gia_id,
      fan: b.so_fan ?? '',
      qc: b.quang_cao ? 'Có' : '',
      link: lienKet('Mở video', linkVideoTiktok(b.id, b.tac_gia_id)),
      dau: b.lan_dau_thay,
      cuoi: b.lan_cuoi_thay,
      id: b.id,
    });
    row.height = 110;
    row.alignment = { vertical: 'top', wrapText: true };
    const c = row.getCell('link');
    if (c.value) c.font = { color: { argb: 'FF1F6FEB' }, underline: true };
    const f = fileAnhTiktok(b.id);
    if (fs.existsSync(f)) {
      try {
        const id = wb.addImage({ filename: f, extension: 'jpeg' });
        ws.addImage(id, { tl: { col: 1.08, row: row.number - 1 + 0.05 }, ext: { width: 72, height: 128 } });
      } catch {}
    }
  });
  const dau = ws.getRow(1);
  dau.font = { bold: true, color: { argb: 'FFFFFFFF' } };
  dau.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF111827' } };
  dau.alignment = { vertical: 'middle', wrapText: true };
  dau.height = 32;
  ws.autoFilter = { from: 'A1', to: 'U1' };
  const tam = FILE_EXCEL + '.tam.xlsx';
  await wb.xlsx.writeFile(tam);
  fs.renameSync(tam, FILE_EXCEL);
}
