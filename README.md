# TH02 • Thư viện học liệu

Đọc dữ liệu mẫu từ https://jsonplaceholder.typicode.com/posts bằng fetch. Tiêu đề và nội dung giữ nguyên theo API.

## Chức năng đã viết

Kiểm tra HTTP và cấu trúc JSON, hiển thị tiến trình, tìm theo title hoặc body, thông báo lỗi, thử lại và khóa nút khi đang tải.

## Chạy trên điện thoại

Dùng React Native, JavaScript, Expo SDK 58, Node.js 24 LTS mới nhất và Expo Go tương thích. Mở Terminal tại thư mục chứa package.json.

```sh
npm install
npx expo start
```

Kết nối cùng Wi-Fi. Quét QR bằng Camera trên iPhone hoặc Expo Go trên Android. Nhấn Ctrl+C trong Terminal để dừng.

## Kiểm tra mã nguồn

Đã cài thư viện và xuất thành công gói JavaScript cho iOS và Android bằng Expo CLI trên Linux, Node.js 24. Đã tải phản hồi mẫu gồm 100 bài từ URL trên. Hàm fetchCourses đọc được phản hồi này và báo lỗi đúng khi mô phỏng HTTP 503, sai cấu trúc và mất mạng.

Bản tham khảo có hỗ trợ AI. Không cần tệp cấu hình cá nhân để chạy từ GitHub.

## Kiểm thử thủ công trên điện thoại

Thiết bị và phiên bản hệ điều hành — Chưa ghi nhận. Cập nhật từng dòng sau khi tự chạy.

| Thao tác và kết quả mong đợi | Kết quả thực tế |
|---|---|
| Có mạng → thấy danh sách bài đọc | Chưa thử |
| Nhập từ có trong một tiêu đề → chỉ còn các mục phù hợp | Chưa thử |
| Nhập zzz999xyz → Không có kết quả, xóa từ khóa để phục hồi | Chưa thử |
| Khi app đã mở, tắt cả Wi-Fi và dữ liệu di động, bấm Tải lại → thấy lỗi sau khi yêu cầu thất bại hoặc hết 12 giây | Chưa thử |
| Bật mạng, bấm Thử lại → danh sách hiện lại | Chưa thử |
| Bấm liên tiếp khi đang tải → không tạo yêu cầu trùng | Chưa thử |

## Câu hỏi gợi ý cho PLAI

- PC1 — response.ok khác response.json() ở điểm nào?
- PC2 — Nên chia hàm gọi API và phần hiển thị thế nào?
- PC3 — Gợi ý cách lọc title và body không phân biệt chữ hoa.
- PC4 — Hãy giúp em kiểm tra khi nào finally đặt lại loading trong hàm reload.
- PC5 — Làm sao kiểm thử mất mạng và thử lại trên Expo Go?

## Nhật ký tự thực hành

- Vấn đề đã hỏi PLAI — Chưa ghi.
- Phần em tự chỉnh sửa và lý do — Chưa ghi.
- Kết quả sau khi chạy lại và phần còn vướng — Chưa ghi.
