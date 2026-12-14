/* Bộ câu hỏi: Chương 4 – Cấu trúc rẽ nhánh. Sửa trực tiếp phần văn bản bên dưới theo định dạng @ (xem trang Thêm câu hỏi > Định dạng). */
QB.set({"subject": "co1003", "id": "bank-ch4", "title": "Chương 4 – Cấu trúc rẽ nhánh", "short": "Ngân hàng", "kind": "bank", "ch": 4, "source": "Ngân hàng câu hỏi CO1003", raw: String.raw`
@C041 | 3.3 | B | Dấu \`;\` ngay sau \`if (...)\` là câu lệnh rỗng nên \`if\` không điều khiển gì. Khối \`{ ... }\` và \`printf("B")\` luôn chạy.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     int x = 3;
>     if (x > 5);
>     {
>         printf("A");
>     }
>     printf("B");
> }
A. \`B\`
B. \`AB\`
C. \`A\`
D. Không in gì
@C042 | 3.2 | D | \`else\` luôn gắn với \`if\` gần nhất (\`y > 5\`). x > 5 đúng, y > 5 sai nên in Q.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     int x = 8, y = 3;
>     if (x > 5)
>         if (y > 5)
>             printf("P");
>     else
>         printf("Q");
> }
A. \`P\`
B. \`PQ\`
C. Không in gì
D. \`Q\`
@C043 | 3.2 | A | Cặp ngoặc \`{ }\` khép \`if (y > 5)\` lại nên \`else\` gắn với \`if (x > 5)\`. x > 5 đúng nên bỏ qua else, y > 5 sai nên không in gì.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     int x = 8, y = 3;
>     if (x > 5) {
>         if (y > 5)
>             printf("P");
>     }
>     else
>         printf("Q");
> }
A. Không in gì
B. \`Q\`
C. \`P\`
D. \`PQ\`
@C044 | 3.3 | C | Ba lệnh \`if\` độc lập, \`else\` chỉ thuộc \`if (s >= 70)\`. s >= 80 in B, s >= 70 đúng in C, else bị bỏ qua.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     int s = 80;
>     if (s >= 90) printf("A");
>     if (s >= 80) printf("B");
>     if (s >= 70) printf("C");
>     else printf("D");
> }
A. \`B\`
B. \`BCD\`
C. \`BC\`
D. \`C\`
@C045 | 3.3 | B | k = 2 vào case 2: in b, chạy tiếp sang case 3: in c rồi gặp break.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     int k = 2;
>     switch (k) {
>         case 1: printf("a");
>         case 2: printf("b");
>         case 3: printf("c"); break;
>         case 4: printf("d");
>         default: printf("e");
>     }
> }
A. \`b\`
B. \`bc\`
C. \`bcde\`
D. \`abc\`
@C046 | 3.3 | A | \`case MID\` có giá trị 3 nên khớp với v = 3 (so theo giá trị, không theo vị trí trong enum).
Q: Kết quả xuất ra của chương trình sau là gì?
> enum Level { LOW = 1, MID = 3, HIGH = 5 };
> void main() {
>     int v = 3;
>     switch (v) {
>         case LOW: printf("L"); break;
>         case MID: printf("M"); break;
>         case HIGH: printf("H"); break;
>         default: printf("?");
>     }
> }
A. \`M\`
B. \`H\`
C. \`?\`
D. \`L\`
@C048 | 3.3 | C | \`x = 0\` là phép gán, giá trị biểu thức là 0 (false) nên chạy else in N, sau đó x = 0.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     int x = 5;
>     if (x = 0)
>         printf("Z");
>     else
>         printf("N");
>     printf("%d", x);
> }
A. \`N5\`
B. \`Z0\`
C. \`N0\`
D. \`Z5\`
@C049 | 3.3 | A | Không có ngoặc nên \`if\` chỉ điều khiển \`a += 2\`. Lệnh \`a *= 3\` luôn chạy: a = 2·3 = 6.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     int a = 2;
>     if (a > 5)
>         a += 2;
>         a *= 3;
>     printf("%d", a);
> }
A. \`6\`
B. \`2\`
C. \`12\`
D. \`4\`
@C050 | 3.3 | D | \`x--\` so sánh với giá trị cũ 4 (4 > 3 đúng) rồi x giảm còn 3, nên in 3.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     int x = 4;
>     if (x-- > 3)
>         printf("%d", x);
>     else
>         printf("%d", x * 10);
> }
A. \`4\`
B. \`30\`
C. \`40\`
D. \`3\`
@C051 | 3.4 | B | 6.5 không nhỏ hơn 6.5 (bỏ qua nhánh TB) và nhỏ hơn 8.0 nên rơi vào nhánh K.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     float diem = 6.5f;
>     if (diem < 5.0f) printf("Y");
>     else if (diem < 6.5f) printf("TB");
>     else if (diem < 8.0f) printf("K");
>     else if (diem < 9.5f) printf("G");
>     else printf("XS");
> }
A. \`TB\`
B. \`K\`
C. \`G\`
D. \`XS\`
@C053 | 3.3 | A | \`switch\` chỉ nhận biểu thức kiểu số nguyên (hoặc dẫn xuất qua typedef) hoặc enum. \`float\` không dùng được.
Q: Biến nào sau đây không thể dùng làm biểu thức điều khiển của câu lệnh \`switch\`?
A. \`float score;\`
B. \`int menu;\`
C. \`char ch;\`
D. \`enum Color c;\`
@C054 | 3.3 | C | Câu lệnh phức (compound statement) là nhiều câu lệnh gom trong cặp ngoặc \`{ ... }\` và được xem như một câu lệnh.
Q: Phát biểu nào sau đây mô tả đúng câu lệnh phức (compound statement)?
A. Là câu lệnh chỉ gồm dấu \`;\` và không làm gì.
B. Là câu lệnh khai báo nhiều biến cùng kiểu trên một dòng.
C. Là nhiều câu lệnh được đặt trong cặp ngoặc \`{ ... }\`.
D. Là câu lệnh kết thúc bằng dấu hai chấm như \`case 1:\`.
@C055 | 3.3 | D | Điều kiện của \`if\` là biểu thức luận lý hoặc biểu thức chuyển được sang luận lý: khác 0 là true, bằng 0 là false.
Q: Phát biểu nào sau đây về biểu thức điều kiện của câu lệnh \`if\` là đúng?
A. Bắt buộc phải là một phép so sánh như \`a > b\`, các biểu thức khác không dùng được.
B. Chỉ nhận giá trị \`1\` mới được xem là true, các giá trị khác đều là false.
C. Phải là biến kiểu \`bool\` thì mới dùng được làm điều kiện của \`if\`.
D. Là biểu thức luận lý hoặc chuyển được sang luận lý, giá trị khác 0 là true.
@C056 | 3.3 | B | Đặt \`case 2:\` ngay sau \`case 1:\` thì hai nhãn dùng chung thân lệnh \`t = 1;\`, vì n = 1 không có \`break\` nên chạy tiếp xuống.
Q: Điền vào chỗ trống để \`t = 1\` được thực hiện khi n bằng 1 hoặc 2.
> switch (n) {
>     case 1:
>     ____
>         t = 1; break;
>     case 3: t = 2; break;
> }
A. \`default:\`
B. \`case 2:\`
C. \`case 1, 2:\`
D. \`case 2: break;\`
@C057 | 3.3 | C | Khi không có case nào khớp thì chạy câu lệnh \`default\` (nếu có) rồi thoát khỏi switch.
Q: Khi giá trị biểu thức trong \`switch\` không khớp với \`case\` nào, chương trình thực hiện điều gì?
A. Báo lỗi và dừng chương trình ngay ở thời điểm chạy.
B. Luôn chạy \`case\` đầu tiên của câu lệnh switch.
C. Thực thi câu lệnh của \`default\` nếu có rồi thoát khỏi switch.
D. Bỏ qua toàn bộ các câu lệnh còn lại của chương trình.
@C058 | 3.1 | A | \`do ... while\` là cấu trúc lặp. \`if\`, \`if-else\` và \`switch\` là các cấu trúc rẽ nhánh.
Q: Cấu trúc nào sau đây thuộc nhóm điều khiển lặp, không thuộc nhóm rẽ nhánh?
A. \`do ... while\`
B. \`switch\`
C. \`if-else\`
D. \`if\`
@C059 | 3.3 | D | Cú pháp đúng là \`if (điều kiện) lệnh; else lệnh;\`: điều kiện nằm trong ngoặc tròn và câu lệnh trước \`else\` phải kết thúc bằng \`;\`.
Q: Đoạn nào sau đây viết đúng cú pháp if-else trong C?
A. \`if x > 0 printf("P"); else printf("N");\`
B. \`if (x > 0) printf("P") else printf("N");\`
C. \`if (x > 0) then printf("P");\`
D. \`if (x > 0) printf("P"); else printf("N");\`
@C060 | 3.4 | B | \`switch-case\` hợp với việc chọn theo từng giá trị nguyên cụ thể, như số thứ tự mục menu người dùng nhập.
Q: Bài toán nào sau đây phù hợp nhất để dùng \`switch-case\`?
A. Xếp loại học sinh theo điểm số thực thuộc các khoảng.
B. Thực hiện chức năng ứng với mục menu mà người dùng chọn bằng một số nguyên.
C. Kiểm tra tháng nhập vào có nằm ngoài đoạn từ 1 đến 12 hay không.
D. Xác định phương trình bậc 2 có nghiệm hay không dựa trên \`delta\` thực.
@C062 | 3.3 | D | \`a++\` in 6 rồi a = 7; \`++a\` làm a = 8 rồi in 8. Trong khối \`{ }\`, \`a = 8\` là biến mới che biến ngoài: \`++a\` in 9 và không đổi biến ngoài, nên cuối cùng in 8.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     int a = 6;
>     printf("%d ", a++);
>     printf("%d ", ++a);
>     {
>         int a = 8;
>         printf("%d ", ++a);
>     }
>     printf("%d", a);
> }
A. \`6 8 9 9\`
B. \`7 8 9 8\`
C. \`6 8 8 8\`
D. \`6 8 9 8\`
@C063 | 3.3 | C | \`x++ < 6\` so sánh giá trị cũ 5 (đúng) rồi x = 6, nên \`++y\` in 9. Tiếp theo \`x > 6\` sai nên chạy \`else\`: \`y++\` in giá trị hiện tại 9. Kết quả \`99\`.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     int x = 5, y = 8;
>     if (x++ < 6)
>         printf("%d", ++y);
>     if (x > 6)
>         printf("%d", --y);
>     else
>         printf("%d", y++);
> }
A. \`8\`
B. \`9\`
C. \`99\`
D. \`98\`
@C065 | 3.2 | B | Chuỗi else-if dừng ở điều kiện đúng đầu tiên: 4.0 < 9.5 đúng nên in G, các nhánh sau bị bỏ qua dù 4.0 < 5.0 cũng đúng. Phải xét điều kiện nhỏ nhất trước.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     float diem = 4.0f;
>     if (diem < 9.5f) printf("G");
>     else if (diem < 8.0f) printf("K");
>     else if (diem < 5.0f) printf("Y");
> }
A. \`Y\`
B. \`G\`
C. \`GKY\`
D. \`KY\`
@C066 | 3.3 | A | Mọi giá trị khác 0 (kể cả âm) đều là true: \`a\` đúng in A; \`b = 0\` sai; \`a && !b\` là true && true nên in C. Kết quả \`AC\`.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     int a = -3, b = 0;
>     if (a) printf("A");
>     if (b) printf("B");
>     if (a && !b) printf("C");
> }
A. \`AC\`
B. \`C\`
C. \`ABC\`
D. \`A\`
@C067 | 3.3 | D | \`x > 3\` đúng nên \`||\` đoản mạch, \`++y\` không được thực hiện. In A rồi in y = 0, ra \`A0\`.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     int x = 5, y = 0;
>     if (x > 3 || ++y > 0)
>         printf("A");
>     printf("%d", y);
> }
A. \`A1\`
B. \`0\`
C. \`1\`
D. \`A0\`
@C068 | 3.3 | C | n = 2 vào \`case 2\` in B, không có \`break\` nên chạy tiếp vào \`default\` in C (default không phải điểm dừng). Ra \`BC\`.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     int n = 2;
>     switch (n) {
>         case 1: printf("A");
>         case 2: printf("B");
>         default: printf("C");
>     }
> }
A. \`B\`
B. \`ABC\`
C. \`BC\`
D. \`C\`
@C070 | 3.4 | C | Tháng hợp lệ từ 1 đến 12, nên tháng sai khi nhỏ hơn 1 HOẶC lớn hơn 12 (chỉ cần một trong hai điều kiện, dùng \`||\`).
Q: Điều kiện nào sau đây phát hiện đúng mọi trường hợp tháng nhập sai (tháng hợp lệ từ 1 đến 12)?
A. \`thang < 0 || thang > 12\`
B. \`thang < 1 && thang > 12\`
C. \`thang < 1 || thang > 12\`
D. \`thang < 1 || thang >= 12\`
@C071 | 3.3 | D | Các \`case\` xếp liền nhau dùng chung một thân lệnh, nên \`j = i\` chạy khi i bằng 1, 2 hoặc 3, tức \`i == 1 || i == 2 || i == 3\`.
Q: Câu lệnh \`switch\` sau tương đương với câu lệnh nào dưới đây?
> switch (i) {
>     case 1:
>     case 2:
>     case 3: j = i; break;
> }
A. \`if (i >= 1 || i <= 3) j = i;\`
B. \`if (i == 1 && i == 2 && i == 3) j = i;\`
C. \`if (i == 1) j = i;\`
D. \`if (i == 1 || i == 2 || i == 3) j = i;\`
@C072 | 3.3 | A | \`(a > b) ? a : b\` chọn \`a\` khi điều kiện đúng và \`b\` khi sai, giống hệt \`if (a > b) x = a; else x = b;\`.
Q: Câu lệnh nào sau đây tương đương với \`x = (a > b) ? a : b;\`?
A. \`if (a > b) x = a; else x = b;\`
B. \`if (a > b) x = b; else x = a;\`
C. \`if (a > b) x = a; x = b;\`
D. \`x = (a > b);\`
@C073 | 3.4 | D | Khi a = 0 phương trình thành bậc 1, mà công thức nghiệm có chia cho 2a nên không dùng được.
Q: Vì sao chương trình giải phương trình bậc 2 phải kiểm tra \`a == 0\` trước khi tính nghiệm theo \`delta\`?
A. Vì khi a bằng 0 thì delta luôn âm nên phương trình vô nghiệm.
B. Vì \`scanf\` không đọc được giá trị 0 vào biến kiểu \`float\`.
C. Vì C không cho phép nhân một số với 0 trong biểu thức delta.
D. Vì khi a bằng 0 phương trình suy biến thành bậc 1, công thức nghiệm bậc 2 không còn dùng được.
@C074 | 3.3 | B | Mọi \`switch\` đều viết lại được bằng \`if-else\`, nhưng \`if-else\` còn xét được khoảng giá trị và số thực, \`switch\` thì không.
Q: Phát biểu nào sau đây so sánh \`switch\` và \`if-else\` là đúng?
A. \`switch\` luôn chạy nhanh hơn \`if-else\` nên nên thay mọi chuỗi \`if-else\` bằng \`switch\`.
B. Mọi \`switch\` đều viết lại được bằng chuỗi \`if-else\`, nhưng chiều ngược lại không phải lúc nào cũng làm được.
C. \`switch\` dùng được cho điều kiện theo khoảng giá trị như điểm từ 5 đến 6.5.
D. \`if-else\` không thể dùng với biểu thức có giá trị kiểu số nguyên.
@C075 | 3.3 | C | Vế trái của phép gán phải là một biến (chỗ để lưu giá trị). \`x + 1\` chỉ là một giá trị tính ra nên không gán vào được.
Q: Câu lệnh nào sau đây không hợp lệ (gây lỗi biên dịch)?
A. \`x = x + 1;\`
B. \`x += x * x;\`
C. \`x + 1 = x;\`
D. \`x = y = 3;\`
`});
