# AGENTS.md — Đặt phòng họp

Lệnh: `npm run server` (API 5191), `npm run dev` (web 5190), `npm run build` phải sạch lỗi trước khi báo xong.

Mockup ở `docs/design/` (`rooms.png`, `my-bookings.png`) dùng để đối chiếu bố cục và thành phần thẻ; không chép tên, ảnh hay dữ liệu giả (như "Ôn tập sprint") từ mockup vào mã nguồn.

## Quyết định

1. **Màu chủ đạo `#b3121b`**: tên app "Đặt phòng họp", nút chính ("Đặt phòng này", "Đặt phòng"), viền/chữ nút "Hủy lịch" và mục điều hướng đang chọn (chữ + gạch chân) dùng màu `#b3121b`. Kiểm: computed color/background là `rgb(179, 18, 27)`.
2. **Ngày hiển thị dạng `dd/mm/yyyy`** (ví dụ `14/12/2026`) ở mọi màn hình người dùng nhìn thấy; dữ liệu gửi API và lưu DB giữ nguyên `YYYY-MM-DD`. Kiểm: giao diện không xuất hiện chuỗi `2026-12-14`, còn DB/API vẫn dùng `YYYY-MM-DD`.
3. **Mọi danh sách trình bày bằng thẻ (card), không dùng `<table>`**, ở cả màn Phòng họp và Lịch của tôi. Kiểm: DOM không có `table`; mở khung 375px không tràn ngang.
4. **Hủy lịch chỉ đổi trạng thái sang đã hủy, không xóa dòng** (cuối tháng còn đếm lịch hủy). Bảng `bookings` có cột `status` (`booked` / `cancelled`), tự migrate trên `server/data.db` cũ. Kiểm: sau khi hủy, `SELECT * FROM bookings` vẫn còn dòng đó với `status = 'cancelled'`.
5. **Hỏi lại trước khi hủy ngay trên thẻ** bằng hai nút "Chắc chắn hủy" và "Giữ lại", không dùng hộp `confirm()` của trình duyệt. Kiểm: bấm "Hủy lịch" rồi "Giữ lại" thì lịch vẫn giữ `Đã đặt`.
6. **Hiển thị trạng thái lịch ở "Lịch của tôi"** (theo `docs/design/my-bookings.png`): lịch đang hiệu lực hiện nhãn xanh "Đã đặt" và nút "Hủy lịch"; lịch đã hủy vẫn hiện trên màn với nhãn xám "Đã hủy" và không còn nút "Hủy lịch". Kiểm: hủy xong tải lại trang vẫn thấy thẻ mang nhãn "Đã hủy", không có nút hủy.
7. **Lịch đã hủy không chiếm phòng**: kiểm tra trùng giờ khi đặt phòng và danh sách giờ đã đặt ở màn Phòng họp đều bỏ qua lịch `cancelled`. Kiểm: hủy một lịch rồi đặt lại đúng phòng và khung giờ đó thì thành công (HTTP 201).
8. **Thanh điều hướng 3 mục cố định**: bên trái là "Đặt phòng họp", tiếp theo là 3 mục "Đặt phòng", "Phòng họp", "Lịch của tôi". Kiểm: bấm từng mục chuyển đúng màn, màn "Đặt phòng" ban đầu vẫn đặt lịch bình thường.
9. **Màn Phòng họp**: có hộp chọn ngày kiểu `Ngày: dd/mm/yyyy` (như `docs/design/rooms.png`); mỗi phòng một thẻ gồm tên phòng, `Sức chứa: N người`, các khung giờ đã đặt trong ngày (`HH:MM–HH:MM đã đặt`) hoặc `Còn trống cả ngày`, và nút "Đặt phòng này" mở form chọn sẵn phòng và ngày đó.
10. **Màn Lịch của tôi**: mỗi thẻ gồm tiêu đề cuộc họp, tên phòng, `dd/mm/yyyy · HH:MM–HH:MM`, nhãn trạng thái (`Đã đặt` / `Đã hủy`) và nút "Hủy lịch" (khi `booked`); khi chưa có lịch nào thì hiện lời nhắn tiếng Việt kèm nút "Đặt phòng".
11. **Một người dùng thử duy nhất là Nam, chưa làm đăng nhập**: chủ lịch luôn là `Nam`, form không có ô nhập người đặt, và "Lịch của tôi" không hiện lịch của người khác (như Hà).
12. **Không thêm, sửa, xóa phòng; mọi thông báo bằng tiếng Việt**: phòng họp do hành chính quản lý nên UI và API chỉ đọc `/api/rooms`, không có nút hay route thêm/sửa/xóa phòng; toàn bộ nhãn và thông báo lỗi bằng tiếng Việt.
