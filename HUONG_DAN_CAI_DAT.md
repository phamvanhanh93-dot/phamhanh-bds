# Hướng dẫn hoàn tất hệ thống chăm sóc website

Website: **https://phamvanhanh93-dot.github.io/phamhanh-bds/**

Hệ thống gồm 4 phần. Phần nào đã chạy, phần nào cần anh làm thêm:

| Phần | Trạng thái | Anh cần làm |
|---|---|---|
| Website + chatbot + mục Tin tức | Đang chạy | — |
| AI Agent viết bài (8h sáng thứ 3, thứ 6) | Đã cài | Bước 4 |
| Kiểm tra lỗi hằng ngày, báo bài mới, báo cáo tuần | Chờ quyền | Bước 1, 2 |
| Thống kê lượt truy cập theo nguồn | Chờ mã GA | Bước 3 |

---

## Bước 1. Cho phép đẩy GitHub Actions (1 phút)

Mở PowerShell, chạy:

```powershell
gh auth refresh -h github.com -s workflow
```

Làm theo hướng dẫn: mở trình duyệt, dán mã, bấm **Authorize**. Xong nhắn Claude "đã cấp quyền workflow" để Claude đẩy 3 hệ thống tự động lên.

## Bước 2. Nhận email thông báo về Gmail

Mọi thông báo (lỗi website, bài mới, báo cáo tuần) gửi qua email thông báo của GitHub.

1. Vào https://github.com/settings/emails, thêm `phamvanhanh93@gmail.com` và bấm link xác nhận trong Gmail (bỏ qua nếu đã có).
2. Vào https://github.com/settings/notifications:
   - **Default notifications email** → chọn `phamvanhanh93@gmail.com`.
   - Mục **Subscriptions → Watching**: tick **Email**.
   - Mục **System → Actions**: tick **Email** và **Only notify for failed workflows**.
3. Vào https://github.com/phamvanhanh93-dot/phamhanh-bds, bấm **Watch → All Activity**.

Email sẽ có tiêu đề dạng: `⚠️ Lỗi website…`, `📰 Bài mới: …`, `📊 Báo cáo tuần…`.

## Bước 3. Google Analytics: lượt truy cập đến từ nguồn nào

1. Vào https://analytics.google.com bằng `phamvanhanh93@gmail.com` → **Bắt đầu đo lường**.
2. Tên tài khoản: `Phạm Hanh BĐS`. Tên thuộc tính: `Website Phạm Hanh`, múi giờ **Việt Nam**, tiền tệ **VND**.
3. Chọn nền tảng **Web**, URL: `phamvanhanh93-dot.github.io/phamhanh-bds`, tên luồng: `Website`.
4. Chép **Mã đo lường** dạng `G-XXXXXXXXXX` và gửi cho Claude (hoặc tự dán vào `js/site-config.js` ở dòng `GA_ID: ""`).

Xem nguồn truy cập: **Báo cáo → Thu nạp → Thu nạp lưu lượng truy cập**, cột *Nguồn / phương tiện của phiên* (facebook, google, tiktok, zalo, trực tiếp…).
Hành động khách làm trên web cũng được ghi lại: `mo_chatbot`, `tinh_khoan_vay`, `tinh_dong_tien`, `sao_chep_phieu_tinh`, `sao_chep_lien_he`.

### Báo cáo traffic tự gửi về Gmail mỗi tuần
1. Vào https://lookerstudio.google.com → **Tạo → Báo cáo** → nguồn dữ liệu **Google Analytics** → chọn thuộc tính `Website Phạm Hanh`.
2. Thêm **Bảng**: chiều `Nguồn/phương tiện của phiên`, chỉ số `Phiên`, `Người dùng đang hoạt động`, `Sự kiện chính`. Thêm biểu đồ đường `Phiên` theo ngày.
3. Bấm **Chia sẻ → Lên lịch phân phối email**, người nhận `phamvanhanh93@gmail.com`, lặp lại **Hằng tuần, thứ Hai 8:00**.

## Bước 4. Chạy thử AI Agent viết bài

Trong ứng dụng Claude: thanh bên trái → **Scheduled** → **AI Agent viết bài web Phạm Hanh** → **Run now**.
Agent sẽ chọn chủ đề, tìm tin, viết bài, đăng lên mục Tin tức. Lịch tự động: **8h sáng thứ 3 và thứ 6**, máy tính phải bật và ứng dụng Claude đang mở (nếu tắt, bài sẽ chạy khi mở lại ứng dụng).
Quy tắc viết bài nằm trong `AGENT_VIET_BAI.md`, sửa file đó để đổi chủ đề, độ dài, giọng văn.

---

## Link gắn mã nguồn để biết khách đến từ đâu

Dùng đúng link sau khi đăng lên từng kênh, Google Analytics sẽ tách riêng từng nguồn:

| Kênh | Link |
|---|---|
| Facebook | `https://phamvanhanh93-dot.github.io/phamhanh-bds/?utm_source=facebook&utm_medium=social` |
| TikTok | `https://phamvanhanh93-dot.github.io/phamhanh-bds/?utm_source=tiktok&utm_medium=social` |
| YouTube | `https://phamvanhanh93-dot.github.io/phamhanh-bds/?utm_source=youtube&utm_medium=social` |
| Zalo | `https://phamvanhanh93-dot.github.io/phamhanh-bds/?utm_source=zalo&utm_medium=chat` |
| Gửi khách 1:1 | `https://phamvanhanh93-dot.github.io/phamhanh-bds/?utm_source=gioi-thieu&utm_medium=referral` |

## Lưu ý
- Repo này **công khai**: ai cũng xem được mã nguồn, ảnh, số điện thoại và Gmail trên trang. Không đưa tài liệu nội bộ vào đây.
- Phần trợ lý AI trả lời tự do của chatbot chỉ chạy trên claude.ai. Trên website công khai, chatbot dùng các công cụ tính và câu trả lời soạn sẵn.
