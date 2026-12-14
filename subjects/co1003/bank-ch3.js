/* Bộ câu hỏi: Chương 3 – Tổ chức dữ liệu. Sửa trực tiếp phần văn bản bên dưới theo định dạng @ (xem trang Thêm câu hỏi > Định dạng). */
QB.set({"subject": "co1003", "id": "bank-ch3", "title": "Chương 3 – Tổ chức dữ liệu", "short": "Ngân hàng", "kind": "bank", "ch": 3, "source": "Ngân hàng câu hỏi CO1003", raw: String.raw`
@C021 | 2.1 | A | \`010\` là bát phân = 8, \`0x10\` là thập lục = 16, tổng 24.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     printf("%d", 010 + 0x10);
> }
A. \`24\`
B. \`26\`
C. \`20\`
D. \`18\`
@C022 | 2.1 | C | \`sun\` = 1 nên \`mon\` = 2, \`tue\` = 3; \`wed\` gán 7 nên \`thu\` = 8, \`fri\` = 9.
Q: Kết quả xuất ra của chương trình sau là gì?
> enum Days { sun = 1, mon, tue, wed = 7, thu, fri };
> void main() {
>     printf("%d %d", tue, fri);
> }
A. \`2 9\`
B. \`3 6\`
C. \`3 9\`
D. \`3 8\`
@C023 | 2.4 | B | \`d = k++\` lấy 5 rồi k = 6; \`++k\` làm k = 7 rồi e = 7. Kết quả d = 5, e = 7, k = 7.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     int k = 5, d, e;
>     d = k++;
>     e = ++k;
>     printf("%d %d %d", d, e, k);
> }
A. \`6 7 7\`
B. \`5 7 7\`
C. \`5 6 7\`
D. \`5 7 6\`
@C025 | 2.4 | C | 12 = 1100, 10 = 1010 (hệ 2). So từng cặp bit: AND (\`&\`) ra 1 khi cả hai bit là 1 → 1000 = 8; OR (\`|\`) ra 1 khi có ít nhất một bit 1 → 1110 = 14; XOR (\`^\`) ra 1 khi hai bit khác nhau → 0110 = 6.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     char a = 12, b = 10;
>     printf("%d %d %d", a & b, a | b, a ^ b);
> }
A. \`8 22 2\`
B. \`14 8 6\`
C. \`8 14 6\`
D. \`1 1 6\`
@C027 | 2.4 | D | \`a > b\` sai nên xét nhánh sau: \`b - a\` = 2 > 1 đúng, trả về 10.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     int a = 7, b = 9;
>     printf("%d", a > b ? a - b : b - a > 1 ? 10 : 20);
> }
A. \`-2\`
B. \`2\`
C. \`20\`
D. \`10\`
@C028 | 2.4 | B | \`!y\` = 0; \`x || y\` = 1 (trả về true, không phải giá trị toán hạng); \`x && y\` = 0.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     int x = 0, y = 5;
>     printf("%d %d %d", !y, x || y, x && y);
> }
A. \`1 1 0\`
B. \`0 1 0\`
C. \`0 5 0\`
D. \`0 1 5\`
@C029 | 2.4 | A | a = b = 3; rồi \`b = 4\` trả về 4 nên c = 3 + 4 = 7. Kết quả a = 3, b = 4, c = 7.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     int a, b, c;
>     a = b = 3;
>     c = a + (b = 4);
>     printf("%d %d %d", a, b, c);
> }
A. \`3 4 7\`
B. \`4 4 8\`
C. \`3 3 6\`
D. \`3 4 6\`
@C030 | 2.1 | C | \`(int) x\` cắt thành 7; \`a / 2\` là chia nguyên = 3, gán vào y được 3.0.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     double x = 7.9, y;
>     int a = (int) x;
>     y = a / 2;
>     printf("%d %.1f", a, y);
> }
A. \`7 3.5\`
B. \`8 3.5\`
C. \`7 3.0\`
D. \`8 4.0\`
@C031 | 2.4 | B | \`~\` đảo tất cả các bit; với số có dấu, \`~x\` luôn bằng \`-x - 1\` nên \`~9\` = -10. Gán -10 vào \`unsigned char\` (chỉ chứa 0–255) thì quay vòng thành 256 - 10 = 246.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     char a = 9;
>     unsigned char c;
>     c = ~a;
>     printf("%d %d", ~a, c);
> }
A. \`-9 247\`
B. \`-10 246\`
C. \`-10 10\`
D. \`246 -10\`
@C032 | 2.4 | D | Hằng \`3.14\` mặc định là \`double\` (số thực chính xác hơn), còn \`a\` là \`float\` nên lưu 3.14 kém chính xác hơn: hai giá trị lệch nhau, so sánh ra 0. \`3.14f\` cũng là \`float\` nên bằng \`a\`, ra 1.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     float a = 3.14;
>     printf("%d %d", a == 3.14, a == 3.14f);
> }
A. \`1 1\`
B. \`0 0\`
C. \`1 0\`
D. \`0 1\`
@C033 | 2.2 | B | Tên bắt đầu bằng chữ cái hoặc \`_\`, không chứa ký hiệu khác, không trùng từ khóa.
Q: Khai báo biến nào sau đây hợp lệ?
A. \`int 2nd_score;\`
B. \`int _total2;\`
C. \`int total-score;\`
D. \`int while;\`
@C034 | 2.2 | A | Khai báo hằng có kiểu: \`const <kiểu> <tên> = <giá trị>;\`, nên điền \`const\`.
Q: Điền vào chỗ trống để khai báo hằng nguyên \`MAX\` có giá trị 15.
> ____ int MAX = 15;
A. \`const\`
B. \`#define\`
C. \`int\`
D. \`enum\`
@C035 | 2.1 | D | Hậu tố \`u\` là unsigned (không dấu), \`l\` là long, nên \`30ul\` là số nguyên không dấu kiểu long.
Q: Giá trị cố định \`30ul\` thuộc loại nào?
A. Số thực chấm động kiểu \`long double\`.
B. Số nguyên có dấu kiểu \`long\`, hậu tố \`u\` bị bỏ qua.
C. Số nguyên hệ thập lục phân kiểu \`unsigned\`.
D. Số nguyên không dấu kiểu \`long\`.
@C036 | 2.1 | C | \`float\` chiếm 4 byte, \`double\` chiếm 8 byte (gấp đôi, nên chính xác hơn).
Q: Theo bảng kiểu dữ liệu trong bài, phát biểu nào về kích thước kiểu là đúng?
A. \`int\` luôn chiếm 4 byte trên mọi hệ thống.
B. \`short\` và \`char\` cùng chiếm 1 byte.
C. \`float\` chiếm 4 byte còn \`double\` chiếm 8 byte.
D. \`long double\` chiếm đúng 8 byte như \`double\`.
@C037 | 2.1 | B | Các hằng của \`enum\` thực chất là số nguyên, mặc định bắt đầu từ 0 và tăng 1, có thể gán giá trị khác.
Q: Phát biểu nào sau đây về \`enum\` là đúng?
A. Các hằng trong \`enum\` được lưu dưới dạng chuỗi ký tự trùng với tên của chúng.
B. Các hằng trong \`enum\` là số nguyên, mặc định hằng đầu tiên là 0 và hằng kế tiếp tăng thêm 1.
C. Biến kiểu \`enum\` bắt buộc phải khai báo kèm từ khóa \`const\` mới dùng được.
D. Hằng đầu tiên của \`enum\` luôn có giá trị 1 và không thể gán giá trị khác.
@C038 | 2.1 | D | Trong \`int rand(void);\`, \`void\` ở trong ngoặc nghĩa là hàm không có tham số.
Q: Trong khai báo \`int rand(void);\`, từ khóa \`void\` có ý nghĩa gì?
A. Hàm không trả về giá trị nào.
B. Hàm trả về con trỏ tới vùng nhớ bất kỳ.
C. Hàm trả về giá trị rỗng sau mỗi lần gọi.
D. Hàm không có tham số.
@C039 | 2.1 | A | Chuyển kiểu ngầm giữ nguyên giá trị khi kiểu đích chứa được mọi giá trị của kiểu nguồn. \`int\` có nhiều bit hơn \`short\` nên chứa vừa mọi giá trị \`short\`.
Q: Phép gán nào sau đây (kiểu nguồn vào kiểu đích) chuyển đổi ngầm mà vẫn giữ nguyên giá trị nguồn?
A. \`short\` vào \`int\`
B. \`double\` vào \`int\`
C. \`int\` vào \`char\`
D. \`float\` vào \`short\`
@C040 | 2.4 | C | \`%\` yêu cầu cả hai toán hạng là số nguyên, nên \`7.5 % 2\` gây lỗi biên dịch.
Q: Biểu thức nào sau đây gây lỗi biên dịch vì sai kiểu toán hạng?
A. \`7 / 2.0\`
B. \`7 % 2\`
C. \`7.5 % 2\`
D. \`7.5 / 2\`
`});
