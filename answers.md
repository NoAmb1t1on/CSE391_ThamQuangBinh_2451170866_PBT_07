# PBT_07:
---
## Phần A:
### Câu A1(tuan_4_javascript_basics - 03_data_types_variables):
- Dự đoán:
  - undefined (do cơ chế hoisting của var).
  - ReferenceError (do let không được khởi tạo cho đến khi chạy đến dòng khai báo - TDZ).
  - TypeError (không thể gán lại giá trị cho const).
  - `[1, 2, 3, 4]` (const object/array cho phép thay đổi nội dung bên trong).
  - "Trong block: 2", "Ngoài block: 1" (phạm vi block-scope).
- Giải thích kết quả bất ngờ:
  - var hoisting đưa khai báo lên đầu scope nhưng không gán giá trị (vẫn là undefined).
  - let cũng hoisting nhưng nằm trong TDZ (Temporal Dead Zone), truy cập trước khi khai báo gây lỗi.
### Câu A2(tuan_4_javascript_basics - 03_data_types_variables):
- Dự đoán:
  - null: "object", undefined: "undefined", NaN: "number".
  - "5" + 3 = "53", "5" - 3 = 2, "5" * "3" = 15.
  - true + true = 2, [] + [] = "", [] + {} = "[object Object]", {} + [] = "[object Object]".
- Giải thích:
  - "5" + 3: Dấu + ưu tiên nối chuỗi nếu một trong hai là string.
  - "5" - 3: Dấu - buộc thực hiện phép tính số học, nên string "5" bị ép kiểu (coercion) thành số 5.
### Câu A3(tuan_4_javascript_basics - 03_data_types_variables):
- Dự đoán:
  - 5 == "5": true, 5 === "5": false.
  - null == undefined: true, null === undefined: false.
  - NaN == NaN: false (đây là quy tắc riêng).
  - 0 == false: true, 0 === false: false.
  - "" == false: true.
- Quy tắc: Nên dùng === (strict equality) để tránh lỗi ép kiểu tự động không mong muốn, giúp code tường minh và an toàn hơn.
### Câu A4(tuan_4_javascript_basics - 03_data_types_variables):
- Giá trị Falsy: false, 0, -0, 0n, "" (chuỗi rỗng), null, undefined, NaN.
- Dự đoán:
  - "0" (A), [], (C), {} (D), -1 (G), " " (H) đều In.
  - "" (B), null (E), 0 (F) Không in.
### Câu A5(tuan_4_javascript_basics - 03_data_types_variables):
- const greeting = \Xin chào ${name}! Bạn ${age} tuổi.`;`
- const url = \https://api.example.com/users/${userId}/orders?page=${page}`;`
- const html = \
