// Lọc và chấm điểm sản phẩm 1688 (0-100).
//
// Sản phẩm ĐẠT = thuộc ngành anh săn (đoán theo tên), đã bán từ N (mặc định 1.000),
// máy săn thấy lại trên bảng tin trong M ngày gần nhất (mặc định 30).
// 1688 chỉ cho số đã bán theo bậc ("6 K+", "100 K+", "1 triệu+"), nên điểm bán chạy cũng đi theo bậc.
//
// Điểm (tối đa 100):
//   - Bán chạy (45đ): đã bán 500 -> 0đ, 200.000+ -> 45đ (thang log: 1 K+ ~5đ, 10 K+ ~23đ, 50 K+ ~35đ).
//   - Mua lại (20đ): tỷ lệ khách sỉ quay lại mua, cao là hàng bán ra được thật. 10% -> 0đ, 60%+ -> 20đ.
//   - Giá nhập (25đ): giá đổi ra đồng nằm trong khoảng "giá vốn đẹp" (mặc định 20.000-150.000đ) -> 25đ.
//     Rẻ quá thì không bán COD lẻ được (phí ship cao hơn giá hàng): rẻ hơn 10 lần mức dưới -> 0đ.
//     Đắt quá thì khó chốt COD: gấp 4 lần mức trên -> 0đ.
//   - Uy tín (10đ): shop có huy hiệu "Siêu Nhà Máy" / "Shop Uy Tín" 5đ, số sao 4 -> 0đ, 5 -> 5đ.
import { ngayVN } from './tien-ich.js';
import { phanLoaiNgach, ngachTheoTuKhoa, docNgach } from './ngach.js';

export const NHAN_1688 = { bung: 'Bán cực chạy', chay: 'Bán chạy', dat: 'Đạt chuẩn' };

// Ghép danh sách chữ thành mẫu khớp nguyên cụm (không khớp "kệ" bên trong chữ khác)
const mau = (ds) => new RegExp(`(?<![\\p{L}\\p{N}])(?:${ds.join('|')})(?![\\p{L}\\p{N}])`, 'iu');

// Dạng bào chế / thiết bị chắc chắn là TPCN, sức khỏe (máy đo huyết áp, đo oxy cùng tệp khách với TPCN)
const CHU_TPCN_CHAC = mau([
  'thực phẩm chức năng', 'thực phẩm bổ sung', 'bổ sung dinh dưỡng', 'dinh dưỡng bổ sung', 'viên uống', 'viên nang', 'viên ngậm', 'viên sủi',
  'kẹo dẻo', 'gummy', 'gummies', 'bột dinh dưỡng', 'trà giảm cân', 'trà giảm béo',
  'máy đo huyết áp', 'máy đo đường huyết', 'máy đo oxy', 'máy đo nồng độ oxy', 'spo2',
  '保健', '益生菌', '维生素', '钙片', '鱼油', '护肝', '氨糖', '软骨素', '叶黄素', '褪黑素', '蛋白粉', '膳食',
]);
// Hoạt chất, công dụng TPCN (đứng một mình thì có thể là mỹ phẩm, nên xét sau mỹ phẩm)
const CHU_TPCN = mau([
  'vitamin', 'men vi sinh', 'lợi khuẩn', 'probiotic', 'collagen', 'canxi', 'dầu cá', 'omega', 'glucosamine', 'lutein', 'melatonin',
  'creatine', 'protein', 'whey', 'giảm cân', 'giảm béo', 'đông trùng hạ thảo', 'linh chi', 'nhân sâm', 'hồng sâm', 'tổ yến', 'tảo xoắn',
  'bổ gan', 'bổ não', 'bổ thận', 'vóc dáng', 'thon gọn', 'giảm mỡ', 'miếng dán giảm đau', 'miếng dán châm cứu', 'cao dán', 'châm cứu', 'ngải cứu', 'xương khớp',
  '胶原蛋白', '酵素',
]);
// Bảng tin trộn đủ thứ: mỹ phẩm, đồ chơi, phụ tùng... không thuộc 2 ngành anh săn
const CHU_MY_PHAM = mau([
  'kem', 'gel', 'serum', 'mặt nạ', 'son', 'phấn', 'nước hoa', 'dầu gội', 'dầu xả', 'sữa rửa mặt', 'tẩy lông', 'tẩy trang',
  'dưỡng da', 'dưỡng thể', 'dưỡng móng', 'dưỡng tóc', 'dưỡng mắt', 'thuốc mỡ', 'thuốc nhỏ', 'nhỏ mắt', 'nhỏ tai', 'tinh dầu', 'trang điểm',
]);
const CHU_KHAC = mau([
  'máy bay', 'drone', 'fpv', 'dji', 'mô hình', 'đồ chơi', 'ô tô', 'xe hơi', 'xe điện', 'xe máy', 'camera hành trình', 'đồng hồ',
  'nhẫn', 'vòng tay', 'vòng cổ', 'dây chuyền', 'trang sức', 'bông tai', 'thời trang', 'áo thun', 'áo khoác', 'áo hoodie',
  'hoodie', 'quần jean', 'váy', 'giày', 'dép', 'túi xách', 'đèn hậu', 'đèn pha', 'toyota', 'honda', 'tesla',
  'balo', 'kính mát', 'kính giả', 'gọng kính', 'cnc', 'vòng bi', 'động cơ', 'mỏ hàn', 'trạm hàn', 'bộ hàn', 'máy hàn', 'hàn điện', 'máy ảnh', 'bút ghi âm',
  'shisha', 'tóc giả', 'nối tóc', 'điện thoại', 'ốp lưng', 'tai nghe', 'máy tính',
]);
const CHU_GIA_DUNG = mau([
  'gia dụng', 'đồ gia dụng', 'nhà bếp', 'đồ dùng nhà bếp', 'bếp', 'bếp nướng', 'nồi', 'chảo', 'xoong', 'dao', 'thớt', 'kéo bếp',
  'kệ', 'giá để', 'giá đỡ', 'giá treo', 'móc dán', 'móc treo', 'tủ lạnh', 'máy giặt', 'hộp đựng', 'hộp bảo quản', 'hộp cơm', 'túi hút chân không',
  'bình giữ nhiệt', 'cốc giữ nhiệt', 'ấm đun', 'ấm siêu tốc', 'máy xay', 'máy ép', 'máy hút bụi', 'máy lọc', 'máy tạo ẩm', 'máy hút ẩm', 'quạt', 'máy sưởi',
  'đèn ngủ', 'đèn bàn', 'ổ cắm', 'cây lau', 'chổi lau', 'giẻ lau', 'khăn lau', 'thùng rác', 'túi rác', 'đuổi muỗi', 'diệt muỗi',
  'vợt muỗi', 'đập muỗi', 'bẫy chuột', 'camera giám sát', 'camera an ninh', 'phòng tắm', 'nhà vệ sinh', 'vòi sen', 'chăn ga',
  'gối ngủ', 'gối nằm', 'rèm', 'thảm', 'giá phơi', 'móc quần áo', 'tủ quần áo', 'máy sấy',
]);

