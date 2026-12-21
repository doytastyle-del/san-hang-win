# Hệ thống săn bài win trên Facebook, TikTok, Douyin và 1688

Tự tìm sản phẩm đang bán tốt ở 4 nơi, mỗi nơi một **máy săn chạy riêng**:

- **Máy săn Thư viện QC (Facebook):** đọc **Thư viện quảng cáo Facebook**, chấm điểm từng bài, lọc bài được chủ shop nhân bản nhiều ads. Không dùng nick nên **quét nối tiếp, không cần nghỉ**.
- **Máy săn Bảng tin FB (sắp có):** máy riêng, lướt bảng tin bằng nick Facebook, dừng ở bài "Được tài trợ" để đọc like, bình luận, chia sẻ. Dùng nick nên nghỉ như người thật. Làm sau khi anh đăng nhập Facebook ở Cài đặt › Tài khoản.
- **Máy săn TikTok:** lướt mục **Đề xuất** (For You) bằng nick TikTok của anh như người thật, đọc **lượt thích, lượt lưu, chia sẻ, bình luận** của từng video, giữ video thuộc các ngách anh chọn, nhiều like.
- **Máy săn Douyin:** lướt mục **推荐 (Đề xuất)** của Douyin (TikTok Trung Quốc) bằng nick của anh, đọc **lượt thích, lượt lưu, chia sẻ, bình luận** của từng video, mô tả được dịch sang tiếng Việt. Thấy sản phẩm đang lên ở Trung Quốc trước khi về Việt Nam.
- **Máy săn 1688:** mở **trang chủ 1688** bằng nick, **lướt bảng tin** như người xem (không tìm từ khóa) rồi lọc hàng bán chạy thuộc các ngách anh chọn. Có **số đã bán, giá nhập (tệ và quy ra đồng), tỷ lệ khách sỉ mua lại, số sao, đặt tối thiểu** của từng sản phẩm. Biết nguồn hàng nào bán được thật và giá vốn bao nhiêu.

Chỉ **Facebook** tìm theo từ khóa (Thư viện quảng cáo, **không cần đăng nhập**). TikTok, Douyin, 1688 **không tìm từ khóa** mà lướt bảng tin của nick, nên cần nick: anh đăng nhập một lần ở **Cài đặt › Tài khoản**, máy săn chạy ngầm và **chỉ đọc** (TikTok, Douyin: không thích, không theo dõi, không bình luận; 1688: không nhắn shop, không đặt hàng). Bốn máy săn chạy độc lập: một bên bị chặn hay lỗi thì các bên kia vẫn chạy bình thường.

## Trung tâm săn: một màn điều khiển cả 4 máy săn

Mở http://127.0.0.1:3200/#trung-tam (mục **Trung tâm săn** trên cùng menu trái). Màn chia 3 khối: **Ngách săn** (trái), **Máy săn** (giữa, bảng 4 máy), **Từ khóa ngách** (phải). Mọi thứ cần chỉnh hằng ngày nằm ở đây:

- **Ngách săn.** Có sẵn 8 ngách: gia dụng, TPCN, mỹ phẩm, mẹ và bé, massage, phụ kiện công nghệ, phụ kiện ô tô xe máy, thú cưng. Tích ngách muốn săn, bấm **Thêm ngách** để tự thêm ngách mới (đặt tên và gõ từ khóa). Ngách có sẵn chỉ tắt được, ngách tự thêm thì xóa được.
- **Từ khóa từng ngách.** Bấm tên ngách để sửa, mỗi dòng một từ khóa. Facebook tìm từng từ khóa của các ngách đang bật trong Thư viện quảng cáo. TikTok, Douyin, 1688 không tìm mà dùng từ khóa để nhận ra hàng thuộc ngách nào; gõ thêm từ tiếng Trung thì Douyin, 1688 nhận ra tốt hơn. **Từ khóa chung** (câu chữ bán COD) chỉ Facebook dùng.
- Sửa ngách, từ khóa xong bấm **Lưu** (máy săn dùng từ phiên sau) hoặc **Lưu & lọc lại danh sách** (xếp lại hàng đã săn vào ngách theo từ khóa mới, khoảng 30 giây).
- **Chạy liên tục.** Bật công tắc **Chạy liên tục** ở góc phải: mỗi máy săn tự chạy một phiên, nghỉ ngẫu nhiên rồi chạy tiếp. Mặc định nghỉ giữa 2 phiên: **Thư viện QC 0 phút** (không dùng nick nên quét xong chạy lượt mới ngay, chạy cả giờ ngủ), TikTok và Douyin 25–50 phút, 1688 2–4 tiếng (1688 không cho đặt dưới 60 phút vì dễ bị bắt xác minh). **Giờ ngủ** mặc định 1–7 giờ sáng: máy săn dùng nick không mở phiên mới, như người đi ngủ. Anh bấm dừng một máy thì máy đó 30 phút sau mới tự chạy lại; lỗi thì 5–30 phút. Bảng **Máy săn** có mỗi máy một hàng: công tắc **Tự chạy** (gạt tắt nếu không muốn máy đó tự chạy), trạng thái, lần chạy gần nhất, khoảng **Nghỉ (phút)**. Đổi công tắc, giờ nghỉ, giờ ngủ là **lưu ngay**.
- **Như người thật.** Mỗi phiên đọc số video, số trang khác nhau một chút. TikTok, Douyin xem lâu hơn (10–25 giây) ở video đúng ngách, thỉnh thoảng xem hết video dài, lướt ngược lại một video, dừng tay 20–60 giây. Việc xem kỹ video đúng ngách cũng dạy mục Đề xuất ra nhiều hàng đúng ngách hơn.
- **Tự nghỉ khi có vấn đề.** Phiên bị bắt xác minh thì máy đó nghỉ 6 tiếng (không tự giải). Lỗi hoặc bị ngắt thì 30 phút sau thử lại. Chưa đăng nhập, 1688 đang nghỉ sau xác minh, cửa sổ đăng nhập đang mở thì máy đó **chờ** và ghi rõ lý do.
- **Quét tất cả ngay**: chạy ngay mọi máy đang bật tự chạy, không đợi hết giờ nghỉ. Mỗi máy cũng có nút riêng ở cuối hàng: ▶ chạy ngay, ■ dừng (máy chưa đăng nhập thì là nút ổ khóa, bấm để sang Cài đặt › Tài khoản).
- Chạy liên tục cần **máy Mac bật và máy chủ đang chạy** (bấm đúp **Mở Săn Hàng.command**). Lúc bật chạy liên tục, máy chủ giữ máy Mac không tự ngủ; gập màn hình thì máy vẫn ngủ và máy săn dừng theo.

