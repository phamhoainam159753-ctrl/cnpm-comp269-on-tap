# Tổng hợp Bài tập Thực hành trên CST (`[26-27-1] COMP269`)

> File này tổng hợp trạng thái toàn bộ 9 bài tập trên CST (`cst.hnue.edu.vn/course/view.php?id=8207`) và soạn sẵn **bài làm hoàn chỉnh** cho **2 bài chưa nộp** để bạn tự rà soát và tự bấm nộp nếu cô còn mở gia hạn.

---

## 1. Bảng tổng hợp trạng thái các bài tập CST

| Bài | ID | Tên bài tập | Trạng thái trên CST |
| :--- | :---: | :--- | :--- |
| Bài 2 | `180906` | Bài tập tại lớp (14/9): Tìm hiểu về các mô hình phát triển phần mềm | ✅ Đã nộp (`Nhóm 11.2.pdf`, trước hạn) |
| Bài 3 | `180914` | Bài tập 1: Thu thập yêu cầu (Website quản lý CLB - ĐH ABC) | ✅ Hoàn thành |
| Bài 3 | `180915` | Bài tập 2: Đặc tả minh họa 1 yêu cầu (Website quản lý CLB) | ✅ Hoàn thành |
| Bài 4 | `180917` | Bài tập 1: Biểu đồ phân rã chức năng cho hệ thống quản lý CLB | ✅ Hoàn thành |
| Bài 4 | `180918` | Bài tập 2: Biểu đồ luồng dữ liệu (Ngữ cảnh, DFD mức 1, mức 2) | ✅ Hoàn thành |
| Bài 5 | `180925` | Bài tập: Tìm hiểu về kiến trúc hệ thống | ✅ Hoàn thành |
| Bài 5 | `184182` | Xây dựng sitemap và các màn hình chi tiết của một chức năng phần mềm | ✅ Đã nộp (`1796010909184.png` + `Master Schedule — Quản lý Lịch trình Cá nhân.html`) |
| **Bài 7** | **`180935`** | **Nộp bài tập thiết kế test case và test data sử dụng EP và BVA** | ❌ **Chưa nộp** *(hạn 21/12/2026 12:00 AM — quá hạn 9 ngày 23 giờ)* |
| **Bài 8** | **`184492`** | **Bài tập tại lớp: Vẽ sơ đồ tư duy về các loại bảo trì và các nhân tố bảo trì** | ❌ **Chưa nộp** *(hạn 21/12/2026 11:00 AM — quá hạn 9 ngày 13 giờ)* |

---

## 2. Bài làm chuẩn — Bài 7 (`id=180935`): Thiết kế test case & test data (EP và BVA)

