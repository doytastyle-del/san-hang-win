// Máy săn TikTok: lướt mục Đề xuất (For You) trên tiktok.com bằng nick anh đã đăng nhập ở Cài đặt › Tài khoản.
// Chạy ngầm, CHỈ ĐỌC: không thích, không theo dõi, không bình luận. Chỉ xem từng video vài giây rồi bấm "video tiếp theo"
// như người thật. Số liệu lấy thẳng từ dữ liệu TikTok trả cho trang (/api/recommend/item_list/), không đọc giao diện.
import { giayXem, viecLatVat } from './nhu-nguoi.js';
import { moHoSo } from './dang-nhap.js';
import { ngu, ngauNhien, hanVideoTiktok } from './tien-ich.js';

export const TRANG_DE_XUAT_TIKTOK = 'https://www.tiktok.com/foryou?lang=vi-VN';
// Thiếu tên tác giả thì TikTok tự chuyển sang đúng link
export const linkVideoTiktok = (id, tacGiaId = '') => `https://www.tiktok.com/@${encodeURIComponent(tacGiaId || '')}/video/${id}`;
export const linkTacGiaTiktok = (tacGiaId) => (tacGiaId ? `https://www.tiktok.com/@${encodeURIComponent(tacGiaId)}` : '');

const LA_API_DE_XUAT = /\/api\/(recommend|preload)\/item_list\//;

export async function moTrinhDuyetTiktok({ an = true } = {}) {
  const context = await moHoSo('tiktok', { an });
  const page = context.pages()[0] || (await context.newPage({ nghe: LA_API_DE_XUAT }));
  page.setDefaultTimeout(45000);
  return { context, page, dong: () => context.close().catch(() => {}) };
}

/** Cookie để tải file video TikTok: chỉ cần tt_chain_token, không gửi phiên đăng nhập đi đâu cả */
export async function cookieVideoTiktok(context) {
  const ck = await context.cookies('https://www.tiktok.com').catch(() => []);
  return ck.filter((c) => c.name === 'tt_chain_token' && c.value).map((c) => `${c.name}=${c.value}`).join('; ');
}

/** Hỏi TikTok nick đang đăng nhập (trang phải đang mở ở www.tiktok.com). dangNhap: true | false | null (không rõ) */
export async function taiKhoanTiktok(page) {
  return page
    .evaluate(async () => {
      let ten = '';
      try {
        const d = JSON.parse(document.getElementById('__UNIVERSAL_DATA_FOR_REHYDRATION__')?.textContent || '{}');
        const u = d.__DEFAULT_SCOPE__?.['webapp.app-context']?.user;
        if (u) ten = u.nickName || u.uniqueId || '';
      } catch {}
      try {
        const r = await fetch('/passport/web/account/info/?aid=1459&app_language=vi-VN', { credentials: 'include' });
        const j = await r.json();
        const d = j?.data || {};
        if (d.error_code || d.name === 'session_expired') return { dangNhap: false, ten: '' };
        if (j?.message === 'success' || d.user_id || d.user_id_str || d.username || d.screen_name) {
          return { dangNhap: true, ten: d.screen_name || d.username || d.name || ten };
        }
      } catch {}
      return { dangNhap: ten ? true : null, ten };
    })
    .catch(() => ({ dangNhap: null, ten: '' }));
}

const soNguyen = (x) => {
  const n = Number(x);
  return Number.isFinite(n) && n >= 0 ? Math.round(n) : 0;
};

/** Một video trong dữ liệu TikTok -> bản ghi của máy săn */
export function chuanHoaTiktok(it) {
  const s = it.stats || {};
  const s2 = it.statsV2 || {}; // số chính xác (stats làm tròn kiểu 23.3K)
  const lay = (k) => soNguyen(s2[k] ?? s[k]);
  const v = it.video || {};
  const tags = [...(it.textExtra || []).map((t) => t.hashtagName), ...(it.challenges || []).map((c) => c.title)].filter(Boolean);
  const video = v.playAddr || v.downloadAddr || '';
  return {
    id: String(it.id),
    mo_ta: String(it.desc || '').trim(),
    hashtag: [...new Set(tags)].join('|'),
    tac_gia: it.author?.nickname || '',
    tac_gia_id: it.author?.uniqueId || '',
    so_fan: it.authorStats?.followerCount != null ? soNguyen(it.authorStats.followerCount) : null,
    luot_xem: lay('playCount'),
    luot_thich: lay('diggCount'),
    binh_luan: lay('commentCount'),
    chia_se: lay('shareCount'),
    luot_luu: lay('collectCount'),
    ngay_dang: soNguyen(it.createTime),
    anh_url: v.cover || v.originCover || '',
    video_url: video,
    video_het: hanVideoTiktok(video),
    thoi_luong: Number.isFinite(v.duration) ? v.duration : null,
    rong: v.width || null,
    cao: v.height || null,
    quang_cao: it.isAd ? 1 : 0,
  };
}