## Chạy thế nào

- **Cách dễ nhất:** mở http://127.0.0.1:3200, vào màn của máy săn muốn quét (**Facebook**, **TikTok & Douyin**, **1688**) rồi bấm nút đen **Quét ngay** / **Quét TikTok** / **Quét Douyin** / **Quét 1688** ở góc phải. Chọn *Quét đầy đủ* hoặc *Chạy thử nhanh*, bấm **Bắt đầu quét**. Ở **Trung tâm săn** thì bấm ▶ cuối hàng của máy đó.
  - Thư viện QC: đầy đủ ~47 phút, chạy thử ~3 phút. TikTok: đầy đủ ~13 phút (150 video), chạy thử ~1 phút. Douyin: đầy đủ ~12 phút (150 video), chạy thử ~1 phút. 1688: đầy đủ ~3 phút (20 trang bảng tin), chạy thử ~1 phút.
  - Đang quét thì mục đó trên menu có chấm xanh, nút quét đổi thành "Đang quét N%"; bấm vào xem tiến độ, nhật ký, hoặc **Dừng quét** (máy quét nốt lượt đang dở rồi dừng, vẫn cập nhật danh sách phần đã quét). Các máy săn quét cùng lúc được.
  - Máy săn chạy nền trên máy tính: đóng trang vẫn quét tiếp. Quét xong nút đổi thành **Xem kết quả mới**.
- **Mở trang:** bấm đúp file **Mở Săn Hàng.command** trong thư mục này. File tự bật máy chủ (nếu chưa bật) rồi mở trang trong trình duyệt. Mới khởi động lại máy Mac thì bấm file này trước.
- **Bằng Terminal** (trong thư mục này):

| Lệnh | Làm gì |
|---|---|
| `npm run san` | Facebook: chạy đủ 3 vòng với mọi từ khóa (~40–50 phút) |
| `npm run thu` | Facebook: chạy thử nhanh 2 từ khóa (~2 phút) |
| `npm run bao-cao` | Facebook: không quét, chỉ xuất lại danh sách từ dữ liệu đã có |
| `npm run san-tiktok` | TikTok: lướt Đề xuất 150 video, lưu video đạt (~13 phút, cần đăng nhập TikTok trước) |
| `npm run thu-tiktok` | TikTok: chạy thử nhanh khoảng 15 video (~1 phút) |
| `node src/chay-tiktok.js --chi-bao-cao` | TikTok: không quét, chỉ xuất lại danh sách |
| `npm run san-douyin` | Douyin: lướt 推荐 150 video (~12 phút, cần đăng nhập Douyin trước) |
| `npm run thu-douyin` | Douyin: chạy thử nhanh khoảng 15 video (~1 phút) |
| `node src/chay-douyin.js --chi-bao-cao` | Douyin: không quét, chỉ xuất lại danh sách |
| `npm run san-1688` | 1688: lướt 20 trang bảng tin trang chủ (~3 phút, cần đăng nhập 1688 trước) |
| `npm run thu-1688` | 1688: chạy thử nhanh 2 trang bảng tin (~1 phút) |
| `node src/chay-1688.js --chi-bao-cao` | 1688: không quét, chỉ xuất lại danh sách |
| `node src/chay.js --tu-khoa "máy hút bụi"` | Quét riêng 1 từ khóa |
| `node src/chay.js --hien` | Hiện cửa sổ trình duyệt để xem máy đang lướt |

## Kết quả nằm ở đâu

Trong thư mục `ket-qua/`:

