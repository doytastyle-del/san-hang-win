// Máy săn TikTok: lướt mục Đề xuất trên tiktok.com bằng nick đã đăng nhập -> lưu kho -> chấm điểm -> xuất danh sách.
// KHÔNG tìm từ khóa: chỉ xem như người thật, TikTok đề xuất gì thì đọc nấy (nick tương tác nhiều với video gia dụng, TPCN
// thì Đề xuất ra nhiều video sản phẩm). Chạy ngầm, CHỈ ĐỌC (không thích, không theo dõi, không bình luận).
// Chạy độc lập với các máy săn khác (khóa, nhật ký, kho dữ liệu, trình duyệt riêng).
//
//   node src/chay-tiktok.js                 lướt Đề xuất tới khi đọc đủ số video trong Cài đặt
//   node src/chay-tiktok.js --thu           chạy thử nhanh: khoảng 15 video
//   node src/chay-tiktok.js --chi-bao-cao   không quét, chỉ xuất lại danh sách từ kho
//   node src/chay-tiktok.js --hien          hiện cửa sổ trình duyệt khi quét
import fs from 'node:fs';
import path from 'node:path';
import { THU_MUC, datFileLog, docCauHinh, ghiLog, gioVN, ngayVN } from './tien-ich.js';
import { moCsdlTiktok, luuVideoTiktok, batDauLanChayTiktok, ketThucLanChayTiktok } from './csdl-tiktok.js';
import { moTrinhDuyetTiktok, luotDeXuatTiktok, cookieVideoTiktok } from './quet-tiktok.js';
import { tinhTiktok, nganhTiktok } from './cham-diem-tiktok.js';
import { soVideoPhien } from './nhu-nguoi.js';
import { taiAnhTiktok, taiVideoTiktok, xuatDuLieuTiktok, xuatExcelTiktok } from './bao-cao-tiktok.js';
import { trangThaiDangNhap, baoPhienHet } from './dang-nhap.js';
import { ganNhanClaude, chuLocClaude } from './claude-loc.js';

datFileLog('nhat-ky-tiktok.log');

const args = process.argv.slice(2);
const co = (ten) => args.includes(ten);

const FILE_KHOA = path.join(THU_MUC.duLieu, '.dang-chay-tiktok');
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

// Bấm "Dừng" trên trang: thôi lướt, vẫn lưu và xuất danh sách phần đã đọc. Bấm lần 2 thì thoát ngay.
let dungTay = false;
let catNgu = null;
function nhanTinDung() {
  if (dungTay) {
    ghiLog('⛔ Dừng ngay theo yêu cầu.');
    process.exit(130);
  }
  dungTay = true;
  ghiLog('⏸ Đã nhận lệnh dừng, thôi lướt, lưu phần đã đọc và xuất báo cáo.');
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
  const t = cfg.tiktok;
  const nguong = t.luot_thich_toi_thieu;
  const kq = { tongVideo: 0, daXem: 0, dungVi: '', cookie: '' };
  const trinhDuyet = await moTrinhDuyetTiktok({ an: cfg.an_trinh_duyet !== false });
  try {
    const r = await luotDeXuatTiktok(trinhDuyet.page, {
      soVideo: t.so_video,
      nghiGiay: t.nghi_moi_video_giay,
      dung: () => dungTay,
      cho: nghi,
      ghi: (n, tong) => ghiLog(`[Đề xuất] ${n}/${tong} video`),
      bao: (chu) => ghiLog(chu),
      laDungNgach: (v) => cfg.nganh_quan_tam.includes(nganhTiktok(v)),
    });
    // Link video TikTok chỉ tải được khi kèm cookie của trình duyệt vừa mở trang: lấy trước khi đóng
    kq.cookie = await cookieVideoTiktok(trinhDuyet.context);
    if (r.ds.length) luuVideoTiktok(db, r.ds, ngayVN());
    kq.tongVideo = r.ds.length;
    kq.daXem = r.daXem;
    const soDat = r.ds.filter((v) => v.luot_thich >= nguong).length;
    const nhieuNhat = r.ds.reduce((m, v) => Math.max(m, v.luot_thich), 0);
    const soQc = r.ds.filter((v) => v.quang_cao).length;
    const soNgach = r.ds.filter((v) => cfg.nganh_quan_tam.includes(nganhTiktok(v))).length;
    ghiLog(
      `Đề xuất TikTok: đọc ${r.ds.length} video (đã lướt qua ${r.daXem}), ${soNgach} video đúng ngách (xem kỹ ${r.soXemLau}), ${soDat} video từ ${nguong.toLocaleString('en-US')} like` +
        (nhieuNhat ? `, nhiều nhất ${nhieuNhat.toLocaleString('en-US')}` : '') +
        (soQc ? `, ${soQc} quảng cáo` : '') +
        (r.loi ? ` · ${r.loi}` : '')
    );
    if (r.chan === 'dang-nhap') {
      kq.dungVi = 'TikTok đòi đăng nhập lại, vào Cài đặt › Tài khoản để đăng nhập';
      baoPhienHet('tiktok', 'Máy săn thấy TikTok đòi đăng nhập lại. Bấm Đăng nhập lại.');
    } else if (r.chan === 'xac-minh') {
      kq.dungVi = 'TikTok bắt xác minh (kéo mảnh ghép), để nick nghỉ vài tiếng rồi quét lại';
    } else if (r.loi && !r.ds.length) {
      kq.dungVi = r.loi;
    }
    if (dungTay && !kq.dungVi) kq.dungVi = LY_DO_DUNG_TAY;
  } finally {
    await trinhDuyet.dong();
  }
  return kq;
}

