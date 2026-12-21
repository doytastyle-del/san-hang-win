// Xuất danh sách 1688: tải ảnh sản phẩm về máy, ghi ket-qua/1688.js (trang xem đọc file này)
// và file Excel ket-qua/danh-sach-1688.xlsx. Máy săn 1688 chỉ ghi file của mình.
import { tenNgach } from './ngach.js';
import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import ExcelJS from 'exceljs';
import { THU_MUC, gioVN, ngu } from './tien-ich.js';
import { NHAN_1688 } from './cham-diem-1688.js';
import { luuTenDich1688 } from './csdl-1688.js';
import { linkSp1688, linkTimDouyin } from './quet-1688.js';
import { goiDich } from './bao-cao-douyin.js';

export const FILE_DU_LIEU_1688 = path.join(THU_MUC.ketQua, '1688.js');
const FILE_EXCEL = path.join(THU_MUC.ketQua, 'danh-sach-1688.xlsx');
const chayLenh = promisify(execFile);
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36';

export const fileAnh1688 = (id) => path.join(THU_MUC.anh1688, id + '.jpg');

const laMien = (host, ds) => ds.some((m) => host === m || host.endsWith('.' + m));
/** Ảnh: chỉ tải từ máy chủ ảnh của 1688 (alicdn) */
export function linkAnh1688HopLe(url) {
  try {
    const u = new URL(url);
    return u.protocol === 'https:' && laMien(u.hostname, ['alicdn.com']);
  } catch {
    return false;
  }
}
/** Link shop: chỉ giữ link về 1688 */
function linkShopHopLe(url) {
  try {
    const u = new URL(url);
    return u.protocol === 'https:' && laMien(u.hostname, ['1688.com']) ? u.href : '';
  } catch {
    return '';
  }
}

async function taiAnh(url, file) {
  const r = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(60_000) });
  if (!r.ok) throw new Error(`1688 trả lỗi ${r.status}`);
  if (!String(r.headers.get('content-type') || '').startsWith('image/')) throw new Error('Không phải ảnh');
  const buf = Buffer.from(await r.arrayBuffer());
  if (buf.length > 10 * 1024 * 1024) throw new Error('Ảnh quá lớn');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tam = file + '.dang-tai';
  fs.writeFileSync(tam, buf);
  fs.renameSync(tam, file);
  return file;
}

