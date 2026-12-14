/* Bộ câu hỏi: Đề ôn tập 2024–2025 · Mã 4100. Sửa trực tiếp phần văn bản bên dưới theo định dạng @ (xem trang Thêm câu hỏi > Định dạng). */
QB.set({"subject": "co1003", "id": "exam-4100", "title": "Đề ôn tập 2024–2025 · Mã 4100", "short": "Đề 4100", "kind": "exam", "duration": 80, "source": "Studocu – Programming Fundamentals CO1003 Question Sheet Review (có đáp án chính thức)", "note": "Đề gốc 50 câu tiếng Anh, có bảng đáp án. Câu 28 (lưu đồ) bị bỏ vì bản PDF không có hình. Hai câu 35 và 39 có đáp án chính thức mâu thuẫn với kết quả chạy thật, đã ghi chú trong lời giải.", raw: String.raw`
@Q01 | 1.1 | D | \`double\` là số thực dấu chấm động (floating point: số thực lưu dạng phần số và số mũ) độ chính xác kép, chiếm 8 byte.
T: 3
S: Slide Ch03, trang 16 – Kiểu số thực
Q: What is the value of \`sizeof(double)\`?
A. 2
B. 4
C. 6
D. 8
@Q02 | 3.1 | B | Toán tử so sánh tính từ trái sang phải: \`c > b\` là 30 > 20 cho ra 1, rồi \`1 > a\` là 1 > 10 cho ra 0 (sai), nên in FALSE.
T: 4
Q: Indicate the output of the following program:
> int a = 10, b = 20, c = 30;
> if (c > b > a) printf("TRUE");
> else printf("FALSE");
A. TRUE
B. FALSE
C. Compiler error
D. A blank output
@Q03 | 3.2 | B | i nhận các giá trị 2, 5, 8, 11, 14 (dừng khi i = 17), nên lệnh gán chạy 5 lần.
T: 5
Q: In the following program, how many times will the assignment statement \`count = count + 1;\` be executed?
> for (i = 2; i <= 14; i += 3)
>     count = count + 1;
A. 2
B. 5
C. 13
D. 14
@Q04 | 3.2 | C | Lần đầu i = 0 vào case 0 và rơi xuyên (không có break): +5 → 5, +2 → 7, +5 → 12, default +4 → 16, in 16. Sau i++ là 17, không khớp case nào nên vào default: 21, in 21. Sau i++ là 22 ≥ 20 nên dừng.
T: 4
Q: Indicate the output of the following program:
> int i = 0;
> for (i = 0; i < 20; i++) {
>     switch (i) {
>         case 0: i += 5;
>         case 1: i += 2;
>         case 5: i += 5;
>         default: i += 4;
>     }
>     printf("%d ", i);
> }
A. \`5 10 15 20\`
B. \`7 12 17 22\`
C. \`16 21\`
D. \`20 21\`
@Q05 | 3.2 | B | Tổng 1 + 2 + … + 768 = 768 · 769 / 2 = 295296 (điều kiện là i < 769 nên không cộng 769).
T: 5
Q: Indicate the output of the following program:
> int i = 1, sum = 0;
> for (i = 1; i < 769; i++) sum += i;
> printf("%d", sum);
A. 296065
B. 295296
C. 768
D. 770
@Q06 | 2.2 | C | \`strcat\` nối s2 vào cuối s1 mà không thêm dấu cách, nên s1 thành "StringQuiz".
T: 7
Q: Indicate the output of the following program:
> char *s1 = (char *)malloc(50);
> char *s2 = (char *)malloc(50);
> strcpy(s1, "String"); strcpy(s2, "Quiz");
> strcat(s1, s2);
> printf("%s", s1);
A. String
B. String Quiz
C. StringQuiz
D. STRINGQUIZ
@Q07 | 2.1 | D | Phần tử thứ ba có chỉ số 2, nên viết \`*(p+2) = 50\` (tương đương \`p[2] = 50\`).
T: 8
Q: Which statement should fill the empty space to assign the value 50 to the third element of array a?
> int a[] = {10, 20, 30};
> int *p = a;
> // empty space
A. \`p+3 = 50\`
B. \`*(p+3) = 50\`
C. \`*p+2 = 50\`
D. \`*(p+2) = 50\`
@Q08 | 2.2 | B | do…while kiểm tra điều kiện ở cuối nên thân vòng lặp luôn chạy ít nhất 1 lần; while kiểm tra trước nên có thể không chạy lần nào.
T: 5
S: Slide Ch05, trang 19
Q: Which of the following statements about while and do…while is correct?
A. They are exactly the same.
B. The statements in the body of the do…while loop are executed at least once.
C. The statements in the body of the while loop are executed at least once.
D. When the loop condition is not satisfied from the beginning, the statements in the body of both the while loop and the do…while loop are not executed.
@Q09 | 2.1 | D | \`x *= (y + 2) + 3\` nghĩa là \`x = x * ((4 + 2) + 3) = 3 · 9 = 27\`. Vế phải được tính trọn trước khi nhân.
T: 3
Q: What is the value of x after the following program segment is executed?
> int x = 3, y = 4;
> x *= (y + 2) + 3;
A. 3
B. 9
C. 21
D. 27
@Q10 | 2.1 | A | Chỉ số bắt đầu từ 0: P(0) R(1) O(2) G(3) R(4) A(5) M(6). In str[2] đến str[6] là "OGRAM".
T: 7
Q: Indicate the output of the following program:
> char str[] = "PROGRAMMING";
> int k;
> for (k = 2; k <= 6; k++) printf("%c", str[k]);
A. OGRAM
B. PROGRAMMING
C. ROGRA
D. ROGRAM
@Q11 | 2.2 | C | \`%f\` mặc định in 6 chữ số thập phân và giữ dấu âm: -25.670000.
T: 2
Q: Indicate the output of the following command:
> printf("|%f|\n", -25.67);
A. \`|25.670000|\`
B. \`|-25,670000|\`
C. \`|-25.670000|\`
D. \`|-25.67|\`
@Q12 | 3.1 | D | Khai báo \`int a[][]\` bỏ trống cả hai kích thước là lỗi biên dịch: với mảng nhiều chiều chỉ được bỏ trống kích thước đầu tiên (phải viết \`int a[][2]\`).
T: 7
Q: Indicate the output of the following program:
> int a[][] = {{1,2},{3,4}}, i, j;
> for (i = 0; i < 2; i++)
>     for (j = 0; j < 2; j++) printf("%d ", a[i][j]);
A. \`1 2 3 4\`
B. \`4 3 2 1\`
C. \`0 0 0 0\`
D. Another answer.
@Q13 | 2.1 | B | Chế độ "w" là ghi (write), thêm "b" là nhị phân (binary), nên viết "wb".
T: 9
S: Slide Ch09, trang 8 – Chế độ mở tập tin
Q: Suppose we declare \`FILE *fp;\`. Which statement opens a binary file named abc.txt in write mode?
A. \`fp = fopen("abc.txt", "wr");\`
B. \`fp = fopen("abc.txt", "wb");\`
C. \`fp = fopen("abc.txt", "wbin");\`
D. \`fp = fopen("abc.txt", "b");\`
@Q14 | 2.1 | D | 400 = 6·64 + 2·8 + 0 nên hệ 8 là 620; 400 = 1·256 + 9·16 + 0 nên hệ 16 là 190.
T: 2
Q: What does the following code output?
> printf("%o-", 400); printf("%X\n", 400);
A. \`190-620\`
B. \`620-180\`
C. \`610-190\`
D. \`620-190\`
@Q15 | 2.1 | C | 20 << 2 = 80 = 1010000₂; 10 = 0001010₂; OR từng bit: 1011010₂ = 90.
T: 3
Q: Indicate the output of the following program segment:
> printf("%d", (20 << 2) | 10);
A. 1
B. 80
C. 90
D. 100
@Q16 | 2.2 | C | p trỏ tới a[1] = 4. Cộng *(p+0), *(p+1), *(p+2) = 4 + 6 + 8 = 18 vào b = 1, được 19.
T: 8
Q: After executing the code below, what is the value of b?
> int a[] = {2, 4, 6, 8, 10}, b = 1, i, *p = &a[1];
> for (i = 0; i < 3; i++) b += *(p + i);
A. 17
B. 18
C. 19
D. 20
@Q17 | 2.1 | B | \`scanf\` đọc double phải dùng \`%lf\`. Với printf, \`%f\` và \`%lf\` đều in được double.
T: 2
Q: The format specifier when reading/writing a \`double\` with scanf/printf is:
A. \`%d\`
B. \`%lf\`
C. \`%f\`
D. \`%c\`
@Q18 | 3.1 | C | Cú pháp for phải có đủ 2 dấu chấm phẩy trong ngoặc; \`for ( ) ;\` thiếu cả hai nên là lỗi cú pháp, không phải vòng lặp.
T: 5
S: Slide Ch05, trang 25
Q: Which of the following statements is NOT an infinite loop?
A. \`for (int i = 0; ; i++);\`
B. \`for ( ; ; );\`
C. \`for ( );\`
D. \`while (1);\`
@Q19 | 2.1 | D | C không có toán tử AND bằng chữ và không hiểu \`5 < a < 15\` theo nghĩa toán học (sẽ so sánh từ trái sang phải). Phải viết \`a > 5 && a < 15\`.
T: 3
Q: To express "a is greater than 5 and a is less than 15", which expression do we use?
A. \`15 > a > 5\`
B. \`5 < a < 15\`
C. \`a < 15 AND a > 5\`
D. \`a > 5 && a < 15\`
@Q20 | 3.1 | A | Điều kiện dùng biến i ngoài: 3, 2, 1 là đúng nên lặp 3 lần. Trong thân, \`int i = 100\` là biến mới che biến ngoài; giảm còn 99 rồi in. Kết quả "99 99 99".
T: 5
Q: Indicate the output of the following program:
> int i = 3;
> while (i--) { int i = 100; i--; printf("%d ", i); }
A. \`99 99 99\`
B. \`99 98 97\`
C. \`2 2 2\`
D. Infinite loop.
@Q21 | 2.2 | A | \`c + 1\` in 6 nhưng không đổi c; \`c\` in 5; \`c++\` in giá trị cũ 5 rồi mới tăng. Kết quả 655.
T: 3
Q: Indicate the output of the following program segment:
> int c = 5;
> printf("%d", c + 1); printf("%d", c); printf("%d", c++);
A. 655
B. 678
C. 667
D. 668
@Q22 | 1 | D | Input 25: in "***" (3 dấu). Input 24 → 13 (12 lần) mỗi lần "**" được 24 dấu. Input 12 → 1 (12 lần) mỗi lần "*" được 12 dấu. Tổng 39, không có trong các phương án.
T: 1
Q: Given the pseudocode below. If 25 is assigned to input, how many \`*\` symbols are written?
> Read input
> while input > 0
>     if (input > 0 and input <= 12) Write *
>     else if (input > 12 and input <= 24) Write **
>     else if (input > 24 and input <= 30) Write ***
>     endif
>     input = input - 1
> End while
A. 3
B. 75
C. 25
D. There is no correct answer.
@Q23 | 2.2 | D | Sau \`free(p1)\`, vùng nhớ đã trả lại hệ thống nhưng p2 vẫn trỏ tới đó (dangling pointer: con trỏ treo), nên \`*p2 = 5\` ở Line5 là truy cập vùng nhớ đã giải phóng.
T: 8
Q: Which statement about the following program segment is correct?
> int *p1 = (int*) malloc(sizeof(int)); // Line1
> int *p2 = p1;                         // Line2
> *p2 = 5;                              // Line3
> free(p1);                             // Line4
> *p2 = 5;                              // Line5
A. Câu lệnh Line1 bị lỗi cú pháp
B. Câu lệnh Line2 bị lỗi cú pháp
C. Câu lệnh Line3 bị lỗi cú pháp
D. Câu lệnh Line5 truy cập vào vùng nhớ đã được giải phóng
@Q24 | 2.2 | C | p trỏ tới i, nên \`*p = *p + 5\` sửa trực tiếp i thành 15. i và *p là cùng một ô nhớ.
T: 8
Q: Indicate the output of the following program:
> int i = 10, *p;
> p = &i;
> *p = *p + 5;
> printf("i=%d, *p=%d", i, *p);
A. \`i=10, *p=10\`
B. \`i=10, *p=15\`
C. \`i=15, *p=15\`
D. \`i=15, *p=10\`
@Q25 | 2.1 | C | Biểu thức trả về số lớn nhất trong x, y, z. Chỉ bộ (3, 4, 2) có max = 4.
T: 4
Q: Which set of values x, y, z makes a equal to 4 after the statement below?
> a = (x > y) ? ((x > z) ? x : z) : ((y > z) ? y : z);
A. x = 6, y = 5, z = 3
B. x = 6, y = 3, z = 5
C. x = 3, y = 4, z = 2
D. x = 5, y = 4, z = 5
@Q26 | 1.1 | A | Chỉ IV đúng. Mã giả không phải ngôn ngữ lập trình, và có thể viết bằng tiếng Anh, tiếng Việt hay ngôn ngữ tự nhiên khác.
T: 1
S: Slide Ch01, trang 40–41 – Mã giả
Q: How many of the following four statements about pseudocode are correct?
Q: I. Pseudocode is a programming language. II. Pseudocode can only be written in the Latin language. III. Pseudocode can only be written in English. IV. Pseudocode can be written in English or Vietnamese.
A. 1
B. 2
C. 3
D. 4
@Q27 | 1.1 | A | Thứ tự phát triển: ngôn ngữ máy (dãy bit) → hợp ngữ (dạng gợi nhớ) → ngôn ngữ cấp cao (C, Java…).
T: 1
S: Slide Ch01, trang 25–30
Q: What is the chronological order of programming language development?
A. Machine language, assembly language, high-level language.
B. Assembly language, high-level language, machine language.
C. Assembly language, machine language, high-level language.
D. High-level language, machine language, assembly language.
@Q29 | 1.1 | A | Khi chạy, chương trình và dữ liệu được nạp vào RAM (bộ nhớ chính).
T: 1
S: Slide Ch01, trang 22 – Bộ nhớ chính
Q: Which computer part holds the data and executable code when running a program?
A. RAM
B. Monitor
C. Keyboard
D. CPU
@Q30 | 2.2 | C | \`*\` và \`%\` cùng mức ưu tiên, tính trái sang phải: 2·13 = 26, 26 % 7 = 5; 19/4 = 4 (chia nguyên). 5 + 4 = 9.
T: 3
S: Slide Ch03, trang 40 – Ôn tập
Q: In C, the expression \`2 * 13 % 7 + 19 / 4\` has the value:
A. 6
B. 10
C. 9
D. 9.75
@Q31 | 3.1 | C | enum đánh số từ 0: R = 0, G = 1, B = 2. Vậy a = 0, b = 2, c = 1. \`%d\` in số chứ không in tên.
T: 3
Q: Indicate the output of the following program:
> enum colors {R, G, B, Y, W};
> enum colors a = R, b = B, c = G;
> printf("%d-%d-%d", a, b, c);
A. \`R-B-G\`
B. \`0-1-2\`
C. \`0-2-1\`
D. Another result.
@Q32 | 3.1 | A | i = 2: x[3] = 3. i = 3: x[x[3]] = x[3] → x[3] = 3. i = 4: x[5] = 5. i = 5: x[5] = 5. Mảng thành 1 2 3 3 5 5 7 8.
T: 7
Q: Indicate the output of the following program:
> int x[] = {1,2,3,4,5,6,7,8}, i;
> for (i = 2; i < 6; ++i) x[x[i]] = x[i];
> for (i = 0; i < 8; ++i) printf("%d ", x[i]);
A. \`1 2 3 3 5 5 7 8\`
B. \`1 2 3 4 5 6 7 8\`
C. \`8 7 6 5 4 3 2 1\`
D. \`1 2 3 5 4 6 7 8\`
@Q33 | 3.1 | C | Vòng ngoài duyệt từng hàng, vòng trong đi cột từ 2 về 0, nên mỗi hàng in ngược: 3 2 1, 6 5 4, 9 8 7.
T: 7
Q: Indicate the output of the following program:
> int i, j, a[3][3] = {{1,2,3},{4,5,6},{7,8,9}};
> for (i = 0; i < 3; i++)
>     for (j = 2; j >= 0; j--) printf("%d ", a[i][j]);
A. \`1 2 3 4 5 6 7 8 9\`
B. \`1 4 7 2 5 8 3 6 9\`
C. \`3 2 1 6 5 4 9 8 7\`
D. \`9 8 7 6 5 4 3 2 1\`
@Q34 | 2.2 | C | Chú thích một dòng bắt đầu bằng \`//\`.
T: 2
S: Slide Ch02, trang 4 – Chú thích
Q: Which of the following is a valid comment in C?
A. \`#This is a comment\`
B. \`/*This is a comment\`
C. \`// This is a comment\`
D. \`_This is a comment\`
@Q35 | 2.2 | D | Đếm số lần chạy vòng trong: i = 10 → 9 lần, i = 8 → 7, i = 6 → 5, i = 4 → 3. Tổng 9 + 7 + 5 + 3 = 24.
E: Bảng đáp án chính thức chọn D (34), nhưng chạy thật ra 24, không khớp phương án nào. Nhiều khả năng đề in nhầm 24 thành 34. Hãy nhớ cách đếm, đừng học thuộc con số.
V: claude
T: 5
Q: Find the value of count after executing the following code.
> int i, j, count = 0;
> for (i = 10; i >= 4; i -= 2)
>     for (j = 1; j < i; j++) count = count + 1;
A. 21
B. 22
C. 23
D. 34
@Q36 | 3.2 | A | func3(8,2) = 1 + func3(6,2) = 2 + func3(4,2) = 3 + func3(2,2) = 4 + func3(0,2) = 4 + 0. Hàm đếm số lần trừ được n, tức 8 / 2 = 4.
T: 6
Q: What is the value of \`func3(8, 2)\`, where func3 is described below?
> int func3(int m, int n) {
>     if (m < n) return 0;
>     else return 1 + func3(m - n, n);
> }
A. 4
B. 6
C. 8
D. 10
@Q37 | 2.1 | D | \`fclose\` chỉ nhận đúng một tham số \`FILE *\`, nên \`fclose(fp, ft)\` là lỗi biên dịch. Muốn đóng cả hai phải gọi fclose hai lần.
T: 9
Q: After the code below is executed, which file will be closed?
> FILE *fp, *ft;
> fp = fopen("a.txt", "r");
> ft = fopen("b.txt", "r");
> fclose(fp, ft);
A. Only a.txt
B. Only b.txt
C. Both a.txt and b.txt
D. Compiler error.
@Q38 | 2.1 | A | sin và cos trong C tính theo radian, không phải độ: sin(45 rad) ≈ 0.8509, cos(45 rad) ≈ 0.5253, tổng ≈ 1.376226.
T: 6
Q: Which value is the output of the following command closest to?
> printf("%f", sin(45) + cos(45));
A. 1.376226
B. 1.414214
C. 1
D. 0
@Q39 | 2.2 | A | Với i từ -5 đến -1: i < 0 nên vào nhánh else, tăng i rồi \`continue\` bỏ qua printf. Khi i = 0 thì \`break\`. Lệnh printf không bao giờ chạy: 0 lần.
E: Bảng đáp án chính thức ghi D (1 lần), nhưng lần theo code thì printf không bao giờ được gọi. Đáp án đúng theo chạy thật là A.
V: claude
T: 5
Q: How many times is the phrase "CProQuiz" printed after the program below is executed?
> int i = -5;
> while (i <= 5) {
>     if (i >= 0) break;
>     else { i++; continue; }
>     printf("CProQuiz");
> }
A. 0 times
B. 5 times
C. 10 times
D. Only 1 time
@Q40 | 3.2 | D | \`else\` luôn ghép với \`if\` gần nhất chưa có else, tức \`if (b > c)\`. Vậy s2 chạy khi a > b đúng và b > c sai (b <= c).
T: 4
Q: When is statement s2 executed?
> if (a > b) if (b > c) s1; else s2;
A. \`a <= b\`
B. \`b > c\`
C. \`a >= c\` and \`a <= b\`
D. \`a > b\` and \`b <= c\`
@Q41 | 3.2 | D | f1 truyền tham trị nên không đổi a, b. f2 truyền địa chỉ nên hoán đổi b và c: b = 6, c = 5. c - a - b = 5 - 4 - 6 = -5.
T: 6
S: Slide Ch06, trang 13–16 – Truyền tham số
Q: Indicate the output of the following program:
> #include <stdio.h>
> void f1(int a, int b) { int c; c = a; a = b; b = c; }
> void f2(int *a, int *b) { int c; c = *a; *a = *b; *b = c; }
> void main() {
>     int a = 4, b = 5, c = 6;
>     f1(a, b); f2(&b, &c);
>     printf("%d", c - a - b);
> }
A. 3
B. 5
C. -3
D. -5
@Q42 | 2.1 | B | \`fgets(str, 7, fp)\` đọc tối đa 6 ký tự "you ar" nhưng không in. Vòng while đọc từng đoạn 5 ký tự và in phần còn lại: "e a good programmer".
T: 9
S: Slide Ch09, trang 14 – fgets
Q: Suppose the file demo.txt contains the text: you are a good programmer. Indicate the output of the following code:
> FILE *fp; char str[80];
> fp = fopen("demo.txt", "r");
> if (fp == NULL) printf("NULL");
> fgets(str, 7, fp);
> while (fgets(str, 6, fp) != NULL) printf("%s", str);
> fclose(fp);
A. you are a good programmer
B. e a good programmer
C. you ar
D. you are
@Q43 | 3.2 | B | Không có ngoặc nhọn nên else chỉ gồm \`a += 1;\`. Câu \`b -= 1;\` nằm ngoài if-else nên luôn chạy. a = 7, b = 9.
T: 4
Q: Indicate the output of the following program:
> int a = 8, b = 10;
> if (a > 5) a -= 1;
> else a += 1; b -= 1;
> printf("%d, %d", a, b);
A. \`7, 10\`
B. \`7, 9\`
C. \`9, 9\`
D. \`10, 10\`
@Q44 | 3.2 | D | Nhãn case phải là hằng số nguyên lúc biên dịch. \`arr[0]\` là phần tử mảng, không phải hằng, nên chương trình lỗi biên dịch.
T: 4
S: Slide Ch04, trang 22 – switch-case
Q: Indicate the output of the following program:
> int check = 20, arr[] = {10, 20, 30};
> switch (check) {
>     case arr[0]: printf("CPro ");
>     case arr[1]: printf("Quiz ");
>     case arr[2]: printf("CProQuiz");
> }
A. Quiz
B. Quiz CProQuiz
C. CPro
D. Another result.
@Q45 | 2.2 | B | Hợp lệ: \`Main\` (khác \`main\` vì phân biệt hoa thường), \`_abc123\`, \`aaa\`. Không hợp lệ: \`abc -123\` (có dấu cách và dấu trừ), \`1a2b3c\` (bắt đầu bằng số). Có 3 tên hợp lệ.
T: 3
S: Slide Ch03, trang 12 – Quy tắc đặt tên
Q: Given the declaration \`int Main, abc -123, _abc123, aaa, 1a2b3c;\` Which statement is correct?
A. Only 4 variables are valid.
B. Only 3 variables are valid.
C. Only 2 variables are valid.
D. There is no correct answer.
@Q46 | 3.2 | B | \`if (x == 2);\` có dấu chấm phẩy nên thân if là câu lệnh rỗng; \`x = 0;\` luôn chạy. Sau đó x == 3 sai nên x += 2, được 2.
T: 4
Q: Indicate the output of the following program:
> int x = 3;
> if (x == 2); x = 0;
> if (x == 3) x++;
> else x += 2;
> printf("x = %d", x);
A. \`x=0\`
B. \`x=2\`
C. \`x=4\`
D. \`x=10\`
@Q47 | 3.2 | B | no = 10/5 = 2, rồi c = 4: 2/4 = 0, sau đó luôn 0. Vòng dừng khi c về 0. In 0.
T: 5
Q: Indicate the output of the following program:
> int c = 5, no = 10;
> do { no /= c; } while (--c);
> printf("%d\n", no);
A. 1
B. 0
C. 2
D. Another result.
@Q48 | 3.2 | D | Mỗi vòng n giảm 2 (một lần trong printf, một lần ở bước lặp): in 9 7 5 3 1. Sau khi in 1, n thành -1, khác 0, nên vòng lặp không dừng: lặp vô hạn.
T: 5
Q: Indicate the output of the following program:
> int n;
> for (n = 9; n != 0; n--) printf("%d ", n--);
A. \`9 7 5 3 1\`
B. \`9 8 7 6 5 4 3 2 1\`
C. \`9 7 5 3\`
D. Another result.
@Q49 | 1.2 | B | 072 (bát phân) = 58; 72; 0x72 = 114; 0110 (bát phân) = 72; 0x48 = 72. Có 3 phần tử bằng 72.
T: 3
S: Slide Ch03, trang 4 – Giá trị cố định
Q: How many elements with the value 72 are there in the following array?
> int A[] = {072, 72, 0x72, 0110, 0x48};
A. 2
B. 3
C. 4
D. 5
@Q50 | 2.2 | B | Điểm là số thập phân trong [0, 10], nên phải dùng kiểu số thực float.
T: 3
Q: Which data type is most suitable for storing the final score of a subject? Suppose the score is a decimal number in the range [0, 10].
A. int
B. float
C. char
D. short
`});
