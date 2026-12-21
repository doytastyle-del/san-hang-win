// Máy săn 1688: lướt bảng tin trang chủ www.1688.com như người thật (KHÔNG tìm từ khóa) -> lưu kho -> chấm điểm -> xuất danh sách.
// Dùng nick 1688 đã đăng nhập ở Cài đặt › Tài khoản, chạy ngầm, CHỈ ĐỌC (không nhắn shop, không đặt hàng, không thêm giỏ).
// Chạy độc lập với các máy săn khác (khóa, nhật ký, kho dữ liệu riêng).
//
//   node src/chay-1688.js                 lướt bảng tin tới so_trang_bang_tin trang (mặc định 20, mỗi trang khoảng 20 sản phẩm)
//   node src/chay-1688.js --thu           chạy thử nhanh: 2 trang bảng tin
//   node src/chay-1688.js --chi-bao-cao   không quét, chỉ xuất lại danh sách từ kho
//   node src/chay-1688.js --hien          hiện cửa sổ trình duyệt khi quét
import fs from 'node:fs';
import path from 'node:path';
import { THU_MUC, datFileLog, docCauHinh, docTuKhoa1688, ghiLog, gioVN, ngayVN } from './tien-ich.js';
import { moCsdl1688, luu1688, batDauLanChay1688, ketThucLanChay1688, dangNghiSauXacMinh, GIO_NGHI_SAU_XAC_MINH } from './csdl-1688.js';
import { moTrinhDuyet1688, luotBangTin1688 } from './quet-1688.js';
import { tinh1688, nganh1688 } from './cham-diem-1688.js';
import { taiAnh1688, dichTen1688, canDichTen1688, xuatDuLieu1688, xuatExcel1688 } from './bao-cao-1688.js';
import { trangThaiDangNhap, baoPhienHet } from './dang-nhap.js';
import { uocCanNang1688 } from './claude-loc.js';

datFileLog('nhat-ky-1688.log');

const args = process.argv.slice(2);
const co = (ten) => args.includes(ten);

const FILE_KHOA = path.join(THU_MUC.duLieu, '.dang-chay-1688');
function layKhoa() {
  if (fs.existsSync(FILE_KHOA)) {
    const pid = Number(fs.readFileSync(FILE_KHOA, 'utf8'));
    try {
      process.kill(pid, 0);
      return false;
    } catch {}
  }
  fs.writeFileSync(FILE_KHOA, String(process.pid));
  return true;
}
const thaKhoa = () => fs.rmSync(FILE_KHOA, { force: true });
const giay = (t0) => Math.round((Date.now() - t0) / 1000);
const so = (x) => Number(x).toLocaleString('en-US');

// Bấm "Dừng" trên trang: thôi cuộn, vẫn lưu và xuất danh sách phần đã đọc. Bấm lần 2 thì thoát ngay.
let dungTay = false;
let catNgu = null;
function nhanTinDung() {
  if (dungTay) {
    ghiLog('⛔ Dừng ngay theo yêu cầu.');
    process.exit(130);
  }
  dungTay = true;
  ghiLog('⏸ Đã nhận lệnh dừng, thôi cuộn và xuất báo cáo phần đã đọc.');
  catNgu?.();
}
process.on('SIGTERM', nhanTinDung);
process.on('SIGINT', nhanTinDung);
const nghi = (ms) =>
  new Promise((r) => {
    if (dungTay) return r();
    const t = setTimeout(r, ms);
    catNgu = () => {
      clearTimeout(t);
      r();
    };
  });
const LY_DO_DUNG_TAY = 'anh bấm dừng giữa chừng';