- **`danh-sach-bai-win.html`** (hoặc link http://127.0.0.1:3200): trang vừa một màn hình, menu bên trái có 6 mục: **Trung tâm săn · Video · Facebook · TikTok & Douyin · 1688 · Cài đặt**. Cạnh mỗi mục là số hàng đang có; chấm xanh là máy săn của mục đó đang chạy. Máy tính màn nhỏ (dưới 1440px) menu thu thành cột biểu tượng; điện thoại thành thanh 6 nút trên cùng.
  - **Màn nào cũng cùng một kiểu:** hàng 6 ô số trên cùng → hàng giữa 3 khối (biểu đồ, bảng nhóm, danh sách tỷ trọng) → bảng lớn. Bấm một cột biểu đồ, một dòng bảng nhóm hay một mục tỷ trọng là lọc bảng lớn; bộ lọc hiện thành thẻ trên bảng, bấm × ở thẻ hoặc **Xóa bộ lọc** để bỏ, bấm lại chính chỗ vừa bấm cũng bỏ. Bảng lớn: bấm tiêu đề cột để xếp (cột đang xếp có ↓), bấm một dòng để mở chi tiết, dòng cuối là tổng.
  - **Video:** gộp mọi video vào một lưới: video quảng cáo của bài win Facebook, video TikTok, video Douyin; góc ảnh ghi nền tảng. Lọc theo nguồn (**Tất cả / Facebook / TikTok / Douyin**), theo ngành, video đã đánh dấu; tìm theo tên, page, tác giả; xếp theo điểm, mới nhất, nhiều like. Bấm nút phát để xem ngay tại chỗ, nút ⬇ để tải video về, nút đánh dấu để đưa vào danh sách test. Link video của Facebook chỉ sống vài ngày, nên **bài nào đánh dấu test thì máy tự lưu video về** `ket-qua/video/` để xem lâu dài. Bài không lưu mà link đã hết hạn thì quét lần sau sẽ có link mới.
  - **Facebook:** bài win quảng cáo tìm theo từ khóa.
    - **Hàng trên cùng:** 6 ô số (bài win, mới win, 2 ngách nhiều bài nhất, page cá mập, ads đã xét).
    - **Hàng giữa:** biểu đồ số ngày chạy, bảng page cá mập, danh sách từ khóa. Bấm vào cột, page hay từ khóa là lọc bảng dưới.
    - **Bảng lớn:** danh sách bài win. Bấm một dòng để mở chi tiết (xem bài ads, tìm nguồn hàng bằng ảnh, gửi cho team, đánh dấu test).
    - **Nút "Nhân bản ≥ 5 ads"** ở góc trên: chỉ xem bài được chủ shop nhân bản từ chừng này ads cùng nội dung trở lên (5, 10, 20, 50). Nhân bản nhiều là dấu hiệu bài có lời, đang đổ tiền. Mặc định danh sách đã lọc từ 5 ads (đổi ở Cài đặt › Facebook › *Bài có từ … ads nhân bản*).
    - **Vì sao Facebook không lọc theo like bài:** Thư viện quảng cáo Facebook không có số like, bình luận, chia sẻ của từng bài quảng cáo, kể cả khi đăng nhập (đã kiểm trên dữ liệu thật: 77 trường mỗi bài, không trường nào là tương tác của bài). Muốn lọc theo like thật thì xem màn **TikTok & Douyin**. Lọc lượt thích page đã tắt (đặt 0).
  - **TikTok & Douyin:** một mục chung; nút **TikTok | Douyin** ở góc trên để chuyển (menu nhớ bên anh xem lần trước). Hàng giữa: biểu đồ video theo ngày đăng, bảng **Nhóm hàng** (số video, tổng like, like cao nhất, lượt lưu, số video bùng nổ), tỷ trọng theo độ dài video. Bảng lớn mỗi dòng một video: điểm, nhãn, lượt thích, like/ngày (lên like nhanh), lượt lưu, chia sẻ, bình luận, độ dài, ngành, tác giả, số fan, ngày đăng; dòng tổng cộng like, lưu, chia sẻ, bình luận. Nút **Like ≥ …** ở góc trên nâng ngưỡng. Bấm dòng để mở chi tiết: xem video, lượt xem, mô tả, hashtag, kênh tác giả, **Tìm nguồn hàng** (Google Lens theo ảnh bìa).
    - **TikTok:** video máy săn lướt thấy ở mục Đề xuất, thuộc các ngách anh săn, từ 1,000 lượt thích. Nhãn **Bùng nổ** từ 20,000 like, **Viral** từ 5,000; video TikTok gắn nhãn quảng cáo thì có chữ **QC**. Có file `danh-sach-tiktok.xlsx`.
    - **Douyin:** video lướt thấy ở mục 推荐, từ 2,000 lượt thích. Tên video là mô tả đã dịch sang tiếng Việt; ô tìm kiếm tìm được cả tiếng Việt lẫn tiếng Trung. Chi tiết có thêm mô tả gốc và **Tìm trên 1688** (theo hashtag đầu của video). Có file `danh-sach-douyin.xlsx`.
  - **1688:** sản phẩm 1688 đã bán từ 1,000. Hàng giữa: biểu đồ sản phẩm theo số đã bán, bảng **Nhóm hàng** (số sản phẩm, số hợp COD, giá nhập trung bình, mua lại trung bình), tỷ trọng theo tỷ lệ mua lại. Bảng lớn mỗi dòng một sản phẩm: điểm, nhãn, giá tệ, **giá nhập** quy ra đồng, **đã bán** (1688 ghi theo bậc: 1 K+, 10 K+, 1 triệu+), tỷ lệ mua lại, số sao, đặt ít nhất mấy cái, ngành, nhóm hàng. Lọc theo giá: **Hợp COD** (giá nhập 20k–150k), **Rẻ** (hợp bán combo, quà tặng kèm), **Cao**. Bấm dòng để mở chi tiết: **Xem trên 1688**, shop bán, **Ai đang bán** (Google Lens theo ảnh, xem ở Việt Nam đã có ai bán chưa). Sản phẩm cũ tìm thấy theo từ khóa thì có thêm **Video Douyin cùng loại**. Có file `danh-sach-1688.xlsx`. Giá chưa gồm phí ship về Việt Nam.
  - **Cài đặt:** 5 tab **Facebook**, **TikTok**, **Douyin** (ngưỡng like, số video mỗi lần lướt, thời gian xem mỗi video, dịch tiếng Việt), **1688** (ngưỡng đã bán, khoảng giá vốn đẹp, tỷ giá, số trang bảng tin, nghỉ giữa 2 lần cuộn), **Tài khoản** (đăng nhập TikTok, Douyin, 1688). Tab **TikTok** có ngưỡng like, số video mỗi lần lướt, thời gian xem mỗi video, lưu video về máy. Ở tab Facebook, cột trái có từ khóa (chỉ Facebook dùng), ngành săn và chạy ẩn trình duyệt (dùng chung mọi máy săn). Sửa xong bấm **Lưu** (áp dụng từ lần quét sau) hoặc **Lưu & lọc lại danh sách** (lọc lại ngay mọi danh sách theo điều kiện mới, khoảng 30 giây). Mỗi tab có ước tính thời gian một lần quét đầy đủ.
  - **Cài đặt › Tài khoản:** đăng nhập **TikTok**, **Douyin** và **1688** cho máy săn (TikTok, Douyin lướt mục Đề xuất của chính nick; 1688 cần đăng nhập mới hiện số đã bán, tỷ lệ mua lại trên bảng tin). Bấm **Đăng nhập** thì một cửa sổ của PAO mở ra, anh quét mã QR bằng app trên điện thoại. Đăng nhập xong máy tự thử một lần (TikTok, Douyin lướt vài video Đề xuất, 1688 lướt 1 trang bảng tin) để chắc phiên dùng được, rồi đóng cửa sổ. **Lướt thử** (1688: **Tìm thử**) để kiểm tra phiên còn sống, **Đăng xuất** để xóa phiên trên máy này. Nên dùng nick phụ.
  - **▲/▼:** từ lần quét thứ hai, mỗi ô số và cột Ads có ▲/▼ so với lần quét trước. Chỉ so khi hai lần quét cùng bộ từ khóa và cùng điều kiện lọc. Bài mới xuất hiện được ghi "mới".
- **`danh-sach-bai-win.xlsx`**: file Excel có ảnh và link bấm được.
  - Sheet **Bài win**: mỗi dòng có link bài ads, link page, link xem tất cả ads của page, link đích (web/shop).
  - Sheet **Page cá mập**: các page có nhiều bài win.
- `anh/`: ảnh sản phẩm đã tải về máy. Link ảnh của Facebook hết hạn sau vài ngày nên phải tải về.
- `video/`: video của các bài đã đánh dấu test (hoặc đã bấm tải), mỗi file vài chục MB.

- `tiktok.js`, `danh-sach-tiktok.xlsx`: danh sách TikTok (trang đọc file `tiktok.js`).
- `anh-tiktok/`, `video-tiktok/`: ảnh bìa và video TikTok đã lưu về máy.
- `douyin.js`, `danh-sach-douyin.xlsx`: danh sách Douyin. `anh-douyin/`, `video-douyin/`: ảnh bìa và video Douyin đã lưu (video chỉ lưu khi đánh dấu test hoặc bấm tải).
- `1688.js`, `danh-sach-1688.xlsx`: danh sách 1688. `anh-1688/`: ảnh sản phẩm đã lưu.

Dữ liệu gốc: Facebook trong `du-lieu/san-hang.db`, TikTok trong `du-lieu/tiktok.db`, Douyin trong `du-lieu/douyin.db`, 1688 trong `du-lieu/1688.db`. Nhật ký: `du-lieu/nhat-ky.log`, `du-lieu/nhat-ky-tiktok.log`, `du-lieu/nhat-ky-douyin.log`, `du-lieu/nhat-ky-1688.log`. Video nào bấm mà không phát được thì lý do được ghi vào `du-lieu/loi-video.log` (để biết lỗi do link, do mạng hay do trình duyệt).

## Duyệt video: Claude sửa, hoặc tự sửa trong PAO

Mỗi thẻ ở màn **Video** có nút **Duyệt video** dưới chân thẻ. Bấm vào là hiện hộp thoại:

- **Gõ lệnh rồi bấm "Gửi Claude sửa"** (hoặc ⌘Enter). Ví dụ: "cắt còn 20 giây đoạn hay nhất, thêm phụ đề tiếng Việt, lồng tiếng giới thiệu sản phẩm". Bấm các gợi ý có sẵn để thêm nhanh vào lệnh. Chọn mô hình: **Claude Opus 5.5** (mặc định, kỹ nhất), **Claude Sonnet 5.5** (nhanh, đỡ tốn lượt), **Claude Haiku 5.5** (nhanh nhất, cho việc đơn giản). Video vào màn **Kho video** (xem dưới).
- **"Chỉ mở trong PAO"**: không nhờ Claude, tạo dự án rồi mở thẳng trong PAO để anh tự sửa (cách làm cũ, xem mục dưới).
- **Lệnh mẫu:** hàng nút xanh trên ô gõ. Bấm tên mẫu là cả lệnh vào ô, sửa thêm nếu muốn. Gõ một lệnh hay rồi bấm **Lưu lệnh này làm lệnh mẫu**, đặt tên là lần sau bấm một cái. Dấu × để xóa mẫu. Có sẵn 3 mẫu: Video bán hàng 20 giây, Phụ đề + lồng tiếng Việt, Tiêu đề 3 giây đầu. Mẫu lưu ở `du-lieu/lenh-mau.json`.
- **Duyệt nhiều video một lần:** ở màn **Video** bấm nút ✦ **Chọn nhiều để duyệt** trên thanh lọc. Nút dưới mỗi thẻ đổi thành **Chọn video này**; thanh dưới cùng đếm số video đã chọn, có **Chọn hết video đang hiện**, **Bỏ chọn**. Bấm **Duyệt N video** rồi gõ (hoặc chọn mẫu) một lệnh: Claude sửa lần lượt từng video với cùng lệnh đó. Mỗi lần tối đa 30 video.
- **Caption đăng bài:** sửa xong, Claude viết luôn caption bán hàng tiếng Việt (câu mở, lợi ích, kêu gọi inbox) và 5–8 hashtag. Thẻ trong Kho có nút **Chép caption** (chép cả hashtag) và **Viết lại** (Claude viết bản khác). File `<tên video>.txt` nằm cạnh video trong `Desktop/PAO/Kho video`. Caption không nêu nguồn video, không hứa chữa bệnh, không ghi giá khi anh chưa đưa giá.

### Kho video

Màn **Kho video** ở menu trái giữ mọi video đã gửi cho Claude, mới nhất ở đầu. Mỗi video đi qua các bước:

1. **Đang chờ:** mỗi lần làm một video, video gửi sau xếp hàng.
2. **Đang chuẩn bị:** tải video về máy, tạo dự án PAO dọc 1080×1920 trong `Desktop/PAO` (như Làm video).
3. **Claude đang sửa:** thẻ ghi Claude đang làm gì (đọc dự án, thêm chữ, đặt phụ đề, lồng tiếng…).
4. **Đang xuất:** PAO chạy ngầm xuất video ra `Desktop/PAO/Kho video/<tên>.mp4`.
5. **Xong:** xem video ngay trên thẻ, kèm vài câu Claude kể đã sửa gì.

Nút trên thẻ: tải về, hiện file trong Finder, mở dự án trong PAO để sửa tay, xóa khỏi kho (xóa file trong Kho video, dự án PAO vẫn giữ). **Sửa tiếp**: gõ thêm lệnh, Claude sửa tiếp trên chính dự án đó và xuất ra file mới (" 2", " 3"…), bản cũ vẫn còn. Đang làm thì có nút **Dừng**; lỗi thì thẻ ghi lý do và có nút **Thử lại**.

Claude ở đây là Claude Code trên máy này, chạy bằng gói Claude của anh (không dùng API key), giống khung trợ lý Claude trong PAO. Nó chỉ được dùng công cụ sửa video của PAO: không chạy lệnh, không đọc file của máy, không lên mạng. Máy tự tìm Claude Code ở `~/.local/bin`, Homebrew, hoặc tiện ích Claude Code trong VS Code. Chưa có thì màn Kho video báo và nút Gửi bị khóa. Mỗi video Claude sửa tối đa 25 phút. Danh sách kho nằm trong `du-lieu/kho.json`.

### Video nhập tay (Facebook)

Màn **Video nhập tay** ở menu trái: dán link video Facebook là máy tự đọc ngay (gõ tay thì bấm **Thêm** hoặc Enter). Mỗi link hiện thẻ "Đang đọc link" ngay lúc dán; máy đọc 4 link và tải 2 video cùng lúc. Nhận link reel, video, `watch?v=`, `fb.watch`, link chia sẻ và link Thư viện quảng cáo (`/ads/library/?id=`). Dán nhiều link một lúc cũng được, tối đa 20 link.

Máy đọc tiêu đề, page, lượt xem, lượt thích và ảnh bìa bằng `yt-dlp` (cài bằng `brew install yt-dlp`), rồi tải video về `ket-qua/video-tay/`. Không cần đăng nhập Facebook, không cần mở PAO. Video tải bản nét nhất tới 1080p; bản Facebook mã AV1/VP9 được chuyển sang H.264 bằng bộ mã hóa của Mac để PAO và trang phát mượt. Video dài hơn 10 phút tải 720p, dài hơn 60 phút hoặc nặng hơn 500 MB thì không tải. Video Facebook chỉ cho người đã đăng nhập xem (giới hạn độ tuổi, riêng tư): máy dùng nick Facebook đã đăng nhập ở Cài đặt › Tài khoản, lúc đó cần mở PAO; phiên đăng nhập ghi ra file tạm cho yt-dlp rồi xóa ngay. Cập nhật yt-dlp khi Facebook đổi trang: `brew upgrade yt-dlp`.

Tải xong, thẻ có nút **Duyệt video** như màn Video. Danh sách nằm trong `du-lieu/video-tay.json`; xóa thẻ là xóa luôn file video trên máy.

## Làm video trong PAO

Nút **Chỉ mở trong PAO** trong hộp thoại Duyệt video làm 3 việc:

1. Tải video về máy nếu chưa có (giống nút tải).
2. Tạo một dự án PAO dọc 1080×1920, 30 hình/giây, trong thư mục `Desktop/PAO`. Tên dự án là tên sản phẩm/video, tối đa khoảng 60 ký tự; trùng tên dự án đã có thì thêm " 2", " 3". Video được chép vào thư mục `nguon` của dự án và đặt sẵn lên timeline, nên xóa video trong `ket-qua` cũng không ảnh hưởng dự án.
3. Mở dự án trong PAO.

Góc dưới trang báo từng bước: "Đang tải video…", "Đang tạo dự án PAO…", rồi "Đã mở trong PAO: <tên>". Lúc đang làm, nút đó mờ đi. Mỗi lần máy chỉ làm một video, bấm video khác lúc đó thì trang báo đợi. Video có link hết hạn thì không có nút này, giống nút tải. Có lỗi thì trang báo lý do (ví dụ link video hết hạn, PAO chưa cài). Nút chỉ có khi mở trang qua máy chủ (http://127.0.0.1:3200) và máy đã cài PAO trong thư mục Ứng dụng.

## Máy săn hoạt động thế nào

Mỗi lần chạy có 3 vòng:

1. **Vòng 1, lượt hiển thị cao:** với từng từ khóa, lấy các bài được Facebook hiển thị nhiều nhất, tức là đang được đổ nhiều tiền.
2. **Vòng 2, mới đây nhất:** lấy các bài vừa lên, coi là "đang test".
3. **Vòng 3, theo dõi page:** quay lại các page có bài đang test đã được 7 ngày, xem bài còn chạy không. Còn chạy thì bài đó thành **🔥 Mới win**. Vòng này cũng xem page cá mập để phát hiện sản phẩm mới của họ, và ghi nhận bài nào đã tắt.

**Thế nào là bài win:** Facebook không cho xem doanh số, lượt thích hay tiền chi của ads ở Việt Nam. Vì vậy máy đoán bài win qua **hành vi của chủ shop**: ads lỗ thì họ tắt, ads có lời thì họ để chạy lâu và nhân bản thêm. Một bài được tính là win khi đủ 5 điều kiện:

- đang chạy, và Facebook xác nhận đã chạy liên tục **từ 7 ngày trở lên**
- được nhân bản **từ 5 ads cùng nội dung trở lên**
- thuộc ngành anh quan tâm: **🏠 Gia dụng nhà cửa** hoặc **💊 Thực phẩm chức năng**
- không phải page thương hiệu lớn (trên 300 nghìn like) hay sàn TMĐT
- không phải phần mềm, app, khóa học, dịch vụ

**Điểm (0–100)** cộng từ 5 phần:

| Tiêu chí | Tối đa | Cách tính |
|---|---|---|
| Số ngày chạy | 30đ | Chạy đủ 30 ngày trở lên là đủ điểm |
| Lượt hiển thị cao | 15đ | Thứ hạng trong bảng "Lượt hiển thị: cao đến thấp" của FB: top 10 được 15đ, top 30 được 10đ, top 60 được 6đ, top 100 được 3đ |
| Đang scale | 25đ | Càng nhiều ads cùng nội dung càng cao (16 ads trở lên là đủ điểm) |
| Page nhiều bài win | 10đ | 5 bài trở lên là đủ điểm |
| Còn mới | 20đ | Bắt đầu chạy trong 30 ngày: 20đ, trong 60 ngày: 12đ, trong 90 ngày: 6đ |

**Phân ngành:** máy đọc nội dung ads, tên page và ngành page để xếp vào Gia dụng hoặc TPCN (danh sách từ nằm trong `src/phan-loai.js`). Riêng TPCN có mẹo: luật bắt mọi quảng cáo TPCN phải ghi câu "Thực phẩm này không phải là thuốc", nên máy dựa vào câu này để nhận ra gần như chắc chắn.

**Nhãn:**

- 🔥 **Mới win**: chạy 7–30 ngày
- 📈 **Đang win**: chạy 31–90 ngày
- 🏆 **Win lâu dài**: chạy trên 90 ngày
- 🆕: bài mới phát hiện hôm nay
- 🦈: bài của page cá mập (page có từ 3 bài win trở lên)

### Máy săn TikTok

Dùng nick TikTok anh đã đăng nhập ở **Cài đặt › Tài khoản**, chạy ngầm (không hiện cửa sổ), **chỉ đọc**: không thích, không theo dõi, không bình luận. **Không tìm từ khóa.**

1. Mở mục **Đề xuất** (tiktok.com/foryou). Hộp thoại chọn sở thích hay thông báo thì bấm bỏ qua.
2. **Xem mỗi video 3–7 giây** (ngẫu nhiên) rồi bấm video tiếp theo, như người lướt. TikTok tải trước nhiều video một lần, máy đọc thẳng dữ liệu đó: lượt thích, **lượt lưu**, chia sẻ, bình luận, lượt xem, ngày đăng, tác giả, số người theo dõi, hashtag, video có gắn nhãn quảng cáo không.
3. Đọc đủ **150 video** (mọi ngành) thì dừng. Cuối lần quét: chấm điểm, tải ảnh bìa và **video của 20 video đạt nhiều like nhất** (link video TikTok chỉ sống vài giờ), xuất `tiktok.js` và `danh-sach-tiktok.xlsx`. Danh sách gộp mọi video thấy trong 14 ngày, nên mỗi lần quét lại thêm video mới.

Video chưa lưu mà link đã hết hạn thì cứ bấm phát: máy chủ tự mở trang công khai của video (không đăng nhập) lấy link mới, chờ vài giây là xem được.

**Quan trọng: Đề xuất đi theo sở thích của nick.** Nick mới hoặc nick hay xem giải trí thì lướt ra toàn video hài, nhạc, phim: máy săn đọc 150 video mà không có video nào gia dụng, TPCN. Anh dùng nick này trên điện thoại vài ngày: tìm, xem hết, thích, lưu video đồ gia dụng và TPCN (máy săn thì không bấm thích). Đề xuất đúng ngành rồi mới ra hàng.

**Video đạt:** thuộc 2 ngành anh săn (theo mô tả và hashtag), từ 1,000 lượt thích, còn gặp lại ở Đề xuất trong 14 ngày gần nhất. **Điểm (0–100)**, đều theo thang log:

| Tiêu chí | Tối đa | Cách tính |
|---|---|---|
| Lượt thích | 35đ | 500 like được 0đ, 100,000 trở lên đủ điểm |
| Lượt lưu | 25đ | Người xem bấm lưu để mua sau, dấu hiệu video bán hàng. 50 được 0đ, 10,000 trở lên đủ điểm |
| Chia sẻ | 15đ | 20 được 0đ, 5,000 trở lên đủ điểm |
| Bình luận | 10đ | Hỏi giá, hỏi mua. 10 được 0đ, 2,000 trở lên đủ điểm |
| Tốc độ | 15đ | Like mỗi ngày kể từ lúc đăng: 100/ngày được 0đ, 10,000/ngày trở lên đủ điểm |

Nhãn: **Bùng nổ** từ 20,000 like, **Viral** từ 5,000, **Đạt chuẩn** từ 1,000.

**TikTok đòi đăng nhập lại** (phiên hết hạn): máy săn tự dừng, trang Tài khoản chuyển về "Chưa đăng nhập", anh bấm Đăng nhập lại. **TikTok bắt xác minh** (kéo mảnh ghép): máy săn dừng ngay, không tự giải; để nick nghỉ vài tiếng rồi quét lại. Máy săn dùng hồ sơ TikTok trong trình duyệt của PAO. Quảng cáo cũ đọc từ Trung tâm sáng tạo trước đây vẫn nằm trong `du-lieu/tiktok.db` nhưng không còn hiện trên trang.

### Máy săn Douyin

Dùng nick Douyin anh đã đăng nhập ở **Cài đặt › Tài khoản**, chạy ngầm (không hiện cửa sổ), **chỉ đọc**: không thích, không theo dõi, không bình luận. **Không tìm từ khóa.**

1. Mở trang 精选 rồi bấm **推荐 (Đề xuất)** ở thanh bên như người dùng.
2. **Xem mỗi video 3–7 giây** rồi bấm phím xuống. Douyin tải trước khoảng 6 video một lần, máy đọc thẳng dữ liệu đó: lượt thích, **lượt lưu**, chia sẻ, bình luận, ngày đăng, tác giả. Bỏ bài ảnh và ô phát trực tiếp.
3. Đọc đủ **150 video** thì dừng. Cuối lần quét: **dịch mô tả video sang tiếng Việt** (Google Dịch, chỉ gửi mô tả công khai), chấm điểm, tải ảnh bìa, xuất `douyin.js` và `danh-sach-douyin.xlsx`.

Video Douyin **không hết hạn** như TikTok: bấm phát lúc nào cũng xem được, trừ khi tác giả xóa video. Đánh dấu test thì video được lưu về `ket-qua/video-douyin/`.

**Ngành của video:** máy nhận ngách theo từ khóa anh gõ ở Trung tâm săn và bộ từ có sẵn, xét chữ Trung trong mô tả và hashtag (厨房, 收纳, 清洁, 保健, 益生菌…), không có thì xét bản dịch tiếng Việt. **Đề xuất đi theo sở thích của nick** giống TikTok: lần lướt thử đầu tiên (08/12/2026) 20 video đều là giải trí. Anh dùng nick này trên điện thoại xem, thích, lưu video 好物 (đồ hay), 神器 (đồ thần thánh), đồ bếp, thực phẩm chức năng vài ngày thì 推荐 mới ra hàng. Video cũ tìm theo từ khóa trước khi đổi sang lướt 推荐 vẫn được giữ tới khi quá 14 ngày.

**Video đạt:** thuộc 2 ngành anh săn, từ 2,000 lượt thích, còn gặp lại trong 14 ngày gần nhất. **Điểm (0–100)**, đều theo thang log:

| Tiêu chí | Tối đa | Cách tính |
|---|---|---|
| Lượt thích | 35đ | 1,000 like được 0đ, 200,000 trở lên đủ điểm |
| Lượt lưu | 25đ | Người xem bấm lưu để mua sau, dấu hiệu video bán hàng. 100 được 0đ, 50,000 trở lên đủ điểm |
| Chia sẻ | 15đ | 50 được 0đ, 20,000 trở lên đủ điểm |
| Bình luận | 10đ | Hỏi giá, hỏi mua. 20 được 0đ, 5,000 trở lên đủ điểm |
| Tốc độ | 15đ | Like mỗi ngày kể từ lúc đăng: 300/ngày được 0đ, 30,000/ngày trở lên đủ điểm |

Nhãn: **Bùng nổ** từ 50,000 like, **Viral** từ 10,000, **Đạt chuẩn** từ 2,000.

**Douyin đòi đăng nhập lại** (phiên hết hạn): máy săn tự dừng, trang Tài khoản chuyển về "Chưa đăng nhập", anh bấm Đăng nhập lại là xong. **Douyin bắt xác minh** (kéo thanh trượt): máy săn dừng ngay, để nick nghỉ vài tiếng rồi quét lại.

### Claude lọc video không bán hàng (TikTok, Douyin)

Mục Đề xuất ra cả video giải trí, vlog, phim; lọc ngách bằng từ khóa chỉ cần một chữ trùng là lọt (video nấu ăn thành Gia dụng). Nên mỗi lần xuất danh sách, **Claude Code của anh** (gói Claude, mô hình Claude Haiku 5.5, không dùng API key) đọc mô tả, hashtag, tên kênh của các video **mới** lên danh sách và xếp:

- **Bán hàng:** dưới tiêu đề có tên sản phẩm Claude đoán (✦ Máy hút bụi mini, ✦ Đồ sắp xếp tủ bếp…). Tìm kiếm cũng tìm theo tên này.
- **Không bán hàng** (giải trí, vlog, phim, tin tức, quán ăn, dịch vụ): **ẩn** khỏi danh sách, số liệu, màn Video và file Excel. Nút ✦ kèm số trên thanh lọc hiện lại chúng, bấm lần nữa để ẩn.
- **Chưa rõ:** mô tả không đủ để biết, vẫn hiện.

**Loại video Douyin tự xếp:** mỗi video Douyin có sẵn loại do chính Douyin xếp, 3 tầng (居家 › 家具家电 › 猎奇好物 là đồ gia dụng lạ, 美食 › 美食展示 là món ăn…). Bảng Douyin ghi tầng đầu bằng tiếng Việt dưới cột Ngành ("Douyin: Nhà cửa"), rê chuột xem đủ. Claude lọc cũng đọc loại này nên chấm chuẩn hơn. Video quảng cáo Douyin có nhãn **Quảng cáo**. Có từ lần quét 10/12/2026; video cũ hơn chưa có, quét lại gặp thì có.

**Giỏ hàng (小黄车):** Douyin bản web không gửi thông tin giỏ hàng (thử 10/12/2026 trên 6 video bán đồ: trường giỏ hàng luôn rỗng, mục Đề xuất không có trường này), nên máy săn không biết video nào gắn giỏ. TikTok chưa thử vì nick TikTok chưa đăng nhập lại trong PAO.

Mỗi video chỉ chấm một lần (nhãn lưu trong `tiktok.db`, `douyin.db`, bảng `claude_nhan`); lần đầu 76 video Douyin mất khoảng 25 giây. Claude chỉ đọc chữ, không có công cụ nào. Claude chưa đăng nhập hay hết lượt thì video chưa chấm vẫn hiện như cũ, nhật ký máy săn ghi lý do, lần sau chấm tiếp. Tắt ở **Cài đặt › TikTok / Douyin › Claude lọc video không bán hàng** thì không ẩn video nào.

### Máy săn 1688

Dùng nick 1688 anh đã đăng nhập ở **Cài đặt › Tài khoản**, chạy ngầm, **chỉ đọc** (không nhắn shop, không thêm giỏ, không đặt hàng).

1. **Không tìm từ khóa.** Tìm dồn dập là 1688 bắt kéo thanh xác minh (thử tìm 7 từ khóa, nghỉ 10–20 giây, là bị bắt). Máy săn chỉ mở **trang chủ www.1688.com** như người vào xem hàng.
2. **Cuộn chậm như người thật:** mỗi lần cuộn vài nhịp lăn chuột, nghỉ ngẫu nhiên 3–8 giây, thỉnh thoảng kéo ngược lên một chút. Mỗi lần cuộn tới cuối, bảng tin tự tải thêm khoảng 20 sản phẩm; đọc tối đa **20 trang**. Thực tế 1688 thường hết gợi ý sau khoảng 11 trang (~200 sản phẩm, ~2 phút). Mỗi lần quét chỉ mở trang chủ **1 lần**: đã thử tải lại trang chủ để lấy thêm thì 1688 hiện khung kéo mảnh ghép ngay.
3. Đọc thẳng dữ liệu 1688 gửi cho bảng tin: tên (1688 có kiểu trang chủ trả sẵn tên tiếng Việt, có kiểu trả tên tiếng Trung thì máy dịch bằng Google Dịch), **số đã bán, tỷ lệ mua lại, số sao, giá, đặt tối thiểu**, huy hiệu shop (Siêu Nhà Máy, Shop Uy Tín). **Bỏ ô quảng cáo trả tiền** (1688 đẩy lên vì tiền, không vì bán chạy).
4. **Lọc ngành theo tên sản phẩm:** bảng tin trộn đủ thứ (đồ chơi, mỹ phẩm, phụ tùng drone...), máy săn chỉ giữ hàng thuộc ngách đang bật ở Trung tâm săn. Máy đo huyết áp, đo oxy, miếng dán giảm đau xếp vào TPCN vì cùng tệp khách.
5. Cuối lần quét: chấm điểm, tải ảnh, xuất `1688.js` và `danh-sach-1688.xlsx`. Danh sách gộp mọi sản phẩm thấy trong 30 ngày, nên mỗi lần quét lại thêm hàng mới.

**Mẹo:** bảng tin 1688 gợi ý theo thói quen của nick. Thỉnh thoảng anh dùng nick này bấm xem hàng gia dụng, TPCN thì bảng tin ra nhiều hàng đúng ngành hơn.

**Sản phẩm đạt:** thuộc 2 ngành anh săn, đã bán từ 1,000, còn thấy trên bảng tin trong 30 ngày gần nhất. **Điểm (0–100):**

| Tiêu chí | Tối đa | Cách tính |
|---|---|---|
| Bán chạy | 45đ | Thang log: đã bán 500 được 0đ, 1 K+ ~5đ, 10 K+ ~23đ, 50 K+ ~35đ, 200 K+ đủ điểm |
| Khách sỉ mua lại | 20đ | Tỷ lệ mua lại 10% được 0đ, 60% trở lên đủ điểm. Cao là hàng bán ra được thật |
| Giá nhập | 25đ | Giá quy ra đồng trong khoảng 20,000–150,000đ đủ điểm. Rẻ hơn (phí ship cao hơn giá hàng, chỉ hợp bán combo) hay đắt hơn (khó chốt COD) thì trừ dần |
| Uy tín | 10đ | Shop có huy hiệu Siêu Nhà Máy / Shop Uy Tín 5đ, số sao 4 được 0đ, 5 sao được 5đ |

Nhãn: **Bán cực chạy** từ 50,000, **Bán chạy** từ 10,000, **Đạt chuẩn** từ 1,000. Bấm lọc **Hợp COD** để xem riêng hàng giá vốn đẹp. Sản phẩm đã tìm theo từ khóa trước khi đổi sang lướt bảng tin vẫn được giữ tới khi quá 30 ngày.

**1688 đòi đăng nhập lại** thì máy săn tự dừng, trang Tài khoản chuyển về "Chưa đăng nhập". **1688 bắt kéo thanh xác minh** thì máy săn dừng ngay, chụp màn hình vào `du-lieu/loi-1688.png` và **tự cho nick nghỉ 6 tiếng**: trong 6 tiếng đó nút Quét 1688 và nút Tìm thử bị khóa, trang ghi rõ nghỉ tới mấy giờ. Máy săn không tự kéo thanh xác minh. Đừng mở trang chủ 1688 quá dày: mở khoảng 15 lần trong 30 phút là bị bắt xác minh (08/12/2026); 2–3 lần quét mỗi ngày là vừa.


## Tùy chỉnh

Ngách, từ khóa, chạy liên tục sửa ở **Trung tâm săn**; điều kiện lọc từng máy săn sửa ở **Cài đặt**. Hoặc sửa tay:

**`ngach.json`**: danh sách ngách (`ma`, `ten`, `bat`, `tuKhoa`) và `tuKhoaChung` (chỉ Facebook dùng). File `tu-khoa.txt` cũ không còn dùng; lần đầu chạy máy đã chép từ khóa trong đó sang `ngach.json`.

**`cau-hinh.json`**:

| Mục | Ý nghĩa |
|---|---|
| `dieu_kien_win.so_ngay_chay_toi_thieu` | Chạy ít nhất bao nhiêu ngày thì tính là win (mặc định 7) |
| `so_ads_nhan_ban_toi_thieu` | Bài phải được nhân bản từ bao nhiêu ads cùng nội dung (mặc định 5, đặt `1` là không lọc) |
| `vong_1_hien_thi_cao.so_lan_cuon` | Cuộn bao nhiêu lần mỗi từ khóa. Cuộn càng nhiều càng ra nhiều bài nhưng chạy lâu hơn |
| `vong_2_moi_nhat.so_lan_cuon` | Như trên, cho vòng 2 |
| `vong_3_theo_doi_page.so_page_toi_da` | Mỗi lần chạy kiểm tra lại tối đa bao nhiêu page |
| `tu_dong.bat` | `true` = chạy liên tục (bật ở Trung tâm săn) |
| `tu_dong.gio_ngu` | Giờ ngủ `[từ, đến]`, giờ Việt Nam (mặc định `[1, 7]`; 2 số bằng nhau là chạy cả đêm) |
| `tu_dong.may.<máy>.bat`, `tu_dong.may.<máy>.nghi_phut` | Từng máy (`fb`, `tiktok`, `douyin`, `1688`) có tự chạy không, nghỉ giữa 2 phiên bao nhiêu phút |
| `page_toi_thieu_so_luot_thich` | Page dưới bao nhiêu lượt thích thì bỏ qua (mặc định `0` là không lọc; lọc bằng số ads nhân bản tốt hơn) |
| `bo_qua_page_tren_so_luot_thich` | Page trên bao nhiêu like thì coi là thương hiệu lớn và bỏ qua (mặc định 300.000, đặt `0` là không lọc) |
| `so_bai_toi_da_moi_page` | Mỗi page chỉ hiện tối đa bao nhiêu bài trong danh sách, để không bị 1 thương hiệu lớn chiếm hết |
| `bo_qua_page` | Tên page muốn bỏ qua (sàn TMĐT, hãng vận chuyển, chuỗi lớn...) |
| `bo_qua_nganh_page` | Ngành page muốn bỏ qua (giáo dục, ngân hàng, nhà hàng, phòng khám...) |
| `bo_qua_quang_cao_catalog` | `true` = bỏ quảng cáo catalog tự động (chủ yếu của Shopee, Lazada) |
| `an_trinh_duyet` | `false` = hiện cửa sổ trình duyệt khi chạy (mọi máy săn) |
| `tiktok.luot_thich_toi_thieu` | TikTok: video từ bao nhiêu lượt thích (mặc định 1,000) |
| `tiktok.so_video` | TikTok: mỗi lần quét lướt Đề xuất tới khi đọc đủ bao nhiêu video (mặc định 150) |
| `tiktok.nghi_moi_video_giay` | TikTok: xem mỗi video ngẫu nhiên bao nhiêu giây rồi mới lướt tiếp (mặc định 3–7) |
| `tiktok.chi_tinh_video_thay_trong_so_ngay` | TikTok: bỏ video lâu không gặp lại ở Đề xuất (mặc định 14 ngày) |
| `tiktok.luu_video`, `tiktok.luu_video_toi_da` | TikTok: có lưu video về máy không, mỗi lần tối đa bao nhiêu video (mặc định 20) |
| `tiktok.claude_loc`, `douyin.claude_loc` | Claude lọc video không bán hàng (mặc định bật) |
| `douyin.luot_thich_toi_thieu` | Douyin: video từ bao nhiêu lượt thích (mặc định 2,000) |
| `douyin.so_video` | Douyin: mỗi lần quét lướt 推荐 tới khi đọc đủ bao nhiêu video (mặc định 150) |
| `douyin.nghi_moi_video_giay` | Douyin: xem mỗi video ngẫu nhiên bao nhiêu giây (mặc định 3–7) |
| `douyin.chi_tinh_video_thay_trong_so_ngay` | Douyin: bỏ video lâu không gặp lại (mặc định 14 ngày) |
| `douyin.dich_tieng_viet` | Douyin: dịch mô tả video sang tiếng Việt (mặc định bật) |
| `1688.da_ban_toi_thieu` | 1688: sản phẩm đã bán từ bao nhiêu (mặc định 1,000) |
| `1688.gia_von_dep` | 1688: khoảng giá nhập (đồng) được trọn điểm giá (mặc định 20,000–150,000) |
| `1688.ty_gia` | 1688: 1 tệ bằng bao nhiêu đồng (mặc định 3,650) |
| `1688.chi_tinh_sp_thay_trong_so_ngay` | 1688: bỏ sản phẩm lâu không thấy lại trên bảng tin (mặc định 30 ngày) |
| `1688.so_trang_bang_tin` | 1688: mỗi lần quét lướt mấy trang bảng tin, mỗi trang khoảng 20 sản phẩm (mặc định 20) |
| `1688.nghi_giua_lan_cuon_giay` | 1688: nghỉ ngẫu nhiên giữa 2 lần cuộn (mặc định 3–8 giây) |

## An toàn

- **Thư viện QC không đăng nhập Facebook.** Máy chỉ xem Thư viện quảng cáo công khai, bằng hồ sơ riêng trong trình duyệt của PAO. Chỉ máy Bảng tin FB (sắp có) mới dùng nick Facebook. **TikTok** dùng nick anh đã đăng nhập ở Cài đặt › Tài khoản, chỉ để lướt xem mục Đề xuất.
- **TikTok, Douyin, 1688: anh tự đăng nhập, máy không giữ mật khẩu.** Máy chỉ giữ phiên đăng nhập trong hồ sơ riêng của từng nền tảng trong trình duyệt của PAO (WebKit, như Safari), tách khỏi trình duyệt anh dùng hằng ngày. Máy săn chạy trong cửa sổ ẩn của PAO, nên PAO phải đang mở; PAO đóng thì chế độ chạy liên tục đợi PAO mở lại. Thư mục `du-lieu` không bao giờ được máy chủ trang săn hàng phát ra ngoài.
- **Máy săn TikTok, Douyin chỉ đọc:** không bấm thích, không theo dõi, không bình luận, xem mỗi video vài giây như người thật. Đang quét Douyin thì trang không cho mở cửa sổ đăng nhập Douyin (tránh tranh nhau hồ sơ), và ngược lại.
- **Máy săn 1688 chỉ đọc:** không nhắn shop, không thêm giỏ, không đặt hàng, không tìm từ khóa; chỉ mở trang chủ và cuộn chậm như người xem. Cũng không cho mở cửa sổ đăng nhập 1688 khi đang quét.
- **4 máy săn tách hẳn nhau:** khóa chạy, nhật ký, dữ liệu, trình duyệt riêng. Một bên bị chặn thì các bên kia vẫn quét.
- **Chạy chậm như người thật:** nghỉ ngẫu nhiên giữa các lượt, mỗi lần chạy đảo thứ tự từ khóa.
- **Tự ngắt:** nếu Facebook chặn hoặc nhiều lượt liên tiếp không ra kết quả, máy dừng ngay và ghi vào nhật ký. Lần sau chạy lại bình thường.
- **Không chạy chồng:** nếu một máy săn đang chạy, lần chạy thứ hai của chính máy đó tự bỏ qua.
- **Nút Quét / Cài đặt chỉ nhận lệnh từ chính trang săn hàng:** trang web lạ mở trên cùng máy không gọi được máy chủ để bật quét hay sửa cài đặt.