async function xuatBaoCao(db, cfg, { luc = gioVN(), cookie = '' } = {}) {
  const t = cfg.tiktok;
  const { dsDat, soVideoDaXet } = tinhTiktok(db, cfg);
  // Claude đọc mô tả, bỏ video không bán hàng (giải trí, vlog...) trước khi dành lượt lưu video cho chúng
  const batLoc = t.claude_loc !== false;
  const loc = await ganNhanClaude(db, dsDat, { bat: batLoc });
  const soAnh = await taiAnhTiktok(dsDat);
  const canLuu = dsDat.filter((v) => v.loai_claude !== 'khong');
  const soVideo = cookie && t.luu_video ? await taiVideoTiktok(canLuu, t.luu_video_toi_da, cookie) : 0;
  xuatDuLieuTiktok(dsDat, {
    likeToiThieu: t.luot_thich_toi_thieu,
    chiTinhTrong: t.chi_tinh_video_thay_trong_so_ngay,
    soVideoMoiLan: t.so_video,
    soVideoDaXet,
    quetLuc: luc,
  });
  await xuatExcelTiktok(canLuu); // Excel chỉ giữ video bán hàng (và video Claude chưa chấm)
  ghiLog(`Báo cáo TikTok: ${dsDat.length} video từ ${t.luot_thich_toi_thieu} like, tải mới ${soAnh} ảnh, ${soVideo} video`);
  ghiLog(chuLocClaude(loc, dsDat, batLoc));
  return dsDat;
}

async function main() {
  const chiBaoCao = co('--chi-bao-cao');
  if (!chiBaoCao && !layKhoa()) {
    ghiLog('Máy săn TikTok đang chạy ở lần khác, bỏ qua lần này.');
    return;
  }
  const cfg = docCauHinh();
  if (co('--hien')) cfg.an_trinh_duyet = false;
  if (co('--thu')) {
    cfg.tiktok.so_video = Math.min(15, cfg.tiktok.so_video);
    cfg.tiktok.nghi_moi_video_giay = [2, 3];
    cfg.tiktok.luu_video_toi_da = Math.min(3, cfg.tiktok.luu_video_toi_da);
  }
  // Chạy liên tục: mỗi phiên dài ngắn khác nhau như người thật
  if (co('--tu-dong')) cfg.tiktok.so_video = soVideoPhien(cfg.tiktok.so_video);
  const db = moCsdlTiktok();
  let idLanChay;
  try {
    if (chiBaoCao) {
      const lanCuoi = db.prepare('SELECT ket_thuc FROM tiktok_lan_chay WHERE ket_thuc IS NOT NULL ORDER BY id DESC LIMIT 1').get();
      await xuatBaoCao(db, cfg, { luc: lanCuoi?.ket_thuc || gioVN() });
      return;
    }
    if (!trangThaiDangNhap().tiktok.daDangNhap) throw new Error('Chưa đăng nhập TikTok. Vào Cài đặt › Tài khoản để đăng nhập');
    idLanChay = batDauLanChayTiktok(db, cfg.tiktok.so_video);
    const t0 = Date.now();
    ghiLog(`=== Bắt đầu lướt Đề xuất TikTok ${cfg.tiktok.so_video} video ===`);
    const kq = await quet(db, cfg);
    if (kq.dungVi === LY_DO_DUNG_TAY) ghiLog('⏹ Đã dừng theo yêu cầu. Xuất báo cáo phần đã đọc.');
    else if (kq.dungVi) ghiLog(`⛔ Dừng sớm: ${kq.dungVi}. Lần sau chạy lại bình thường.`);
    const dsDat = await xuatBaoCao(db, cfg, { cookie: kq.cookie });
    ketThucLanChayTiktok(db, idLanChay, {
      soVideo: kq.tongVideo,
      soBaiDat: dsDat.length,
      trangThai: kq.dungVi ? 'dung som' : 'xong',
      ghiChu: kq.dungVi,
    });
    ghiLog(`=== Xong sau ${Math.round(giay(t0) / 60)} phút: đọc ${kq.tongVideo} video TikTok ===`);
  } catch (e) {
    ghiLog('❌ Lỗi:', e.stack || e.message);
    if (idLanChay) ketThucLanChayTiktok(db, idLanChay, { trangThai: 'loi', ghiChu: e.message });
    process.exitCode = 1;
  } finally {
    db.close();
    if (!chiBaoCao) thaKhoa();
  }
}

main();
