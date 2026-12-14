/* Bộ câu hỏi: Chương 6 – Hàm và tổ chức chương trình. Sửa trực tiếp phần văn bản bên dưới theo định dạng @ (xem trang Thêm câu hỏi > Định dạng). */
QB.set({"subject": "co1003", "id": "bank-ch6", "title": "Chương 6 – Hàm và tổ chức chương trình", "short": "Ngân hàng", "kind": "bank", "ch": 6, "source": "Ngân hàng câu hỏi CO1003", raw: String.raw`
@C097 | 4.3 | D | \`z\` trong \`fun\` là tham trị (một bản sao), gán cho nó không làm đổi \`z\` của \`main\`, nên vẫn in 68.
Q: Kết quả xuất ra của chương trình sau là gì?
> void fun(int x, int y, int z) { z = x * x + y * y; }
> void main() {
>     int z = 68;
>     fun(5, 2, z);
>     printf("%d", z);
> }
A. \`29\`
B. \`5\`
C. \`0\`
D. \`68\`
@C099 | 4.2 | C | fun(3, 4): \`++a\` làm a = 4, \`b++\` dùng giá trị cũ 4, ra 4 · 4 = 16. fun(16, 5) = 17 · 5 = 85.
Q: Kết quả xuất ra của chương trình sau là gì?
> int fun(int a, int b) { return ++a * b++; }
> void main() { printf("%d", fun(fun(3, 4), 5)); }
A. \`60\`
B. \`80\`
C. \`85\`
D. \`17\`
@C101 | 4.1 | A | \`n\` là biến \`static\` nên giữ giá trị giữa các lần gọi: lần 1 trả 3, lần 2 trả 6. Tổng 3 + 6 = 9.
Q: Kết quả xuất ra của chương trình sau là gì?
> int next() {
>     static int n = 0;
>     n += 3;
>     return n;
> }
> void main() { printf("%d", next() + next()); }
A. \`9\`
B. \`6\`
C. \`3\`
D. \`12\`
@C102 | 3.5 | D | func1(0) in st[0] = h, i = 2 gọi func2(2) in l, i = 4 gọi func1(4) in o. Ở đó \`4 < 3\` sai nên dừng. Kết quả \`hlo\`.
Q: Kết quả xuất ra của chương trình sau là gì?
> char st[] = "hello";
> void func2(int i);
> void func1(int i) {
>     printf("%c", st[i]);
>     if (i < 3) { i += 2; func2(i); }
> }
> void func2(int i) {
>     printf("%c", st[i]);
>     if (i < 3) { i += 2; func1(i); }
> }
> void main() { func1(0); }
A. \`hel\`
B. \`hl\`
C. \`hello\`
D. \`hlo\`
@C103 | 3.5 | B | f(0) = 2, f(1) = 1 · f(0) = 2, rồi f(f(1)) = f(2) = 2 · f(1) = 4.
Q: Kết quả xuất ra của chương trình sau là gì?
> int f(int x) { return (x > 0) ? x * f(x - 1) : 2; }
> void main() { printf("%d", f(f(1))); }
A. \`2\`
B. \`4\`
C. \`1\`
D. \`8\`
@C108 | 3.5 | A | \`printf\` đặt sau lời gọi đệ quy (hàm gọi lại chính nó) nên chỉ in khi các lời gọi trả về, từ trong ra ngoài: 1, 2, 3.
Q: Kết quả xuất ra của chương trình sau là gì?
> void show(int n) {
>     if (n > 0) {
>         show(n - 1);
>         printf("%d", n);
>     }
> }
> void main() { show(3); }
A. \`123\`
B. \`321\`
C. \`12\`
D. \`3\`
@C111 | 4.3 | B | \`s1\` nhận tham trị (bản sao) nên không đổi được x, y. \`s2\` nhận địa chỉ nên hoán đổi thật: in \`2 1\`.
Q: Kết quả xuất ra của chương trình sau là gì?
> void s1(int a, int b) { int t = a; a = b; b = t; }
> void s2(int *a, int *b) { int t = *a; *a = *b; *b = t; }
> void main() {
>     int x = 1, y = 2;
>     s1(x, y);
>     s2(&x, &y);
>     printf("%d %d", x, y);
> }
A. \`1 2\`
B. \`2 1\`
C. \`2 2\`
D. \`1 1\`
@C112 | 4.1 | A | \`int x = 10\` trong \`f\` là biến cục bộ che biến toàn cục \`x\`. \`x++\` chỉ đổi biến cục bộ, nên \`x\` toàn cục vẫn là 5.
Q: Kết quả xuất ra của chương trình sau là gì?
> int x = 5;
> void f() {
>     int x = 10;
>     x++;
> }
> void main() {
>     f();
>     f();
>     printf("%d", x);
> }
A. \`5\`
B. \`7\`
C. \`12\`
D. \`10\`
@C113 | 4.2 | D | \`half\` trả kiểu \`int\` nên 5 / 2 = 2 (cắt phần thập phân) rồi mới gán cho \`r\`, in \`2.0\`.
Q: Kết quả xuất ra của chương trình sau là gì?
> int half(int x) { return x / 2; }
> void main() {
>     float r = half(5);
>     printf("%.1f", r);
> }
A. \`2.5\`
B. \`3.0\`
C. \`0.5\`
D. \`2.0\`
@C114 | 4.1 | C | Một chương trình C có đúng một hàm \`main\` và chương trình bắt đầu chạy từ đó.
Q: Phát biểu nào sau đây về hàm \`main()\` trong chương trình C là đúng?
A. Có thể định nghĩa nhiều hàm \`main\` miễn là khác nhau về tham số.
B. Phải đặt ở cuối tệp nguồn thì chương trình mới chạy được.
C. Chương trình có duy nhất một hàm \`main\` và nó được chạy đầu tiên.
D. Chỉ chạy khi được một hàm khác gọi đến.
@C115 | 4.1 | A | Một hàm đúng cú pháp gồm kiểu trả về, tên, danh sách tham số (mỗi tham số có kiểu riêng) rồi thân trong \`{ }\`, không có \`;\` sau phần đầu hàm.
Q: Hàm nào sau đây được định nghĩa đúng cú pháp C?
A. \`int sum(int a, int b) { return a + b; }\`
B. \`int sum(int a, int b); { return a + b; }\`
C. \`int sum(int a, b) { return a + b; }\`
D. \`void fun(void) { void fun1() { } }\`
@C116 | 4.4 | B | Đây là nguyên mẫu hàm (prototype): chỉ khai báo tên, kiểu trả về và tham số để trình biên dịch kiểm tra lời gọi; thân hàm viết ở chỗ khác.
Q: Phát biểu nào sau đây về dòng \`int add(int a, int b);\` đặt trước \`main\` là đúng?
A. Nó thực hiện phép cộng ngay tại vị trí đó.
B. Nó chỉ mô tả tên, kiểu trả về và tham số, thân hàm được cài đặt ở nơi khác.
C. Nó bắt buộc phải có thân hàm trong cặp \`{ }\` ngay phía sau.
D. Nó thay thế hoàn toàn phần định nghĩa nên không cần viết thân hàm.
@C117 | 4.3 | D | Tham số kiểu \`int *\` cần địa chỉ của biến, nên phải truyền \`&x, &y\`.
Q: Cho \`void swap(int *a, int *b);\` và \`int x = 1, y = 2;\`. Lời gọi nào sau đây hợp lệ?
A. \`swap(x, y);\`
B. \`swap(10, 100);\`
C. \`swap(x + 10, y + 2);\`
D. \`swap(&x, &y);\`
@C118 | 3.5 | C | Điểm dừng (base case) là trường hợp hàm đệ quy trả kết quả mà không gọi lại chính nó. Không bao giờ tới điểm dừng thì hàm gọi mãi: đó là đệ quy vô hạn.
Q: Nhận định nào sau đây về đệ quy là đúng?
A. Đệ quy gián tiếp luôn gây ra đệ quy vô hạn.
B. Đệ quy vô hạn không tiêu tốn thêm bộ nhớ vì dùng lại vùng nhớ cũ.
C. Nếu lời gọi đệ quy không đi đến điểm dừng (base case) thì sẽ xảy ra đệ quy vô hạn.
D. Hàm đệ quy bắt buộc phải gọi chính nó trực tiếp trong thân hàm.
@C119 | 4.1 | B | Hàm \`inline\` được chép thẳng mã vào chỗ gọi thay vì nhảy tới hàm, nên đỡ tốn chi phí gọi hàm, nhưng gọi nhiều chỗ thì file chạy lớn hơn.
Q: Phát biểu nào sau đây về hàm \`inline\` là đúng?
A. Luôn làm file thực thi nhỏ hơn vì không còn mã gọi hàm.
B. Mã hàm được chèn tại chỗ gọi, bớt chi phí gọi hàm nhưng có thể làm file thực thi lớn hơn.
C. Bắt buộc phải khai báo cùng với từ khóa \`extern\`.
D. Cho phép đổi giá trị biến truyền vào mà không cần con trỏ.
@C120 | 4.4 | A | Tệp header (\`.h\`, tệp chứa các khai báo dùng chung) có thể bị \`#include\` nhiều lần. Khối \`#if !defined(...)\` đảm bảo nội dung chỉ được dùng một lần, tránh lỗi định nghĩa trùng (redefinition).
Q: Khối \`#if !defined(MY_MATH_HEADER) ... #endif\` trong tệp header nhằm mục đích gì?
A. Tránh lỗi định nghĩa lặp lại (redefinition) khi header bị include nhiều lần.
B. Làm chương trình chạy nhanh hơn khi thực thi.
C. Tự động biên dịch tệp \`.c\` tương ứng với header.
D. Giải phóng bộ nhớ của các hàm không được gọi đến.
@C121 | 4.4 | D | Tệp header (\`.h\`) chứa phần khai báo (nguyên mẫu) của hàm để tệp khác \`#include\` vào dùng; thân hàm đặt trong tệp \`.c\`.
Q: Trong dự án nhiều tệp, nội dung nào thường đặt trong tệp header \`.h\`?
A. Thân của hàm \`main\`.
B. Các câu lệnh cài đặt thân của từng hàm.
C. Lời gọi \`printf\` để kiểm thử hàm.
D. Phần mô tả (nguyên mẫu) của hàm, như \`extern int add(int, int);\`.
@C122 | 4.1 | B | Khi gặp \`return\`, hàm kết thúc: các biến cục bộ bị giải phóng và chương trình quay về lệnh ngay sau chỗ gọi hàm.
Q: Khi một hàm gặp lệnh \`return\`, điều gì xảy ra?
A. Các biến cục bộ giữ nguyên giá trị cho lần gọi sau.
B. Các biến cục bộ được giải phóng và điều khiển trở về lệnh sau lời gọi hàm.
C. Chương trình luôn kết thúc hoàn toàn.
D. Tham số thực bị đổi theo tham số hình thức dù truyền bằng giá trị.
@C124 | 3.5 | A | Mỗi lần gọi nhân thêm một thừa số x và giảm n, đến n = 0 trả 1: kết quả là x nhân với chính nó n lần.
Q: Với n ≥ 0, hàm \`foo(x, n)\` sau đây tính giá trị nào?
> float foo(float x, int n) {
>     if (n == 0) return 1;
>     return x * foo(x, n - 1);
> }
A. Lũy thừa bậc n của x (tích của n thừa số x).
B. Tích \`x * n\`.
C. Giai thừa của n.
D. Tổng của n số hạng bằng x.
`});
