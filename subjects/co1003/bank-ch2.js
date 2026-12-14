/* Bộ câu hỏi: Chương 2 – Cấu trúc chương trình C. Sửa trực tiếp phần văn bản bên dưới theo định dạng @ (xem trang Thêm câu hỏi > Định dạng). */
QB.set({"subject": "co1003", "id": "bank-ch2", "title": "Chương 2 – Cấu trúc chương trình C", "short": "Ngân hàng", "kind": "bank", "ch": 2, "source": "Ngân hàng câu hỏi CO1003", raw: String.raw`
@C001 | 1.4 | B | \`//\` vô hiệu dòng in \`2\`; khối \`/* */\` vô hiệu cả hai dòng in \`4\` và \`5\`. Còn lại in 1, 3, 6.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     printf("1");
>     // printf("2");
>     printf("3"); /* printf("4");
>     printf("5"); */
>     printf("6");
> }
A. \`123456\`
B. \`136\`
C. \`1356\`
D. \`1236\`
@C002 | 1.7 | D | Trong chuỗi C, \`\\u005c\` là một **escape sequence** (cách viết ký tự đặc biệt bằng dấu \`\u005c\`), nghĩa là một dấu \`\u005c\`. Nên chuỗi thật là \`10\%d\`; printf thay \`%d\` bằng 5 và in \`\u005c\` nguyên vẹn, ra \`10\5\`.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     printf("10\\%d", 5);
> }
A. \`10\\5\`
B. \`105\`
C. \`10\%d\`
D. \`10\5\`
@C003 | 1.7 | A | \`%5d\` canh phải trong 5 vị trí: \`___42\`. \`%-5d\` canh trái: \`42___\`.
Q: Kết quả xuất ra của chương trình sau là gì? (dấu \`_\` trong đáp án là một dấu cách)
> void main() {
>     printf("|%5d|%-5d|", 42, 42);
> }
A. \`|___42|42___|\`
B. \`|42___|___42|\`
C. \`|00042|42___|\`
D. \`|___42|___42|\`
@C005 | 1.6 | B | \`a / b\` là chia nguyên: 9/2 = 4, rồi mới gán cho \`x\`, ra \`4.0\`.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     int a = 9, b = 2;
>     float x;
>     x = a / b;
>     printf("%.1f", x);
> }
A. \`4.5\`
B. \`4.0\`
C. \`5.0\`
D. \`0.5\`
@C006 | 1.6 | D | \`a\` là \`float\` nên \`a / b\` là chia thực: 9.0/2 = 4.5.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     float a = 9, x;
>     int b = 2;
>     x = a / b;
>     printf("%.1f", x);
> }
A. \`4.0\`
B. \`5.0\`
C. \`0.5\`
D. \`4.5\`
@C009 | 1.7 | D | Trong chuỗi, \`\x41\` là ký tự có mã 41 ở hệ 16 (= 65 = \`A\`), \`\102\` là ký tự có mã 102 ở hệ 8 (= 66 = \`B\`), cuối cùng là \`C\`.
Q: Biết mã ASCII của \`'A'\` là 65 và \`'B'\` là 66. Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     printf("\x41\102C");
> }
A. \`A102C\`
B. \`41102C\`
C. \`AfC\`
D. \`ABC\`
@C011 | 1.4 | B | \`#include\` là chỉ thị tiền xử lý, nạp nội dung \`stdio.h\` trước khi biên dịch.
Q: Phát biểu nào sau đây mô tả đúng chỉ thị \`#include <stdio.h>\`?
A. Là lệnh thực thi khi chương trình chạy để mở bàn phím và màn hình cho \`main\`.
B. Là chỉ thị tiền xử lý, báo cho trình biên dịch nạp thư viện nhập xuất chuẩn vào trước.
C. Là hàm chuẩn dùng để xuất dữ liệu có định dạng ra màn hình console.
D. Là chú thích cho biết thư viện đang dùng, hoàn toàn không ảnh hưởng quá trình biên dịch.
@C012 | 1.7 | C | Cần độ rộng 3 để \`7\` được đệm 2 dấu cách phía trước: \`%3d\`.
Q: Điền vào chỗ trống để lệnh sau xuất ra \`|__7|\` (dấu \`_\` là một dấu cách).
> printf("|%___d|", 7);
A. \`-3\`
B. \`03\`
C. \`3\`
D. \`7\`
@C013 | 1.4 | D | Chương trình C bắt buộc có một và chỉ một \`main\`, và chạy từ đó.
Q: Phát biểu nào sau đây về hàm \`main()\` là đúng?
A. Chương trình bắt đầu chạy từ hàm được định nghĩa đầu tiên trong tệp nguồn.
B. Chương trình có thể có nhiều hàm \`main\` và chỉ chạy hàm \`main\` đầu tiên.
C. Chương trình có thể không cần \`main\` nếu chỉ cần có \`#include <stdio.h>\`.
D. Chương trình phải có một và chỉ một hàm \`main\`, và bắt đầu chạy từ hàm này.
@C014 | 1.4 | A | Từ khóa đứng trước tên hàm là kiểu trả về: \`int\` trả về số nguyên, \`void\` không trả về gì.
Q: Trong \`int main()\` và \`void main()\`, từ khóa đứng trước tên hàm cho biết điều gì?
A. \`int\` cho biết hàm trả về một số nguyên, \`void\` cho biết hàm không trả về gì.
B. \`int\` cho biết hàm không trả về gì, \`void\` cho biết hàm trả về một số nguyên.
C. \`int\` và \`void\` đều cho biết hàm trả về số nguyên, chỉ khác nhau cách viết.
D. \`int\` và \`void\` đều là kiểu của tham số được truyền vào hàm.
@C015 | 1.5 | C | Tên hàm bắt đầu bằng động từ; tiền tố \`is\` dùng cho hàm kiểm tra điều kiện.
Q: Một hàm kiểm tra số nguyên có phải số nguyên tố hay không. Tên nào phù hợp nhất với quy tắc đặt tên hàm?
A. \`PRIME_NUMBER\`
B. \`g_prime_number\`
C. \`is_prime_number\`
D. \`prime_number\`
@C016 | 1.7 | B | \`scanf\` cần địa chỉ vùng nhớ để lưu giá trị, nên phải viết \`&x\`.
Q: Với khai báo \`int x;\`, câu lệnh \`scanf("%d", x);\` mắc lỗi nào?
A. Thiếu dấu phẩy ngăn cách giữa chuỗi định dạng và tên biến \`x\` trong lời gọi hàm.
B. Thiếu toán tử \`&\`, nên \`scanf\` không có địa chỉ vùng nhớ của \`x\` để lưu giá trị nhập.
C. Chuỗi định dạng phải là \`"%f"\` thì mới nhập được dữ liệu cho kiểu \`int\`.
D. Phải thêm \`\n\` vào cuối chuỗi định dạng thì \`scanf\` mới đọc đủ dữ liệu.
@C017 | 1.6 | A | C không hỗ trợ \`string\` trực tiếp, chuỗi được hiện thực bằng mảng ký tự (in bằng \`%s\`).
Q: Phát biểu nào sau đây về chuỗi ký tự (string) trong C là đúng?
A. C không có kiểu string trực tiếp; chuỗi được hiện thực bằng kiểu mảng.
B. C có sẵn kiểu \`string\` được khai báo trong thư viện \`stdio.h\`.
C. Chuỗi trong C là một biến \`char\` duy nhất, viết trong cặp dấu nháy đơn.
D. Chuỗi trong C chỉ in được bằng đặc tả \`%c\`, mỗi lần một ký tự.
@C018 | 1.5 | D | Theo quy tắc đặt tên, hằng toàn cục viết toàn bộ chữ hoa, các từ nối bằng \`_\`.
Q: Theo gợi ý phong cách lập trình, khai báo nào phù hợp nhất cho một hằng toàn cục?
A. \`const int g_max_size = 5;\`
B. \`const int max_size = 5;\`
C. \`const int MaxSize = 5;\`
D. \`const int MAX_SIZE = 5;\`
@C019 | 1.6 | B | Hậu tố \`f\` ở cuối số thực báo đây là kiểu \`float\`. Số thực không có hậu tố mặc định là \`double\`.
Q: Giá trị ghi trực tiếp (literal constant) nào sau đây có kiểu \`float\`?
A. \`15.5\`
B. \`15.5f\`
C. \`15\`
D. \`"15.5"\`
@C020 | 1.7 | C | 255 = \`ff\` (hệ 16, chữ thường), 8 = \`10\` (hệ 8).
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     printf("%x %o", 255, 8);
> }
A. \`FF 10\`
B. \`ff 8\`
C. \`ff 10\`
D. \`377 10\`
`});
