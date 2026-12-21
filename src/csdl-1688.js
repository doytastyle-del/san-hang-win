// Kho dữ liệu riêng của máy săn 1688 (du-lieu/1688.db), tách khỏi các máy săn khác.
// Sản phẩm cũ tìm theo từ khóa (trước khi đổi sang lướt bảng tin) vẫn giữ cột tu_khoa.
import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import { THU_MUC, gioVN, ngayVN } from './tien-ich.js';

export const FILE_CSDL_1688 = path.join(THU_MUC.duLieu, '1688.db');

const CAU_TRUC = `
CREATE TABLE IF NOT EXISTS sp_1688 (
  id             TEXT PRIMARY KEY,
  ten            TEXT,
  ten_vi         TEXT,
  gia            REAL,
  gia_usd        TEXT,
  da_ban         INTEGER,
  da_ban_chu     TEXT,
  ty_le_mua_lai  INTEGER,
  sao            REAL,
  dat_toi_thieu  INTEGER,
  anh_url        TEXT,
  link_shop      TEXT,
  xuong          INTEGER,
  tu_khoa        TEXT,
  nganh          TEXT,
  lan_dau_thay   TEXT,
  lan_cuoi_thay  TEXT
);
CREATE TABLE IF NOT EXISTS sp_1688_lich_su (
  id      TEXT,
  ngay    TEXT,
  da_ban  INTEGER,
  PRIMARY KEY (id, ngay)
);
CREATE TABLE IF NOT EXISTS lan_chay_1688 (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  bat_dau     TEXT,
  ket_thuc    TEXT,
  so_tu_khoa  INTEGER, -- lướt bảng tin: số trang bảng tin định đọc
  so_sp       INTEGER,
  so_bai_dat  INTEGER,
  trang_thai  TEXT,
  ghi_chu     TEXT
);
`;

export function moCsdl1688() {
  const db = new DatabaseSync(FILE_CSDL_1688);
  db.exec('PRAGMA journal_mode = WAL;');
  db.exec('PRAGMA busy_timeout = 5000;');
  db.exec(CAU_TRUC);
  return db;
}

/** Lưu sản phẩm vừa đọc. tuKhoa, nganh để trống với sản phẩm lấy từ bảng tin trang chủ (ngành đoán theo tên lúc chấm điểm) */
export function luu1688(db, ds, tuKhoa, nganh, ngay) {
  const ghi = db.prepare(`
    INSERT INTO sp_1688 (id, ten, gia, gia_usd, da_ban, da_ban_chu, ty_le_mua_lai, sao, dat_toi_thieu, anh_url, link_shop,
      xuong, tu_khoa, nganh, lan_dau_thay, lan_cuoi_thay)
    VALUES ($id, $ten, $gia, $gia_usd, $da_ban, $da_ban_chu, $ty_le_mua_lai, $sao, $dat_toi_thieu, $anh_url, $link_shop,
      $xuong, $tu_khoa, $nganh, $ngay, $ngay)
    ON CONFLICT(id) DO UPDATE SET
      ten_vi = CASE WHEN sp_1688.ten = excluded.ten THEN sp_1688.ten_vi ELSE NULL END,
      ten = excluded.ten, gia = excluded.gia, gia_usd = excluded.gia_usd,
      da_ban = MAX(COALESCE(sp_1688.da_ban, 0), excluded.da_ban), da_ban_chu = excluded.da_ban_chu,
      ty_le_mua_lai = COALESCE(excluded.ty_le_mua_lai, sp_1688.ty_le_mua_lai),
      sao = COALESCE(excluded.sao, sp_1688.sao), dat_toi_thieu = COALESCE(excluded.dat_toi_thieu, sp_1688.dat_toi_thieu),
      anh_url = CASE WHEN excluded.anh_url != '' THEN excluded.anh_url ELSE sp_1688.anh_url END,
      link_shop = CASE WHEN excluded.link_shop != '' THEN excluded.link_shop ELSE sp_1688.link_shop END,
      xuong = excluded.xuong,
      nganh = COALESCE(NULLIF(sp_1688.nganh, ''), excluded.nganh),
      lan_cuoi_thay = excluded.lan_cuoi_thay,
      tu_khoa = CASE WHEN excluded.tu_khoa = '' THEN sp_1688.tu_khoa
                     WHEN COALESCE(sp_1688.tu_khoa, '') = '' THEN excluded.tu_khoa
                     WHEN instr('|' || sp_1688.tu_khoa || '|', '|' || excluded.tu_khoa || '|') > 0 THEN sp_1688.tu_khoa
                     ELSE sp_1688.tu_khoa || '|' || excluded.tu_khoa END
  `);
  const ghiLichSu = db.prepare(`
    INSERT INTO sp_1688_lich_su (id, ngay, da_ban) VALUES (?, ?, ?)
    ON CONFLICT(id, ngay) DO UPDATE SET da_ban = MAX(sp_1688_lich_su.da_ban, excluded.da_ban)
  `);
  db.exec('BEGIN');
  try {
    for (const v of ds) {
      ghi.run({
        $id: v.id, $ten: v.ten, $gia: v.gia, $gia_usd: v.gia_usd, $da_ban: v.da_ban, $da_ban_chu: v.da_ban_chu,
        $ty_le_mua_lai: v.ty_le_mua_lai, $sao: v.sao, $dat_toi_thieu: v.dat_toi_thieu, $anh_url: v.anh_url,
        $link_shop: v.link_shop, $xuong: v.xuong, $tu_khoa: tuKhoa || '', $nganh: nganh || '', $ngay: ngay,
      });
      ghiLichSu.run(v.id, ngay, v.da_ban);
    }
    db.exec('COMMIT');
  } catch (e) {
    db.exec('ROLLBACK');
    throw e;
  }
}

