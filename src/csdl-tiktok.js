// Kho dữ liệu riêng của máy săn TikTok (du-lieu/tiktok.db), tách khỏi kho các máy săn khác
// để các máy săn chạy cùng lúc không tranh nhau ghi.
// Bảng tiktok_video: video máy săn thấy khi lướt mục Đề xuất.
// Bảng tiktok_ads: quảng cáo của Trung tâm sáng tạo (cách quét cũ, chỉ còn để giữ dữ liệu, máy săn không ghi thêm).
import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import { THU_MUC, gioVN } from './tien-ich.js';

export const FILE_CSDL_TIKTOK = path.join(THU_MUC.duLieu, 'tiktok.db');

const CAU_TRUC = `
CREATE TABLE IF NOT EXISTS tiktok_video (
  id             TEXT PRIMARY KEY,
  mo_ta          TEXT,
  hashtag        TEXT,
  tac_gia        TEXT,
  tac_gia_id     TEXT,
  so_fan         INTEGER,
  luot_xem       INTEGER,
  luot_thich     INTEGER,
  binh_luan      INTEGER,
  chia_se        INTEGER,
  luot_luu       INTEGER,
  ngay_dang      INTEGER,
  anh_url        TEXT,
  video_url      TEXT,
  video_het      INTEGER,
  thoi_luong     REAL,
  rong           INTEGER,
  cao            INTEGER,
  quang_cao      INTEGER,
  so_lan_thay    INTEGER,
  lan_dau_thay   TEXT,
  lan_cuoi_thay  TEXT
);
CREATE TABLE IF NOT EXISTS tiktok_video_lich_su (
  id          TEXT,
  ngay        TEXT,
  luot_thich  INTEGER,
  luot_luu    INTEGER,
  PRIMARY KEY (id, ngay)
);
CREATE TABLE IF NOT EXISTS tiktok_ads (
  id TEXT PRIMARY KEY, tieu_de TEXT, thuong_hieu TEXT, luot_thich INTEGER, binh_luan INTEGER, chia_se INTEGER,
  ctr REAL, ngan_sach INTEGER, muc_tieu TEXT, nganh_tt TEXT, anh_url TEXT, video_url TEXT, video_het INTEGER,
  thoi_luong REAL, rong INTEGER, cao INTEGER, trang_dich TEXT, tu_khoa TEXT, so_ngay_loc INTEGER, chi_tiet_luc TEXT,
  lan_dau_thay TEXT, lan_cuoi_thay TEXT
);
CREATE TABLE IF NOT EXISTS tiktok_lan_chay (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  bat_dau     TEXT,
  ket_thuc    TEXT,
  so_tu_khoa  INTEGER,
  so_ads      INTEGER,
  so_bai_dat  INTEGER,
  trang_thai  TEXT,
  ghi_chu     TEXT
);
`;

export function moCsdlTiktok() {
  const db = new DatabaseSync(FILE_CSDL_TIKTOK);
  db.exec('PRAGMA journal_mode = WAL;');
  db.exec('PRAGMA busy_timeout = 5000;');
  db.exec(CAU_TRUC);
  return db;
}