/** Ngách của sản phẩm 1688: mã ngách hoặc 'khac' */
export function nganh1688(sp) {
  const ten = `${sp.ten || ''} ${sp.ten_vi || ''}`;
  const nguon = { chu: ten, trung: ten };
  const theoTu = ngachTheoTuKhoa(nguon);
  if (theoTu) return theoTu;
  // Sản phẩm cũ tìm theo từ khóa: ngành theo từ khóa đã tìm
  if (sp.tu_khoa) return sp.nganh === 'tpcn' || CHU_TPCN_CHAC.test(ten) || CHU_TPCN.test(ten) ? 'tpcn' : sp.nganh || 'gia-dung';
  if (CHU_TPCN_CHAC.test(ten)) return 'tpcn';
  // Mỹ phẩm, đồ chơi, phụ tùng...: không phải gia dụng / TPCN, xét xem có thuộc ngách khác không
  if (CHU_KHAC.test(ten) || CHU_MY_PHAM.test(ten)) return phanLoaiNgach({ ...nguon, chiTu: MA_NGACH_PHU() });
  if (CHU_TPCN.test(ten)) return 'tpcn';
  if (CHU_GIA_DUNG.test(ten)) return 'gia-dung';
  return phanLoaiNgach(nguon);
}
// Mọi ngách trừ gia dụng, TPCN (tính lại mỗi lần vì anh có thể thêm ngách)
const MA_NGACH_PHU = () => docNgach().ngach.map((n) => n.ma).filter((m) => m !== 'gia-dung' && m !== 'tpcn');

const thang = (x, tu, den) => (x > 0 ? Math.max(0, Math.min(Math.log10(x / tu) / Math.log10(den / tu), 1)) : 0);
const tuyen = (x, tu, den) => Math.max(0, Math.min((x - tu) / (den - tu), 1));

/** 1 khi giá nằm trong khoảng đẹp, giảm dần về 0 khi rẻ hơn 10 lần mức dưới hoặc đắt gấp 4 lần mức trên */
export function diemGia(giaVnd, [duoi, tren]) {
  if (giaVnd < duoi) return thang(giaVnd, duoi / 10, duoi);
  if (giaVnd > tren) return 1 - thang(giaVnd, tren, tren * 4);
  return 1;
}

export function tinh1688(db, cfg) {
  const c = cfg['1688'];
  const moc = ngayVN(Date.now() - c.chi_tinh_sp_thay_trong_so_ngay * 86400000);
  const rows = db.prepare('SELECT * FROM sp_1688 WHERE lan_cuoi_thay >= ?').all(moc);
  const truoc = db.prepare('SELECT da_ban FROM sp_1688_lich_su WHERE id = ? AND ngay < ? ORDER BY ngay DESC LIMIT 1');

  const dat = [];
  for (const r of rows) {
    r.nganh = nganh1688(r);
    if (cfg.nganh_quan_tam.length && !cfg.nganh_quan_tam.includes(r.nganh)) continue;
    const ban = r.da_ban || 0;
    if (ban < c.da_ban_toi_thieu) continue;

    const giaVnd = r.gia ? Math.round(r.gia * c.ty_gia) : null;
    const diem = {
      ban: thang(ban, 500, 200000) * 45,
      muaLai: r.ty_le_mua_lai != null ? tuyen(r.ty_le_mua_lai, 10, 60) * 20 : 0,
      gia: giaVnd ? diemGia(giaVnd, c.gia_von_dep) * 25 : 0,
      uyTin: (r.xuong ? 5 : 0) + (r.sao ? tuyen(r.sao, 4, 5) * 5 : 0),
    };
    const t = truoc.get(r.id, r.lan_cuoi_thay);
    dat.push({
      ...r,
      gia_vnd: giaVnd,
      da_ban_truoc: t ? t.da_ban : null,
      diem: Math.round(diem.ban + diem.muaLai + diem.gia + diem.uyTin),
      diem_chi_tiet: Object.fromEntries(Object.entries(diem).map(([k, x]) => [k, Math.round(x)])),
      nhan: ban >= 50000 ? 'bung' : ban >= 10000 ? 'chay' : 'dat',
      tu_khoa: [...new Set(String(r.tu_khoa || '').split('|').filter(Boolean))],
    });
  }
  dat.sort((a, b) => b.diem - a.diem || b.da_ban - a.da_ban);
  return { dsDat: dat, soSpDaXet: rows.length };
}
