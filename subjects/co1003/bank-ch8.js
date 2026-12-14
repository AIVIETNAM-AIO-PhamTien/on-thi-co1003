/* Bộ câu hỏi: Chương 8 – Con trỏ (Pointer). Sửa trực tiếp phần văn bản bên dưới theo định dạng @ (xem trang Thêm câu hỏi > Định dạng). */
QB.set({"subject": "co1003", "id": "bank-ch8", "title": "Chương 8 – Con trỏ (Pointer)", "short": "Ngân hàng", "kind": "bank", "ch": 8, "source": "Ngân hàng câu hỏi CO1003", raw: String.raw`
@C156 | 6.3 | B | Biến cục bộ và tham số hàm nằm trên STACK: vùng nhớ được cấp tự động khi gọi hàm và tự thu hồi khi hàm kết thúc.
Q: Khi chương trình được nạp để thực thi, biến cục bộ khai báo trong hàm và tham số của hàm được cấp phát ở vùng nhớ nào?
A. \`HEAP\`
B. \`STACK\`
C. \`TEXT\`
D. \`DATA\`
@C157 | 6.1 | D | Dấu \`*\` trong khai báo cho biết \`p\` là con trỏ, \`&a\` là địa chỉ của \`a\`.
Q: Câu lệnh nào sau đây khai báo \`p\` là con trỏ tới \`int\` và cho \`p\` trỏ vào biến \`a\` (đã khai báo \`int a;\`)?
A. \`int p = &a;\`
B. \`int *p = a;\`
C. \`int &p = a;\`
D. \`int *p = &a;\`
@C159 | 6.2 | C | Đoạn mã chỉ hoán đổi hai con trỏ, không đổi giá trị biến: a = 4, b = 9 giữ nguyên; \`p\` giờ trỏ \`b\` nên \`*p\` = 9, \`q\` trỏ \`a\` nên \`*q\` = 4.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     int a = 4, b = 9;
>     int *p = &a, *q = &b;
>     int *t = p;
>     p = q;
>     q = t;
>     printf("%d %d %d %d", a, b, *p, *q);
> }
A. \`9 4 4 9\`
B. \`4 9 4 9\`
C. \`4 9 9 4\`
D. \`4 9 9 9\`
@C160 | 6.1 | A | \`void *\` chưa gắn với kiểu nào nên muốn dùng giá trị phải ép kiểu, ví dụ \`*(int *)ptr\`.
Q: Phát biểu nào sau đây về con trỏ \`void *ptr\` là đúng?
A. Là con trỏ chưa định kiểu, cần ép kiểu về kiểu cụ thể trước khi truy xuất giá trị.
B. Chỉ trỏ được tới biến có kiểu \`void\`.
C. Có thể viết \`*ptr\` trực tiếp để lấy giá trị mà không cần ép kiểu.
D. Trình biên dịch luôn kiểm tra được sự tương thích kiểu khi dùng \`ptr\`, nên không có rủi ro.
@C161 | 6.4 | D | Cộng trừ con trỏ làm địa chỉ thay đổi một bội số của kích thước kiểu \`T\`.
Q: Cho \`T *p;\` với \`T\` là một kiểu dữ liệu. Phát biểu nào sau đây về phép \`p + 1\` là đúng?
A. Địa chỉ trong \`p\` luôn tăng thêm đúng 1 byte.
B. Địa chỉ trong \`p\` tăng thêm \`sizeof(p)\` byte, tức kích thước của chính con trỏ.
C. Địa chỉ trong \`p\` luôn tăng thêm 4 byte vì \`int\` có 4 byte.
D. Địa chỉ trong \`p\` tăng thêm \`sizeof(T)\` byte.
@C162 | 6.4 | B | \`p\` tăng 3 · 4 = 12 byte nên 1012; \`q\` tăng 3 · 8 = 24 byte nên 2024.
Q: Giả sử \`int\` là 4 byte, \`double\` là 8 byte. Con trỏ \`int *p\` có giá trị 1000 và \`double *q\` có giá trị 2000 (địa chỉ viết ở dạng thập phân). Sau khi thực hiện \`p += 3; q += 3;\` thì \`p\` và \`q\` lần lượt là bao nhiêu?
A. \`1003 2003\`
B. \`1012 2024\`
C. \`1012 2012\`
D. \`1024 2024\`
@C163 | 6.4 | C | \`p = a + 1\` trỏ \`a[1]\`; \`p++\` trỏ \`a[2]\` nên \`*p\` = 30; \`*(p + 2)\` = \`a[4]\` = 50.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     int a[5] = {10, 20, 30, 40, 50};
>     int *p = a + 1;
>     p++;
>     printf("%d %d", *p, *(p + 2));
> }
A. \`20 40\`
B. \`30 32\`
C. \`30 50\`
D. \`30 40\`
@C164 | 6.4 | A | \`q - p\` = 4 - 0 = 4 (số phần tử, không phải số byte); \`q - 2\` trỏ \`a[2]\` = 3.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     int a[6] = {5, 4, 3, 2, 1, 0};
>     int *p = a, *q = &a[4];
>     int d = q - p;
>     printf("%d %d", d, *(q - 2));
> }
A. \`4 3\`
B. \`16 3\`
C. \`4 2\`
D. \`3 3\`
@C165 | 6.4 | D | \`*p++\` lấy 5 rồi dời \`p\` sang \`a[1]\`; \`(*p)++\` lấy 6 rồi tăng \`a[1]\` thành 7; \`*p\` = 7.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     int a[3] = {5, 6, 7};
>     int *p = a;
>     int x = *p++;
>     int y = (*p)++;
>     printf("%d %d %d %d", x, y, a[1], *p);
> }
A. \`5 7 7 7\`
B. \`5 6 6 6\`
C. \`5 6 6 7\`
D. \`5 6 7 7\`
@C166 | 6.7 | C | Mảng và con trỏ dùng chung cách truy cập: \`p[2]\`, \`a[2]\`, \`*(p + 2)\`, \`*(a + 2)\` đều là phần tử thứ ba.
Q: Với khai báo sau, phát biểu nào đúng?
> int a[3] = {1, 2, 3};
> int *p = a;
A. \`a = p;\` hợp lệ vì có thể gán con trỏ vào mảng.
B. \`sizeof(p)\` luôn bằng \`sizeof(a)\` vì cùng giữ địa chỉ đầu mảng.
C. \`p[2]\` và \`*(a + 2)\` cùng truy xuất phần tử \`a[2]\`.
D. \`a++;\` hợp lệ và làm \`a\` trỏ sang phần tử \`a[1]\`.
@C167 | 6.7 | B | \`a[2]\` = 9; \`*(p + 1) + 1\` = 7 + 1 = 8; \`p[1] * 2\` = 14.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     int a[4] = {6, 7, 9, 4};
>     int *p = a;
>     int i = 1;
>     printf("%d %d %d", a[i + 1], *(p + i) + 1, p[i] * 2);
> }
A. \`9 9 14\`
B. \`9 8 14\`
C. \`4 8 14\`
D. \`9 8 12\`
@C168 | 6.7 | A | \`g + 1\` là dòng 1: \`**g\` = \`g[0][0]\` = 1; \`*(*(g + 1) + 1)\` = \`g[1][1]\` = 5; \`*(g[1] + 2)\` = \`g[1][2]\` = 6.
Q: Kết quả xuất ra của chương trình sau là gì? (mảng hai chiều lưu theo row-major)
> void main() {
>     int g[2][3] = {{1, 2, 3}, {4, 5, 6}};
>     printf("%d %d %d", **g, *(*(g + 1) + 1), *(g[1] + 2));
> }
A. \`1 5 6\`
B. \`1 2 6\`
C. \`1 5 3\`
D. \`4 5 6\`
@C169 | 6.7 | D | \`p = s + 2\` trỏ ký tự 'C'; \`%s\` với \`p + 1\` in từ 'D' đến hết chuỗi: \`DE\`; \`*(p - 1)\` = 'B'.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     char s[] = "ABCDE";
>     char *p = s + 2;
>     printf("%s %c", p + 1, *(p - 1));
> }
A. \`CDE B\`
B. \`D B\`
C. \`DE A\`
D. \`DE B\`
@C170 | 6.7 | B | Trong \`main\`, \`sizeof(a)\` = 10 · 4 = 40. Trong hàm, \`int arr[]\` thực chất là \`int *arr\` nên \`sizeof(arr)\` = 8.
Q: Giả sử \`int\` là 4 byte và con trỏ là 8 byte. Kết quả xuất ra của chương trình sau là gì?
> int f(int arr[]) {
>     return sizeof(arr);
> }
> void main() {
>     int a[10];
>     printf("%d %d", (int)sizeof(a), f(a));
> }
A. \`40 40\`
B. \`40 8\`
C. \`10 8\`
D. \`40 4\`
@C171 | 6.7 | A | C luôn truyền mảng vào hàm bằng địa chỉ phần tử đầu, vì vậy hàm thay đổi được mảng gốc, và phải truyền thêm số phần tử \`n\`.
Q: Với \`void f(int arr[], int n)\`, khi gọi \`f(a, 5)\` trong đó \`a\` là mảng \`int\`, điều gì được truyền cho tham số \`arr\`?
A. Địa chỉ của phần tử đầu \`a[0]\`, nên hàm sửa được mảng gốc.
B. Một bản sao của toàn bộ mảng \`a\`, nên mọi thay đổi trong hàm không ảnh hưởng đến mảng gốc.
C. Chỉ giá trị của phần tử đầu \`a[0]\`, nên hàm không truy cập được các phần tử còn lại.
D. Kích thước của mảng tính bằng byte, nên hàm tự suy ra số phần tử.
@C174 | 6.3 | D | \`p\` là một con trỏ nên \`sizeof(p)\` = 8; \`*p\` là một \`int\` nên \`sizeof(*p)\` = 4. \`sizeof\` không biết vùng malloc cấp bao nhiêu byte.
Q: Giả sử \`int\` là 4 byte và con trỏ là 8 byte. Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     int *p = (int *)malloc(10 * sizeof(int));
>     printf("%d %d", (int)sizeof(p), (int)sizeof(*p));
>     free(p);
> }
A. \`40 4\`
B. \`8 40\`
C. \`4 4\`
D. \`8 4\`
@C175 | 6.3 | C | Khi hết bộ nhớ, \`malloc\` trả về \`NULL\`; truy xuất qua con trỏ \`NULL\` là sai nên cần kiểm tra bằng \`if\` trước khi dùng.
Q: Vì sao nên kiểm tra \`p == NULL\` ngay sau lệnh \`p = (int *)malloc(n * sizeof(int));\`?
A. Vì \`malloc\` tự gán \`NULL\` cho mọi phần tử của vùng nhớ vừa cấp phát.
B. Vì thiếu phép kiểm tra này thì trình biên dịch sẽ báo lỗi cú pháp.
C. Vì \`malloc\` trả về \`NULL\` khi không cấp phát được vùng nhớ.
D. Vì chỉ sau khi kiểm tra \`NULL\`, vùng nhớ mới được giải phóng tự động.
@C176 | 6.3 | A | Lần \`malloc\` thứ hai ghi đè địa chỉ của vùng 4 \`int\`, nên không còn cách nào \`free\` vùng đó. Đây là memory leak (rò rỉ bộ nhớ: vùng nhớ bị chiếm mà không giải phóng được).
Q: Hậu quả của đoạn mã sau là gì?
> int *p = (int *)malloc(4 * sizeof(int));
> p = (int *)malloc(8 * sizeof(int));
> free(p);
A. Memory leak: vùng nhớ 4 \`int\` cấp phát lần đầu mất địa chỉ nên không thể giải phóng.
B. Lỗi biên dịch vì gán lại \`p\` khi \`p\` đã trỏ vào một vùng cấp phát.
C. Dangling pointer vì \`free(p)\` giải phóng cả hai vùng nhớ.
D. Double free vì cấp phát hai lần cho cùng một con trỏ.
@C177 | 6.3 | B | \`free\` trả vùng nhớ lại cho hệ thống nhưng không đổi giá trị của \`p\`, nên \`p\` vẫn trỏ vào vùng đã bị thu hồi: gọi là dangling pointer (con trỏ treo). Gán \`p = NULL\` để tránh dùng nhầm.
Q: Sau khi thực hiện \`free(p);\` mà không gán lại \`p\`, phát biểu nào sau đây là đúng?
A. \`p\` tự động trở thành \`NULL\` nên không thể dùng nhầm.
B. \`p\` vẫn giữ địa chỉ cũ nên là dangling pointer; nên gán \`p = NULL;\` để tránh dùng nhầm.
C. Đọc \`*p\` vẫn luôn an toàn vì dữ liệu cũ chưa bị xóa.
D. Gọi \`free(p)\` thêm lần nữa luôn an toàn vì vùng nhớ đã trống.
@C178 | 6.3 | D | Mảng khai báo thường là biến cục bộ, nằm trên STACK và tự giải phóng khi hàm kết thúc. Vùng do \`malloc\` cấp nằm trên HEAP (vùng cấp phát động), phải tự gọi \`free\`.
Q: Trong một hàm có \`int a[5];\` và \`int *p = (int *)malloc(5 * sizeof(int));\`. So sánh nào sau đây là đúng?
A. Cả hai đều nằm trên HEAP, nhưng chỉ vùng nhớ mà \`a\` quản lý mới cần gọi \`free\`.
B. Các phần tử của \`a\` nằm trên HEAP, còn vùng nhớ do \`p\` trỏ tới nằm trên STACK.
C. Cả hai đều tự giải phóng khi hàm kết thúc vì \`a\` và \`p\` đều là biến cục bộ.
D. Các phần tử của \`a\` nằm trên STACK và tự giải phóng khi hàm kết thúc; vùng của \`p\` nằm trên HEAP và cần \`free(p)\`.
@C181 | 6.2 | D | \`const int *p\` cấm thay đổi giá trị thông qua \`*p\`.
Q: Cho \`int a = 20, b = 5; const int *p = &a;\`. Dòng lệnh nào sau đây gây lỗi biên dịch?
A. \`p = &b;\`
B. \`a = 30;\`
C. \`b = *p;\`
D. \`*p = 30;\`
@C182 | 6.2 | B | \`scanf\` cần địa chỉ ô nhớ để ghi giá trị vào, nên phải viết \`&n\`. Thiếu \`&\` thì \`n\` (giá trị rác) bị hiểu là địa chỉ nên ghi vào vùng nhớ không hợp lệ.
Q: Điều gì xảy ra với đoạn mã sau?
> int n;
> scanf("%d", n);
A. Chạy bình thường vì \`scanf\` tự lấy địa chỉ của \`n\`.
B. Thường chỉ bị cảnh báo khi biên dịch, nhưng \`scanf\` dùng giá trị của \`n\` như một địa chỉ nên gây hành vi không xác định, thường làm chương trình sập.
C. Luôn báo lỗi biên dịch vì thiếu toán tử \`&\`.
D. Chạy bình thường nhưng \`n\` luôn nhận giá trị 0.
@C183 | 6.5 | C | \`**pp = 6\` ghi vào \`a\` (a = 6); \`*pp = &b\` đổi \`p\` sang trỏ \`b\`; \`**pp\` giờ là \`b\` nên b = 8 + 1 = 9.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     int a = 5, b = 8;
>     int *p = &a;
>     int **pp = &p;
>     **pp = 6;
>     *pp = &b;
>     **pp = **pp + 1;
>     printf("%d %d", a, b);
> }
A. \`7 8\`
B. \`6 8\`
C. \`6 9\`
D. \`5 9\`
@C184 | 6.5 | A | \`setp(&p, &b)\` nhận địa chỉ của \`p\` nên \`*pp = t\` đổi được \`p\` sang trỏ \`b\`; sau đó \`*p = 2 + 10\` nên b = 12, a giữ nguyên 1.
Q: Kết quả xuất ra của chương trình sau là gì?
> void setp(int **pp, int *t) { *pp = t; }
> void main() {
>     int a = 1, b = 2;
>     int *p = &a;
>     setp(&p, &b);
>     *p = *p + 10;
>     printf("%d %d", a, b);
> }
A. \`1 12\`
B. \`11 2\`
C. \`1 11\`
D. \`1 2\`
@C185 | 6.2 | B | \`f = add\` nên r = 2 + 3 = 5; sau \`f = mul\` thì r = 5 · 4 = 20.
Q: Kết quả xuất ra của chương trình sau là gì?
> int add(int a, int b) { return a + b; }
> int mul(int a, int b) { return a * b; }
> void main() {
>     int (*f)(int, int) = add;
>     int r = f(2, 3);
>     f = mul;
>     r = f(r, 4);
>     printf("%d", r);
> }
A. \`9\`
B. \`20\`
C. \`5\`
D. \`24\`
`});
