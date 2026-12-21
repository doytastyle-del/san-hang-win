// Video TikTok chưa lưu về máy: link phát chỉ sống vài giờ và chỉ tải được khi kèm cookie của trình duyệt đã mở trang.
// Khi anh bấm xem (hoặc đánh dấu) một video chưa có trên máy, máy chủ mở trang công khai của video
// trong trình duyệt của PAO, chạy ngầm, KHÔNG đăng nhập (không đụng hồ sơ nick của máy săn, không giữ gì lại), lấy link mới
// rồi tải video về ket-qua/video-tiktok/. Trình duyệt này riêng của máy chủ, tự đóng khi không ai xem nữa.
import fs from 'node:fs';
import { moNguCanh } from './trinh-duyet-pao.js';
import { layLinkVideoMoi, cookieVideoTiktok } from './quet-tiktok.js';
import { moCsdlTiktok } from './csdl-tiktok.js';
import { taiVideoMotBai, fileVideoTiktok } from './bao-cao-tiktok.js';

const DONG_SAU_MS = 3 * 60_000;
let trinh = null; // Promise<{ browser, context }>
let henDong = null;
const dangLay = new Map(); // id -> Promise<file>

async function moMoi() {
  const context = await moNguCanh({ hoSo: null, an: true });
  return { browser: context.browser(), context };
}

function moTrinh() {
  if (trinh) {
    const cu = trinh;
    return cu.then((t) => {
      if (t.browser.isConnected()) return t;
      if (trinh === cu) trinh = null;
      return moTrinh();
    });
  }
  const moi = moMoi();
  trinh = moi;
  moi.catch(() => {
    if (trinh === moi) trinh = null;
  });
  return moi;
}

function henDongTrinh() {
  clearTimeout(henDong);
  henDong = setTimeout(() => {
    if (dangLay.size) return henDongTrinh();
    const t = trinh;
    trinh = null;
    t?.then((x) => x.browser.close()).catch(() => {});
  }, DONG_SAU_MS);
  henDong.unref?.();
}

/** Tải video id về máy (lấy link mới từ trang công khai của video). Trả đường dẫn file. Nhiều lượt bấm cùng lúc dùng chung một lần tải. */
export function luuVideoTiktokQuaTrang(id) {
  if (fs.existsSync(fileVideoTiktok(id))) return Promise.resolve(fileVideoTiktok(id));
  if (dangLay.has(id)) return dangLay.get(id);
  clearTimeout(henDong);
  const viec = (async () => {
    const db = moCsdlTiktok();
    let dong;
    try {
      dong = db.prepare('SELECT tac_gia_id FROM tiktok_video WHERE id = ?').get(id);
    } finally {
      db.close();
    }
    if (!dong) throw Object.assign(new Error('Video này không có trong kho TikTok'), { ma: 404 });
    const { context } = await moTrinh();
    const moi = await layLinkVideoMoi(context, id, dong.tac_gia_id);
    const file = await taiVideoMotBai(id, moi.url, await cookieVideoTiktok(context));
    const db2 = moCsdlTiktok();
    try {
      db2.prepare('UPDATE tiktok_video SET video_url = ?, video_het = ? WHERE id = ?').run(moi.url, moi.het || null, id);
    } finally {
      db2.close();
    }
    return file;
  })().finally(() => {
    dangLay.delete(id);
    henDongTrinh();
  });
  dangLay.set(id, viec);
  return viec;
}
