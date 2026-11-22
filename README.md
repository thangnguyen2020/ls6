# Bông học Lịch sử 6

App học Lịch sử 6 (sách "Lịch sử và Địa lí 6, Kết nối tri thức") dành cho trẻ em. App chạy trên trình duyệt của iPad, điện thoại hoặc máy tính.

Trang đầu là **mục lục**. Mỗi bài có thanh tiến độ, số sao và số huy hiệu. Trong mỗi bài có:

- bài học do linh vật Bông dẫn chuyện,
- trò gắn mốc thời gian,
- trò xếp,
- thẻ nhớ,
- bản đồ,
- đố vui,
- bảng vẽ.

Các bài hiện có:

| Bài | Tên bài | Trò xếp |
|---|---|---|
| 8 | Ấn Độ cổ đại | Tháp đẳng cấp |
| 9 | Trung Quốc từ thời cổ đại đến thế kỉ VII | Xếp thành tựu vào giỏ |
| 10 | Hy Lạp và La Mã cổ đại | Hy Lạp hay La Mã? |

## Nguồn nội dung và hình ảnh

- Lời bài học là phần tóm tắt các ý chính, do chúng tôi tự viết lại.
- Mọi hình minh hoạ và linh vật Bông đều được vẽ mới bằng SVG. App không dùng hình ảnh nào lấy từ sách.
- Lược đồ được vẽ từ dữ liệu [Natural Earth](https://www.naturalearthdata.com/), thuộc phạm vi công cộng.

## Các tệp

| Tệp | Công dụng |
|---|---|
| `index.html` | Khung app và trang mục lục |
| `engine.js` | Phần chạy chung cho mọi bài: trò chơi, thẻ nhớ, bản đồ, đố vui, bảng vẽ, lưu tiến độ |
| `bai/danh-sach.js` | Danh sách các bài hiện trên mục lục |
| `bai/bai-08.js`, `bai/bai-09.js`, … | Nội dung của từng bài: lời bài, hình vẽ, câu hỏi |
| `manifest.webmanifest`, `icon-*.png` | Giúp thêm app vào màn hình chính |
| `sw.js` | Lưu app vào máy để mở được khi không có mạng |
| `.nojekyll` | Báo GitHub Pages giữ nguyên các tệp |

## Cách đưa lên GitHub Pages

1. Đăng nhập GitHub và bấm **New repository**. Đặt tên, ví dụ `hoc-lich-su`. Chọn **Public**, rồi bấm **Create repository**.
2. Trong repo mới, bấm **uploading an existing file** (hoặc **Add file › Upload files**). Kéo **toàn bộ nội dung thư mục này** vào, gồm cả thư mục `bai` và tệp `.nojekyll`, rồi bấm **Commit changes**.
   - Trên máy Mac, tệp `.nojekyll` bị ẩn. Bấm `Cmd + Shift + .` trong Finder để hiện tệp ẩn. Nếu không tải được tệp này thì app vẫn chạy bình thường.
   - Sau khi tải lên, hãy kiểm tra trong repo có thư mục `bai` với 4 tệp bên trong.
3. Vào **Settings › Pages**. Ở mục **Build and deployment**, chọn:
   - **Source**: Deploy from a branch
   - **Branch**: main
   - Thư mục: **/(root)**

   Sau đó bấm **Save**.
4. Đợi 1 đến 2 phút. Link của app sẽ hiện ở đầu trang Pages, có dạng `https://<tên-tài-khoản>.github.io/hoc-lich-su/`.

Nếu trước đây đã tải lên bản chỉ có một bài: tải các tệp mới đè lên tệp cũ, kể cả thư mục `bai`. Tiến độ con đã học ở bài 8 vẫn được giữ.

## Mở trên iPad

1. Mở link bằng Safari.
2. Bấm nút **Chia sẻ**.
3. Chọn **Thêm vào MH chính**.

App sẽ có biểu tượng Bông và mở toàn màn hình. Sau lần mở đầu tiên có mạng, app vẫn mở được khi không có mạng.

Tiến độ học được lưu riêng trên từng máy, gồm số sao, huy hiệu và tranh vẽ.

## Thêm bài mới

Mỗi bài là một tệp riêng. Muốn thêm, ví dụ, bài 11, làm 4 bước:

1. **Tạo tệp bài.** Chép `bai/bai-10.js` thành `bai/bai-11.js`. Trong tệp mới, sửa các phần sau:

   | Phần | Nội dung |
   |---|---|
   | `id` | `"bai-11"` |
   | `so` | `11` |
   | `ten` | Tên bài |
   | `hoc` | Các bước học. Mỗi bước gồm tiêu đề `t`, lời Bông `say`, nội dung `html` và hình `fig`. |
   | `thoiGian` | Mốc thời gian (`slots`) và các sự kiện để xếp thứ tự (`thuTu`) |
   | `xep` | Trò xếp. `kieu: "thap"` là xếp tầng, `kieu: "nhom"` là xếp vào giỏ. |
   | `the` | Thẻ nhớ, mỗi thẻ là `[câu hỏi, đáp án]` |
   | `banDo` | Lược đồ và các nơi cần tìm |
   | `doSo` | Câu đoán số, mỗi câu là `[câu hỏi, đáp án, đơn vị]` |
   | `tracNghiem` | Câu trắc nghiệm. Đáp án đúng đứng đầu, sau đó là các đáp án sai. |
   | `yTuongVe` | Gợi ý vẽ |

2. **Thêm bài vào mục lục.** Mở `bai/danh-sach.js` và thêm một dòng:

   ```js
   {id:"bai-11",so:11,ten:"Tên bài",file:"bai/bai-11.js",chuong:"Chương 3. Xã hội cổ đại",mau:"#4caf6a",soPhan:9},
   ```

   - `soPhan` là số bước học của bài.
   - Bài thuộc chương khác thì ghi tên chương mới. Mục lục sẽ tự tạo nhóm mới.

3. **Cho bài mở được khi không có mạng.** Mở `sw.js`:
   - Thêm `"./bai/bai-11.js"` vào danh sách `FILES`.
   - Đổi `bong-ls6-v2` thành `bong-ls6-v3`.

4. **Tải lên GitHub.** Tải các tệp đã sửa lên repo như ở trên.
