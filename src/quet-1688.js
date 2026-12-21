// Đọc sản phẩm 1688 bằng cách lướt bảng tin trang chủ (www.1688.com) như người thật, KHÔNG tìm từ khóa
// (tìm dồn dập là bị 1688 bắt kéo thanh xác minh).
// Dùng hồ sơ 1688 đã đăng nhập trong trình duyệt của PAO, chạy ngầm, CHỈ ĐỌC (không nhắn shop, không thêm giỏ, không đặt hàng).
// Mỗi lần cuộn xuống cuối, trang tự tải thêm 20 sản phẩm; máy săn đọc thẳng dữ liệu 1688 trả về cho bảng tin đó.
// Nick để giao diện tiếng Việt thì 1688 trả sẵn tên tiếng Việt ("Đã bán 3 K+", "Tỷ lệ mua lại 45%").
import { moHoSo } from './dang-nhap.js';
import { ngu } from './tien-ich.js';

export const TRANG_CHU_1688 = 'https://www.1688.com/';
export const linkSp1688 = (id) => `https://detail.1688.com/offer/${id}.html`;
export const linkTimDouyin = (tu) => `https://www.douyin.com/search/${encodeURIComponent(tu)}?type=video`;

// 1688 đang thử nhiều kiểu trang chủ cho tài khoản nước ngoài (mỗi lần mở có thể ra kiểu khác), mỗi kiểu một nguồn dữ liệu bảng tin:
//   - "1688" (dãy tab "Nguồn hàng tuyển chọn"): getpokerirecomcard, chữ tiếng Việt
//   - "1688 AliTrading" (dãy tab "Gợi ý"): relationrecommend appId 42435 (chữ tiếng Trung) hoặc recommend.feeds (chữ tiếng Việt)
// relationrecommend còn chở cả gợi ý từ khóa: chỉ tính là trang bảng tin khi trả về ô sản phẩm.
const LA_BANG_TIN = /mtop\.1688\.wirelesscenter\.recommend\.getpokerirecomcard|mtop\.cbu\.global\.marketing\.recommend\.feeds|mtop\.relationrecommend\.wirelessrecommend\.recommend/i;
const CHU_XAC_MINH = /滑动验证|拖动滑块|请按住滑块|访问验证|unusual traffic/i;
// Mọi dữ liệu mtop trang chủ gọi (để biết trang gọi gì khi không đọc được bảng tin)
const LA_MTOP = /\/h5\/mtop\./i;

export async function moTrinhDuyet1688({ an = true } = {}) {
  const context = await moHoSo('1688', { an });
  const page = context.pages()[0] || (await context.newPage({ nghe: LA_MTOP }));
  page.setDefaultTimeout(45000);
  return { context, page, dong: () => context.close().catch(() => {}) };
}

/** "Đã bán 1 triệu+", "Đã bán 100 K+", "已售1.2万+", "成交3000+件" -> số */
export function docSoBan(chu) {
  const t = String(chu || '').replace(/^.*?(Đã bán|已售|成交|销量|售)\s*/i, '');
  const m = /([\d.,]+)\s*(triệu|tr|nghìn|K|k|万|千|亿)?/.exec(t);
  if (!m) return 0;
  const donVi = { triệu: 1e6, tr: 1e6, nghìn: 1e3, K: 1e3, k: 1e3, 万: 1e4, 千: 1e3, 亿: 1e8 }[m[2]] || 1;
  const so = donVi > 1 ? parseFloat(m[1].replace(',', '.')) : Number(m[1].replace(/[.,]/g, ''));
  return Number.isFinite(so) ? Math.round(so * donVi) : 0;
}

