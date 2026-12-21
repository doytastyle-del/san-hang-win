// Các hàm dùng chung: đường dẫn, thời gian, nhật ký, đọc cấu hình.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ngachDangBat, tuKhoaFacebook } from './ngach.js';

export const GOC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export const THU_MUC = {
  duLieu: path.join(GOC, 'du-lieu'),
  ketQua: path.join(GOC, 'ket-qua'),
  anh: path.join(GOC, 'ket-qua', 'anh'),
  anhTiktok: path.join(GOC, 'ket-qua', 'anh-tiktok'),
  videoTiktok: path.join(GOC, 'ket-qua', 'video-tiktok'),
  anhDouyin: path.join(GOC, 'ket-qua', 'anh-douyin'),
  videoDouyin: path.join(GOC, 'ket-qua', 'video-douyin'),
  anh1688: path.join(GOC, 'ket-qua', 'anh-1688'),
};

for (const d of Object.values(THU_MUC)) fs.mkdirSync(d, { recursive: true });

export const ngu = (ms) => new Promise((r) => setTimeout(r, ms));
export const ngauNhien = (a, b) => a + Math.random() * (b - a);

const TZ = 'Asia/Ho_Chi_Minh';
/** Ngày theo giờ Việt Nam, dạng YYYY-MM-DD */
export const ngayVN = (ms = Date.now()) => new Date(ms).toLocaleDateString('sv-SE', { timeZone: TZ });
/** Ngày giờ theo giờ Việt Nam, dạng YYYY-MM-DD HH:mm:ss */
export const gioVN = (ms = Date.now()) => new Date(ms).toLocaleString('sv-SE', { timeZone: TZ });

let FILE_LOG = path.join(THU_MUC.duLieu, 'nhat-ky.log');
/** Mỗi máy săn ghi nhật ký riêng (máy TikTok: nhat-ky-tiktok.log) */
export function datFileLog(ten) {
  FILE_LOG = path.join(THU_MUC.duLieu, ten);
}
export function ghiLog(...noiDung) {
  const dong = `[${gioVN()}] ${noiDung.join(' ')}`;
  console.log(dong);
  fs.appendFileSync(FILE_LOG, dong + '\n');
}