// Khung xác minh (kéo mảnh ghép, chọn hình) chỉ tính khi hiện thật trên màn hình
export async function coXacMinhTiktok(page) {
  return page
    .evaluate(() =>
      [...document.querySelectorAll('#captcha-verify-container-main-page, #captcha_container, .captcha-verify-container, .captcha_verify_container, [class*="captcha_verify"], [id*="captcha-verify"], iframe[src*="captcha"], iframe[src*="verify"]')].some((e) => {
        const r = e.getBoundingClientRect();
        const st = getComputedStyle(e);
        return r.width > 80 && r.height > 80 && st.display !== 'none' && st.visibility !== 'hidden' && Number(st.opacity) > 0;
      })
    )
    .catch(() => false);
}

// Hộp thoại che video (hỏi sở thích, mời tải app…): bấm bỏ qua / đóng, không chọn gì thay anh
async function dongHopThoai(page) {
  const coHop = await page
    .evaluate(() => {
      const hien = (e) => {
        const r = e.getBoundingClientRect();
        return r.width > 100 && r.height > 60 && getComputedStyle(e).visibility !== 'hidden';
      };
      const hop = [...document.querySelectorAll('[role="dialog"], [data-e2e*="modal"]')].filter(hien);
      if (!hop.length) return false;
      for (const h of hop) {
        const nut = [...h.querySelectorAll('button, [role="button"], [data-e2e*="close"], [class*="close" i], [aria-label]')].find((b) => {
          const chu = (b.innerText || '').trim();
          const nhan = b.getAttribute('aria-label') || '';
          return /^(Bỏ qua|Để sau|Lúc khác|Không phải bây giờ|Đóng|Skip|Not now|Close)$/i.test(chu) || /^(Đóng|Close)$/i.test(nhan) ||
            /close/i.test(b.getAttribute('data-e2e') || '') || (!chu && /close/i.test(String(b.className)));
        });
        if (nut) {
          nut.click();
          return true;
        }
      }
      return 'esc';
    })
    .catch(() => false);
  if (coHop === 'esc') await page.keyboard.press('Escape').catch(() => {});
  if (coHop) await ngu(600);
}

async function sangVideoTiep(page) {
  const nut = page.locator('[data-e2e="feed-navigation-next"]').first();
  if (await nut.isEnabled({ timeout: 800 }).catch(() => false)) {
    if (await nut.click({ timeout: 3000 }).then(() => true, () => false)) return;
  }
  await page.keyboard.press('ArrowDown').catch(() => {});
}

/**
 * Lướt mục Đề xuất tới khi đọc đủ soVideo video (hoặc anh bấm dừng, hoặc trang không tải thêm).
 * Mỗi video xem ngẫu nhiên nghiGiay giây. ghi(n, tong): báo tiến độ mỗi khi trang tải thêm video.
 * Trang đứng không tải thêm thì nghỉ chút rồi mở lại mục Đề xuất, tối đa 2 lần; bao(chu): ghi nhật ký lúc đó.
 * Trả { ds, daXem, loi, chan: 'dang-nhap' | 'xac-minh' | null }
 */