const laThat = (x) => x === true || x === 'true';
/** Chữ số đã bán để hiện: "Đã bán 3 K+" -> "3 K+"; bản chữ Trung "售1.7万+" -> "17 K+" cho cùng kiểu */
function chuSoBan(chu) {
  const t = String(chu || '').replace(/^(Đã bán|已售|成交|售)\s*/i, '').trim();
  if (!/[万千亿]/.test(t)) return t;
  const so = docSoBan(t);
  const cong = t.includes('+') ? '+' : '';
  return so >= 1e6 ? `${+(so / 1e6).toFixed(1)} triệu${cong}` : `${+(so / 1000).toFixed(1)} K${cong}`;
}
const soPhanTram = (chu) => {
  const m = /(?:Tỷ lệ mua lại|回头率|复购率)\s*(\d{1,3})\s*%/.exec(chu || '');
  return m ? Number(m[1]) : null;
};
const soSao = (x) => {
  const s = parseFloat(x);
  return Number.isFinite(s) && s > 0 && s <= 5 ? s : null;
};
const soDatIt = (chu) => {
  const m = /(?:Ít nhất đặt|起批|≥)\s*([\d.,]+)/.exec(chu || '');
  return m ? Number(m[1].replace(/[.,]/g, '')) || null : null;
};
const boTheHtml = (s) => String(s || '').replace(/<[^>]+>/g, '').trim();

/** Một ô sản phẩm trên bảng tin -> bản ghi của máy săn. Ô quảng cáo trả tiền thì bỏ (null): 1688 đẩy lên vì tiền, không vì bán chạy. */
export function chuanHoaBangTin(it) {
  if (!it?.offerId || laThat(it.isAd) || laThat(it.isFmAd) || laThat(it.isP4P)) return null;
  // Kiểu 1: trang chủ "1688" (getpokerirecomcard), mỗi ô là danh sách thành phần
  if (Array.isArray(it.uiList)) {
    const tp = {};
    const chu = [];
    for (const ui of it.uiList)
      for (const v of ui.valueList || []) {
        if (v?.componentType && !tp[v.componentType]) tp[v.componentType] = v;
        if (v?.componentType === 'singleText' && typeof v.value === 'string') chu.push(v.value);
      }
    const gia = tp.priceSaleAmountCard?.value || {};
    // Bản chữ Trung: giá tách 2 phần (frontPriceStr.behindPriceStr), số đã bán nằm trong dòng giá ("售1.7万+")
    const giaSo = parseFloat(gia.price) || parseFloat(gia.frontPriceStr ? `${gia.frontPriceStr}.${gia.behindPriceStr || 0}` : '') || null;
    const banTrongGia = (gia.priceExtList || []).map((x) => x?.value || '').find((x) => /^(售|已售|Đã bán)/.test(x));
    const ban = tp.saleAmount?.text || banTrongGia || '';
    return {
      id: String(it.offerId),
      ten: boTheHtml(tp.iconTitleCard?.value?.title),
      gia: giaSo,
      gia_usd: gia.priceOverseas || '',
      da_ban: docSoBan(ban),
      da_ban_chu: chuSoBan(ban),
      ty_le_mua_lai: soPhanTram(tp.overseasReturnRate?.text) ?? soPhanTram(chu.join(' ')),
      sao: soSao(tp.starLevel?.text),
      dat_toi_thieu: soDatIt(tp.overseasBeginQuantity?.text),
      anh_url: tp.mainPicCard?.value?.offerImgUrl || '',
      link_shop: '',
      // Huy hiệu shop ("Siêu Nhà Máy", "Shop Uy Tín") 1688 chỉ gửi dạng ảnh
      xuong: tp.sellerInfo?.icon ? 1 : 0,
    };
  }
  // Kiểu 2: trang chủ "1688 AliTrading" (recommend.feeds), mỗi ô là một đối tượng phẳng
  const ban = it.sellerInfo?.saleAmount || '';
  const lyDo = (it.recommendReasons || []).map((r) => r?.benefitText || '').join(' ');
  return {
    id: String(it.offerId),
    ten: boTheHtml(it.title),
    gia: Number(it.cnyPrice?.formatPriceDigit) || null,
    gia_usd: it.overseaPrice?.formatPrice || '',
    da_ban: docSoBan(ban),
    da_ban_chu: String(ban).replace(/^(Đã bán|已售|成交)\s*/i, '').trim(),
    ty_le_mua_lai: soPhanTram(lyDo),
    sao: soSao(it.sellerInfo?.starLevel),
    dat_toi_thieu: soDatIt(lyDo),
    anh_url: it.picUrl || '',
    link_shop: '',
    xuong: it.sellerInfo?.iconUrl ? 1 : 0,
  };
}