- **Đề bài:** Xác định các test case và test data sử dụng hai kỹ thuật phân vùng tương đương (EP) và phân tích giá trị biên (BVA) cho hai trường `Username` (`8–64` ký tự, không chứa khoảng trắng) và `Password` (ít nhất `8` ký tự, có chữ viết hoa, chữ viết thường, ít nhất `1` ký tự số, ít nhất `1` ký tự đặc biệt).
- **Lời giải đầy đủ (Condition Template + bảng Test Case `U1–U9` và `P1–P8`):** xem trực tiếp tại [on-tap-thuc-hanh-kiem-thu.md](file:///e:/Antigravity%20storage/CNPM/on-tap-thuc-hanh-kiem-thu.md) mục 4 — bạn có thể copy nguyên bảng sang Word/PDF để nộp hoặc dùng làm tài liệu ôn thi.

---

## 3. Dàn ý & Sơ đồ tư duy — Bài 8 (`id=184492`): Các loại bảo trì và các nhân tố bảo trì

- **Đề bài:** Vẽ sơ đồ tư duy về **các loại bảo trì phần mềm** và **các nhân tố ảnh hưởng đến bảo trì**.

Bạn có thể vẽ lại nhanh trên Canva / XMind / giấy theo đúng nhánh dưới đây:

```mermaid
mindmap
  root((Bảo trì Phần mềm))
    Các loại bảo trì
      Bảo trì sửa lỗi (Corrective)
        Phát hiện và sửa lỗi/bug sau khi bàn giao
        Ví dụ: sửa lỗi tính sai điểm, crash khi lưu
      Bảo trì thích nghi (Adaptive)
        Điều chỉnh để chạy trên môi trường mới
        Ví dụ: nâng cấp OS, trình duyệt, CSDL, luật mới
      Bảo trì hoàn thiện (Perfective)
        Thêm tính năng mới, cải tiến hiệu năng/UX
        Chiếm tỷ lệ chi phí lớn nhất trong bảo trì
      Bảo trì phòng ngừa (Preventive)
        Tái cấu trúc mã nguồn, tối ưu để giảm lỗi tương lai
        Ví dụ: refactor code, nâng cấp thư viện bảo mật
    Các nhân tố ảnh hưởng đến bảo trì
      Nhân tố kỹ thuật
        Cấu trúc và chất lượng mã nguồn (dễ đọc, mô-đun hóa)
        Ngôn ngữ lập trình và công cụ hỗ trợ
        Tính phụ thuộc môi trường / phần cứng
      Nhân tố tài liệu
        Tài liệu đặc tả yêu cầu và thiết kế đầy đủ
        Tài liệu mã nguồn (comment chuẩn) và hướng dẫn sử dụng
      Nhân tố con người & tổ chức
        Độ ổn định của nhân sự (lập trình viên gốc còn hay nghỉ)
        Trình độ, kinh nghiệm của đội bảo trì
        Quy trình quản lý thay đổi (Change Management)
      Nhân tố sản phẩm
        Tuổi đời và quy mô hệ thống
        Tần suất thay đổi yêu cầu nghiệp vụ
```

### Tóm tắt 4 loại bảo trì (để nhớ nhanh khi thi trắc nghiệm)
| Loại bảo trì | Mục tiêu chính | Từ khóa nhận diện đề thi |
| :--- | :--- | :--- |
| **Corrective** (Sửa lỗi) | Sửa lỗi phát sinh khi vận hành | *lỗi, bug, sai lệch, khắc phục sự cố* |
| **Adaptive** (Thích nghi) | Thay đổi môi trường vận hành | *HĐH mới, phần cứng mới, chuẩn/quy định mới, CSDL mới* |
| **Perfective** (Hoàn thiện) | Cải tiến & thêm chức năng | *tính năng mới, tăng tốc độ, cải thiện giao diện/hiệu năng* |
| **Preventive** (Phòng ngừa) | Cải thiện khả năng bảo trì lâu dài | *tái cấu trúc, refactor, ngăn lỗi tương lai, giảm nợ kỹ thuật* |

---

## 4. Tham chiếu nhanh các bài tập CST trước đó (đã hoàn thành)

- **`180906` (Bài 2):** Trình bày slide/infographic/sơ đồ tư duy 5 phút nêu rõ *ý tưởng, ưu điểm, nhược điểm, đặc điểm phần mềm phù hợp* của mô hình phát triển phần mềm được phân công.
- **`180914` (Bài 3 - BT1):** Dự án Website quản lý CLB — Phỏng vấn (2 câu mở, 3 câu đóng), bảng hỏi (10 câu, ≥10 bạn), giao diện mẫu (`OSSample.html`), tổng hợp ≥5 FR và ≥5 NFR.
- **`180915` (Bài 3 - BT2):** Đặc tả chi tiết 1 FR (`Quản lý và duyệt/từ chối đơn đăng ký`) và 1 NFR (`Tính khả dụng / UX`) — đã có sẵn file [Bài tập trên lớp.docx](file:///D:/Study/C%C3%B4ng%20ngh%E1%BB%87%20Ph%E1%BA%A7n%20m%E1%BB%81n/B%C3%A0i%20t%E1%BA%ADp%20tr%C3%AAn%20l%E1%BB%9Bp.docx).
- **`180917` & `180918` (Bài 4):** Biểu đồ phân rã chức năng (BFD), biểu đồ ngữ cảnh, DFD mức 1 và DFD mức 2 cho hệ thống quản lý CLB.
- **`180925` (Bài 5):** Làm slide báo cáo 5 phút về kiến trúc hệ thống (tập trung, client-server, phân tầng, call-and-return, data flow, MVC).
- **`184182` (Bài 5):** Sitemap và prototype các màn hình chi tiết của 1 chức năng phần mềm (đã nộp `Master Schedule`).