async function quet(db, cfg) {
  const c = cfg['1688'];
  const ngay = ngayVN();
  const nguong = c.da_ban_toi_thieu;
  const kq = { tongSp: 0, soTrang: 0, dungVi: '' };
  const trinhDuyet = await moTrinhDuyet1688({ an: cfg.an_trinh_duyet !== false });
  const t0 = Date.now();
  let tLuot = Date.now();
  let r;
  try {
    r = await luotBangTin1688(trinhDuyet.page, {
      soTrang: c.so_trang_bang_tin,
      nghiGiay: c.nghi_giua_lan_cuon_giay,
      nghi,
      dung: () => dungTay,
      anhLoi: path.join(THU_MUC.duLieu, 'loi-1688.png'),
      moiTrang: ({ trang, moi, tong, soQc }) => {
        ghiLog(`[${trang}/${c.so_trang_bang_tin}] Bảng tin 1688: ${moi} sản phẩm mới, tổng ${tong} sản phẩm` + (soQc ? `, bỏ ${soQc} quảng cáo` : '') + ` (${giay(tLuot)}s)`);
        tLuot = Date.now();
      },
    });
  } catch (e) {
    r = { ds: [], soTrang: 0, soQc: 0, loi: String(e.message || e).split('\n')[0].slice(0, 160), chan: null };
  } finally {
    await trinhDuyet.dong();
  }
  if (r.ds.length) luu1688(db, r.ds, '', '', ngay);
  if (!r.soTrang && r.apiThay?.length) ghiLog(`Trang chủ đã gọi: ${r.apiThay.join(', ')} · ảnh trang: du-lieu/loi-1688.png`);
  kq.tongSp = r.ds.length;
  kq.soTrang = r.soTrang;
  // Có kiểu trang chủ trả tên tiếng Trung: dịch tên những sản phẩm đủ ngưỡng bán trước, để đoán ngành theo tên tiếng Việt
  const docLai = db.prepare('SELECT id, ten, ten_vi, da_ban, da_ban_chu, tu_khoa, nganh FROM sp_1688 WHERE id = ?');
  const daLuu = r.ds.map((v) => docLai.get(v.id)).filter(Boolean);
  const canDich = daLuu.filter((v) => v.da_ban >= nguong);
  if (canDichTen1688(canDich)) {
    ghiLog(`Dịch tên ${canDichTen1688(canDich)} sản phẩm sang tiếng Việt`);
    await dichTen1688(db, canDich);
  }
  const hop = daLuu.filter((v) => nganh1688(v) !== 'khac');
  const soDat = hop.filter((v) => v.da_ban >= nguong).length;
  const nhieuNhat = hop.reduce((m, v) => (v.da_ban > m.da_ban ? v : m), { da_ban: 0 });
  ghiLog(
    `Bảng tin 1688: đọc ${r.soTrang} trang, ${r.ds.length} sản phẩm (bỏ ${r.soQc} quảng cáo), ${soDat} sản phẩm đúng ngách bán từ ${so(nguong)}` +
      (nhieuNhat.da_ban ? `, nhiều nhất ${nhieuNhat.da_ban_chu || so(nhieuNhat.da_ban)}` : '') +
      (r.hetBangTin ? ` · 1688 hết gợi ý sau ${r.soTrang} trang` : '') +
      (r.loi ? ` · ${r.loi}` : '') +
      ` (${giay(t0)}s)`
  );
  if (r.chan === 'dang-nhap') {
    kq.dungVi = '1688 đòi đăng nhập lại, vào Cài đặt › Tài khoản để đăng nhập';
    baoPhienHet('1688', 'Máy săn thấy 1688 đòi đăng nhập lại. Bấm Đăng nhập lại.');
  } else if (r.chan === 'xac-minh') {
    kq.dungVi = `1688 bắt kéo thanh xác minh (ảnh: du-lieu/loi-1688.png), máy săn tự nghỉ ${GIO_NGHI_SAU_XAC_MINH} tiếng rồi mới quét lại`;
  } else if (dungTay) {
    kq.dungVi = LY_DO_DUNG_TAY;
  } else if (r.loi && !r.ds.length) {
    kq.dungVi = r.loi;
  }
  return kq;
}

async function xuatBaoCao(db, cfg, { soTrang = 0, luc = gioVN() } = {}) {
  const c = cfg['1688'];
  const { dsDat, soSpDaXet } = tinh1688(db, cfg);
  let soDich = 0;
  const canDich = canDichTen1688(dsDat);
  if (canDich) {
    ghiLog(`Dịch tên ${canDich} sản phẩm sang tiếng Việt`);
    soDich = await dichTen1688(db, dsDat);
  }
  // Claude ước cân nặng từ tên (sau khi dịch, để đọc được tên tiếng Việt) cho anh ẩn hàng nặng
  const kg = await uocCanNang1688(db, dsDat);
  if (kg.moi || kg.loi) ghiLog(`Claude ước cân nặng: ${kg.moi} sản phẩm mới` + (kg.chuaUoc ? `, ${kg.chuaUoc} chưa ước${kg.loi ? ` vì ${kg.loi}` : ''}` : ''));
  const soAnh = await taiAnh1688(dsDat);
  const nghia = Object.fromEntries(docTuKhoa1688().map((x) => [x.tu, x.nghia]));
  xuatDuLieu1688(
    dsDat,
    {
      soTrang,
      daBanToiThieu: c.da_ban_toi_thieu,
      tyGia: c.ty_gia,
      giaVonDep: c.gia_von_dep,
      chiTinhTrong: c.chi_tinh_sp_thay_trong_so_ngay,
      soSpDaXet,
      quetLuc: luc,
    },
    nghia
  );
  await xuatExcel1688(dsDat, nghia);
  ghiLog(`Báo cáo 1688: ${dsDat.length} sản phẩm bán từ ${so(c.da_ban_toi_thieu)}` + (soDich ? `, dịch ${soDich} tên` : '') + `, tải mới ${soAnh} ảnh`);
  return dsDat;
}