export function luuTenDich1688(db, ds) {
  const ghi = db.prepare('UPDATE sp_1688 SET ten_vi = ? WHERE id = ?');
  db.exec('BEGIN');
  for (const x of ds) ghi.run(x.vi, x.id);
  db.exec('COMMIT');
}

export function batDauLanChay1688(db, soTrang) {
  const r = db.prepare(`INSERT INTO lan_chay_1688 (bat_dau, so_tu_khoa, trang_thai) VALUES (?, ?, 'dang chay')`).run(gioVN(), soTrang);
  return Number(r.lastInsertRowid);
}

export function ketThucLanChay1688(db, id, { soSp, soBaiDat, trangThai, ghiChu }) {
  db.prepare(`UPDATE lan_chay_1688 SET ket_thuc = ?, so_sp = ?, so_bai_dat = ?, trang_thai = ?, ghi_chu = ? WHERE id = ?`).run(
    gioVN(), soSp ?? 0, soBaiDat ?? 0, trangThai, ghiChu ?? '', id
  );
}

// 1688 vừa bắt xác minh thì nick cần nghỉ: trong chừng này tiếng máy săn (và nút Tìm thử) không mở 1688, kể cả khi bấm Quét
export const GIO_NGHI_SAU_XAC_MINH = 6;
/** null nếu không phải nghỉ; ngược lại { luc, den, ngay } (giờ bị bắt, giờ hết nghỉ, ngày hết nghỉ) */
export function dangNghiSauXacMinh(db) {
  const r = db
    .prepare(`SELECT ket_thuc FROM lan_chay_1688 WHERE trang_thai = 'dung som' AND ghi_chu LIKE '%xác minh%' AND ket_thuc IS NOT NULL ORDER BY id DESC LIMIT 1`)
    .get();
  if (!r) return null;
  const het = new Date(r.ket_thuc.replace(' ', 'T') + '+07:00').getTime() + GIO_NGHI_SAU_XAC_MINH * 3600_000;
  if (het <= Date.now()) return null;
  const den = gioVN(het);
  return { luc: r.ket_thuc.slice(11, 16), den: den.slice(11, 16), ngay: den.slice(0, 10), khacNgay: den.slice(0, 10) !== ngayVN() };
}