export async function luotDeXuatTiktok(page, { soVideo = 150, nghiGiay = [3, 7], ghi = () => {}, bao = () => {}, dung = () => false, cho = ngu, laDungNgach = () => false } = {}) {
  const ds = new Map();
  const thuTu = []; // id video theo thứ tự trang xếp trong mục Đề xuất, để biết video đang mở là video nào
  let soXemLau = 0;
  let maLoi = null;
  let daXem = 0;
  const nghe = async (r) => {
    if (!LA_API_DE_XUAT.test(r.url())) return;
    let j;
    try {
      j = await r.json();
    } catch {
      return;
    }
    const ma = j.statusCode ?? j.status_code ?? 0;
    if (ma && !(j.itemList || []).length) maLoi = ma;
    for (const it of j.itemList || []) {
      if (!it?.id || !it.stats || ds.has(String(it.id))) continue;
      if (!it.video?.playAddr && !it.video?.downloadAddr) continue; // bài ảnh, không phải video
      ds.set(String(it.id), chuanHoaTiktok(it));
      thuTu.push(String(it.id));
    }
  };
  const ketQua = (them) => ({ ds: [...ds.values()], daXem, soXemLau, loi: null, chan: null, ...them });
  page.on('response', nghe);
  try {
    await page.chiNghe?.(LA_API_DE_XUAT);
    await page.goto(TRANG_DE_XUAT_TIKTOK, { waitUntil: 'domcontentloaded', timeout: 60000 });
    for (let t = Date.now(); !ds.size && Date.now() - t < 25000; ) await ngu(500);
    const tk = await taiKhoanTiktok(page);
    if (tk.dangNhap === false) return ketQua({ loi: 'TikTok báo chưa đăng nhập', chan: 'dang-nhap' });
    if (!ds.size) {
      if (await coXacMinhTiktok(page)) return ketQua({ loi: 'TikTok bắt xác minh', chan: 'xac-minh' });
      return ketQua({ loi: maLoi ? `TikTok trả mã lỗi ${maLoi}` : 'TikTok không trả video ở mục Đề xuất' });
    }
    daXem = 1;
    let truoc = ds.size;
    ghi(Math.min(truoc, soVideo), soVideo);
    await page.mouse.move(683, 430).catch(() => {});
    let khongMoi = 0;
    let lanTaiLai = 0;
    let goc = 0; // video đầu của lần mở trang hiện tại nằm ở đâu trong thuTu
    let viTri = 1; // đang xem video thứ mấy của lần mở trang hiện tại
    while (ds.size < soVideo && !dung()) {
      // Xem video đang mở: video đúng ngách xem lâu hơn như người thấy món hàng hay
      const dangXem = ds.get(thuTu[goc + viTri - 1]);
      const lau = !!dangXem && laDungNgach(dangXem);
      if (lau) soXemLau++;
      await cho(giayXem(nghiGiay, lau) * 1000);
      if (dung()) break;
      await dongHopThoai(page);
      await viecLatVat(page, { cho, xuong: () => sangVideoTiep(page) });
      if (dung()) break;
      await sangVideoTiep(page);
      daXem++;
      viTri++;
      if (daXem % 5 === 0 && (await coXacMinhTiktok(page))) return ketQua({ loi: 'TikTok bắt xác minh', chan: 'xac-minh' });
      if (ds.size > truoc) {
        truoc = ds.size;
        khongMoi = 0;
        ghi(Math.min(truoc, soVideo), soVideo);
      } else if (++khongMoi >= 20) {
        // Trang tải trước cả chục video một lần: lướt 20 video mà không có thêm thì coi như kẹt
        if (await coXacMinhTiktok(page)) return ketQua({ loi: 'TikTok bắt xác minh', chan: 'xac-minh' });
        const ma = maLoi ? ` (TikTok trả mã ${maLoi})` : '';
        if (lanTaiLai >= 2) return ketQua({ loi: `mục Đề xuất không tải thêm video, đã tải lại trang ${lanTaiLai} lần${ma}` });
        // Như người kéo xuống làm mới: nghỉ chút rồi mở lại mục Đề xuất để TikTok đưa lượt video mới
        lanTaiLai++;
        bao(`Mục Đề xuất đứng ở ${ds.size} video${ma}, nghỉ chút rồi tải lại trang (lần ${lanTaiLai}/2)`);
        await cho(ngauNhien(20, 40) * 1000);
        if (dung()) break;
        maLoi = null;
        goc = thuTu.length;
        viTri = 1;
        await page.goto(TRANG_DE_XUAT_TIKTOK, { waitUntil: 'domcontentloaded', timeout: 60000 }).catch(() => {});
        for (let t = Date.now(); ds.size === truoc && Date.now() - t < 25000; ) await ngu(500);
        if (await coXacMinhTiktok(page)) return ketQua({ loi: 'TikTok bắt xác minh', chan: 'xac-minh' });
        await page.mouse.move(683, 430).catch(() => {});
        khongMoi = 0;
        if (ds.size > truoc) {
          truoc = ds.size;
          ghi(Math.min(truoc, soVideo), soVideo);
        }
      }
    }
    return ketQua({});
  } finally {
    page.off('response', nghe);
  }
}

// ---------- Lấy link video mới (máy chủ dùng khi phát video chưa lưu về máy) ----------

/** Mở trang công khai của video (KHÔNG cần đăng nhập) và đọc link phát mới. Trả { url, het }. */
export async function layLinkVideoMoi(context, id, tacGiaId = '') {
  const page = await context.newPage();
  try {
    await page.goto(linkVideoTiktok(id, tacGiaId) + '?lang=vi-VN', { waitUntil: 'domcontentloaded', timeout: 45000 });
    const d = await page.evaluate(() => {
      try {
        const x = JSON.parse(document.getElementById('__UNIVERSAL_DATA_FOR_REHYDRATION__').textContent).__DEFAULT_SCOPE__['webapp.video-detail'];
        const v = x?.itemInfo?.itemStruct?.video || {};
        return { ma: x?.statusCode, url: v.playAddr || v.downloadAddr || '' };
      } catch {
        return { ma: -1, url: '' };
      }
    });
    if (!d.url) throw new Error(d.ma && d.ma !== 0 ? `TikTok báo video không còn (mã ${d.ma})` : 'TikTok không trả link video');
    return { url: d.url, het: hanVideoTiktok(d.url) };
  } finally {
    await page.close().catch(() => {});
  }
}
