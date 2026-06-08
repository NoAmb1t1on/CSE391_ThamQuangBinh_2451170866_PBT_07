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
---
## Phần C:
### Câu C1:
- Các lỗi được tìm thấy:
  1. Lỗi logic ở câu lệnh if (giaSauGiam = 0): Phép gán = khiến điều kiện luôn trả về 0 (falsy), khối lệnh bên trong không bao giờ chạy và gán lại giá trị giaSauGiam về 0. Sửa thành toán tử so sánh ===.
  2. Lỗi thiếu dấu ngoặc nhọn đóng } cho hàm: Hàm tinhGiaGiamGia không có dấu } đóng lại trước khi viết code test.
  3. Lỗi kiểu dữ liệu truyền vào ("100000"): Truyền một string thay vì số. Dù JS tự ép kiểu nhưng không an toàn, nên truyền số 100000.
  4. Lỗi thiếu dấu chấm phẩy kết thúc câu lệnh: Thiếu dấu ; ở các dòng return, console.log.
  5. Lỗi logic biến i trong vòng lặp for sử dụng var (Lỗi ẩn): var có phạm vi function-scope. Hàm setTimeout bất đồng bộ chạy sau 1000ms, khi đó vòng lặp đã chạy xong và i đã tăng lên 5. Kết quả sẽ in ra 5 lần "Item 5". Sửa thành let để tạo block-scope cho từng vòng lặp.
  6. Lỗi trùng lặp logic kiểm tra phần trăm giảm giá: Nếu phanTramGiam > 100 thì hàm trả về chuỗi thông báo lỗi, nhưng biến gia2 vẫn cộng chuỗi trực tiếp ra "Giá: Phần trăm giảm không hợp lệ". Nên kiểm tra kiểu dữ liệu trả về trước khi in.
- Code sau khi sửa:

```js
function tinhGiaGiamGia(giaBan, phanTramGiam) {
    if (phanTramGiam < 0 || phanTramGiam > 100) {
        return "Phần trăm giảm không hợp lệ";
    }
    
    let giamGia = giaBan * phanTramGiam / 100;
    let giaSauGiam = giaBan - giamGia;
    
    if (giaSauGiam === 0) {
        console.log("Sản phẩm miễn phí!");
    }
    
    return giaSauGiam;
}

// Test
const gia = tinhGiaGiamGia(100000, 20);
console.log("Giá sau giảm: " + gia + "đ");

const gia2 = tinhGiaGiamGia(50000, 110);
console.log("Giá: " + gia2);

// Sửa var thành let để sửa lỗi ẩn của setTimeout
for (let i = 0; i < 5; i++) {
    setTimeout(function() {
        console.log("Item " + i);
    }, 1000);
}
```

### Câu C2:
```js
function inHoaDon(danhSachMon, coTip = true, laThuBa = false) {
    let tongBanDau = 0;
    let chiTietMon = "";

    danhSachMon.forEach((mon, index) => {
        let thanhTien = mon.gia * mon.soLuong;
        tongBanDau += thanhTien;
        chiTietMon += `║ ${index + 1}. ${mon.ten.padEnd(12)} x${mon.soLuong}    @${mon.gia / 1000}k  = ${thanhTien / 1000}k`.padEnd(38) + "║\n";
    });

    let phanTramGiam = 0;
    if (tongBanDau > 1000000) phanTramGiam = 15;
    else if (tongBanDau > 500000) phanTramGiam = 10;

    if (laThuBa) phanTramGiam += 5;

    let giaTriGiam = tongBanDau * phanTramGiam / 100;
    let sauGiam = tongBanDau - giaTriGiam;
    
    let vat = sauGiam * 0.08;
    let tip = coTip ? sauGiam * 0.05 : 0;
    let thanhToan = sauGiam + vat + tip;

    const format = (num) => num.toLocaleString('vi-VN') + "đ";

    console.log("╔══════════════════════════════════════╗");
    console.log("║        HÓA ĐƠN NHÀ HÀNG              ║");
    console.log("╠══════════════════════════════════════╣");
    process.stdout.write(chiTietMon);
    console.log("╠══════════════════════════════════════╣");
    console.log(`║ Tổng cộng:${format(tongBanDau).padStart(26)} ║`);
    console.log(`║ Giảm giá (${phanTramGiam}%):${format(giaTriGiam).padStart(21)} ║`);
    console.log(`║ VAT (8%):${format(vat).padStart(27)} ║`);
    console.log(`║ Tip (5%):${format(tip).padStart(27)} ║`);
    console.log("╠══════════════════════════════════════╣");
    console.log(`║ THANH TOÁN:${format(thanhToan).padStart(25)} ║`);
    console.log("╚══════════════════════════════════════╝");
}

// Chạy thử nghiệm
const dsMonAn = [
    { ten: "Phở bò", gia: 65000, soLuong: 2 },
    { ten: "Trà đá", gia: 5000, soLuong: 3 },
    { ten: "Bún chả", gia: 55000, soLuong: 1 }
];
inHoaDon(dsMonAn, true, false);
```
