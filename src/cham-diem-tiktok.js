// Lọc và chấm điểm video TikTok máy săn thấy khi lướt mục Đề xuất (0-100).
//
// Video ĐẠT = thuộc ngành anh săn (đoán theo mô tả + hashtag tiếng Việt), có từ N lượt thích (mặc định 1.000),
//             máy săn thấy lại trong M ngày gần nhất (mặc định 14).
//
// Điểm (tối đa 100), theo thang log vì số liệu TikTok chênh nhau rất xa:
//   - Lượt thích (35đ): 500 -> 0đ, 100.000+ -> 35đ.
//   - Lượt lưu (25đ): người xem bấm lưu để mua sau, dấu hiệu video giới thiệu sản phẩm. 50 -> 0đ, 10.000+ -> 25đ.
//   - Chia sẻ (15đ): gửi cho người khác. 20 -> 0đ, 5.000+ -> 15đ.
//   - Bình luận (10đ): hỏi giá, hỏi mua. 10 -> 0đ, 2.000+ -> 10đ.
//   - Tốc độ (15đ): lượt thích mỗi ngày kể từ lúc đăng. 100/ngày -> 0đ, 10.000/ngày+ -> 15đ.
import { ngayVN } from './tien-ich.js';
import { phanLoaiNgach } from './ngach.js';

export const NHAN_TIKTOK = { bung: 'Bùng nổ', viral: 'Viral', dat: 'Đạt chuẩn' };

// Ngách theo mô tả + hashtag (hashtag viết liền không dấu như #giadung được so riêng, xem ngach.js)
export function nganhTiktok(v) {
  const tags = String(v.hashtag || '').toLowerCase().split('|').filter(Boolean);
  return phanLoaiNgach({ chu: `${v.mo_ta || ''}\n${tags.join(' ')}`, the: tags });
}

const thang = (x, tu, den) => (x > 0 ? Math.max(0, Math.min(Math.log10(x / tu) / Math.log10(den / tu), 1)) : 0);

/** Số ngày từ lúc đăng tới lần cuối máy săn thấy video (số liệu được đo lúc đó), ít nhất 1 ngày */
export function tuoiVideoTiktok(v) {
  const thay = Date.parse(`${v.lan_cuoi_thay}T23:59:59+07:00`) / 1000;
  if (!v.ngay_dang || !Number.isFinite(thay)) return null;
  return Math.max(1, (thay - v.ngay_dang) / 86400);
}

export function tinhTiktok(db, cfg) {
  const t = cfg.tiktok;
  const moc = ngayVN(Date.now() - t.chi_tinh_video_thay_trong_so_ngay * 86400000);
  const rows = db.prepare('SELECT * FROM tiktok_video WHERE lan_cuoi_thay >= ?').all(moc);
  const truoc = db.prepare('SELECT luot_thich, luot_luu FROM tiktok_video_lich_su WHERE id = ? AND ngay < ? ORDER BY ngay DESC LIMIT 1');

  const dat = [];
  for (const r of rows) {
    r.nganh = nganhTiktok(r);
    if (cfg.nganh_quan_tam.length && !cfg.nganh_quan_tam.includes(r.nganh)) continue;
    const like = r.luot_thich || 0;
    if (like < t.luot_thich_toi_thieu) continue;

    const tuoi = tuoiVideoTiktok(r);
    const likeNgay = tuoi ? Math.round(like / tuoi) : null;
    const diem = {
      like: thang(like, 500, 100000) * 35,
      luu: thang(r.luot_luu || 0, 50, 10000) * 25,
      chiaSe: thang(r.chia_se || 0, 20, 5000) * 15,
      binhLuan: thang(r.binh_luan || 0, 10, 2000) * 10,
      tocDo: likeNgay ? thang(likeNgay, 100, 10000) * 15 : 0,
    };
    const tr = truoc.get(r.id, r.lan_cuoi_thay);
    dat.push({
      ...r,
      like_truoc: tr ? tr.luot_thich : null,
      luu_truoc: tr ? tr.luot_luu : null,
      like_ngay: likeNgay,
      diem: Math.round(diem.like + diem.luu + diem.chiaSe + diem.binhLuan + diem.tocDo),
      diem_chi_tiet: Object.fromEntries(Object.entries(diem).map(([k, x]) => [k, Math.round(x)])),
      nhan: like >= 20000 ? 'bung' : like >= 5000 ? 'viral' : 'dat',
      hashtag: [...new Set(String(r.hashtag || '').split('|').filter(Boolean))],
    });
  }
  dat.sort((a, b) => b.diem - a.diem || b.luot_thich - a.luot_thich);
  return { dsDat: dat, soVideoDaXet: rows.length };
}