function docJsonp(t) {
  try {
    return JSON.parse(t);
  } catch {
    const m = /^\s*[\w$.]+\(([\s\S]*)\)\s*;?\s*$/.exec(t);
    return m ? JSON.parse(m[1]) : null;
  }
}

async function coXacMinh(page) {
  if (/_____tmd_____|punish|captcha/i.test(page.url())) return true;
  const coKhung = await page
    .evaluate(() =>
      [...document.querySelectorAll('#nc_1_n1z, .nc-container, #baxia-dialog-content, iframe[src*="punish"], iframe[src*="captcha"]')].some((e) => {
        const r = e.getBoundingClientRect();
        return r.width > 30 && r.height > 20 && getComputedStyle(e).visibility !== 'hidden';
      })
    )
    .catch(() => false);
  if (coKhung) return true;
  const chu = await page.evaluate(() => document.body?.innerText?.slice(0, 3000) || '').catch(() => '');
  return CHU_XAC_MINH.test(chu);
}

const ngauNhienKhoang = (a, b) => a + Math.random() * (b - a);
const viTri = (page) => page.evaluate(() => window.scrollY).catch(() => 0);

/**
 * Mở trang chủ 1688 rồi cuộn xuống từ từ cho tới khi bảng tin tải đủ soTrang trang (mỗi trang khoảng 20 sản phẩm).
 *   nghiGiay: [a, b] nghỉ ngẫu nhiên giữa 2 lần cuộn
 *   nghi(ms): hàm nghỉ của máy săn (bấm Dừng thì cắt ngang), mặc định ngủ thường
 *   dung(): trả true khi cần dừng sớm
 *   moiTrang({ trang, moi, tong, soQc }): báo sau mỗi trang bảng tin đọc được
 *   anhLoi: đường dẫn file, bảng tin không hiện hoặc bị bắt xác minh thì chụp màn hình trang vào đây để xem lý do
 * Trả { ds, soTrang, soQc, loi, chan: 'dang-nhap' | 'xac-minh' | null, apiThay: [tên dữ liệu trang đã gọi, khi không đọc được trang nào] }
 */