async function main() {
  const chiBaoCao = co('--chi-bao-cao');
  if (!chiBaoCao && !layKhoa()) {
    ghiLog('Máy săn 1688 đang chạy ở lần khác, bỏ qua lần này.');
    return;
  }
  const cfg = docCauHinh();
  if (co('--hien')) cfg.an_trinh_duyet = false;
  const db = moCsdl1688();
  if (co('--thu')) {
    cfg['1688'].so_trang_bang_tin = 2;
    cfg['1688'].nghi_giua_lan_cuon_giay = [2, 4];
  }
  // Chạy liên tục: mỗi phiên lướt số trang khác nhau (60–110% số đặt) như người thật
  if (co('--tu-dong')) cfg['1688'].so_trang_bang_tin = Math.max(3, Math.round(cfg['1688'].so_trang_bang_tin * (0.6 + Math.random() * 0.5)));

  let idLanChay;
  try {
    if (chiBaoCao) {
      const lanCuoi = db.prepare('SELECT ket_thuc, so_tu_khoa FROM lan_chay_1688 WHERE ket_thuc IS NOT NULL ORDER BY id DESC LIMIT 1').get();
      await xuatBaoCao(db, cfg, { soTrang: lanCuoi?.so_tu_khoa || 0, luc: lanCuoi?.ket_thuc || gioVN() });
      return;
    }
    if (!trangThaiDangNhap()['1688'].daDangNhap) throw new Error('Chưa đăng nhập 1688. Vào Cài đặt › Tài khoản để đăng nhập');
    const soTrang = Math.max(1, cfg['1688'].so_trang_bang_tin || 1);
    const nghiXm = dangNghiSauXacMinh(db);
    if (nghiXm) {
      ghiLog(`=== Bắt đầu lướt bảng tin 1688 ${soTrang} trang ===`);
      ghiLog(`⛔ Dừng sớm: 1688 bắt xác minh lúc ${nghiXm.luc}, nick đang nghỉ tới ${nghiXm.den}${nghiXm.khacNgay ? ' ngày ' + nghiXm.ngay.split('-').reverse().join('/') : ''}, máy săn chưa mở 1688. Lần sau chạy lại bình thường.`);
      return;
    }
    idLanChay = batDauLanChay1688(db, soTrang);
    const t0 = Date.now();
    ghiLog(`=== Bắt đầu lướt bảng tin 1688 ${soTrang} trang ===`);
    const kq = await quet(db, cfg);
    if (kq.dungVi === LY_DO_DUNG_TAY) ghiLog('⏹ Đã dừng theo yêu cầu. Xuất báo cáo phần đã đọc.');
    else if (kq.dungVi) ghiLog(`⛔ Dừng sớm: ${kq.dungVi}. Lần sau chạy lại bình thường.`);
    const dsDat = await xuatBaoCao(db, cfg, { soTrang: kq.soTrang });
    ketThucLanChay1688(db, idLanChay, {
      soSp: kq.tongSp,
      soBaiDat: dsDat.length,
      trangThai: kq.dungVi ? 'dung som' : 'xong',
      ghiChu: kq.dungVi,
    });
    ghiLog(`=== Xong sau ${Math.max(1, Math.round(giay(t0) / 60))} phút: đọc ${kq.tongSp} sản phẩm trên ${kq.soTrang} trang bảng tin 1688 ===`);
  } catch (e) {
    ghiLog('❌ Lỗi:', e.stack || e.message);
    if (idLanChay) ketThucLanChay1688(db, idLanChay, { trangThai: 'loi', ghiChu: e.message });
    process.exitCode = 1;
  } finally {
    db.close();
    if (!chiBaoCao) thaKhoa();
  }
}

main();
