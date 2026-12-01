# Website Minh Chiến – Hỗ trợ đăng ký thi HSK

Website tĩnh (HTML + CSS + JavaScript), không cần cài đặt hay build gì cả.

## Cấu trúc thư mục

```
index.html          Nội dung chính của trang (chữ, các mục)
data/schedule.js    LỊCH THI + danh sách trường  ← file sửa thường xuyên nhất
assets/style.css    Giao diện (màu, bố cục, chuyển động)
assets/app.js       Tính trạng thái đợt thi, đồng hồ đếm ngược
assets/schools.js   Dựng các khối trường từ data/schedule.js
assets/enhance.js   Hiệu ứng, nút chọn trường nhanh, thu gọn/mở lịch
images/             Ảnh cá nhân và logo các trường
```

## Cập nhật lịch thi (việc làm thường xuyên)

Mở `data/schedule.js`:

- **Thêm đợt thi cho một trường**: tìm trường đó trong `SCHOOLS`, thêm một dòng vào `exams`:
  `["2027-05-15","2027-04-12"]` = [ngày thi, ngày mở đăng ký dự kiến], định dạng AAAA-TT-NN.
  Đợt có Google Form: `["2027-05-15","2027-04-12",FORM1]` (hoặc khai báo thêm biến form mới giống `FORM1`).
- **Trường chưa có lịch**: để `exams:[]` – trang tự hiện "Đang cập nhật".
- **Trường vừa có lịch**: điền `exams:[ ... ]`, trang tự hiện lịch, trạng thái và đồng hồ đếm ngược.
- **Thêm trường mới**: copy nguyên một khối `{id:..., name:..., ...}` trong `SCHOOLS`, đổi nội dung, bỏ logo vào `images/`.
- **Bảng lịch chung toàn quốc**: sửa `T16` và `T79` ở cuối file.

Trạng thái "Đã mở / Sắp mở / Chưa mở" tự tính theo ngày giờ hiện tại, bạn không cần sửa tay.

## Đưa lên mạng

### 1) Đưa code lên GitHub (cách dễ nhất, không cần gõ lệnh)
1. Vào github.com → nút **New** để tạo repository mới (ví dụ `hsk-minhchien`).
2. Trong repo vừa tạo, chọn **uploading an existing file**.
3. Giải nén file zip, rồi kéo thả **toàn bộ nội dung bên trong** (index.html, thư mục assets, data, images...) vào khung upload. Phải thấy đủ các thư mục.
4. Bấm **Commit changes**.

### 2) Đưa lên Vercel
1. Vào vercel.com → **Sign Up** → **Continue with GitHub**.
2. **Add New… → Project** → chọn repo vừa tạo → **Import**.
3. Framework Preset để **Other**, để trống mọi ô cấu hình → **Deploy**.
4. Vài chục giây sau bạn nhận link dạng `ten-du-an.vercel.app`.

### Lưu ý về gói miễn phí
Gói miễn phí (Hobby) của Vercel chỉ cho phép dùng cá nhân, phi thương mại. Website này giới thiệu một dịch vụ có thu phí nên có thể bị coi là thương mại. Hãy đọc kỹ điều khoản Vercel, hoặc chọn nơi lưu trữ khác cho phép dùng thương mại. Code này chạy được trên mọi dịch vụ lưu trữ web tĩnh.

## Cập nhật sau này
1. Sửa file (ví dụ `data/schedule.js`) trên máy, hoặc bấm biểu tượng bút chì trực tiếp trên trang file ở GitHub.
2. Bấm **Commit changes**.
3. Vercel tự phát hiện thay đổi và đăng bản mới sau khoảng 30 giây.
