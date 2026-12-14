/* Bộ câu hỏi: Lý thuyết chuyên sâu · bẫy & chi tiết ít gặp. Sửa trực tiếp phần văn bản bên dưới theo định dạng @ (xem trang Thêm câu hỏi > Định dạng). */
QB.set({"subject": "co1003", "id": "theory-deep", "title": "Lý thuyết chuyên sâu · bẫy & chi tiết ít gặp", "short": "Chuyên sâu", "kind": "theory", "source": "Claude soạn theo chuẩn C (C99/C11) và nội dung slide", "note": "Các câu lý thuyết khó: hành vi không xác định, chuyển kiểu ngầm, những chi tiết hay bị bỏ qua. Lời giải giải thích vì sao, không chỉ kết quả.", raw: String.raw`
@D101 | 1.2 | C | Trình biên dịch chỉ bắt lỗi cú pháp/kiểu. Lỗi logic (thuật toán sai) chương trình vẫn chạy nhưng ra kết quả sai, chỉ phát hiện được khi kiểm thử.
T: 1
S: Slide Ch01, trang 34–35
Q: Loại lỗi nào trình biên dịch KHÔNG thể phát hiện?
A. Thiếu dấu chấm phẩy
B. Dùng biến chưa khai báo
C. Dùng sai công thức, ví dụ tính trung bình bằng \`(a + b) / 3\`
D. Gọi hàm với sai số lượng tham số (khi đã có nguyên mẫu)
@D102 | 1.2 | B | Lỗi "undefined reference" (không tìm thấy định nghĩa) xuất hiện ở bước liên kết (linker: ghép các phần đã biên dịch lại): có nguyên mẫu nên biên dịch qua, nhưng không tìm thấy thân hàm foo ở đâu.
T: 1
S: Slide Ch01, trang 35
Q: Chương trình có nguyên mẫu \`int foo(int);\` và gọi \`foo(3)\` nhưng không có định nghĩa hàm foo ở đâu cả. Lỗi xảy ra ở bước nào?
A. Tiền xử lý
B. Liên kết (linker)
C. Biên dịch
D. Không có lỗi, foo trả về 0
@D103 | 1.1 | A | Bù hai là cách máy lưu số âm: lấy 00000001, đảo hết các bit rồi cộng 1, ra 11111111.
T: 1
Q: Biểu diễn 8 bit theo bù hai của số −1 là:
A. 11111111
B. 10000001
C. 11111110
D. 01111111
@D201 | 1.7 | D | Với \`%s\`, phần độ chính xác (precision, số sau dấu chấm) giới hạn số ký tự được in: chỉ in "ab"; độ rộng 5 nên thêm 3 dấu cách bên trái.
T: 2
Q: Lệnh \`printf("[%5.2s]", "abcdef");\` in ra gì? (dấu \`_\` là dấu cách)
A. \`[abcdef]\`
B. \`[ab]\`
C. \`[abcde]\`
D. \`[___ab]\`
@D202 | 1.7 | C | Sau \`scanf("%d")\`, ký tự '\n' do phím Enter vẫn nằm trong bộ đệm (buffer: vùng nhớ tạm chứa dữ liệu gõ vào). \`%c\` không bỏ qua khoảng trắng nên đọc ngay '\n'. Sửa bằng \`scanf(" %c", &c)\`.
T: 2
Q: Người dùng gõ \`5\` Enter rồi \`x\` Enter cho đoạn mã \`scanf("%d", &n); scanf("%c", &c);\`. Biến c nhận giá trị gì?
A. 'x'
B. '5'
C. '\n'
D. Chương trình dừng chờ nhập
@D203 | 1.7 | B | \`fflush\` chỉ được định nghĩa cho luồng xuất (output); gọi với stdin (luồng nhập) là hành vi không xác định (chuẩn C không quy định kết quả), dù vài trình biên dịch như MSVC vẫn cho chạy.
T: 2
Q: Phát biểu nào đúng về \`fflush(stdin)\`?
A. Là cách chuẩn và an toàn để xóa bộ đệm bàn phím
B. Là hành vi không xác định theo chuẩn C, không nên dùng
C. Gây lỗi biên dịch
D. Xóa nội dung màn hình
@D204 | 1.7 | A | getchar trả về int để chứa được cả 256 giá trị ký tự lẫn EOF (End Of File, thường là −1). Lưu vào char thì không phân biệt được EOF với một ký tự thật.
T: 2
Q: Vì sao nên khai báo \`int c = getchar();\` thay vì \`char c = getchar();\`?
A. Để phân biệt được giá trị EOF với mọi ký tự hợp lệ
B. Vì getchar chỉ đọc được chữ số
C. Vì char không lưu được chữ cái
D. Không có khác biệt
@D205 | 1.7 | C | \`%d\` báo printf đọc một int, nhưng lại truyền vào double; printf không tự đổi kiểu nên đây là hành vi không xác định, thường in ra số rác.
T: 2
Q: Lệnh \`printf("%d", 3.5);\` sẽ:
A. In 3
B. In 4
C. Gây hành vi không xác định (thường in ra giá trị rác)
D. Lỗi biên dịch
@D301 | 2.1 | B | Trong C, hằng ký tự như 'a' có kiểu int, nên sizeof('a') = sizeof(int), thường là 4.
T: 3
Q: Trong C, \`sizeof('a')\` thường bằng bao nhiêu (int 4 byte)?
A. 1
B. 4
C. 2
D. 8
@D302 | 2.4 | D | So sánh int với unsigned (số không dấu): −1 bị đổi thành unsigned là 4294967295, lớn hơn 1, nên \`i < u\` sai và in B.
T: 3
Q: Kết quả của đoạn mã sau là gì?
> int i = -1;
> unsigned int u = 1;
> if (i < u) printf("A");
> else printf("B");
A. A
B. Lỗi biên dịch
C. Không xác định
D. B
@D303 | 2.4 | A | Tràn số nguyên có dấu là hành vi không xác định (chuẩn C không quy định kết quả). Số không dấu thì quay vòng: vượt quá giá trị lớn nhất sẽ quay về 0.
T: 3
Q: Phát biểu nào đúng về tràn số trong C?
A. Tràn số có dấu là hành vi không xác định; số không dấu quay vòng theo modulo 2ⁿ
B. Cả hai đều quay vòng, INT_MAX + 1 luôn bằng INT_MIN
C. Cả hai đều gây lỗi biên dịch
D. Tràn số không dấu là hành vi không xác định
@D304 | 2.4 | C | Từ C99, phép chia nguyên làm tròn về 0: 7 / −2 = −3. Phần dư cùng dấu với số bị chia: 7 % −2 = 1 (vì −3·−2 + 1 = 7).
T: 3
Q: Theo chuẩn C99, giá trị của \`7 / -2\` và \`7 % -2\` lần lượt là:
A. −4 và −1
B. −3 và −1
C. −3 và 1
D. −4 và 1
@D305 | 2.4 | B | 0.1, 0.2, 0.3 không biểu diễn chính xác trong nhị phân; 0.1 + 0.2 ra 0.30000000000000004 nên phép so sánh bằng sai (0). Hãy so \`fabs(a - b) < 1e-9\`.
T: 3
Q: Biểu thức \`0.1 + 0.2 == 0.3\` (kiểu double) có giá trị:
A. 1
B. 0
C. Lỗi biên dịch
D. Phụ thuộc vào hệ điều hành
@D306 | 2.4 | D | Biểu thức bên trong sizeof không được chạy, sizeof chỉ xem kiểu của nó, nên a++ không xảy ra: a vẫn là 5.
T: 3
Q: Kết quả in ra là gì?
> int a = 5;
> int s = sizeof(a++);
> printf("%d", a);
A. 6
B. 4
C. Lỗi biên dịch
D. 5
@D307 | 2.4 | A | Hai số unsigned char được tự đổi lên int trước khi cộng (integer promotion) nên r = 300. Gán 300 vào unsigned char (chỉ chứa 0–255) thì quay vòng: 300 − 256 = 44.
T: 3
Q: Cho \`unsigned char a = 200, b = 100;\`. Giá trị của \`int r = a + b;\` và \`unsigned char c = a + b;\` lần lượt là:
A. 300 và 44
B. 44 và 44
C. 300 và 300
D. 44 và 300
@D308 | 2.4 | C | Câu lệnh sửa i hai lần mà C không quy định lần nào xảy ra trước, nên là hành vi không xác định: mỗi trình biên dịch có thể ra kết quả khác.
T: 3
Q: Câu lệnh \`i = i++ + 1;\` trong C là:
A. Tăng i thêm 2
B. Tăng i thêm 1
C. Hành vi không xác định
D. Lỗi biên dịch
@D309 | 2.1 | B | \`char\` không ghi rõ signed (có dấu) hay unsigned (không dấu) thì tùy trình biên dịch quyết định. Nếu có dấu, 200 vượt quá 127 nên thành −56; nếu không dấu thì in 200.
T: 3
Q: Đoạn \`char c = 200; printf("%d", c);\` in ra gì?
A. Luôn là 200
B. Phụ thuộc trình biên dịch: −56 nếu char có dấu, 200 nếu không dấu
C. Luôn là −56
D. Lỗi biên dịch
@D401 | 3.2 | A | \`a < b < c\` được tính là \`(a < b) < c\`: (3 < 2) = 0, rồi 0 < 1 = 1 nên điều kiện đúng.
T: 4
Q: Với a = 3, b = 2, c = 1, điều kiện \`if (a < b < c)\` có giá trị:
A. Đúng (1)
B. Sai (0)
C. Lỗi biên dịch
D. Không xác định
@D402 | 3.2 | D | \`x == 1 || 2\` là \`(x == 1) || 2\`; vì 2 khác 0 nên biểu thức luôn đúng với mọi x.
T: 4
Q: Điều kiện \`if (x == 1 || 2)\` đúng khi nào?
A. Chỉ khi x bằng 1 hoặc 2
B. Chỉ khi x bằng 1
C. Không bao giờ
D. Với mọi giá trị x
@D403 | 3.2 | B | Trước C23, nhãn case phải đứng trước một câu lệnh; khai báo không phải câu lệnh nên \`case 1: int x = 5;\` báo lỗi. Sửa bằng cách bọc trong ngoặc: \`case 1: { int x = 5; ... }\`.
T: 4
Q: Đoạn mã sau (chuẩn C99/C11) có vấn đề gì?
> switch (n) {
>     case 1: int x = 5; printf("%d", x); break;
>     default: break;
> }
A. Không có vấn đề gì
B. Lỗi biên dịch: khai báo không được đứng ngay sau nhãn case; cần bọc khối \`{ }\`
C. Lỗi khi chạy
D. x luôn bằng 0
@D404 | 3.2 | C | Hai nhãn case trùng giá trị là lỗi biên dịch.
T: 4
Q: Điều gì xảy ra khi một switch có hai nhãn \`case 2:\` trùng nhau?
A. Chỉ nhãn đầu tiên được dùng
B. Chỉ nhãn cuối được dùng
C. Lỗi biên dịch
D. Cả hai nhãn đều được thực hiện
@D501 | 3.3 | A | i là unsigned (không dấu) nên \`i >= 0\` luôn đúng. Khi i = 0 rồi i--, i quay vòng thành 4294967295: vòng lặp vô hạn.
T: 5
Q: Vòng lặp \`for (unsigned int i = 3; i >= 0; i--) printf("%u ", i);\` chạy như thế nào?
A. Lặp vô hạn
B. In 3 2 1 0 rồi dừng
C. In 3 2 1 rồi dừng
D. Lỗi biên dịch
@D502 | 3.3 | D | 0.1f không lưu chính xác được ở hệ nhị phân nên sau 10 lần cộng, f lệch 1.0f một chút: \`f != 1.0f\` có thể luôn đúng và vòng lặp không dừng.
T: 5
Q: Vì sao không nên viết \`for (float f = 0; f != 1.0f; f += 0.1f)\`?
A. float không dùng được trong vòng for
B. Vòng lặp luôn chạy đúng 10 lần nên thừa
C. Lỗi biên dịch
D. Do sai số dấu phẩy động, f có thể không bao giờ bằng đúng 1.0f nên vòng lặp không dừng
@D503 | 3.3 | B | \`n--\` so sánh giá trị cũ rồi mới giảm: kiểm tra 3, 2, 1 (đúng), 0 (sai) nên thân chạy 3 lần. Lần kiểm tra cuối vẫn giảm n nên n = −1.
T: 5
Q: Sau đoạn \`int n = 3, c = 0; while (n--) c++;\`, giá trị của c và n là:
A. c = 3, n = 0
B. c = 3, n = −1
C. c = 4, n = −1
D. c = 2, n = 0
@D601 | 4.1 | C | Trước C23, \`int f();\` nghĩa là "chưa nói số tham số", nên trình biên dịch không kiểm tra lời gọi \`f(1, 2)\`. \`int f(void);\` mới là "không có tham số".
T: 6
Q: Trong C (trước C23), khác biệt giữa \`int f();\` và \`int f(void);\` là:
A. Hoàn toàn giống nhau
B. \`int f();\` là lỗi cú pháp
C. \`int f();\` không khai báo danh sách tham số nên không được kiểm tra; \`int f(void);\` khẳng định hàm không nhận tham số
D. \`int f(void);\` nhận một tham số kiểu void
@D602 | 4.3 | A | Biến cục bộ bị hủy khi hàm trả về, nên con trỏ trả về trỏ vào vùng nhớ đã bị thu hồi (dangling pointer: con trỏ treo); dùng nó là hành vi không xác định.
T: 6
Q: Hàm sau có lỗi gì?
> int *makeNum() {
>     int x = 42;
>     return &x;
> }
A. Trả về địa chỉ biến cục bộ đã bị hủy: con trỏ treo, dùng nó là hành vi không xác định
B. Không có lỗi
C. Lỗi biên dịch vì không được trả về con trỏ
D. x được tự chuyển sang heap
@D603 | 4.3 | D | Thứ tự tính các đối số của hàm không được chuẩn quy định, và sửa i hai lần trong cùng lời gọi là hành vi không xác định.
T: 6
Q: Với \`int i = 1; printf("%d %d", i++, i++);\`, kết quả là:
A. Luôn là \`1 2\`
B. Luôn là \`2 1\`
C. Luôn là \`1 1\`
D. Hành vi không xác định, phụ thuộc trình biên dịch
@D604 | 4.4 | B | \`static\` đặt ngoài mọi hàm làm biến chỉ dùng được trong tệp .c đó; tệp khác không thể truy cập bằng \`extern\`.
T: 6
S: Slide Ch06, trang 8–11
Q: Khai báo \`static int counter = 0;\` ở NGOÀI mọi hàm trong file a.c có tác dụng gì?
A. counter được khởi tạo lại mỗi lần dùng
B. counter chỉ được dùng trong file a.c; file khác không thể truy cập bằng extern
C. counter trở thành hằng số
D. counter được cấp phát trên heap
@D605 | 4.1 | C | C không có tham số mặc định (default argument: tự điền giá trị khi gọi thiếu); đó là tính năng của C++.
T: 6
Q: Khai báo \`int sum(int a, int b = 0);\` trong C sẽ:
A. Cho phép gọi sum(5)
B. Gán b = 0 nếu b âm
C. Gây lỗi biên dịch vì C không hỗ trợ tham số mặc định
D. Tương đương \`int sum(int a);\`
@D701 | 5.3 | A | \`char *s = "hello"\` trỏ vào hằng chuỗi nằm ở vùng nhớ chỉ đọc; sửa nó là hành vi không xác định (thường làm chương trình bị dừng vì lỗi truy cập bộ nhớ).
T: 7
Q: Đoạn nào sau đây gây hành vi không xác định?
A. \`char *s = "hello"; s[0] = 'H';\`
B. \`char s[] = "hello"; s[0] = 'H';\`
C. \`char s[6]; strcpy(s, "hello"); s[0] = 'H';\`
D. \`char *s = malloc(6); strcpy(s, "hello"); s[0] = 'H';\`
@D702 | 5.3 | B | \`char a[5] = "hello";\` hợp lệ trong C: 5 ký tự vừa đủ mảng nên không còn chỗ cho '\0'. Mảng đó không phải chuỗi hợp lệ; printf("%s") sẽ đọc tràn.
T: 7
Q: Phát biểu nào đúng về \`char a[5] = "hello";\` trong C?
A. Lỗi biên dịch vì thiếu chỗ cho '\0'
B. Hợp lệ, nhưng a không có '\0' nên không phải là chuỗi kết thúc đúng
C. Trình biên dịch tự mở rộng a lên 6 phần tử
D. a chỉ chứa "hell" và '\0'
@D703 | 5.2 | C | Mảng không gán trực tiếp được (\`a = b\` báo lỗi). Nhưng struct gán được, và phép gán sao chép cả mảng bên trong struct.
T: 7
Q: Cho \`int a[3], b[3] = {1,2,3};\` và \`struct S { int v[3]; } x, y = {{1,2,3}};\`. Câu lệnh nào hợp lệ?
A. \`a = b;\`
B. Cả \`a = b;\` và \`x = y;\`
C. Chỉ \`x = y;\`, và nó sao chép cả mảng v
D. Không câu nào hợp lệ
@D704 | 5.3 | D | strncpy chép đúng n ký tự; nếu nguồn dài hơn hoặc bằng n, nó KHÔNG thêm '\0'. Phải tự gán \`d[n] = '\0'\`.
T: 7
Q: Sau \`char d[10]; strncpy(d, "abcdef", 3);\`, phát biểu nào đúng?
A. d chứa chuỗi "abc" kết thúc đúng
B. d chứa "abcdef"
C. Lỗi biên dịch
D. d chứa 'a','b','c' nhưng KHÔNG có '\0' theo sau (phần còn lại là rác)
@D705 | 2.6 | B | Trình biên dịch chèn byte đệm (padding) để int nằm ở địa chỉ chia hết cho 4: 1 byte char + 3 byte đệm + 4 byte int = 8.
T: 7
Q: Trên máy thông thường (int 4 byte), \`sizeof(struct { char c; int i; })\` thường bằng:
A. 5
B. 8
C. 4
D. 6
@D706 | 2.6 | C | C không định nghĩa toán tử == cho struct (vì có byte đệm); phải so sánh từng trường.
T: 7
Q: Với hai biến \`struct Point p, q;\`, biểu thức \`p == q\`:
A. So sánh từng trường
B. So sánh địa chỉ
C. Gây lỗi biên dịch
D. Luôn bằng 1
@D707 | 5.3 | A | strtok ghi '\0' đè lên ký tự phân cách ngay trong chuỗi gốc, nên chuỗi gốc bị thay đổi.
T: 7
Q: Phát biểu nào đúng về \`strtok(s, ",")\`?
A. Nó sửa chuỗi s, thay dấu phân cách bằng '\0'
B. Nó không thay đổi s
C. Nó trả về bản sao mới cấp phát trên heap
D. Dùng được an toàn với \`char *s = "a,b,c";\`
@D801 | 6.1 | B | Dấu * gắn với từng biến, không gắn với kiểu: \`int *p, q;\` khai báo p là con trỏ và q là int thường.
T: 8
Q: Khai báo \`int *p, q;\` tạo ra:
A. Hai con trỏ p và q
B. p là con trỏ int, q là biến int thường
C. Lỗi biên dịch
D. p là int, q là con trỏ
@D802 | 6.2 | D | Ngoặc ưu tiên: \`int (*p)[4]\` là "p là con trỏ, trỏ tới mảng 4 int". Không có ngoặc, \`int *p[4]\` là "mảng 4 phần tử, mỗi phần tử là con trỏ int".
T: 8
Q: Khác biệt giữa \`int *p[4];\` và \`int (*q)[4];\` là:
A. Hoàn toàn giống nhau
B. p là con trỏ tới mảng 4 int; q là mảng 4 con trỏ
C. Cả hai đều là mảng 2 chiều
D. p là mảng 4 con trỏ int; q là con trỏ tới một mảng 4 int
@D803 | 6.2 | C | a và &a cùng giá trị địa chỉ nhưng khác kiểu: a + 1 tiến 1 int (4 byte), &a + 1 tiến cả mảng (5 · 4 = 20 byte).
T: 8
Q: Cho \`int a[5];\` bắt đầu tại địa chỉ 1000 (int 4 byte). Giá trị của \`a + 1\` và \`&a + 1\` lần lượt là:
A. 1004 và 1004
B. 1001 và 1020
C. 1004 và 1020
D. 1004 và 1008
@D804 | 6.3 | A | Nếu realloc thất bại, nó trả về NULL nhưng không giải phóng vùng cũ. Gán thẳng vào p làm mất địa chỉ cũ, gây rò rỉ bộ nhớ. Nên dùng biến tạm: \`int *t = realloc(p, n); if (t) p = t;\`.
T: 8
Q: Vì sao viết \`p = realloc(p, n * sizeof(int));\` là nguy hiểm?
A. Nếu realloc trả về NULL, địa chỉ vùng nhớ cũ bị mất và gây rò rỉ bộ nhớ
B. realloc luôn xóa dữ liệu cũ
C. realloc không được dùng với int
D. Gây lỗi biên dịch
@D805 | 6.3 | B | Chuẩn C quy định \`free(NULL)\` không làm gì cả, nên hoàn toàn an toàn.
T: 8
Q: Lời gọi \`free(NULL);\` sẽ:
A. Làm chương trình sập
B. Không làm gì cả, hoàn toàn hợp lệ
C. Giải phóng toàn bộ heap
D. Gây lỗi biên dịch
@D806 | 6.2 | D | Chuẩn C không cho cộng trừ trên \`void*\` vì không biết mỗi phần tử rộng bao nhiêu byte (GCC tự cho phép và coi là 1 byte).
T: 8
Q: Với \`void *p = malloc(10);\`, biểu thức \`p + 1\` theo chuẩn C:
A. Tăng 1 byte
B. Tăng 4 byte
C. Tăng 10 byte
D. Không hợp lệ, vì void không có kích thước (GCC cho phép như phần mở rộng)
@D807 | 6.2 | A | \`const int * const p\`: cả giá trị được trỏ tới lẫn chính con trỏ đều không đổi được. Đọc từ phải sang trái: p là con trỏ hằng tới int hằng.
T: 8
S: Slide Ch08, trang 22
Q: Với \`const int * const p = &x;\`, câu lệnh nào hợp lệ?
A. \`int y = *p;\`
B. \`*p = 5;\`
C. \`p = &y;\`
D. \`p++;\`
@D901 | 7.3 | C | Macro thay chữ nguyên văn: \`2 * MAX(3, 4)\` thành \`2 * 3 > 4 ? 3 : 4\`, tức \`(6 > 4) ? 3 : 4\` = 3. Phải bọc ngoặc toàn bộ thân macro.
T: 9
S: Slide Ch09, trang 29–31
Q: Với \`#define MAX(a, b) a > b ? a : b\`, giá trị của \`2 * MAX(3, 4)\` là:
A. 8
B. 6
C. 3
D. 4
@D902 | 7.3 | B | Dấu \`;\` thuộc về phần thay thế: \`int a[N];\` thành \`int a[10;];\`, gây lỗi biên dịch.
T: 9
Q: Với \`#define N 10;\` thì khai báo \`int a[N];\` sẽ:
A. Tạo mảng 10 phần tử
B. Gây lỗi biên dịch vì được thay thành \`int a[10;];\`
C. Tạo mảng 11 phần tử
D. Bị bỏ qua
@D903 | 7.3 | D | \`#include "file.h"\` tìm trước ở thư mục chứa file nguồn hiện tại rồi mới tới thư mục hệ thống; \`<file.h>\` tìm thẳng trong thư mục hệ thống.
T: 9
S: Slide Ch06, trang 27
Q: Khác biệt giữa \`#include "my.h"\` và \`#include <my.h>\` là:
A. Không có khác biệt
B. Dấu ngoặc kép chỉ dùng cho thư viện chuẩn
C. Dấu < > tìm ở thư mục hiện tại trước
D. Dấu ngoặc kép tìm ở thư mục của file nguồn trước rồi mới tới thư mục hệ thống; < > tìm thẳng trong thư mục hệ thống
@D904 | 7.2 | A | Trên Windows, chế độ văn bản tự đổi '\n' thành cặp "\r\n" (về đầu dòng + xuống dòng) khi ghi, nên ra 2 byte.
T: 9
S: Slide Ch09, trang 8
Q: Trên Windows, ghi một ký tự '\n' vào tập tin mở bằng chế độ "w" (văn bản) sẽ tạo ra bao nhiêu byte trên đĩa?
A. 2 byte (\r\n)
B. 1 byte
C. 0 byte
D. 4 byte
@D905 | 7.2 | C | Dữ liệu ghi được giữ trong bộ đệm (buffer: vùng nhớ tạm) trước; fclose mới đẩy hết xuống đĩa. Nếu chương trình dừng đột ngột trước đó, dữ liệu có thể mất.
T: 9
S: Slide Ch09, trang 10
Q: Vì sao phải gọi fclose sau khi ghi tập tin?
A. Để xóa tập tin
B. Để đổi chế độ sang đọc
C. Để đẩy dữ liệu còn trong bộ đệm xuống đĩa và giải phóng tài nguyên; nếu không, dữ liệu có thể chưa được ghi
D. Không cần, hệ điều hành luôn ghi ngay
@D906 | 7.3 | B | fread trả về số PHẦN TỬ đọc được đầy đủ (không phải số byte). So với tham số count để biết đọc đủ hay đã hết tập tin hoặc lỗi.
T: 9
S: Slide Ch09, trang 26
Q: Giá trị trả về của \`fread(buf, sizeof(int), 10, fp)\` là:
A. Số byte đọc được
B. Số phần tử (int) đọc được đầy đủ, tối đa 10
C. Luôn bằng 0 khi thành công
D. Kích thước tập tin
`});
