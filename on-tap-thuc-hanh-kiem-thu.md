# Ôn tập Thực hành Kiểm thử Phần mềm (Thi cuối kỳ CNPM)

> **Cấu trúc thi cuối kỳ (trích từ CST `[26-27-1] COMP269`):**
> - **Trắc nghiệm:** 40 phút · 40 câu hỏi · **7 điểm**
> - **Tự luận:** 20 phút · **1 bài tập kiểm thử** · **3 điểm** · làm trên giấy thi
>
> Tài liệu bám sát đúng phương pháp, ký hiệu tag (`V`, `X`, `B`, `D`) và cách trình bày của cô **Nguyễn Thị Thanh Huyền** trong `Lecture09-Kiem_thu_phan_mem.pdf` cùng đề bài thực hành trên CST (`id=180935`).

---

## 1. Tóm tắt nhanh các kỹ thuật trọng tâm

| Kỹ thuật | Ý tưởng cốt lõi | Khi nào dùng / Lưu ý |
| :--- | :--- | :--- |
| **EP — Phân vùng tương đương** *(Equivalence Partitioning)* | Chia miền dữ liệu vào thành các nhóm mà phần mềm xử lý giống nhau; mỗi nhóm chọn **1 giá trị đại diện**. Có vùng **hợp lệ (V)** và **không hợp lệ (X)**. | Giảm số lượng test case nhưng vẫn bao phủ miền dữ liệu. Cần xét cả kiểu dữ liệu sai (số thập phân, chữ, rỗng/null, khoảng trắng...). |
| **BVA — Phân tích giá trị biên** *(Boundary Value Analysis)* | Lỗi hay xảy ra ngay tại biên (`<` nhầm thành `≤`). Chọn giá trị tại biên và sát biên. | **BVA 2 giá trị:** `b` và sát biên ngoài (vd `[1, 100]` → `0, 1, 100, 101`).<br>**BVA 3 giá trị ★ (chuẩn slide cô dùng):** `b - 1, b, b + 1` (vd `[1, 100]` → `0, 1, 2, 99, 100, 101`). |
| **Kết hợp EP + BVA** | EP chọn giá trị **bên trong/đặc trưng** của từng vùng; BVA chọn giá trị **tại biên & sát biên**. | **Luôn kết hợp cả hai** khi đề yêu cầu thiết kế test case hoàn chỉnh. Chỉ dùng BVA sẽ khó biết lỗi do xử lý biên hay do cả phân vùng. |

**Quy tắc vàng khi ghép Test Case (slide 39):**
1. **Test case hợp lệ (`V`, `B`):** Có thể gộp nhiều tag hợp lệ vào cùng 1 test case để tiết kiệm số lượng.
2. **Test case không hợp lệ (`X`, `D`):** **Mỗi test case chỉ kiểm tra 1 giá trị lỗi duy nhất** (các trường còn lại phải điền giá trị **hợp lệ**), để biết chắc lỗi do trường nào gây ra.
3. **Không bịa yêu cầu ngoài đặc tả:** Đề không cấm ký tự đặc biệt thì không được tự kết luận `user@123` là lỗi (slide 60).

---

## 2. Hướng dẫn 4 bước làm bài trên giấy thi (20 phút)

- **Bước 1 — Đọc kỹ đặc tả & gạch chân ràng buộc (~2 phút):**
  - Tách riêng từng **trường dữ liệu** (vd: `Username`, `Password`, `Loan Amount`...).
  - Gạch chân **mọi ràng buộc**: độ dài (`min–max`), khoảng giá trị, loại ký tự (hoa/thường/số/đặc biệt/khoảng trắng), định dạng (chữ số đầu ≠ 0), bắt buộc/không rỗng.
- **Bước 2 — Vẽ trục số (hoặc liệt kê) chia phân vùng & xác định biên (~4 phút):**
  - Xác định **phân vùng hợp lệ** và các **phân vùng không hợp lệ** (dưới min, trên max, sai định dạng, thiếu ký tự bắt buộc, chứa ký tự cấm, rỗng).
  - Với mỗi biên `b`, lấy **BVA 3 giá trị**: `b - 1`, `b`, `b + 1` (nếu là tiền/số thập phân 2 chữ số thì bước là `0.01`).
  - *Mẹo:* Nếu trường chỉ ghi *"ít nhất 8 ký tự"* (không có max), chỉ có biên dưới `8` → lấy `7, 8, 9`.
- **Bước 3 — Lập bảng Condition Template gắn Tag `V / X / B / D` (~5 phút):**
  - `V1, V2, ...`: Phân vùng **hợp lệ** (Valid partition)
  - `X1, X2, ...`: Phân vùng **không hợp lệ** (Invalid partition)
  - `B1, B2, ...`: Biên **hợp lệ** (Valid boundary)
  - `D1, D2, ...`: Biên **không hợp lệ** (Invalid boundary)