const MAC_DINH = {
  quoc_gia: 'VN',
  quoc_gia_quet: ['VN', 'MN', 'KZ', 'KG', 'UZ', 'TJ'], // Thư viện quảng cáo: các nước quét (mã nước), mỗi nước từ khóa riêng
  an_trinh_duyet: true,
  thu_muc_du_an: '', // thư mục dự án PAO của video duyệt; '' = ~/Desktop/PAO
  thu_muc_kho: '', // thư mục video Kho xuất ra; '' = <thư mục dự án>/Kho video
  kho_cung_luc: 3, // Kho video: số video Claude sửa và xuất cùng lúc (1–10)
  can_nang_toi_da: 0, // ẩn sản phẩm Claude ước nặng hơn chừng này kg (0 là không lọc)
  vong_1_hien_thi_cao: { bat: true, so_lan_cuon: 12 },
  vong_2_moi_nhat: { bat: true, so_lan_cuon: 4 },
  vong_3_theo_doi_page: { bat: true, so_page_toi_da: 30, so_lan_cuon: 8 },
  nghi_giua_tu_khoa_giay: [8, 20],
  dung_lai_sau_so_tu_khoa_rong: 3,
  dieu_kien_win: {
    so_ngay_chay_toi_thieu: 7,
    chi_tinh_ads_thay_trong_so_ngay: 14,
  },
  page_ca_map_toi_thieu_so_bai_win: 3,
  so_bai_toi_da_moi_page: 5,
  bo_qua_quang_cao_catalog: true,
  nganh_quan_tam: ['gia-dung', 'tpcn'],
  so_ads_nhan_ban_toi_thieu: 5,
  page_toi_thieu_so_luot_thich: 0,
  bo_qua_page_tren_so_luot_thich: 300000,
  bo_qua_page: [],
  bo_qua_nganh_page: [],
  // Máy săn TikTok (lướt mục Đề xuất bằng nick đã đăng nhập như người thật, KHÔNG tìm từ khóa; chạy ngầm, chỉ đọc)
  tiktok: {
    so_video: 150, // mỗi lần quét lướt Đề xuất tới khi đọc đủ chừng này video
    nghi_moi_video_giay: [3, 7], // xem mỗi video ngẫu nhiên chừng này giây rồi mới lướt tiếp
    luot_thich_toi_thieu: 1000,
    chi_tinh_video_thay_trong_so_ngay: 14,
    luu_video: true, // tải video đạt về máy (link video TikTok chỉ sống vài giờ)
    luu_video_toi_da: 20,
    claude_loc: true, // Claude Code của anh (Haiku) đọc mô tả video mới lên danh sách, ẩn video không bán hàng
  },
  // Máy săn Douyin (lướt mục 推荐 Đề xuất bằng nick đã đăng nhập như người thật, KHÔNG tìm từ khóa; chạy ngầm, chỉ đọc)
  douyin: {
    so_video: 150, // mỗi lần quét lướt Đề xuất tới khi đọc đủ chừng này video
    nghi_moi_video_giay: [3, 7], // xem mỗi video ngẫu nhiên chừng này giây rồi mới lướt tiếp
    luot_thich_toi_thieu: 2000,
    chi_tinh_video_thay_trong_so_ngay: 14,
    claude_loc: true, // như TikTok
    dich_tieng_viet: true, // dịch mô tả video sang tiếng Việt (Google Dịch, chỉ gửi mô tả công khai của video)
  },
  // Máy săn 1688 (lướt bảng tin trang chủ bằng nick đã đăng nhập như người thật, KHÔNG tìm từ khóa; chạy ngầm, chỉ đọc)
  // Chạy liên tục (Trung tâm săn): máy chủ tự bật từng máy săn, xong một phiên thì nghỉ ngẫu nhiên rồi chạy tiếp.
  // Ban đêm (gio_ngu) không mở phiên mới, như người đi ngủ. Bị bắt xác minh / mất đăng nhập thì máy đó tự dừng.
  tu_dong: {
    bat: false,
    gio_ngu: [1, 7], // từ 1 giờ tới 7 giờ sáng (giờ Việt Nam) không mở phiên mới
    may: {
      // Thư viện quảng cáo không dùng nick: quét xong chạy lượt mới ngay, chạy cả giờ ngủ; bị chặn thì tự nghỉ 6 tiếng
      fb: { bat: true, nghi_phut: [0, 0], theo_gio_ngu: false },
      tiktok: { bat: true, nghi_phut: [25, 50] }, // lướt ~10 phút, nghỉ 25–50 phút như người cầm điện thoại lúc rảnh
      douyin: { bat: true, nghi_phut: [25, 50] },
      1688: { bat: true, nghi_phut: [120, 240] }, // 1688 bắt xác minh nếu mở trang chủ dày: nghỉ 2–4 tiếng
    },
  },
  1688: {
    da_ban_toi_thieu: 1000, // sản phẩm đã bán từ chừng này trở lên (1688 ghi theo bậc: 1 K+, 10 K+, 1 triệu+)
    so_trang_bang_tin: 20, // mỗi lần quét cuộn bảng tin tới chừng này trang, mỗi trang khoảng 20 sản phẩm (đã bỏ quảng cáo trả tiền)
    nghi_giua_lan_cuon_giay: [3, 8], // nghỉ ngẫu nhiên giữa 2 lần cuộn, như người đang xem
    chi_tinh_sp_thay_trong_so_ngay: 30,
    ty_gia: 3650, // 1 nhân dân tệ bằng bao nhiêu đồng, để ước giá nhập
    gia_von_dep: [20000, 150000], // giá nhập (đồng) trong khoảng này được trọn điểm giá: đủ để bán COD lẻ, bán gấp 3-4 lần vẫn dễ chốt
  },
};

export function docCauHinh() {
  const file = path.join(GOC, 'cau-hinh.json');
  const nguoiDung = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
  const kq = { ...MAC_DINH, ...nguoiDung };
  // Gộp sâu các mục con để file cấu hình thiếu ý nào thì lấy mặc định ý đó
  for (const k of ['dieu_kien_win', 'vong_1_hien_thi_cao', 'vong_2_moi_nhat', 'vong_3_theo_doi_page', 'tiktok', 'douyin', '1688']) {
    kq[k] = { ...MAC_DINH[k], ...(nguoiDung[k] || {}) };
  }
  kq.nganh_quan_tam = ngachDangBat(); // ngách anh bật ở Trung tâm săn
  const td = nguoiDung.tu_dong || {};
  kq.tu_dong = {
    ...MAC_DINH.tu_dong,
    ...td,
    may: Object.fromEntries(Object.entries(MAC_DINH.tu_dong.may).map(([k, v]) => [k, { ...v, ...(td.may?.[k] || {}) }])),
  };
  return kq;
}