/** Lưu các video vừa lướt thấy ở mục Đề xuất */
export function luuVideoTiktok(db, ds, ngay) {
  const ghi = db.prepare(`
    INSERT INTO tiktok_video (id, mo_ta, hashtag, tac_gia, tac_gia_id, so_fan, luot_xem, luot_thich, binh_luan, chia_se,
      luot_luu, ngay_dang, anh_url, video_url, video_het, thoi_luong, rong, cao, quang_cao, so_lan_thay, lan_dau_thay, lan_cuoi_thay)
    VALUES ($id, $mo_ta, $hashtag, $tac_gia, $tac_gia_id, $so_fan, $luot_xem, $luot_thich, $binh_luan, $chia_se,
      $luot_luu, $ngay_dang, $anh_url, $video_url, $video_het, $thoi_luong, $rong, $cao, $quang_cao, 1, $ngay, $ngay)
    ON CONFLICT(id) DO UPDATE SET
      mo_ta = excluded.mo_ta, hashtag = excluded.hashtag, tac_gia = excluded.tac_gia, tac_gia_id = excluded.tac_gia_id,
      so_fan = COALESCE(excluded.so_fan, tiktok_video.so_fan),
      luot_xem = MAX(COALESCE(tiktok_video.luot_xem, 0), excluded.luot_xem),
      luot_thich = MAX(COALESCE(tiktok_video.luot_thich, 0), excluded.luot_thich),
      binh_luan = MAX(COALESCE(tiktok_video.binh_luan, 0), excluded.binh_luan),
      chia_se = MAX(COALESCE(tiktok_video.chia_se, 0), excluded.chia_se),
      luot_luu = MAX(COALESCE(tiktok_video.luot_luu, 0), excluded.luot_luu),
      anh_url = CASE WHEN excluded.anh_url != '' THEN excluded.anh_url ELSE tiktok_video.anh_url END,
      video_url = CASE WHEN excluded.video_url != '' THEN excluded.video_url ELSE tiktok_video.video_url END,
      video_het = CASE WHEN excluded.video_url != '' THEN excluded.video_het ELSE tiktok_video.video_het END,
      thoi_luong = excluded.thoi_luong, rong = excluded.rong, cao = excluded.cao,
      quang_cao = MAX(COALESCE(tiktok_video.quang_cao, 0), excluded.quang_cao),
      so_lan_thay = COALESCE(tiktok_video.so_lan_thay, 0) + 1,
      lan_cuoi_thay = excluded.lan_cuoi_thay
  `);
  const ghiLichSu = db.prepare(`
    INSERT INTO tiktok_video_lich_su (id, ngay, luot_thich, luot_luu) VALUES (?, ?, ?, ?)
    ON CONFLICT(id, ngay) DO UPDATE SET luot_thich = MAX(tiktok_video_lich_su.luot_thich, excluded.luot_thich),
      luot_luu = MAX(tiktok_video_lich_su.luot_luu, excluded.luot_luu)
  `);
  db.exec('BEGIN');
  try {
    for (const v of ds) {
      ghi.run({
        $id: v.id, $mo_ta: v.mo_ta, $hashtag: v.hashtag, $tac_gia: v.tac_gia, $tac_gia_id: v.tac_gia_id, $so_fan: v.so_fan,
        $luot_xem: v.luot_xem, $luot_thich: v.luot_thich, $binh_luan: v.binh_luan, $chia_se: v.chia_se, $luot_luu: v.luot_luu,
        $ngay_dang: v.ngay_dang, $anh_url: v.anh_url, $video_url: v.video_url, $video_het: v.video_het || null,
        $thoi_luong: v.thoi_luong, $rong: v.rong, $cao: v.cao, $quang_cao: v.quang_cao, $ngay: ngay,
      });
      ghiLichSu.run(v.id, ngay, v.luot_thich, v.luot_luu);
    }
    db.exec('COMMIT');
  } catch (e) {
    db.exec('ROLLBACK');
    throw e;
  }
}

/** soVideo: số video định lướt (ghi vào cột so_tu_khoa, giữ tên cột cũ) */
export function batDauLanChayTiktok(db, soVideo) {
  const r = db
    .prepare(`INSERT INTO tiktok_lan_chay (bat_dau, so_tu_khoa, trang_thai) VALUES (?, ?, 'dang chay')`)
    .run(gioVN(), soVideo);
  return Number(r.lastInsertRowid);
}

export function ketThucLanChayTiktok(db, id, { soVideo, soBaiDat, trangThai, ghiChu }) {
  db.prepare(
    `UPDATE tiktok_lan_chay SET ket_thuc = ?, so_ads = ?, so_bai_dat = ?, trang_thai = ?, ghi_chu = ? WHERE id = ?`
  ).run(gioVN(), soVideo ?? 0, soBaiDat ?? 0, trangThai, ghiChu ?? '', id);
}