export async function luotBangTin1688(page, { soTrang = 15, nghiGiay = [3, 8], nghi = ngu, dung = () => false, moiTrang, anhLoi } = {}) {
  const ds = new Map();
  const apiThay = new Set();
  let daDoc = 0;
  let soQc = 0;
  let chan = null;
  let loi = null;
  let het = false; // 1688 báo bảng tin hết (hasMore: false)
  const nghe = async (r) => {
    const ten = /\/h5\/(mtop\.[\w.]+)\//i.exec(r.url());
    if (ten && apiThay.size < 60) apiThay.add(ten[1].toLowerCase());
    if (!LA_BANG_TIN.test(r.url())) return;
    let goi;
    try {
      goi = docJsonp(await r.text());
    } catch {
      return;
    }
    const ret = String((goi?.ret || [])[0] || '');
    if (/USER_VALIDATE|RGV587|FAIL_SYS_ILLEGAL_ACCESS|punish/i.test(ret)) {
      chan = 'xac-minh';
      loi = `1688 bắt xác minh (${ret.split('::')[0]})`;
      return;
    }
    if (/SESSION_EXPIRED|TOKEN_EXOIRED|TOKEN_EXPIRED|NOT_LOGIN/i.test(ret)) {
      chan = 'dang-nhap';
      loi = '1688 đòi đăng nhập';
      return;
    }
    const items = (goi?.data?.result || goi?.data?.data?.result || []).filter((it) => it?.offerId);
    if (!items.length) return;
    if (goi?.data?.hasMore === false || goi?.data?.data?.hasMore === false) het = true;
    daDoc++;
    let moi = 0;
    for (const it of items) {
      const sp = chuanHoaBangTin(it);
      if (!sp) {
        soQc++;
        continue;
      }
      if (!sp.ten || ds.has(sp.id)) continue;
      ds.set(sp.id, sp);
      moi++;
    }
    moiTrang?.({ trang: daDoc, moi, tong: ds.size, soQc });
  };
  const kiemTraChan = async () => {
    if (/login\.(1688|taobao)\.com/.test(page.url())) {
      chan = 'dang-nhap';
      loi = '1688 đòi đăng nhập';
    } else if (!chan && (await coXacMinh(page))) {
      chan = 'xac-minh';
      loi = '1688 bắt kéo thanh xác minh';
    }
    return !!chan;
  };
  let daMo = 0;
  let hetBangTin = false;
  page.on('response', nghe);
  try {
    await page.chiNghe?.(LA_MTOP);
    const vp = page.viewportSize() || { width: 1280, height: 800 };
    // Mỗi lần quét chỉ mở trang chủ 1 lần. Đã thử tải lại trang chủ khi bảng tin hết: 1688 hiện khung kéo mảnh ghép ngay (08/12/2026)
    for (let lanMo = 1; lanMo <= 1 && daDoc < soTrang && !chan && !dung(); lanMo++) {
      const tongTruoc = ds.size;
      het = false;
      if (lanMo > 1) await nghi(ngauNhienKhoang(5000, 10000));
      daMo++;
      await page.goto(TRANG_CHU_1688, { waitUntil: 'domcontentloaded', timeout: 45000 });
      if (await kiemTraChan()) break;
      await nghi(ngauNhienKhoang(4000, 7000));
      await page.mouse.move(vp.width * ngauNhienKhoang(0.35, 0.65), vp.height * ngauNhienKhoang(0.4, 0.7));
      let khongTaiThem = 0;
      for (let lan = 0; daDoc < soTrang && !chan && !dung() && lan < soTrang * 5; lan++) {
        const truoc = daDoc;
        const yTruoc = await viTri(page);
        // Cuộn vài nhịp ngắn như lăn chuột, thỉnh thoảng kéo ngược lên một chút như đang xem lại
        const nhip = 3 + Math.floor(Math.random() * 4);
        for (let k = 0; k < nhip; k++) {
          await page.mouse.wheel(0, ngauNhienKhoang(220, 480));
          await ngu(ngauNhienKhoang(90, 260));
        }
        // Chuột đang nằm trên khung tự cuộn riêng (thanh menu trái, dải sản phẩm ngang...) thì trang không nhích: dời chuột rồi bấm Page Down
        if ((await viTri(page)) <= yTruoc + 50) {
          await page.mouse.move(vp.width * ngauNhienKhoang(0.06, 0.12), vp.height * ngauNhienKhoang(0.5, 0.8));
          await page.keyboard.press('PageDown');
          await ngu(ngauNhienKhoang(200, 400));
          if ((await viTri(page)) <= yTruoc + 50) await page.mouse.wheel(0, ngauNhienKhoang(900, 1300));
          await page.mouse.move(vp.width * ngauNhienKhoang(0.35, 0.65), vp.height * ngauNhienKhoang(0.4, 0.7));
        }
        if (Math.random() < 0.12) {
          await ngu(ngauNhienKhoang(600, 1400));
          await page.mouse.wheel(0, -ngauNhienKhoang(300, 700));
        }
        await nghi(ngauNhienKhoang(nghiGiay[0], nghiGiay[1]) * 1000);
        if (await kiemTraChan()) break;
        if (het) break;
        khongTaiThem = daDoc > truoc ? 0 : khongTaiThem + 1;
        // Đã có trang mà cuộn 6 lần không thêm: coi như hết lượt này. Chưa có trang nào thì đợi lâu hơn (trang chủ tải chậm)
        if (khongTaiThem >= (daDoc ? 6 : 12)) break;
      }
      if (!daDoc) {
        loi = 'trang chủ 1688 không hiện bảng tin';
        break;
      }
      // Mở lại mà gần như toàn sản phẩm đã thấy thì thôi, không cuộn vô ích
      if (lanMo > 1 && ds.size - tongTruoc < 15) {
        hetBangTin = true;
        break;
      }
    }
    if (daDoc && daDoc < soTrang && !chan && !dung()) hetBangTin = true;
    if ((!daDoc || chan) && anhLoi) await page.screenshot({ path: anhLoi }).catch(() => {});
  } finally {
    page.off('response', nghe);
  }
  return {
    ds: [...ds.values()],
    soTrang: daDoc,
    soQc,
    soLanMo: daMo,
    hetBangTin,
    loi,
    chan,
    apiThay: daDoc ? [] : [...apiThay],
  };
}
