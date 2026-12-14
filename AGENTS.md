# AGENTS.md — Đặt phòng họp

Lệnh: `npm run server` (API 5191), `npm run dev` (web 5190), `npm run build` phải sạch lỗi trước khi báo xong.

Mockup nằm ở `docs/design/` (rooms.png, my-bookings.png) chỉ để tham khảo bố cục. Không chép tên, ảnh, hay dữ liệu giả trong mockup vào app.

## Quyết định

1. **Màu chủ đạo `#b3121b`**: nút chính (ví dụ "Đặt phòng này", "Đặt phòng") và mục điều hướng đang chọn (chữ + gạch chân) dùng màu này. Kiểm: nút chính và mục đang chọn có computed color/background là `rgb(179, 18, 27)`.
2. **Ngày hiển thị dạng ngày/tháng/năm** (14/12/2026) ở mọi chỗ người dùng nhìn thấy; trong DB và API vẫn giữ `YYYY-MM-DD`. Kiểm: màn hình không có chuỗi `2026-12-14`; response API vẫn có.
3. **Mọi danh sách dùng thẻ (card), không dùng `<table>`**, ở cả màn Phòng họp và Lịch của tôi. Kiểm: DOM không có phần tử `table`; xem ở viền 375px vẫn đọc được, không cuộn ngang.
4. **Hủy lịch = đổi trạng thái thành "đã hủy", không xóa dòng** (cuối tháng nhóm đếm lịch bị hủy). Bảng `bookings` có cột `status` (`booked` / `cancelled`); thêm cột phải chạy được trên `server/data.db` đã có dữ liệu. Kiểm: sau khi hủy, `SELECT` vẫn còn dòng đó với `status = cancelled`; số dòng không giảm.
5. **Hỏi lại trước khi hủy** ngay trên thẻ (nút "Chắc chắn hủy" và "Giữ lại"), không dùng `confirm()`. Kiểm: bấm "Hủy lịch" rồi "Giữ lại" thì lịch vẫn còn; chỉ "Chắc chắn hủy" mới đổi trạng thái.
6. **Lịch đã hủy không hiện ở "Lịch của tôi"** nhưng vẫn nằm trong bảng. Kiểm: hủy xong thẻ biến mất, tải lại trang vẫn không thấy; còn dòng trong DB.
7. **Lịch đã hủy không chiếm phòng**: kiểm tra trùng giờ và danh sách giờ đã đặt của màn Phòng họp bỏ qua lịch đã hủy. Kiểm: hủy lịch rồi đặt lại đúng khung giờ đó thì thành công.
8. **Thanh điều hướng 3 mục**: "Đặt phòng", "Phòng họp", "Lịch của tôi", tên app "Đặt phòng họp" bên trái. Kiểm: bấm từng mục chuyển đúng màn và mục đó được đánh dấu đang chọn.
9. **Màn Phòng họp**: có chọn ngày (mặc định hôm nay theo định dạng mục 2); mỗi phòng một thẻ gồm tên, "Sức chứa: N người", các khung giờ đã đặt trong ngày đó (dạng `09:00–10:00 đã đặt`) hoặc "Còn trống cả ngày", và nút "Đặt phòng này". Kiểm: đổi ngày thì khung giờ đổi theo.
10. **Màn Lịch của tôi**: mỗi thẻ gồm nội dung, tên phòng, `dd/mm/yyyy · HH:MM–HH:MM` và nút "Hủy lịch"; chỉ liệt kê lịch chưa hủy của Nam. Khi không còn lịch thì hiện lời nhắn tiếng Việt và nút "Đặt phòng".
11. **Không có đăng nhập; một người dùng thử duy nhất là Nam**. Chủ lịch mặc định là "Nam" và không có ô nhập người đặt. Kiểm: không có màn/nút đăng nhập; lịch của người khác (ví dụ Hà trong dữ liệu mẫu) không xuất hiện ở Lịch của tôi.
12. **Không thêm/sửa/xóa phòng**: phòng do hành chính quản lý, app chỉ đọc danh sách phòng. Kiểm: UI không có nút quản lý phòng; API không có POST/PUT/DELETE cho `/api/rooms`. Mọi thông báo và nhãn cho người dùng bằng tiếng Việt.

