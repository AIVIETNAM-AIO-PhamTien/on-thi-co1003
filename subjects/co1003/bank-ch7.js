/* Bộ câu hỏi: Chương 7 – Array, String, Struct. Sửa trực tiếp phần văn bản bên dưới theo định dạng @ (xem trang Thêm câu hỏi > Định dạng). */
QB.set({"subject": "co1003", "id": "bank-ch7", "title": "Chương 7 – Array, String, Struct", "short": "Ngân hàng", "kind": "bank", "ch": 7, "source": "Ngân hàng câu hỏi CO1003", raw: String.raw`
@C126 | 5.2 | A | \`sizeof\` của mảng là tổng số byte của cả mảng: 6 phần tử · 4 byte = 24.
Q: Giả sử \`int\` là 4 byte. Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     int D[] = {1, 2, 3, 4, 5, 6};
>     printf("%d", sizeof(D));
> }
A. \`24\`
B. \`6\`
C. \`4\`
D. \`20\`
@C127 | 5.2 | C | Địa chỉ phần tử k = địa chỉ đầu + k · kích thước một phần tử = 1000 + 3 · 4 = 1012.
Q: Giả sử \`int\` là 4 byte, mảng \`int a[8]\` có phần tử đầu nằm ở địa chỉ 1000. Địa chỉ của \`a[3]\` là bao nhiêu?
A. \`1003\`
B. \`1016\`
C. \`1012\`
D. \`1008\`
@C128 | 5.2 | B | Mảng 2 chiều lưu hết hàng này tới hàng kế. Trước \`m[1][2]\` có 1 hàng đủ (4 phần tử) và thêm 2 phần tử: 2000 + (1 · 4 + 2) · 4 = 2024.
Q: Giả sử \`int\` là 4 byte, mảng \`int m[3][4]\` bắt đầu tại địa chỉ 2000. Địa chỉ của \`m[1][2]\` là bao nhiêu?
A. \`2020\`
B. \`2024\`
C. \`2012\`
D. \`2036\`
@C129 | 5.2 | D | Mảng 2 chiều được lưu liên tiếp theo hàng (row-major: hết hàng 0 rồi tới hàng 1…), nên \`p[5]\` là phần tử thứ 6, tức \`d[1][1]\` = 60.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     int d[3][4] = {{10, 20, 30, 40},
>                    {50, 60, 70, 80},
>                    {90, 100, 110, 120}};
>     int *p = &d[0][0];
>     printf("%d", p[5]);
> }
A. \`50\`
B. \`70\`
C. \`40\`
D. \`60\`
@C131 | 5.4 | C | Phần tử mảng truyền vào hàm theo tham trị: \`e\` chỉ là bản sao nên \`a[1]\` vẫn là 2.
Q: Kết quả xuất ra của chương trình sau là gì?
> void inc(int e) { e *= 2; }
> void main() {
>     int a[3] = {1, 2, 3};
>     inc(a[1]);
>     printf("%d", a[1]);
> }
A. \`4\`
B. \`1\`
C. \`2\`
D. \`3\`
@C132 | 5.3 | B | Vòng lặp chạy cả 4 vị trí nên mỗi cặp bị đổi chỗ hai lần và mảng trở về như cũ: 1 2 3 4. Muốn đảo đúng chỉ được lặp \`i < 2\`.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     int a[4] = {1, 2, 3, 4}, i, t;
>     for (i = 0; i < 4; i++) {
>         t = a[i]; a[i] = a[3 - i]; a[3 - i] = t;
>     }
>     printf("%d %d %d %d", a[0], a[1], a[2], a[3]);
> }
A. \`4 3 2 1\`
B. \`1 2 3 4\`
C. \`4 2 3 1\`
D. \`1 3 2 4\`
@C134 | 5.1 | A | \`"LAP"\` cần 4 ô (3 ký tự cộng \`'\0'\`), nhưng \`strlen\` chỉ đếm 3 ký tự trước \`'\0'\`.
Q: Giả sử \`char\` là 1 byte. Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     char s[] = "LAP";
>     printf("%d %d", sizeof(s), strlen(s));
> }
A. \`4 3\`
B. \`3 3\`
C. \`4 4\`
D. \`3 4\`
@C135 | 5.1 | C | \`'\0'\` kết thúc chuỗi nên \`%s\` và \`strlen\` dừng tại đó: in \`AB\`, độ dài 2. Phần \`CD\` vẫn nằm trong mảng nhưng không tính.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     char s[] = "AB\0CD";
>     printf("%s %d", s, strlen(s));
> }
A. \`ABCD 4\`
B. \`AB 5\`
C. \`AB 2\`
D. \`ABCD 5\`
@C136 | 5.3 | B | \`strcat\` nối thành "abcd". \`strcpy(s + 1, "X")\` chép "X" cùng ký tự kết thúc \`\0\` vào vị trí 1 và 2, nên chuỗi bị cắt còn "aX".
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     char s[20] = "ab";
>     strcat(s, "cd");
>     strcpy(s + 1, "X");
>     printf("%s", s);
> }
A. \`abcdX\`
B. \`aX\`
C. \`aXcd\`
D. \`X\`
@C137 | 5.3 | D | \`strcmp\` so từng ký tự theo mã ASCII (mã số của ký tự) nên phân biệt hoa thường: 'H' khác 'h', kết quả khác 0, biểu thức \`== 0\` cho 0.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     char a[] = "Hi", b[] = "hi";
>     printf("%d", strcmp(a, b) == 0);
> }
A. \`1\`
B. \`72\`
C. \`-1\`
D. \`0\`
@C138 | 5.3 | C | \`strchr\` trả về địa chỉ chỗ gặp \`'n'\` đầu tiên (chỉ số 2); \`%s\` in từ đó tới hết chuỗi: \`nana\`.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     char s[] = "banana";
>     printf("%s", strchr(s, 'n'));
> }
A. \`n\`
B. \`na\`
C. \`nana\`
D. \`anana\`
@C140 | 5.3 | B | Gán struct sao chép toàn bộ các trường (field) sang biến mới, nên \`q\` là bản sao độc lập: sửa \`q.x\` không làm đổi \`p.x\`.
Q: Kết quả xuất ra của chương trình sau là gì?
> typedef struct { int x, y; } Point;
> void main() {
>     Point p = {3, 4};
>     Point q = p;
>     q.x = 9;
>     printf("%d %d", p.x, q.x);
> }
A. \`9 9\`
B. \`3 9\`
C. \`3 3\`
D. \`9 3\`
@C141 | 5.4 | D | \`m1\` nhận bản sao nên \`a.x\` không đổi. \`m2\` nhận địa chỉ và sửa qua \`->\`, nên \`a.x\` = 3 + 5 = 8.
Q: Kết quả xuất ra của chương trình sau là gì?
> typedef struct { int x, y; } Point;
> void m1(Point p) { p.x += 5; }
> void m2(Point *p) { p->x += 5; }
> void main() {
>     Point a = {3, 4};
>     m1(a);
>     m2(&a);
>     printf("%d", a.x);
> }
A. \`3\`
B. \`5\`
C. \`13\`
D. \`8\`
@C142 | 5.3 | C | \`{ .y = 9 }\` chỉ khởi tạo trường \`y\`; các trường không được nhắc tới tự bằng 0, nên in \`0 9\`.
Q: Kết quả xuất ra của chương trình sau là gì?
> typedef struct { int x, y; } Point;
> void main() {
>     Point p = { .y = 9 };
>     printf("%d %d", p.x, p.y);
> }
A. \`9 0\`
B. \`9 9\`
C. \`0 9\`
D. \`0 0\`
@C143 | 5.1 | A | \`BYTE\` là \`unsigned char\` (8 bit, từ 0 đến 255). 250 + 10 = 260 vượt quá nên quay vòng còn 260 - 256 = 4.
Q: Kết quả xuất ra của chương trình sau là gì?
> typedef unsigned char BYTE;
> void main() {
>     BYTE a = 250;
>     a += 10;
>     printf("%d", a);
> }
A. \`4\`
B. \`260\`
C. \`10\`
D. \`0\`
@C144 | 5.3 | D | Mảng N phần tử có chỉ số từ 0 đến N - 1, nên \`int a[10]\` có \`a[0]\` đến \`a[9]\`. \`a[10]\` là vượt biên.
Q: Với khai báo \`int a[10];\`, phát biểu nào sau đây về chỉ số phần tử là đúng?
A. Phần tử đầu là \`a[1]\` và phần tử cuối là \`a[10]\`.
B. Phần tử đầu là \`a[0]\` và phần tử cuối là \`a[10]\`.
C. Phần tử đầu là \`a[1]\` và phần tử cuối là \`a[9]\`.
D. Phần tử đầu là \`a[0]\` và phần tử cuối là \`a[9]\`.
@C145 | 5.1 | B | Được bỏ trống kích thước nếu có danh sách khởi tạo: trình biên dịch tự đếm, ở đây mảng có 3 phần tử.
Q: Khai báo mảng nào sau đây hợp lệ trong C?
A. \`int a[-3];\`
B. \`int D[] = {1, 2, 3};\`
C. \`int b[2.5];\`
D. \`int c[];\`
@C146 | 5.1 | C | \`a[6][5]\` là mảng 6 phần tử, mỗi phần tử lại là mảng 5 số nguyên (ma trận 6 dòng × 5 cột).
Q: Khai báo \`int a[6][5];\` mô tả đúng như thế nào?
A. Mảng 5 phần tử, mỗi phần tử là một mảng gồm 6 số nguyên.
B. Mảng 30 phần tử xếp thành một cột duy nhất.
C. Mảng 6 phần tử, mỗi phần tử là một mảng gồm 5 số nguyên.
D. Hai mảng một chiều độc lập có 6 và 5 phần tử.
@C147 | 5.4 | A | \`const int b[]\` cấm hàm thay đổi phần tử của mảng, nên \`b[0] = 9;\` gây lỗi biên dịch (không phải lỗi lúc chạy).
Q: Hậu quả khi biên dịch đoạn mã sau là gì?
> void f(const int b[], int n) {
>     b[0] = 9;
> }
A. Lỗi biên dịch vì không được gán vào phần tử của mảng \`const\`.
B. Chạy bình thường, \`b[0]\` của mảng gốc bị đổi thành 9.
C. Chạy bình thường, chỉ bản sao của mảng bị đổi.
D. Biên dịch được nhưng báo lỗi khi chạy.
@C148 | 5.1 | B | Chuỗi "LAP TRINH" có 9 ký tự (tính cả dấu cách), cần thêm 1 ô cho \`'\0'\` nên tối thiểu 10 ô.
Q: Chuỗi \`"LAP TRINH"\` cần ít nhất bao nhiêu ô nhớ \`char\` để lưu trong mảng?
A. \`9\`
B. \`10\`
C. \`8\`
D. \`11\`
@C149 | 5.3 | D | \`scanf("%s")\` dừng ở khoảng trắng nên chỉ đọc một từ. Hàm đọc dòng (\`gets\`, \`fgets\`) đọc đến khi gặp Enter.
Q: Phát biểu nào sau đây so sánh đúng \`scanf("%s", s)\` với hàm đọc cả dòng như \`gets\`?
A. \`scanf("%s")\` đọc cả dòng kể cả khoảng trắng cho đến khi gặp Enter.
B. Cả hai đều chỉ đọc đúng một từ.
C. Cả hai đều đọc cả dòng nhưng \`scanf\` chạy nhanh hơn.
D. \`scanf("%s")\` dừng ở khoảng trắng nên chỉ đọc một từ, hàm đọc dòng đọc đến Enter.
@C150 | 5.3 | C | \`strcmp\` trả về số âm khi \`s1\` đứng trước \`s2\` khi so lần lượt từng ký tự, 0 khi hai chuỗi bằng nhau và số dương khi \`s1\` đứng sau.
Q: Kết quả của \`strcmp(s1, s2)\` nhỏ hơn 0 có ý nghĩa gì?
A. \`s1\` dài hơn \`s2\`.
B. Hai chuỗi bằng nhau.
C. \`s1\` nhỏ hơn \`s2\` theo thứ tự so sánh ký tự.
D. \`s2\` là chuỗi con của \`s1\`.
@C151 | 5.3 | A | \`struct\` gom nhiều trường (field) có thể khác kiểu; mỗi trường được truy cập riêng bằng \`biến.tên_trường\`.
Q: Phát biểu nào sau đây về kiểu cấu trúc (struct) là đúng?
A. Các field có thể khác kiểu và truy xuất độc lập qua tên field.
B. Mọi field trong một struct bắt buộc phải cùng kiểu dữ liệu.
C. Chỉ truy xuất được toàn bộ biến struct, không truy xuất riêng từng field.
D. Chỉ khai báo được struct khi dùng \`typedef\`.
@C152 | 5.1 | D | \`typedef\` tạo tên kiểu mới \`Point3D\`, dùng được ngay mà không cần chữ \`struct\`. Còn tên \`sPoint3D\` thì phải viết kèm: \`struct sPoint3D p;\`.
Q: Cho \`typedef struct sPoint3D { float x, y, z; } Point3D;\`. Cách khai báo biến nào sau đây hợp lệ?
A. \`struct Point3D p;\`
B. \`sPoint3D p;\`
C. \`typedef Point3D p;\`
D. \`Point3D p;\`
@C153 | 5.3 | C | Truy cập trường của struct qua con trỏ dùng toán tử \`->\`: \`pp->x\` (tương đương \`(*pp).x\`).
Q: Cho \`Point p; Point *pp = &p;\`. Biểu thức nào truy xuất field \`x\` của \`p\` thông qua \`pp\`?
A. \`pp.x\`
B. \`*pp.x\`
C. \`pp->x\`
D. \`&pp->x\`
@C155 | 5.1 | A | \`typedef\` chỉ đặt tên mới cho kiểu đã có, giúp mã dễ hiểu và ngắn gọn hơn. Nó không tạo biến và không cấp phát bộ nhớ.
Q: Mục đích chính của \`typedef\` là gì?
A. Tạo tên mới cho một kiểu dữ liệu đã có, giúp mã dễ đọc và ngắn gọn hơn.
B. Tạo một biến mới và cấp phát bộ nhớ cho nó.
C. Tạo ra một kiểu dữ liệu hoàn toàn mới, không dựa trên kiểu nào.
D. Sao chép giá trị của một biến sang biến khác.
`});
