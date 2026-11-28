# AI Agent viết bài — quy trình chuẩn

Website: https://phamvanhanh93-dot.github.io/phamhanh-bds/
Thư mục: `D:\phamhanh-bds` (repo GitHub `phamvanhanh93-dot/phamhanh-bds`, nhánh `main`).
Tác giả: Phạm Hanh, chuyên viên tư vấn BĐS dự án Hà Nội. Hotline/Zalo 0382 946 793.

## 1. Chọn chủ đề

Đọc `tin-tuc/bai-viet.json` để biết bài đã đăng. Luân phiên chuyên mục theo bài gần nhất:
- **Hạ tầng** (nếu bài gần nhất là "Dự án"): đường vành đai 4, metro/đường sắt đô thị, cầu qua sông Hồng, các trục Nguyễn Trãi, Đại lộ Thăng Long, kết nối Hà Nội – Bắc Ninh… Luôn gắn với ít nhất một trong 4 dự án bên dưới (khoảng cách, thời gian di chuyển, tác động).
- **Dự án** (nếu bài gần nhất là "Hạ tầng"): xoay vòng 4 dự án, chọn dự án lâu nhất chưa có bài.

4 dự án đang bán (chỉ viết về các dự án này):
1. Vinhomes Olympic Hà Nội — Ngọc Hồi, Thanh Trì – Thường Tín
2. Vinhomes Đan Phượng (Wonder City) — Tân Hội, Liên Trung, Đan Phượng
3. Vinhomes King Park — bán đảo Hòa Long, TP. Bắc Ninh
4. Masteri Cao Xà Lá (Lumière Hanoi Seasons Garden) — 233–235 Nguyễn Trãi, Thanh Xuân

Không trùng chủ đề với bài đã có trong 60 ngày gần nhất.

## 2. Nghiên cứu

- Tìm tin mới (ưu tiên 30 ngày gần nhất) bằng WebSearch, đọc ít nhất 2 nguồn.
- Ưu tiên nguồn chính thống: cổng thông tin Hà Nội/Bắc Ninh, Bộ Xây dựng, báo lớn (VnExpress, Tuổi Trẻ, Thanh Niên, Dân trí, VietnamPlus, Báo Xây dựng, CafeF), trang chủ đầu tư (vinhomes.vn, masterisehomes.com).
- KHÔNG lấy thông tin từ website của các sale/đại lý khác, và KHÔNG chèn link tới các trang đó.
- Con số (vốn, km, năm hoàn thành, giá) phải có trong nguồn đã đọc. Không chắc thì không viết con số đó.

## 3. Viết bài

- Tiếng Việt, giọng tư vấn gần gũi, xưng "mình", gọi người đọc "anh/chị". 700–1.100 từ.
- Viết bằng lời của mình, không chép nguyên câu từ nguồn (mỗi bài trích dẫn trực tiếp tối đa 1 câu ngắn, có ghi nguồn).
- Cấu trúc: sapo 1–2 câu → 3–5 mục `<h2>` → mục "Góc nhìn đầu tư / Ai nên quan tâm" → kết.
- Có ít nhất một bảng hoặc danh sách số liệu nếu có dữ liệu thật.
- Không cam kết lợi nhuận, không hứa tăng giá, không nói "chắc chắn". Giá ghi là "tham khảo".
- Tiêu đề ≤ 70 ký tự, có tên khu vực/dự án. Tóm tắt (sapo) ≤ 160 ký tự.

## 4. Xuất bản

1. `slug`: không dấu, chữ thường, nối bằng `-`, ≤ 60 ký tự, kèm năm-tháng, ví dụ `vanh-dai-4-va-vinhomes-olympic-2026-12`.
2. Chép `tin-tuc/_mau-bai-viet.html` thành `tin-tuc/<slug>.html`, thay:
   - `{{TIEU_DE}}`, `{{TOM_TAT}}` (escape `&`, `<`, `>`, `"`)
   - `{{CHUYEN_MUC}}`: `Hạ tầng` hoặc `Dự án`
   - `{{NGAY_HIEN_THI}}`: dạng `02/12/2026`
   - `{{PHUT_DOC}}`: số từ / 220, làm tròn lên
   - `{{NOI_DUNG}}`: HTML thân bài (`<h2>`, `<p>`, `<ul>`, bảng đặt trong `<div class="tbl"><table>…</table></div>`)
   - `{{NGUON}}`: tên báo + link bài gốc, cách nhau bằng ` · `
3. Thêm vào đầu mảng `tin-tuc/bai-viet.json`:
   `{"slug": "...", "tieu_de": "...", "tom_tat": "...", "chuyen_muc": "Hạ tầng|Dự án", "du_an": ["olympic|danphuong|kingpark|caoxala"], "ngay": "YYYY-MM-DD"}`
   JSON phải hợp lệ (kiểm tra lại trước khi commit).
4. Thêm `<url><loc>https://phamvanhanh93-dot.github.io/phamhanh-bds/tin-tuc/<slug>.html</loc><lastmod>YYYY-MM-DD</lastmod></url>` vào `sitemap.xml`.
5. `git add -A && git commit -m "Bài mới: <tiêu đề>" && git push`.
   GitHub Actions sẽ tự kiểm tra lỗi và gửi email thông báo bài mới.

## 5. Tự kiểm tra trước khi push

- Không còn `{{` trong file bài.
- Mọi link trong bài mở bằng `https://` và trỏ tới nguồn chính thống.
- `bai-viet.json` đọc được bằng JSON parser.
- Không có thông tin cá nhân của ai ngoài Phạm Hanh.