- **Bước 4 — Lập bảng Test Case & Test Data (~9 phút):**
  - Với mỗi trường, viết:
    - Các TC **hợp lệ** phủ hết `V` và `B` (có thể gộp).
    - Các TC **không hợp lệ**, **mỗi TC chỉ vi phạm 1 tag `X` hoặc `D`**.
  - Ghi rõ **giá trị dữ liệu cụ thể (Test Data)**, **Kết quả mong đợi**, và **Tag bao phủ**.
  - Cuối cùng rà lại: tất cả các tag `V, X, B, D` ở Bước 3 đã xuất hiện ít nhất 1 lần ở Bước 4 chưa?

---

## 3. Khuôn mẫu (Template) trình bày bài thi cuối kỳ

Chép đúng khung 2 bảng sau vào giấy thi:

### Bảng 1: Phân vùng tương đương & Giá trị biên (Condition Template)

| Điều kiện / Trường | Phân vùng hợp lệ | Tag | Phân vùng không hợp lệ | Tag | Biên hợp lệ | Tag | Biên không hợp lệ | Tag |
| :--- | :--- | :---: | :--- | :---: | :--- | :---: | :--- | :---: |
| `<Tên trường 1>` | `<miền hợp lệ>` | V1 | `<nhóm lỗi 1>`<br>`<nhóm lỗi 2>` | X1<br>X2 | `<min>; <min+1>`<br>`<max-1>; <max>` | B1, B2<br>B3, B4 | `<min-1>`<br>`<max+1>` | D1<br>D2 |
| `<Tên trường 2>` | ... | V2 | ... | X3... | ... | B5... | ... | D3... |

### Bảng 2: Thiết kế Test Case và Test Data

| TC | Dữ liệu vào (Test Data) | Kết quả mong đợi | Tag bao phủ |
| :---: | :--- | :--- | :--- |
| TC1 | `<Trường 1 = giá trị V1, Trường 2 = giá trị V2>` | Hợp lệ / Thành công | V1, V2 |
| TC2 | `<Trường 1 = biên B1, Trường 2 = giá trị V2>` | Hợp lệ / Thành công | B1 |
| ... | ... | ... | ... |
| TCk | `<Trường 1 = giá trị lỗi X1, Trường 2 = hợp lệ>` | Báo lỗi `<lý do cụ thể>` | X1 |
| TCk+1 | `<Trường 1 = biên lỗi D1, Trường 2 = hợp lệ>` | Báo lỗi `<lý do cụ thể>` | D1 |

*(Ghi chú nhanh: Dòng cuối chốt 1 câu: "Bộ test case gồm ... TC, bao phủ đầy đủ ... phân vùng và ... giá trị biên theo kỹ thuật EP và BVA 3 giá trị.")*

---

## 4. Lời giải chuẩn mẫu — Bài tập CST (`id=180935`): Username & Password

### Đề bài
Xác định các test case và test data sử dụng hai kỹ thuật **phân vùng tương đương (EP)** và **phân tích giá trị biên (BVA)** cho hai trường:
- **Username:** `8–64` ký tự, không chứa khoảng trắng.
- **Password:** Ít nhất `8` ký tự, trong đó phải có chữ viết hoa, chữ viết thường, ít nhất `1` ký tự số, ít nhất `1` ký tự đặc biệt.

> Lưu ý theo đúng đặc tả: `Username` **không** cấm chữ số hay ký tự đặc biệt, chỉ cấm độ dài ngoài `8–64` và **khoảng trắng**. `Password` **không** giới hạn độ dài tối đa nên chỉ có biên dưới `8` (BVA 3 giá trị: `7, 8, 9`).

### Bước 1: Bảng Condition Template (EP & BVA 3 giá trị)

| Điều kiện | Phân vùng hợp lệ | Tag | Phân vùng không hợp lệ | Tag | Biên hợp lệ | Tag | Biên không hợp lệ | Tag |
| :--- | :--- | :---: | :--- | :---: | :--- | :---: | :--- | :---: |
| **Username** | `8–64` ký tự, không chứa khoảng trắng | V1 | `< 8` ký tự (độ dài ngắn)<br>`> 64` ký tự (độ dài vượt mức)<br>Chứa khoảng trắng (vd dấu cách) | X1<br>X2<br>X3 | `8` ký tự<br>`9` ký tự<br>`63` ký tự<br>`64` ký tự | B1<br>B2<br>B3<br>B4 | `7` ký tự<br>`65` ký tự | D1<br>D2 |
| **Password** | `≥ 8` ký tự, có đủ: chữ hoa (`A–Z`), chữ thường (`a–z`), `≥ 1` số (`0–9`), `≥ 1` ký tự đặc biệt | V2 | `< 8` ký tự<br>Thiếu chữ hoa<br>Thiếu chữ thường<br>Thiếu chữ số<br>Thiếu ký tự đặc biệt | X4<br>X5<br>X6<br>X7<br>X8 | `8` ký tự<br>`9` ký tự | B5<br>B6 | `7` ký tự | D3 |

*(Ghi chú thêm nếu đề thi hỏi trường hợp rỗng: có thể thêm 1 dòng `Rỗng / để trống` cho Username & Password — sẽ được phủ bởi `X1` và `X4` vì độ dài 0 < 8.)*

