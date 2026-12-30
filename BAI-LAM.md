# IN4203 - Kiểm tra thực hành - Đề số 01

- Họ và tên: Võ Văn Bảo Quốc
- MSSV: 0024419350
- Lớp: IN420308

## Phần 1. Chức năng đã làm

Ghi "xong", "một phần" hoặc "chưa làm".

| TT | Chức năng    | Kết quả |
| -- | -------------- | --------- |
| 1  | Mở ứng dụng | Xong      |
| 2  | Thẻ homestay  | Xong      |
| 3  | Danh sách     | Xong      |
| 4  | Tìm kiếm     | Xong      |
| 5  | Chi tiết      | Xong      |
| 6  | Đặt phòng   | Xong      |
| 7  | Xác nhận     | Xong      |
| 8  | Cử chỉ       | Xong      |

## Phần 2. Ý tưởng của em

- Tên chức năng: Chọn số đêm và tự động tính tổng tiền đặt phòng
- Giúp ai, trong việc gì: Giúp khách đặt phòng chủ động chọn số đêm lưu trú và biết trước tổng chi phí dự kiến (tiền phòng + phụ thu ăn sáng 50.000 đ/đêm nếu có) ngay trước khi xác nhận đặt phòng.
- Dùng kiến thức của bài nào: Bài 5, Bài 8, Bài 9 (state `useState`, xử lý sự kiện `Pressable`, tính toán dữ liệu hiển thị trực tiếp trên form và trong `Modal` xác nhận).
- Cách dùng thử (mở màn hình nào, chạm vào đâu): Ở màn danh sách chọn một homestay để mở màn `Chi tiết` → chạm nút `Đặt phòng` để mở màn `Đặt phòng` → nhấn `-` / `+` ở mục `Số đêm` và bật/tắt công tắc `Có ăn sáng` để xem `Tổng tiền dự kiến` cập nhật theo thời gian thực → nhập họ tên, số điện thoại hợp lệ và nhấn `Xác nhận` để xem số đêm và tổng tiền trong hộp thoại `Modal`.

## Cách chạy ứng dụng

```bash
npm install
npx expo start
```

Sau khi chạy `npx expo start`, quét mã QR bằng ứng dụng **Expo Go** trên điện thoại (hoặc nhấn `a` / `i` để mở trên máy ảo Android / iOS).

## Minh chứng

- Xem chú thích và ảnh chụp các màn hình tại: [MinhChung/Readme.md](./MinhChung/Readme.md)
- Thư mục ảnh minh chứng: [MinhChung](./MinhChung)
