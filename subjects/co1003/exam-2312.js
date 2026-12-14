/* Bộ câu hỏi: Đề thi cuối kỳ HK1 2023–2024 · Mã 2312. Sửa trực tiếp phần văn bản bên dưới theo định dạng @ (xem trang Thêm câu hỏi > Định dạng). */
QB.set({"subject": "co1003", "id": "exam-2312", "title": "Đề thi cuối kỳ HK1 2023–2024 · Mã 2312", "short": "Đề 2312", "kind": "exam", "duration": 90, "verified": false, "source": "Studocu – Đề thi cuối kỳ Nhập môn Lập trình, mã 2312 (26/12/2023)", "note": "Đề gốc 60 câu, 90 phút, không kèm đáp án. Toàn bộ đáp án và lời giải do Claude giải. Bản PDF bị mất dấu tiếng Việt nên câu chữ đã được khôi phục lại; một vài phương án không đọc được được ghi rõ.", raw: String.raw`
@Q01 | 2 | A | struct là kiểu do người lập trình tự định nghĩa (gom nhiều thành phần), còn int, char, boolean đều là kiểu có sẵn.
T: 3
S: Slide Ch03, trang 14 – Các loại kiểu dữ liệu
Q: Kiểu dữ liệu nào sau đây khác với các kiểu còn lại?
A. struct
B. boolean
C. char
D. int
@Q02 | 1 | D | Khi chạy, mã thực thi và dữ liệu được nạp vào bộ nhớ chính RAM.
T: 1
S: Slide Ch01, trang 22
Q: Bộ phận nào của máy tính chứa dữ liệu và mã thực thi khi chạy chương trình?
A. Màn hình
B. CPU
C. Bàn phím
D. Bộ nhớ RAM
@Q03 | 3.1 | C | foo(x, n) = x · foo(x, n−1), foo(x, 0) = 1, nên foo(x, n) = xⁿ.
T: 6
Q: Hãy cho biết chức năng của hàm đệ quy sau:
> float foo(float x, int n) {
>     if (n == 0) return 1;
>     else return x * foo(x, n - 1);
> }
A. Tính n lũy thừa x
B. Tính giai thừa n!
C. Tính x lũy thừa n
D. Tính khai triển eˣ
@Q04 | 1 | C | Thư viện nhập xuất chuẩn là stdio.h (standard input/output, không phải "studio"), hàm nhập scanf, hàm xuất printf.
T: 2
S: Slide Ch02, trang 5
Q: Đâu là thư viện nhập xuất chuẩn, lệnh nhập, lệnh xuất trong C?
A. stdio.h, scanf, print
B. studio.h, scan, print
C. stdio.h, scanf, printf
D. studio.h, scanf, printf
@Q05 | 3.1 | D | So sánh 1: 3 < 4 đúng nên vào nhánh đầu. So sánh 2: 2 > 3 sai nên x = 5. Nhánh else-if không được xét. Tổng 2 phép so sánh, x = 5.
T: 4
Q: Có bao nhiêu phép so sánh được thực hiện khi đoạn mã sau chạy, và giá trị cuối cùng của x (kiểu int) là bao nhiêu?
> if (3 < 4) {
>     if (2 > 3) x = 4;
>     else x = 5;
> } else if (5 < 6) {
>     if (1 < 2) x = 8;
>     else x = 7;
> }
A. 3, 5
B. 4, 8
C. 5, 8
D. 2, 5
@Q06 | 1.2 | D | k = 1 vào case 1 và rơi xuyên: s = 3 + 2 + 3 + 6 = 14, gặp break ở case 3 thì dừng.
T: 4
Q: Cho biết kết quả in ra của đoạn lệnh sau:
> int k = 1, s = 3;
> switch (k) {
>     case 1: s += 2;
>     case 2: s += 3;
>     case 3: s += 6; break;
>     case 4: s += 7; break;
> }
> printf("%d", s);
A. 5
B. 21
C. 9
D. 14
@Q07 | 1.1 | D | Dấu cách trong chuỗi định dạng của scanf khớp với mọi khoảng trắng (space, tab, xuống dòng) trong dữ liệu nhập, tức là bỏ qua chúng.
E: Phương án C trong bản PDF bị mất chữ.
T: 2
Q: Đối với hàm scanf, khi nào chúng ta sử dụng ký tự space (' ') trong chuỗi định dạng?
A. Đó là quy ước C để xác định vị trí dấu chấm thập phân
B. Để bỏ qua biến đầu tiên
C. (không đọc được trong bản PDF)
D. Để bỏ qua ký tự khoảng trắng
@Q08 | 3.1 | A | do…while kiểm tra điều kiện sau khi chạy thân nên chạy ít nhất 1 lần. while và for kiểm tra trước nên có thể không chạy lần nào.
T: 5
S: Slide Ch05, trang 19
Q: Phát biểu nào sau đây là đúng và đủ nhất?
A. Các câu lệnh trong vòng lặp do … while sẽ được thực hiện ít nhất 1 lần
B. Các câu lệnh trong vòng lặp while sẽ được thực hiện ít nhất 1 lần
C. Các câu lệnh trong vòng lặp for sẽ được thực hiện ít nhất 1 lần
D. Các câu trên đều đúng
@Q09 | 2.1 | B | Bội của cả 3 và 5 nghĩa là chia hết cho 3 VÀ chia hết cho 5, dùng \`&&\` với hai điều kiện \`== 0\`.
T: 3
Q: Trong C, điều kiện nào sau đây kiểm tra xem một số là bội của cả 3 và 5?
A. \`(num%3 == 0) || (num%5 == 0)\`
B. \`(num%3 == 0) && (num%5 == 0)\`
C. \`(num%3 == 0) && (num%5 != 0)\`
D. \`(num%3 != 0) && (num%5 == 0)\`
@Q10 | 1.2 | D | ch = 2 vào case 2 và không có break nên in tiếp case 3 và default: "2 3 None".
T: 4
Q: Kết quả xuất ra màn hình của chương trình C sau là gì?
> int ch = 2;
> switch (ch) {
>     case 1: printf("1 ");
>     case 2: printf("2 ");
>     case 3: printf("3 ");
>     default: printf("None");
> }
A. \`1 2 3 None\`
B. \`None\`
C. \`2\`
D. \`2 3 None\`
@Q11 | 1.2 | A | \`a = 6\` là phép gán, không phải so sánh. Giá trị biểu thức là 6 (khác 0) nên điều kiện đúng, in "Yes".
T: 4
Q: Đoán kết quả của đoạn code sau:
> int a = 5;
> if (a = 6) printf("Yes");
> else printf("No");
A. Yes
B. Không có gì được in ra
C. No
D. Lỗi biên dịch
@Q12 | 1 | B | Giải thuật có thể mô tả bằng mã giả, lưu đồ hoặc chính mã lập trình; không bắt buộc cách nào.
T: 1
S: Slide Ch01, trang 39
Q: Chọn phát biểu đúng về mô tả giải thuật:
A. Cần phải dùng mã lập trình
B. Có nhiều cách khác nhau để mô tả giải thuật
C. Cần phải dùng lưu đồ (flowchart)
D. Cần phải dùng mã giả (pseudocode)
@Q13 | 1.1 | A | \`%05.2f\`: làm tròn 2 chữ số thập phân thành 3.46 (4 ký tự), độ rộng 5, đệm số 0 bên trái: 03.46.
E: Phương án D trong bản PDF không đọc rõ.
T: 2
S: Slide Ch02, trang 12
Q: Kết quả in ra màn hình của lệnh \`printf("%05.2f", 3.456f);\` là:
A. \`03.46\`
B. \`3.46\`
C. \`3.45\`
D. (không đọc rõ trong bản PDF)
@Q14 | 2 | B | Chuỗi trong C là mảng ký tự kết thúc bằng ký tự null \`'\0'\`.
T: 7
S: Slide Ch07, trang 24
Q: Trong ngôn ngữ C, chuỗi là mảng các ký tự và kết thúc bằng:
A. EOF
B. \`\0\`
C. EOL
D. \`\end\`
@Q15 | 3.2 | B | 64 bit = 8 byte, mà malloc nhận số byte, nên gọi \`malloc(8)\`.
T: 8
Q: Để yêu cầu hệ điều hành cấp phát bộ nhớ có kích cỡ 64 bit trong vùng heap, lời gọi nào sau đây là đúng?
A. \`calloc(1, 64)\`
B. \`malloc(8)\`
C. \`malloc(64)\`
D. \`calloc(8, 8)\`
@Q16 | 2.1 | B | Biểu thức sửa a hai lần là hành vi không xác định (undefined behavior: chuẩn C không quy định kết quả, mỗi trình biên dịch có thể ra khác). Với GCC: ++a làm a = 6, a++ trả về 6 và a = 7, rồi cộng a (đã là 7) với 6 được 13; đây là đáp án thường được chấm.
T: 3
Q: Kết quả của đoạn code dưới đây là gì?
> int a = 5;
> printf("%d", ++a + a++);
A. 12
B. 13
C. 11
D. 10
@Q17 | 2 | A | Gán \`st[2] = '\0'\` làm chuỗi kết thúc sau 2 ký tự đầu, nên printf chỉ in "DH".
T: 7
Q: Cho biết kết quả in ra của đoạn chương trình sau:
> char st[] = "DHBK TPHCM";
> st[2] = '\0';
> printf("%s", st);
A. \`DH\`
B. \`TPHCM\`
C. \`D0\`
D. \`DHBK\`
@Q18 | 1.2 | D | i = 2, j = 3: s = 3 + 4 = 7, j = 5. i = 3: s = 7 + 6 = 13, j = 7. i = 4 thì dừng. s = 13.
T: 5
Q: Cho biết kết quả in ra của đoạn chương trình sau:
> int i = 1, j = 2, s = 3;
> for (i = 2, j = 3; i < 4; i++) {
>     s += j + 1; j += 2;
> }
> printf("s=%d\n", s);
A. \`s=10\`
B. \`s=20\`
C. \`s=14\`
D. \`s=13\`
@Q19 | 1.1 | A | \`scanf("%s")\` chỉ đọc tới khoảng trắng đầu tiên, nên chỉ đọc được "Hello".
T: 7
S: Slide Ch07, trang 26
Q: Đầu ra của chương trình C sau sẽ là gì nếu đầu vào là "Hello world"?
> #include <stdio.h>
> int main() {
>     char str[30];
>     scanf("%s", str);
>     printf("%s", str);
>     return 0;
> }
A. \`Hello\`
B. Error
C. \`Hello world\`
D. \`Hello world \0\`
@Q20 | 2.1 | C | RED = 0, GREEN = 1, BLUE = 2, YELLOW được gán 5, BLACK tự tăng thành 6. Đề viết dạng in liền: 0 1 2 5 6.
T: 3
S: Slide Ch03, trang 19–20 – enum
Q: Output của đoạn code sau là gì?
> enum {RED, GREEN, BLUE, YELLOW = 5, BLACK};
> printf("%d %d %d %d %d", RED, GREEN, BLUE, YELLOW, BLACK);
A. \`01234\`
B. \`01255\`
C. \`01256\`
D. \`12356\`
@Q21 | 3.2 | C | Vòng ngoài phải dừng ngay khi đã tìm thấy (t >= 0), nên expression1 là \`i < m && t < 0\`. Vòng trong so từng ký tự; gặp ký tự khác thì \`break\`, nên expression2 là \`r[j] != s[i + j]\`. Nếu chạy tới j == n − 1 mà chưa break thì đã khớp toàn bộ, gán t = i.
T: 7
Q: Hàm ffa dưới đây dùng để tìm lần xuất hiện đầu tiên của một chuỗi ngắn r (dài n) trong một chuỗi dài s (dài m), ví dụ "CCD" trong "ABCCDRFCCDBB". Khi đó /*expression1*/ và /*expression2*/ lần lượt là:
> int ffa(char *s, char *r, int m, int n) {
>     int t = -1;
>     for (int i = 0; /*expression1*/; i++) {
>         for (int j = 0; j < n; j++) {
>             if (/*expression2*/) break;
>             if (j == n - 1) t = i;
>         }
>     }
>     return t;
> }
A. \`i < m && t < 0\`, \`r[j] == s[i + j]\`
B. \`i < m\`, \`r[j] == s[i + j]\`
C. \`i < m && t < 0\`, \`r[j] != s[i + j]\`
D. \`i < m\`, \`r[j] != s[i + j]\`
@Q22 | 1.2 | D | 9 > 7 nên x = 9 / 2 = 4 (chia nguyên). y không bị gán lại, vẫn là 7.
T: 4
Q: Kết quả in ra khi chạy đoạn chương trình là:
> int x = 9, y = 7;
> x = (x > y) ? x / 2 : y % 3;
> printf("x = %d, y = %d", x, y);
A. \`x = 9, y = 1\`
B. \`x = 9, y = 7\`
C. \`x = 4, y = 1\`
D. \`x = 4, y = 7\`
@Q23 | 3.1 | C | n giảm trước khi kiểm tra: lần lượt 119, 118, …, 100 thì in "A" (20 lần). Từ 99 trở xuống thì continue, không in, tới khi n = 51 thoát vòng.
T: 5
Q: Có bao nhiêu lần ký tự "A" được in ra nếu đoạn mã sau được thực thi?
> int n = 120;
> while (n >= 52 && n <= 256) {
>     n--;
>     if (n < 100) continue;
>     printf("A");
> }
A. 21
B. 69
C. 20
D. 57
@Q24 | 2.1 | D | 5 = 101₂, 3 = 011₂, OR từng bit được 111₂ = 7.
T: 3
S: Slide Ch03, trang 36–37 – Toán tử bitwise
Q: Cho biết kết quả in ra của câu lệnh sau: \`printf("%d", 5|3);\`
A. 5
B. 1
C. 3
D. 7
@Q25 | 1.2 | D | \`break\` thoát khỏi vòng lặp gần nhất chứa nó.
T: 5
S: Slide Ch05, trang 14
Q: Câu lệnh nào được sử dụng để thoát khỏi (ngắt) một vòng lặp?
A. exit
B. return
C. stop
D. break
@Q26 | 2.1 | C | Phần tử thứ tư có chỉ số 3, truy cập bằng \`*(a+3)\` (tương đương a[3]).
T: 8
Q: Cho mảng a có 6 phần tử, ký hiệu nào dùng con trỏ để truy cập phần tử thứ tư trong mảng?
A. \`*(a+4)\`
B. \`*a+4\`
C. \`*(a+3)\`
D. \`*a+3\`
@Q27 | 1.1 | A | \`%f\` là đặc tả để in số thực.
T: 2
S: Slide Ch02, trang 8
Q: Để in một số thực bằng printf, chúng ta sử dụng đặc tả nào?
A. \`%f\`
B. \`%s\`
C. \`%d\`
D. \`%c\`
@Q28 | 2 | D | Khởi tạo mảng phải dùng ngoặc nhọn \`{ }\`, không dùng ngoặc vuông.
T: 7
S: Slide Ch07, trang 6
Q: Chọn khai báo mảng KHÔNG hợp lệ trong C:
A. \`int D[] = {1, 2, 3, 4, 5, 6};\`
B. \`int A[6];\`
C. \`int B[6] = {10, 20, 30};\`
D. \`int C[6] = [10, 20, 30, 40, 50, 60];\`
@Q29 | 2.1 | C | \`%\` là phép chia lấy dư.
T: 3
Q: Trong C, toán tử nào được sử dụng để thực hiện phép chia lấy dư?
A. \`-\`
B. \`/\`
C. \`%\`
D. \`*\`
@Q30 | 2.1 | A | \`*\` ưu tiên hơn \`>>\`, nên \`2 * 2\` = 4 tính trước: (2 << 4) = 32, 32 >> 4 = 2.
T: 3
Q: Giá trị in ra của chương trình sau là gì?
> int a = (2 << 4) >> 2 * 2;
> printf("%d\n", a);
A. 2
B. Chương trình bị lỗi thực thi
C. 4
D. 1
@Q31 | 1.2 | C | i, j tăng trước rồi cộng: (3+4) + (4+5) + (5+6) + (6+7) = 7 + 9 + 11 + 13 = 40, cộng s ban đầu 4 thành 44.
T: 5
Q: Cho biết kết quả in ra của đoạn chương trình sau:
> int i = 2, j = 3, s = 4;
> while (i <= 5) {
>     i++; j++; s += i + j;
> }
> printf("%d", s);
A. 31
B. 13
C. 44
D. 15
@Q32 | 2 | D | \`&a\` là địa chỉ đầu mảng, cũng là địa chỉ a[0]. a[2] cách a[0] hai phần tử, mỗi phần tử 4 byte: 6356700 − 8 = 6356692.
T: 8
Q: Cho khai báo \`int a[10];\` Giả sử lệnh \`printf("%d\n", &a[2]);\` in ra 6356700. Lệnh \`printf("%d\n", &a);\` sẽ in ra giá trị bao nhiêu? Biết kiểu int có kích thước 4 byte.
A. 6356690
B. 6356698
C. 6356696
D. 6356692
@Q33 | 1.1 | C | Mảng khai báo 5 phần tử (chỉ khởi tạo 3, phần còn lại bằng 0). sizeof(x)/sizeof(x[0]) = 20/4 = 5.
T: 7
Q: Kết quả xuất ra màn hình của chương trình C sau là gì?
> int x[5] = {10, 20, 30};
> printf("%ld", sizeof(x) / sizeof(x[0]));
A. 3
B. 6
C. 5
D. 4
@Q34 | 2.1 | B | Từ khóa \`const\` khai báo hằng.
T: 3
S: Slide Ch03, trang 7 – Hằng
Q: Từ khóa nào sau đây dùng để khai báo một biến là hằng trong C?
A. var
B. const
C. constant
D. static
@Q35 | 2.1 | B | Dịch phải 2 bit bằng chia nguyên cho 4: 123 / 4 = 30.
T: 3
Q: Số thập phân nào sau đây là kết quả của phép tính \`123 >> 2\`?
A. 2
B. 30
C. 13
D. 492
@Q36 | 2.1 | B | \`^\` trong C là XOR, không phải lũy thừa: 3 = 11₂, 2 = 10₂, XOR được 01₂ = 1.
T: 3
Q: Cho biết kết quả in ra của câu lệnh sau: \`printf("%d", 3^2);\`
A. 0
B. 1
C. 9
D. 32
@Q37 | 1.1 | D | Tên biến không có dấu cách, không dùng \`$\`, và hằng số không được có dấu phẩy ngăn cách hàng nghìn.
T: 3
Q: Cách khai báo nào sau đây trong ngôn ngữ C là hợp lệ?
A. \`int my_num = 5,000;\`
B. \`int my num = 5000;\`
C. \`int $my_num = 5000;\`
D. \`int my_num = 5000;\`
@Q38 | 1.2 | B | i chạy từ 8 về 3: 6 lần. Cộng j lần lượt 3, 5, 7, 9, 11, 13 = 48 vào s = 5, được 53.
T: 5
Q: Cho biết kết quả in ra của s trong đoạn chương trình sau:
> int j = 3, s = 5;
> for (int i = 8; i >= 3; i--) {
>     s += j; j += 2;
> }
> printf("s=%d\n", s);
A. 51
B. 53
C. 62
D. 63
@Q39 | 3.2 | D | Tham số mảng thực chất là con trỏ, nên \`s < r\` chỉ so sánh hai địa chỉ (không lỗi). Với GCC, mảng khai báo sau (r) nằm ở địa chỉ thấp hơn; lời gọi compare(r, s) đưa địa chỉ thấp vào tham số s nên \`s < r\` đúng, in 1. Muốn so nội dung chuỗi phải dùng strcmp.
T: 7
Q: Nếu chương trình sau được chạy thì kết quả xuất ra là gì?
> #include <stdio.h>
> int compare(char s[], char r[]) {
>     if (s < r) return 1;
>     else return 0;
> }
> int main() {
>     char s[4] = "cat";
>     char r[4] = "cat";
>     printf("%d", compare(r, s));
>     return 0;
> }
A. 0
B. Một giá trị rác
C. Lỗi biên dịch vì không thể so sánh trực tiếp hai mảng bằng phép so sánh <
D. 1
@Q40 | 2.1 | B | \`_dhbk\` hợp lệ: tên biến chỉ gồm chữ, số, dấu gạch dưới và không bắt đầu bằng số.
T: 3
S: Slide Ch03, trang 12
Q: Khai báo biến nào sau đây hợp lệ?
A. \`int @dhbk=10\`
B. \`int _dhbk=10\`
C. \`int #dhbk=10\`
D. Tất cả các khai báo trên đều không hợp lệ
@Q41 | 1.1 | C | 75 = 4·16 + 11, hệ 16 là 4b (\`%x\` in chữ thường).
T: 2
Q: Lệnh sau in giá trị gì ra màn hình: \`printf("%x", 75);\`
A. 75
B. b4
C. 4b
D. 57
@Q42 | 1.2 | C | Cả ba phần của for đều trống; điều kiện trống được xem là luôn đúng, nên lặp vô hạn.
T: 5
Q: Biểu thức \`for(;;)\` tạo ra vòng lặp như thế nào?
A. Lỗi biên dịch
B. Vòng lặp thực hiện một lần
C. Vòng lặp vô hạn
D. Vòng lặp không bao giờ thực hiện
@Q43 | 3.2 | B | x là bản sao của a: x = 6 + 8 = 14. y trỏ tới b: *y = 8 + 14 = 22. a không đổi (truyền tham trị), b = 22.
T: 6
Q: Cho biết kết quả in ra khi chạy đoạn chương trình sau:
> void TT(int x, int *y) {
>     x = x + *y;
>     *y = *y + x;
> }
> int main() {
>     int a = 6, b = 8;
>     TT(a, &b);
>     printf("a=%d, b=%d", a, b);
>     return 0;
> }
A. \`a = 6, b = 14\`
B. \`a = 6, b = 22\`
C. \`a = 14, b = 8\`
D. \`a = 6, b = 8\`
@Q44 | 1.1 | A | 30 = 3·8 + 6, hệ 8 là 36.
T: 2
Q: Hãy cho biết giá trị xuất ra màn hình: \`printf("%o \n", 30);\`
A. 36
B. 40
C. 30
D. 20
@Q45 | 2.1 | A | 48 = 110000₂, 12 = 001100₂, OR được 111100₂ = 60 = 0x3c.
T: 3
Q: Giá trị khởi tạo của biến m trong khai báo \`int m = 48 | 12;\` khi biểu diễn ở hệ thập lục phân là:
A. \`0x3c\`
B. \`0x30\`
C. \`0x4\`
D. \`0xc\`
@Q46 | 2 | C | pA2 trỏ tới pA1, pA1 trỏ tới A. \`*pA2\` là pA1 (một địa chỉ), \`**pA2\` mới là giá trị A.
T: 8
S: Slide Ch08, trang 23 – Con trỏ đến con trỏ
Q: Cho con trỏ pA2 đang trỏ tới con trỏ pA1, con trỏ pA1 đang trỏ tới biến nguyên A. Biểu thức nào sau đây lấy giá trị của A và gán vào biến nguyên x?
A. \`int x = *(pA2);\`
B. \`int x = *pA2;\`
C. \`int x = **pA2;\`
D. Tất cả đều đúng
@Q47 | 1.2 | B | 5 > 7 sai nên lấy giá trị sau dấu \`:\` là 7. Toán tử điều kiện ưu tiên cao hơn phép gán.
T: 4
Q: Hãy cho biết giá trị của x sau khi thực hiện lệnh: \`x = 5 > 7 ? 5 : 7;\`
A. 5
B. 7
C. 6
D. Số khác
@Q48 | 1 | C | Trong quá trình thực thi, dữ liệu của chương trình nằm trong RAM.
T: 1
S: Slide Ch03, trang 3
Q: Trong quá trình thực thi chương trình, dữ liệu sẽ được lưu trữ tại:
A. ROM
B. SSD
C. RAM
D. CPU
@Q49 | 2 | D | C không có kiểu string cơ bản; chuỗi được biểu diễn bằng mảng char.
T: 3
S: Slide Ch02, trang 19
Q: Kiểu dữ liệu nào dưới đây không phải là kiểu dữ liệu cơ bản trong C?
A. int
B. char
C. float
D. string
@Q50 | 1 | A | Vùng HEAP (vùng cấp phát động) chứa bộ nhớ người lập trình xin bằng malloc, calloc.
T: 8
S: Slide Ch08, trang 3–5 – Tổ chức bộ nhớ
Q: Hãy chọn phát biểu đúng về bộ nhớ:
A. Vùng HEAP chứa bộ nhớ xin cấp phát động bởi người dùng
B. Vùng nhớ STACK chứa bộ nhớ xin cấp phát động bởi người dùng
C. Vùng nhớ STACK thường có kích thước lớn hơn nhiều so với vùng nhớ HEAP
@Q51 | 2.1 | C | Khi truyền mảng 2 chiều vào hàm, chỉ được bỏ trống kích thước đầu; kích thước cột (10) phải ghi rõ: \`int s[][10]\`.
T: 7
Q: Cách nào sau đây là đúng để định nghĩa tham số của một hàm là một mảng hai chiều, với các phần tử là mảng một chiều gồm 10 số nguyên?
A. \`int s[10][]\`
B. \`int s[][]\`
C. \`int s[][10]\`
D. \`int s[10][10]\`
@Q52 | 2 | C | Mảng 3 hàng × 2 cột lưu theo hàng: {0,1}, {2,3}, {4,5}. array[1][1] là 3.
T: 7
Q: Cho biết kết quả in ra của đoạn chương trình sau:
> int array[3][2] = {0, 1, 2, 3, 4, 5};
> printf("%d", array[1][1]);
A. 2
B. 5
C. 3
D. 4
@Q53 | 1.2 | A | "Do homework" chỉ gồm chữ cái và dấu cách, không bắt đầu hay kết thúc bằng khoảng trắng, nên hợp lệ: trả về -1.
T: 7
Q: Tiêu đề của câu lệnh Add chỉ được chứa chữ thường, chữ hoa, chữ số hoặc các ký tự đặc biệt (khoảng trắng, dấu phẩy, dấu chấm, gạch ngang, hai chấm, '|' và '/'), không được bắt đầu hay kết thúc bằng khoảng trắng. Hàm checkTitle trả về -1 nếu hợp lệ; trả về độ dài hiện tại nếu vượt độ dài tối đa; ngược lại trả về vị trí của ký tự vi phạm đầu tiên.
Q: Với raw_title = "Do homework", output của checkTitle là?
A. -1
B. 2
C. 12
D. 11
@Q54 | 1.2 | A | Ký tự '(' ở vị trí 3 (B=0, u=1, y=2, (=3) không thuộc danh sách cho phép, đây là vi phạm đầu tiên nên trả về 3 (dù tiêu đề còn kết thúc bằng dấu cách).
T: 7
Q: (Cùng quy định tiêu đề như câu trước.) Với raw_title = "Buy(Pencil, Eraser) ", output của checkTitle là?
A. 3
B. 20
C. -1
D. 19
@Q55 | 1.2 | D | Phải so sánh ký tự đầu với dấu cách bằng \`==\` và đặt điều kiện trong ngoặc tròn: \`if (raw_title[0] == ' ')\`.
T: 7
Q: Cho cài đặt của hàm checkTitle như sau. Đoạn code cho ô (a) có thể là:
> int checkTitle(char *raw_title) {
>     int len_raw_title = strlen(raw_title);
>     if (len_raw_title > 100) return len_raw_title;   // vượt độ dài
>     (a) { return 0; }                                // ký tự đầu là dấu cách
>     for (int i = 0; i < len_raw_title; ++i) {
>         if (isLowerLetter(raw_title[i]) || isUpperLetter(raw_title[i]) ||
>             isDigit(raw_title[i]) || inList(raw_title[i], " ,.-:|/")) {
>             (c)
>         } else {
>             return (f);
>         }
>     }
>     if (raw_title[len_raw_title - 1] == ' ') return len_raw_title - 1;
>     return -1;
> }
A. \`if raw_title[0] = ' '\`
B. \`if (raw_title[0] = ' ')\`
C. \`IF (raw_title[0] == ' ')\`
D. \`if (raw_title[0] == ' ')\`
@Q56 | 2.1 | A | Ký tự hợp lệ thì chỉ cần xét tiếp ký tự sau, nên dùng \`continue;\`.
T: 7
Q: (Dùng đoạn code checkTitle ở câu trước.) Đoạn code cho ô (c) có thể là:
A. \`continue;\`
B. \`break;\`
C. \`goto;\`
D. Cả A, B và C đều sai
@Q57 | 2.1 | D | Cần sao chép chuỗi mới vào các trường title, description, time: dùng \`strcpy(đích, nguồn)\`.
T: 7
Q: Cho struct Task { int num; char title[...]; char description[...]; char time[...]; enum Status status; }. Hàm addTask thêm công việc mới vào cuối mảng; công việc đầu tiên có num = 1, các công việc sau có num bằng num của công việc trước cộng 1. Đoạn code cho ô (a) có thể là:
> bool addTask(struct Task *array_tasks, int no_tasks, char *new_title,
>              char *new_description, char *new_time) {
>     if (no_tasks >= MAX_NO_TASKS) return false;
>     /*(a)*/(array_tasks[/*(b)*/].title, new_title);
>     /*(a)*/(array_tasks[/*(b)*/].description, new_description);
>     /*(a)*/(array_tasks[/*(b)*/].time, new_time);
>     array_tasks[/*(b)*/].status = IN_PROGRESS;
>     array_tasks[/*(b)*/].num = /*(c)*/;
>     return true;
> }
A. strlen
B. strcat
C. strtok
D. strcpy
@Q58 | 2.1 | B | Mảng đang có no_tasks phần tử ở chỉ số 0 … no_tasks−1, nên phần tử mới ở chỉ số no_tasks. Số thứ tự bắt đầu từ 1, nên num = no_tasks + 1.
T: 7
Q: (Dùng đoạn code addTask ở câu trước.) Đoạn code cho ô (b) và (c) có thể là:
A. (b) \`no_tasks + 1\`, (c) \`no_tasks + 1\`
B. (b) \`no_tasks\`, (c) \`no_tasks + 1\`
C. (b) \`no_tasks + 1\`, (c) \`no_tasks + 2\`
D. (b) \`no_tasks\`, (c) \`no_tasks\`
@Q59 | 3.1 | C | Khi day về 0: lùi tháng; nếu tháng về 0 thì sang tháng 12 năm trước. Theo đề, tháng chẵn có 30 ngày và tháng lẻ có 31 ngày, nên số ngày là \`30 + month % 2\`. Chỉ phương án C có (b), (c), (d) đúng.
E: Ô (a) phải là lùi tháng (date.month − 1); bản PDF ghi "date.day - 1", có thể do lỗi trích xuất.
T: 7
Q: struct Date { int day; int month; int year; }. Giả sử tháng chẵn có 30 ngày, tháng lẻ có 31 ngày. Hàm getPreviousDate trả về ngày liền trước. Chọn đoạn mã hợp lệ cho (a), (b), (c), (d):
> struct Date getPreviousDate(struct Date date) {
>     struct Date pre_date;
>     pre_date.day = date.day - 1;
>     if (pre_date.day == 0) {
>         pre_date.month = /* (a) */;
>         if (/* (b) */) { pre_date.year = date.year - 1; /* (c) */ }
>         else { pre_date.year = date.year; }
>         pre_date.day = /* (d) */;
>     } else {
>         pre_date.month = date.month; pre_date.year = date.year;
>     }
>     return pre_date;
> }
A. (a) \`date.day - 1\` (b) \`pre_date.month == 1\` (c) (không điền) (d) \`30\`
B. (a) \`date.day\` (b) \`pre_date.month == 1\` (c) \`pre_date.month = 12\` (d) \`31 - pre_date.month % 2\`
C. (a) \`date.day - 1\` (b) \`pre_date.month == 0\` (c) \`pre_date.month = 12\` (d) \`30 + pre_date.month % 2\`
D. (a) \`date.day\` (b) \`pre_date.month == 0\` (c) \`pre_date.month = date.month\` (d) \`30 + pre_date.month % 2\`
@Q60 | 2.1 | A | Mỗi ngày chiếm 5 ô "|MON|": ô 5i và 5i+4 là '|', 3 chữ ở 5i+1…5i+3. Mảng ngày cần độ dài 4 (3 chữ + '\0'). Phải dùng \`strncpy(…, 3)\`: strcpy sẽ chép thêm '\0' vào ô 5i+4, ghi đè dấu '|' vừa đặt và cắt chuỗi.
T: 7
Q: Mảng ký tự display đang toàn dấu cách (trừ ký tự kết thúc). Cần sửa display để \`printf("%s", display);\` in ra |MON||TUE||WED||THU||FRI||SAT||SUN|. Chọn đoạn mã hợp lệ cho (a), (b), (c), (d):
> char day_of_weeks[][/*(a)*/] = {"MON","TUE","WED","THU","FRI","SAT","SUN"};
> for (int i = 0; i < 7; ++i) {
>     display[/*(b)*/] = display[/*(c)*/] = '|';
>     /*(d)*/;
> }
A. (a) 4 (b) \`5*i\` (c) \`5*i+4\` (d) \`strncpy(display + 5*i + 1, day_of_weeks[i], 3)\`
B. Như A, nhưng (d) có thể là strncpy như trên hoặc \`strcpy(display + 5*i + 1, day_of_weeks[i])\`
C. (a) 4 (b) \`5*i\` (c) \`5*i+4\` (d) \`strcpy(display + 5*i + 1, day_of_weeks[i])\`
D. (a) 3 (b) \`i\` (c) \`i+4\` (d) \`strcpy(display + 5*i + 1, day_of_weeks[i])\`
`});
