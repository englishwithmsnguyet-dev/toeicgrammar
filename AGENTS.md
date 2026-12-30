# Quy tắc biên soạn — PHÒNG LUYỆN NGỮ PHÁP TOEIC (`toeic_grammar_web`)

Áp dụng cho **tất cả 14/14 chủ điểm** khi thêm, sửa, kiểm tra hoặc xáo trộn câu hỏi và giao diện.

## 1. Giải thích & nghĩa của cả 4 đáp án
- Mọi câu có danh sách phân tích 4 lựa chọn (`– (A) ... – (D) ...`) phải ghi rõ **từ loại + nghĩa tiếng Việt ngắn gọn** cho **cả 4 đáp án**, kể cả các phương án nhiễu (ví dụ: `– <strong>(A)</strong> <code>extensive</code> (adj: rộng lớn, bao quát)`).
- Giữ dấu `— chính xác.` duy nhất ở đúng đáp án `q.answer`.
- Trong phần giải thích văn xuôi, **ghi thẳng từ/cụm tiếng Anh** trong `<code>...</code>` thay vì tham chiếu cứng chữ cái `A/B/C/D` để tránh lệch khi đảo đáp án.
- Nếu đảo thứ tự đáp án, bắt buộc đồng bộ lại thứ tự + nhãn `(A)–(D)` của khối giải thích và chạy script assert kiểm tra `<code>${options[L]}</code>` khớp đúng từng dòng.

## 2. Phân bố đáp án tự nhiên
- Mỗi bộ `20` câu chia đều `5 A / 5 B / 5 C / 5 D`.
- Được phép tối đa `2` câu liền kề trùng chữ cái đáp án (`maxRun <= 2`), **không** để chuỗi 3+ câu trùng liên tiếp.
- **Tuyệt đối không xếp lặp theo chu kỳ** như `ABCDABCD`, `BCDA...`, `DCBADCB`, hoặc `ABABAB`.

## 3. Nguồn câu hỏi & kiểm tra trước khi push
- **Loại trừ tuyệt đối `ETS 2026` và `ETS 2027`** trong mọi chủ điểm.
- Chạy `node verify_data.js` (bắt buộc `ALL CHECKS PASSED: 2800 unique stems, 0 ETS 2026/2027`) và `node -c` cho mọi file `.js` đã sửa.
- Luôn tăng query string `?v=` trong `index.html` mỗi khi cập nhật file JS/CSS/data.

## 4. Giao diện & đồng bộ
- Giữ tone màu **pastel** nhẹ nhàng, font `Roboto Serif`, tiêu đề lớn viết IN HOA; không hiển thị mã nguồn đề (vd. `ETS 2019 · T01`) hay chữ `(Hỗn hợp)` cho học viên.
- Giữ nguyên khung đăng nhập (`TOEIC`, `TOEIC2026`, giáo viên `GV`), tách tiến độ + đồng bộ cloud qua `vstep_access_tracker.js` (`toeicgrammar`), modal sao lưu/phục hồi, **Trợ lý Jimmy** ở góc phải dưới và **Phiếu báo cáo kết quả** cho từng bộ 20 câu.