### Bước 2: Bảng Test Case — Trường Username

*(Khi test `Username`, trường `Password` luôn giữ giá trị hợp lệ cố định là `Abcdef1!`.)*

| TC | Dữ liệu vào (`Username`) | Số ký tự | Kết quả mong đợi | Kỹ thuật | Tag bao phủ |
| :---: | :--- | :---: | :--- | :---: | :--- |
| U1 | `abcdefgh` | 8 | Hợp lệ | BVA / EP | V1, B1 |
| U2 | `abcdefghi` | 9 | Hợp lệ | BVA | V1, B2 |
| U3 | `user_chuan_2026` *(hoặc chuỗi đại diện bất kỳ 20–40 ký tự không dấu cách)* | 15 | Hợp lệ | EP | V1 |
| U4 | `'a' × 63` (63 chữ `a` liên tiếp) | 63 | Hợp lệ | BVA | V1, B3 |
| U5 | `'a' × 64` (64 chữ `a` liên tiếp) | 64 | Hợp lệ | BVA / EP | V1, B4 |
| U6 | `abcdefg` | 7 | Báo lỗi độ dài (phải từ 8–64 ký tự) | BVA / EP | X1, D1 |
| U7 | `'a' × 65` (65 chữ `a` liên tiếp) | 65 | Báo lỗi độ dài (phải từ 8–64 ký tự) | BVA / EP | X2, D2 |
| U8 | `abcd efgh` *(chứa khoảng trắng giữa)* | 9 | Báo lỗi không được chứa khoảng trắng | EP | X3 |
| U9 | `""` *(để trống — edge case khuyến nghị)* | 0 | Báo lỗi để trống / không đủ 8 ký tự | EP | X1 |

### Bước 3: Bảng Test Case — Trường Password

*(Khi test `Password`, trường `Username` luôn giữ giá trị hợp lệ cố định là `user_chuan_2026`. Bám sát slide 44 của cô.)*

| TC | Dữ liệu vào (`Password`) | Đặc điểm dữ liệu | Kết quả mong đợi | Kỹ thuật | Tag bao phủ |
| :---: | :--- | :--- | :--- | :---: | :--- |
| P1 | `Abc1!xy` | 7 ký tự, đủ 4 loại | Báo lỗi độ dài (ít nhất 8 ký tự) | BVA / EP | X4, D3 |
| P2 | `Abcdef1!` | 8 ký tự, đủ 4 loại | Hợp lệ | BVA / EP | V2, B5 |
| P3 | `Abcdef12!` | 9 ký tự, đủ 4 loại | Hợp lệ | BVA | V2, B6 |
| P4 | `abcdef1!` | 8 ký tự, thiếu chữ hoa | Báo lỗi thiếu chữ viết hoa | EP | X5 |
| P5 | `ABCDEF1!` | 8 ký tự, thiếu chữ thường | Báo lỗi thiếu chữ viết thường | EP | X6 |
| P6 | `Abcdefg!` | 8 ký tự, thiếu chữ số | Báo lỗi thiếu chữ số | EP | X7 |
| P7 | `Abcdefg1` | 8 ký tự, thiếu ký tự đặc biệt | Báo lỗi thiếu ký tự đặc biệt | EP | X8 |
| P8 | `""` *(để trống — edge case khuyến nghị)* | 0 ký tự | Báo lỗi để trống / không đủ 8 ký tự | EP | X4 |

---

## 5. Tham khảo nhanh 2 ví dụ chuẩn khác trong Slide (phòng thi hay ra biến thể)

### Ví dụ A — Lãi suất ngân hàng (số thực 2 chữ số thập phân, slide 33)
- `0 – 100$`: lãi 3% · `trên 100$ đến dưới 1000$`: lãi 5% · `từ 1000$`: lãi 7%
- **EP:** `-0.44` (không hợp lệ) · `55.00` (3%) · `777.50` (5%) · `1200.00` (7%)
- **BVA (bước `0.01`):**
  - Biên `0.00`: `-0.01`, `0.00`, `0.01`
  - Biên `100.00 / 100.01`: `99.99`, `100.00`, `100.01`, `100.02`
  - Biên `999.99 / 1000.00`: `999.98`, `999.99`, `1000.00`, `1000.01`

### Ví dụ B — Form vay tiền (nhiều trường kết hợp, slide 34–39)
- `Customer Name`: `2–64` ký tự (`A–Z`, `a–z`, space, `-`, `'`) → Biên hợp lệ `2, 3, 63, 64`; biên lỗi `1, 65`; vùng lỗi thêm: ký tự không hợp lệ.
- `Account number`: `6` chữ số, chữ số đầu `≠ 0` → Biên hợp lệ `100000, 100001, 999998, 999999`; biên lỗi `99999` (5 số), `1000000` (7 số); vùng lỗi thêm: chữ số đầu = 0, không phải chữ số.
- `Loan amount`: `500–9000` → Biên hợp lệ `500, 501, 8999, 9000`; biên lỗi `499, 9001`; vùng lỗi thêm: `0`, không phải số, để trống (`null`).
