/* Bộ câu hỏi: Chương 5 – Cấu trúc lặp. Sửa trực tiếp phần văn bản bên dưới theo định dạng @ (xem trang Thêm câu hỏi > Định dạng). */
QB.set({"subject": "co1003", "id": "bank-ch5", "title": "Chương 5 – Cấu trúc lặp", "short": "Ngân hàng", "kind": "bank", "ch": 5, "source": "Ngân hàng câu hỏi CO1003", raw: String.raw`
@C076 | 3.3 | A | \`k = 0\` là phép gán, giá trị của biểu thức là 0 (sai) nên thân vòng lặp không chạy lần nào, \`c\` vẫn là 0.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     int k = 5, c = 0;
>     while (k = 0)
>         c++;
>     printf("%d", c);
> }
A. \`0\`
B. \`1\`
C. \`5\`
D. Chương trình lặp vô hạn.
@C080 | 3.3 | A | Không có \`{ }\` nên thân vòng \`for\` chỉ là lệnh \`if\`. \`n++\` nằm sau cả hai vòng for, chỉ chạy 1 lần. m = 1 vì (i, j) = (0, 0) thỏa \`j >= i\`.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     int i, j, m = 0, n = 0;
>     for (i = 0; i < 2; i++)
>         for (j = 0; j < 2; j++)
>             if (j >= i) m = 1; n++;
>     printf("%d %d", m, n);
> }
A. \`1 1\`
B. \`1 4\`
C. \`1 3\`
D. \`1 2\`
@C081 | 3.3 | B | a = 1: b = 1 → 4 (continue). a = 2: b = 4 → 7. a = 3: b = 7 → 10. a = 4: \`b >= 10\` nên break, in a = 4. Phần \`a++\` không chạy khi break.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     int a, b;
>     for (a = 1, b = 1; a <= 100; a++) {
>         if (b >= 10) break;
>         if (b % 3 == 1) { b += 3; continue; }
>     }
>     printf("%d", a);
> }
A. \`3\`
B. \`4\`
C. \`10\`
D. \`101\`
@C082 | 3.3 | C | Vòng \`for\` luôn có đúng 2 dấu \`;\` trong ngoặc (ba phần có thể để trống). \`for ( );\` thiếu hai dấu \`;\` nên sai cú pháp.
Q: Câu lệnh nào sau đây sai cú pháp (không biên dịch được)?
A. \`for (;;);\`
B. \`for (int i = 0; ; i++);\`
C. \`for ( );\`
D. \`while (1);\`
@C084 | 3.3 | A | \`do ... while\` chạy thân trước rồi mới kiểm tra: s = 5, i = 2; sau đó \`2 > 4\` sai nên dừng. In 5.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     int i = 1, s = 0;
>     do {
>         s += 5;
>         i++;
>     } while (i > 4);
>     printf("%d", s);
> }
A. \`5\`
B. \`0\`
C. \`10\`
D. \`15\`
@C086 | 3.2 | C | \`break\` chỉ thoát vòng trong cùng: mỗi i có j = 1 (c++) rồi j = 2 thì thoát, còn vòng ngoài vẫn chạy đủ 3 lần. c = 3.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     int i, j, c = 0;
>     for (i = 1; i <= 3; i++)
>         for (j = 1; j <= 3; j++) {
>             if (j == 2) break;
>             c++;
>         }
>     printf("%d", c);
> }
A. \`1\`
B. \`9\`
C. \`3\`
D. \`6\`
@C088 | 3.3 | A | Biến khai báo trong phần khởi tạo của \`for\` là biến cục bộ, chỉ dùng được trong vòng \`for\`. Dùng \`i\` ở lệnh \`printf\` bên ngoài gây lỗi biên dịch.
Q: Hậu quả khi biên dịch đoạn chương trình sau (C99 trở lên) là gì?
> void main() {
>     for (int i = 0; i < 3; i++)
>         printf("%d", i);
>     printf("%d", i);
> }
A. Lỗi biên dịch vì \`i\` chỉ dùng được trong vòng \`for\`.
B. In ra \`0123\`.
C. In ra \`012\`.
D. In ra \`0120\`.
@C089 | 3.3 | B | Dấu \`;\` ngay sau \`for (...)\` là thân rỗng, vòng lặp chạy 3 lần không làm gì. \`s += 5\` nằm ngoài vòng lặp, chạy đúng 1 lần: s = 5.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     int i, s = 0;
>     for (i = 0; i < 3; i++);
>         s += 5;
>     printf("%d", s);
> }
A. \`15\`
B. \`5\`
C. \`0\`
D. \`3\`
@C091 | 3.4 | D | Tích phải khởi tạo bằng 1. Với \`gt = 0\` thì \`0 * i\` luôn bằng 0, kết quả là 0 thay vì 120.
Q: Chương trình sau định tính 5!. Kết quả xuất ra thực tế là gì?
> void main() {
>     int n = 5, gt = 0;
>     for (int i = 1; i <= n; i++)
>         gt *= i;
>     printf("%d", gt);
> }
A. \`120\`
B. \`15\`
C. \`24\`
D. \`0\`
@C093 | 3.1 | B | \`do ... while\` thực hiện thân trước rồi mới kiểm tra điều kiện nên thân chạy ít nhất một lần. \`while\` kiểm tra trước nên có thể chạy 0 lần.
Q: Phát biểu nào sau đây nêu đúng khác biệt chính giữa \`while\` và \`do ... while\`?
A. \`while\` luôn chạy nhanh hơn nên phải dùng cho mọi bài toán lặp.
B. \`do ... while\` chạy thân vòng lặp trước rồi mới kiểm tra điều kiện, nên thân chạy ít nhất một lần.
C. \`do ... while\` chỉ dùng được khi đã biết trước số lần lặp.
D. Cả hai đều kiểm tra điều kiện trước, chỉ khác nhau vị trí dấu \`;\`.
@C094 | 3.3 | C | \`continue\` bỏ qua phần còn lại của lần lặp hiện tại rồi chuyển sang lần lặp tiếp theo.
Q: Phát biểu nào sau đây mô tả đúng lệnh \`continue\` trong vòng lặp?
A. Thoát khỏi vòng lặp chứa nó và nhảy đến lệnh đầu tiên ngay sau vòng lặp đó.
B. Thoát khỏi toàn bộ các vòng lặp lồng nhau và quay về hàm \`main\`.
C. Bỏ qua phần còn lại của lần lặp hiện tại rồi xét tiếp lần lặp kế.
D. Kết thúc chương trình ngay lập tức.
@C095 | 3.1 | D | \`while (1)\` là điều kiện luôn đúng (khác 0), hợp lệ trong C. Vòng lặp này thường có \`break\` trong thân để thoát khi một điều kiện xảy ra.
Q: Phát biểu nào sau đây về \`while (1) { ... }\` là đúng?
A. Luôn gây lỗi biên dịch vì điều kiện không phải phép so sánh.
B. Chỉ chạy đúng một lần rồi tự thoát.
C. Bắt buộc phải đi kèm \`do ... while\` mới chạy được.
D. Thường dùng cùng \`break\` trong thân để thoát khi một điều kiện xảy ra.
`});