/** Từ khóa máy săn Facebook tìm: từ khóa các ngách đang bật + từ khóa chung (Trung tâm săn, file ngach.json) */
export function docTuKhoa() {
  return tuKhoaFacebook();
}

export const FILE_TU_KHOA_DOUYIN = path.join(GOC, 'tu-khoa-douyin.txt');

/** Ngành của đề mục "# --- ... ---" trong file từ khóa Douyin */
export function nganhDeMuc(dong) {
  const t = dong.toLowerCase();
  if (/thực phẩm|tpcn|sức khỏe|sức khoẻ/.test(t)) return 'tpcn';
  if (/gia dụng|nhà cửa|nhà bếp/.test(t)) return 'gia-dung';
  return '';
}

/**
 * Từ khóa Douyin: mỗi dòng "từ tiếng Trung | nghĩa tiếng Việt". Máy săn chỉ tìm phần tiếng Trung.
 * Ngành lấy theo đề mục "# --- Gia dụng ---" / "# --- Thực phẩm chức năng ---" gần nhất phía trên.
 */
export function docTuKhoaDouyin(chu) {
  if (chu == null) {
    if (!fs.existsSync(FILE_TU_KHOA_DOUYIN)) return [];
    chu = fs.readFileSync(FILE_TU_KHOA_DOUYIN, 'utf8');
  }
  let nganh = '';
  const ds = [];
  const daCo = new Set();
  for (const dongGoc of chu.split('\n')) {
    const dong = dongGoc.trim();
    if (!dong) continue;
    if (dong.startsWith('#')) {
      if (/^#\s*-{2,}/.test(dong)) nganh = nganhDeMuc(dong);
      continue;
    }
    const [tu, ...nghia] = dong.split(/[|｜]/);
    const t = tu.trim();
    if (!t || daCo.has(t)) continue;
    daCo.add(t);
    ds.push({ tu: t, nghia: nghia.join('|').trim(), nganh });
  }
  return ds;
}

/**
 * Từ khóa máy săn 1688: dùng chung danh sách tiếng Trung với Douyin, bỏ chữ "推荐" (gợi ý mua) ở cuối
 * vì trên chợ sỉ người ta tìm thẳng tên hàng.
 */
export function docTuKhoa1688(chu) {
  const daCo = new Set();
  return docTuKhoaDouyin(chu)
    .map((x) => ({ ...x, tu: x.tu.replace(/(推荐|测评|分享)$/, '').trim() || x.tu, tuDouyin: x.tu }))
    .filter((x) => !daCo.has(x.tu) && daCo.add(x.tu));
}

/** Rút gọn nội dung để nhận ra các bài ads giống nhau của cùng 1 page */
export const chuanHoaChu = (s) =>
  (s || '').toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}]+/gu, '').slice(0, 120);

/** Link video của Facebook có hạn dùng ghi trong tham số oe (giây, hệ 16). Trả 0 nếu không đọc được. */
export function hanVideo(url) {
  try {
    const oe = new URL(url).searchParams.get('oe');
    return oe && /^[0-9a-f]{6,10}$/i.test(oe) ? parseInt(oe, 16) : 0;
  } catch {
    return 0;
  }
}

/** Link video TikTok có hạn dùng: trong đường dẫn .../<8 số hex>/video/... hoặc tham số expire / x-expires (giây). Trả 0 nếu không đọc được. */
export function hanVideoTiktok(url) {
  const m = /\/([0-9a-f]{8})\/video\//i.exec(String(url || ''));
  if (m) return parseInt(m[1], 16);
  try {
    const q = new URL(url).searchParams;
    const x = q.get('expire') || q.get('x-expires');
    return x && /^\d{9,11}$/.test(x) ? Number(x) : 0;
  } catch {
    return 0;
  }
}