/** Ảnh sản phẩm đạt (xin 1688 bản 480px cho nhẹ, không được thì tải ảnh gốc rồi thu nhỏ) */
export async function taiAnh1688(ds) {
  const can = ds.filter((b) => linkAnh1688HopLe(b.anh_url) && !fs.existsSync(fileAnh1688(b.id)));
  let n = 0;
  let i = 0;
  await Promise.all(
    Array.from({ length: 6 }, async () => {
      while (i < can.length) {
        const b = can[i++];
        try {
          const nho = /\.jpe?g$/i.test(b.anh_url) ? b.anh_url.replace(/\.(jpe?g)$/i, '.480x480.$1') : '';
          const f = await (nho ? taiAnh(nho, fileAnh1688(b.id)).catch(() => taiAnh(b.anh_url, fileAnh1688(b.id))) : taiAnh(b.anh_url, fileAnh1688(b.id)));
          await chayLenh('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '78', '-Z', '480', f]).catch(() => {});
          n++;
        } catch {}
      }
    })
  );
  return n;
}

// ---------- Tên sản phẩm ----------
// Nick để giao diện tiếng Việt thì 1688 trả sẵn tên tiếng Việt. Nick để tiếng Trung thì dịch bằng Google Dịch (chỉ gửi tên sản phẩm công khai).
const coChuTrung = (s) => /[\u4e00-\u9fff]/.test(String(s || ''));

export async function dichTen1688(db, ds, { toiDa = 400 } = {}) {
  const can = ds.filter((b) => b.ten_vi == null && coChuTrung(b.ten)).slice(0, toiDa);
  let daDich = 0;
  for (let i = 0; i < can.length; i += 20) {
    const lo = can.slice(i, i + 20);
    let kq = [];
    try {
      const ban = await goiDich(lo.map((x) => x.ten.replace(/\s+/g, ' ').slice(0, 300)));
      if (ban.length === lo.length) kq = lo.map((x, j) => ({ id: x.id, vi: ban[j] }));
      else
        for (const x of lo) {
          const [mot] = await goiDich([x.ten.replace(/\s+/g, ' ').slice(0, 300)]);
          kq.push({ id: x.id, vi: mot || '' });
          await ngu(150);
        }
    } catch {
      break;
    }
    kq = kq.filter((x) => x.vi);
    if (kq.length) luuTenDich1688(db, kq);
    for (const x of kq) {
      const b = ds.find((y) => y.id === x.id);
      if (b) b.ten_vi = x.vi;
    }
    daDich += kq.length;
    await ngu(300);
  }
  return daDich;
}
export const canDichTen1688 = (ds) => ds.filter((b) => b.ten_vi == null && coChuTrung(b.ten)).length;

// ---------- Xuất ----------

const rutGon = (s, n) => {
  const t = String(s || '').trim();
  return t.length > n ? t.slice(0, n) + '…' : t;
};
const tenViet = (b) => b.ten_vi || (coChuTrung(b.ten) ? '' : b.ten || '');

export function xuatDuLieu1688(dsDat, thongTin, nghiaTuKhoa) {
  const ds = dsDat.map((b) => ({
    id: b.id,
    ten: rutGon(tenViet(b) || b.ten, 400),
    tenGoc: coChuTrung(b.ten) ? rutGon(b.ten, 400) : '',
    gia: b.gia,
    giaUsd: b.gia_usd || '',
    giaVnd: b.gia_vnd,
    daBan: b.da_ban,
    canNang: b.can_nang > 0 ? b.can_nang : null, // kg, Claude ước từ tên sản phẩm
    daBanChu: b.da_ban_chu || '',
    daBanTruoc: b.da_ban_truoc,
    muaLai: b.ty_le_mua_lai,
    sao: b.sao,
    datToiThieu: b.dat_toi_thieu,
    xuong: !!b.xuong,
    nganh: b.nganh,
    diem: b.diem,
    diemChiTiet: b.diem_chi_tiet,
    nhan: b.nhan,
    anh: fs.existsSync(fileAnh1688(b.id)) ? 'anh-1688/' + b.id + '.jpg' : '',
    anhGoc: linkAnh1688HopLe(b.anh_url) ? b.anh_url : '',
    link1688: linkSp1688(b.id),
    linkShop: linkShopHopLe(b.link_shop),
    tuKhoa: b.tu_khoa.map((tu) => ({ tu, nghia: nghiaTuKhoa[tu] || '', douyin: linkTimDouyin(tu) })),
    lanDau: b.lan_dau_thay,
    lanCuoi: b.lan_cuoi_thay,
  }));
  const json = (o) => JSON.stringify(o).replace(/</g, '\\u003c').replace(/[\u2028\u2029]/g, '');
  const noiDung = 'window.SAN_HANG_1688 = ' + json({ ds, thongTin: { ...thongTin, capNhat: gioVN(), nhan: NHAN_1688 } }) + ';\n';
  const tam = FILE_DU_LIEU_1688 + '.tam';
  fs.writeFileSync(tam, noiDung);
  fs.renameSync(tam, FILE_DU_LIEU_1688);
}

const lienKet = (text, url) => (url ? { text, hyperlink: url } : '');

export async function xuatExcel1688(dsDat, nghiaTuKhoa) {
  const wb = new ExcelJS.Workbook();
  wb.creator = 'San hang win';
  const ws = wb.addWorksheet('1688 bán chạy', { views: [{ state: 'frozen', ySplit: 1 }] });
  ws.columns = [
    { header: 'Hạng', key: 'hang', width: 6 },
    { header: 'Ảnh', key: 'anh', width: 15 },
    { header: 'Điểm', key: 'diem', width: 7 },
    { header: 'Nhãn', key: 'nhan', width: 12 },
    { header: 'Đã bán', key: 'ban', width: 11 },
    { header: 'Giá (tệ)', key: 'gia', width: 9 },
    { header: 'Giá ≈ đồng', key: 'vnd', width: 11 },
    { header: 'Mua lại', key: 'ml', width: 8 },
    { header: 'Sao', key: 'sao', width: 6 },
    { header: 'Đặt ít nhất', key: 'dat', width: 9 },
    { header: 'Shop uy tín', key: 'xuong', width: 11 },
    { header: 'Ngành', key: 'nganh', width: 10 },
    { header: 'Tên sản phẩm', key: 'ten', width: 50 },
    { header: 'Xem trên 1688', key: 'link', width: 14 },
    { header: 'Shop', key: 'shop', width: 10 },
    { header: 'Nguồn', key: 'tk', width: 26 },
    { header: 'Phát hiện lần đầu', key: 'dau', width: 12 },
    { header: 'Thấy lần cuối', key: 'cuoi', width: 12 },
    { header: 'Mã sản phẩm', key: 'id', width: 16 },
  ];
  dsDat.forEach((b, i) => {
    const row = ws.addRow({
      hang: i + 1,
      diem: b.diem,
      nhan: NHAN_1688[b.nhan],
      ban: b.da_ban_chu || b.da_ban,
      gia: b.gia ?? '',
      vnd: b.gia_vnd ?? '',
      ml: b.ty_le_mua_lai != null ? b.ty_le_mua_lai + '%' : '',
      sao: b.sao ?? '',
      dat: b.dat_toi_thieu ?? '',
      xuong: b.xuong ? 'Có' : '',
      nganh: tenNgach(b.nganh),
      ten: rutGon(tenViet(b) || b.ten, 400),
      link: lienKet('Mở sản phẩm', linkSp1688(b.id)),
      shop: lienKet('Mở shop', linkShopHopLe(b.link_shop)),
      tk: b.tu_khoa.length ? 'Tìm: ' + b.tu_khoa.map((t) => (nghiaTuKhoa[t] ? `${t} (${nghiaTuKhoa[t]})` : t)).join(', ') : 'Bảng tin trang chủ',
      dau: b.lan_dau_thay,
      cuoi: b.lan_cuoi_thay,
      id: b.id,
    });
    row.height = 84;
    row.alignment = { vertical: 'top', wrapText: true };
    row.getCell('vnd').numFmt = '#,##0';
    for (const k of ['link', 'shop']) {
      const c = row.getCell(k);
      if (c.value) c.font = { color: { argb: 'FF1F6FEB' }, underline: true };
    }
    const f = fileAnh1688(b.id);
    if (fs.existsSync(f)) {
      try {
        const id = wb.addImage({ filename: f, extension: 'jpeg' });
        ws.addImage(id, { tl: { col: 1.08, row: row.number - 1 + 0.05 }, ext: { width: 100, height: 100 } });
      } catch {}
    }
  });
  const dau = ws.getRow(1);
  dau.font = { bold: true, color: { argb: 'FFFFFFFF' } };
  dau.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF111827' } };
  dau.alignment = { vertical: 'middle', wrapText: true };
  dau.height = 32;
  ws.autoFilter = { from: 'A1', to: 'S1' };
  const tam = FILE_EXCEL + '.tam.xlsx';
  await wb.xlsx.writeFile(tam);
  fs.renameSync(tam, FILE_EXCEL);
}
