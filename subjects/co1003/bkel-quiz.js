/* Bộ câu hỏi: BKEL · Quiz ôn tập. Sửa trực tiếp phần văn bản bên dưới theo định dạng @ (xem trang Thêm câu hỏi > Định dạng). */
QB.set({"subject": "co1003", "id": "bkel-quiz", "title": "BKEL · Quiz ôn tập", "short": "BKEL Quiz", "kind": "bank", "verified": false, "source": "BKEL – Quiz ôn tập tự do và Review Quiz, lớp CO1003", "note": "Gộp từ hai lần làm Quiz ôn tập trên BKEL (bỏ câu trùng và các câu đọc code quá cơ bản). Trang xem lại không hiện đáp án đúng nên đáp án và lời giải do Claude giải.", raw: String.raw`
@C001 | 3.2 | B | \`const int *a\` là con trỏ tới int hằng: hàm không được ghi vào giá trị mà a trỏ tới (\`*a = …\` hay \`a[i] = …\` đều báo lỗi).
T: 8
Q: Chọn phát biểu đúng về từ khóa const khi khai báo tham số con trỏ trong hàm C, ví dụ \`void printArr(const int *a, int n)\`.
A. Hàm không thể thay đổi giá trị của biến số nguyên n truyền vào.
B. Hàm không thể ghi đè lên các phần tử được trỏ tới thông qua con trỏ a.
C. Con trỏ a không thể được gán trỏ sang vùng nhớ khác bên trong hàm.
D. Hàm bắt buộc phải trả về một giá trị hằng số.
@C002 | 1.1 | B | \`%3s\` giới hạn đọc tối đa 3 ký tự, nên tag nhận "K12".
T: 2
Q: Kết quả xuất ra của chương trình sau là gì nếu người dùng nhập chuỗi K123456 rồi nhấn Enter?
> char tag[50];
> scanf("%3s", tag);
> printf("%s", tag);
A. Lỗi biên dịch
B. \`K12\`
C. Lỗi khi chạy
D. \`K123456\`
@C010 | 2.1 | A | \`short\` có dấu dùng 16 bit theo kiểu bù hai (cách máy lưu số âm), trong đó 1 bit dành cho dấu, nên miền giá trị là −2¹⁵ đến 2¹⁵ − 1, tức −32768 đến 32767.
T: 3
S: Slide Ch03, trang 15
Q: Miền giá trị của kiểu dữ liệu signed short (2 byte, biểu diễn bù hai) là gì?
A. Từ -32768 đến 32767
B. Từ 0 đến 65535
C. Từ -128 đến 127
D. Từ 0 đến 32767
@C013 | 3.2 | D | Nguyên mẫu (prototype) chỉ khai báo tên, kiểu trả về và tham số để trình biên dịch kiểm tra lời gọi; định nghĩa mới chứa thân hàm.
T: 6
S: Slide Ch06, trang 26
Q: Trong C, sự khác biệt chính giữa khai báo nguyên mẫu hàm \`void f(int x);\` và định nghĩa hàm \`void f(int x) { ... }\` là gì?
A. Định nghĩa hàm bắt buộc phải đặt sau hàm main.
B. Khai báo nguyên mẫu cấp phát sẵn vùng nhớ mã máy cho hàm, còn định nghĩa chỉ kiểm tra kiểu dữ liệu.
C. Khai báo nguyên mẫu chỉ dùng cho hàm có kiểu trả về void.
D. Khai báo nguyên mẫu báo cho trình biên dịch biết chữ ký hàm trước khi gọi, còn định nghĩa cung cấp phần thân thực thi của hàm.
@C014 | 1.2 | A | do…while chạy thân rồi mới kiểm tra điều kiện, nên \`do {...} while (0);\` vẫn chạy đúng 1 lần.
T: 5
Q: Vòng lặp nào sau đây thực thi phần thân ít nhất 1 lần trước khi kiểm tra điều kiện?
A. \`do { ... } while (0);\`
B. \`for (int k = 10; k < 5; k++) { ... }\`
C. \`while (0) { ... }\`
D. \`for (int k = 0; k < 0; k++) { ... }\`
@C015 | 1.2 | C | code = 2 vào switch trong với sub = 1: in "S1", không có break nên rơi sang case 2 in "S2" rồi break. break ngoài thoát switch ngoài. Kết quả S1S2.
T: 4
Q: Kết quả xuất ra của chương trình sau là gì?
> int code = 2, sub = 1;
> switch (code) {
>     case 1:
>         printf("M1");
>         break;
>     case 2:
>         switch (sub) {
>             case 0: printf("S0"); break;
>             case 1: printf("S1");
>             case 2: printf("S2"); break;
>         }
>         break;
>     default:
>         printf("DEF");
> }
A. \`M1S1S2\`
B. \`S0S1S2\`
C. \`S1S2\`
D. \`S1\`
@C016 | 2.2 | C | Ba biểu thức \`&mat[0][0]\`, \`mat[0]\` và \`*mat\` cùng chỉ tới phần tử đầu tiên, nên cả hai phép so sánh đều đúng, in 1.
T: 8
Q: Kết quả xuất ra của chương trình sau là gì?
> int mat[3][5];
> printf("%d", (&mat[0][0] == mat[0]) && (mat[0] == *mat));
A. Lỗi biên dịch
B. 0
C. 1
D. -1
@C021 | 1.2 | D | break chỉ thoát vòng lặp (hoặc switch) trong cùng chứa nó; vòng ngoài vẫn chạy tiếp.
T: 5
Q: Khi câu lệnh break được thực thi bên trong một vòng lặp lồng nhau (ví dụ for bên trong while), nó tác động như thế nào?
A. Thoát khỏi tất cả các vòng lặp đang bao hàm nó.
B. Kết thúc toàn bộ chương trình ngay lập tức.
C. Chỉ bỏ qua lần lặp hiện tại của vòng lặp ngoài.
D. Chỉ thoát khỏi vòng lặp trong cùng chứa trực tiếp câu lệnh break đó.
@C022 | 2.2 | D | Sau \`free(p)\`, p vẫn giữ địa chỉ cũ nên thành dangling pointer (con trỏ treo: trỏ vào vùng nhớ đã bị trả lại). Dùng lại \`*p\` hoặc \`free(p)\` lần nữa là hành vi không xác định (chuẩn C không quy định kết quả).
T: 8
Q: Lỗi phổ biến nào xảy ra khi giải phóng một con trỏ bằng free(p) nhưng không gán p = NULL sau đó?
A. Lỗi tràn ngăn xếp (stack overflow).
B. Trình biên dịch báo lỗi thiếu tệp <stdio.h>.
C. Mảng tĩnh bị mất kích thước.
D. Nguy cơ con trỏ treo (dangling pointer) nếu vô tình truy cập hoặc gọi free(p) lần thứ hai.
@C024 | 1.2 | D | Nhãn case phải là biểu thức hằng số nguyên biết lúc biên dịch (số nguyên, ký tự, hằng enum). Không dùng biến, số thực hay chuỗi.
T: 4
S: Slide Ch04, trang 22
Q: Trong C, nhãn case của câu lệnh switch yêu cầu giá trị phải là gì?
A. Một biểu thức phụ thuộc giá trị ngẫu nhiên lúc chạy.
B. Một chuỗi ký tự như "yes".
C. Một biến số thực bất kỳ.
D. Một biểu thức hằng số nguyên (integer constant expression).
@C026 | 2.2 | B | 6 = 0110₂. In bit thứ 0, 1, 2, 3 (từ bit thấp lên): 0, 1, 1, 0 nên ra "0110".
T: 3
Q: Kết quả xuất ra của chương trình sau là gì?
> unsigned int mask = 6;
> for (int i = 0; i < 4; i++)
>     printf("%d", (mask >> i) & 1);
A. \`0111\`
B. \`0110\`
C. \`1001\`
D. \`1100\`
@C030 | 1.1 | D | \`\n\` là escape sequence (dấu \`\u005c\` kèm một chữ để biểu diễn ký tự đặc biệt) cho ký tự xuống dòng.
T: 2
S: Slide Ch02, trang 9
Q: Trong C, ký tự thoát (escape sequence) nào biểu diễn ký tự xuống dòng (newline)?
A. \`\r\`
B. \`\0\`
C. \`\t\`
D. \`\n\`
@C031 | 2.2 | D | Tiền tố ++x tăng trước rồi trả về giá trị mới; hậu tố x++ trả về giá trị cũ rồi mới tăng. Cả hai đều chỉ tăng 1.
T: 3
S: Slide Ch03, trang 31
Q: Với biến nguyên x = 5, phát biểu nào đúng về sự khác nhau giữa ++x và x++?
A. x++ luôn tăng x thêm 2, còn ++x tăng thêm 1.
B. ++x chỉ dùng được trong vòng lặp for.
C. Cả hai đều trả về giá trị cũ của x trước khi tăng.
D. ++x tăng x lên 1 và trả về giá trị mới (6), còn x++ trả về giá trị cũ (5) rồi mới tăng x lên 6.
@C033 | 2.2 | B | malloc nhận tổng số byte cần cấp (25 · sizeof(int)) và trả về địa chỉ vùng nhớ đó, gán cho con trỏ int.
T: 8
S: Slide Ch08, trang 18
Q: Khai báo nào sau đây cấp phát động một mảng gồm 25 phần tử kiểu int trên heap (giả sử đã #include <stdlib.h>)?
A. \`int p[25] = malloc(sizeof(int));\`
B. \`int *p = (int*)malloc(25 * sizeof(int));\`
C. \`int *p = malloc[25];\`
D. \`new int[25];\`
@C036 | 1.1 | B | strlen, strcpy, strcmp, strcat nằm trong <string.h>.
T: 7
S: Slide Ch07, trang 27–29
Q: Thư viện chuẩn nào trong C cung cấp các hàm xử lý chuỗi như strlen, strcpy, strcmp?
A. \`<ctype.h>\`
B. \`<string.h>\`
C. \`<assert.h>\`
D. \`<stdio.h>\`
@C037 | 2.2 | D | Chỉ số đầu là hàng, chỉ số sau là cột, đều đếm từ 0: grid[1][2] là hàng 1, cột 2.
T: 7
Q: Xét mảng hai chiều \`int grid[3][4];\`. Biểu thức grid[1][2] truy cập vào phần tử nào?
A. Hàng thứ 2 (tính từ 0), cột thứ 1 (tính từ 0).
B. Hàng thứ 3, cột thứ 4.
C. Phần tử cuối cùng của mảng.
D. Hàng thứ 1 (tính từ 0), cột thứ 2 (tính từ 0).
@C040 | 2.2 | D | \`pt->x\` là cách viết gọn của \`(*pt).x\`.
T: 8
S: Slide Ch08, trang 21
Q: Khi làm việc với struct, nếu có con trỏ \`struct Point *pt = &p1;\`, cách viết nào tương đương với \`(*pt).x\`?
A. \`&pt->x\`
B. \`*(pt.x)\`
C. \`pt.x\`
D. \`pt->x\`
@C043 | 2.1 | D | Gán số thực 12.9 cho biến int là hợp lệ, nhưng phần thập phân bị cắt bỏ nên cap = 12 (trình biên dịch có thể cảnh báo).
T: 3
Q: Câu lệnh nào sau đây hợp lệ về cú pháp C nhưng có thể gây cảnh báo hoặc cắt bớt phần thập phân khi gán?
A. \`12 = cap;\`
B. \`float x = ;\`
C. \`int 2nd = 5;\`
D. \`int cap = 12.9;\`
@C045 | 1.1 | B | C cho phép làm việc trực tiếp với địa chỉ bộ nhớ qua con trỏ và chạy sát phần cứng, ít tốn tài nguyên, nên hợp với phần mềm hệ thống và phần mềm nhúng.
T: 1
S: Slide Ch01, trang 32
Q: Đặc điểm nào khiến ngôn ngữ C phù hợp để lập trình hệ thống và phần mềm nhúng?
A. Tự động thu gom rác (garbage collection) chạy nền mọi lúc.
B. Khả năng truy cập trực tiếp địa chỉ bộ nhớ qua con trỏ và chi phí thực thi thấp, gần với phần cứng.
C. Chỉ chạy được trên máy ảo Java.
D. Không cần khai báo kiểu dữ liệu cho biến.
@C047 | 2.2 | C | Toán tử điều kiện \`cond ? a : b\` hoạt động như if-else nhưng trả về giá trị.
T: 4
S: Slide Ch04, trang 20
Q: Biểu thức \`(score >= 50) ? "Pass" : "Fail"\` trong C hoạt động tương đương với cấu trúc nào?
A. Vòng lặp while kiểm tra score >= 50.
B. Phép toán chia lấy dư của score cho 50.
C. Câu lệnh rẽ nhánh if (score >= 50) trả về "Pass", ngược lại trả về "Fail".
D. Phép gán giá trị 50 cho score.
@C048 | 2.1 | C | Tên hợp lệ chỉ gồm chữ, số, dấu gạch dưới, không bắt đầu bằng số và không trùng từ khóa: \`total_sum\` thỏa cả ba.
T: 3
S: Slide Ch03, trang 12
Q: Tên định danh (identifier) nào sau đây hợp lệ trong C?
A. \`2var\`
B. \`my-var\`
C. \`total_sum\`
D. \`for\`
@C050 | 1.2 | A | Phần khởi tạo của for chạy đúng một lần: in "Begin;". Sau đó in 2; rồi 1; và dừng khi i = 0.
T: 5
Q: Kết quả xuất ra của chương trình sau là gì?
> int i = 2;
> for (printf("Begin;"); i > 0; i--) {
>     printf("%d;", i);
> }
A. \`Begin;2;1;\`
B. \`Begin;1;2;\`
C. \`Begin;2;\`
D. \`2;1;Begin;\`
@C051 | 3.2 | A | In ký tự hiện tại rồi mới gọi đệ quy, nên in đúng thứ tự: "C-1003".
T: 6
Q: Xét hàm sau. Kết quả của lời gọi \`printChars("C-1003");\` là gì?
> void printChars(const char *s) {
>     if (*s == '\0') return;
>     printf("%c", *s);
>     printChars(s + 1);
> }
A. \`C-1003\`
B. \`C1003\`
C. \`3001-C\`
D. \`-1003\`
@C052 | 1.1 | C | scanf trả về số biến đã đọc và gán thành công (ở đây tối đa 2), hoặc EOF (End Of File: báo đã hết dữ liệu) nếu không đọc được gì.
T: 2
Q: Khi gọi \`scanf("%d %d", &a, &b)\`, giá trị nguyên mà scanf trả về biểu thị điều gì?
A. Tổng giá trị của a và b.
B. Luôn bằng 1 khi nhập thành công.
C. Số lượng mục dữ liệu đã được đọc và gán thành công (hoặc EOF nếu gặp kết thúc tệp/lỗi trước khi gán).
D. Số byte của biến a.
@C054 | 2.2 | A | y là bản sao: y = 8 nhưng b ngoài vẫn 4. *x là a: 25 − 8 = 17. In "17 4".
T: 6
Q: Kết quả xuất ra của chương trình sau là gì?
> void apply(int *x, int y) {
>     y = y * 2;
>     *x = *x - y;
> }
> void main() {
>     int a = 25, b = 4;
>     apply(&a, b);
>     printf("%d %d", a, b);
> }
A. \`17 4\`
B. \`21 4\`
C. \`17 8\`
D. \`13 4\`
@C056 | 3.2 | B | Biến cục bộ static được khởi tạo một lần và giữ giá trị qua các lần gọi, nhưng chỉ dùng được bên trong hàm.
T: 6
S: Slide Ch06, trang 11 – Biến static
Q: Chọn phát biểu đúng về từ khóa static khi dùng cho biến cục bộ bên trong một hàm C (ví dụ \`static int callCount = 0;\`).
A. Biến trở thành biến toàn cục và có thể truy cập trực tiếp từ mọi tệp nguồn khác.
B. Biến giữ nguyên giá trị giữa các lần gọi hàm nhưng phạm vi truy cập vẫn giới hạn trong hàm đó.
C. Biến được cấp phát lại và khởi tạo lại giá trị 0 mỗi khi hàm được gọi.
D. Biến bắt buộc phải khai báo kèm từ khóa const.
@C057 | 1.1 | C | sscanf đọc từ chuỗi: khớp "ID:" rồi đọc số 204, dừng ở '-'. 204 + 6 = 210.
T: 2
Q: Kết quả xuất ra của chương trình sau là gì (giả sử đã #include <stdio.h>)?
> char raw[] = "ID:204-OK";
> int id = 0;
> sscanf(raw, "ID:%d", &id);
> printf("%d", id + 6);
A. 204
B. 0
C. 210
D. Lỗi biên dịch
@C063 | 2.2 | D | Chế độ "a" (append: ghi nối) ghi thêm vào cuối tệp và tự tạo tệp mới nếu chưa có.
T: 9
S: Slide Ch09, trang 8
Q: Câu lệnh nào mở tệp văn bản audit.log ở chế độ ghi nối thêm vào cuối tệp (tạo mới nếu tệp chưa tồn tại)?
A. \`FILE *fp = fopen("audit.log", "w");\`
B. \`FILE *fp = fopen("audit.log", "r");\`
C. \`FILE *fp = fopen("audit.log", "rb");\`
D. \`FILE *fp = fopen("audit.log", "a");\`
@C065 | 2.1 | B | 8 bit không dấu: 0 đến 2⁸ − 1 = 255.
T: 3
S: Slide Ch03, trang 15
Q: Miền giá trị của kiểu dữ liệu unsigned char (1 byte) là gì?
A. Từ -1 đến 254
B. Từ 0 đến 255
C. Từ -128 đến 127
D. Từ 0 đến 65535
@C066 | 1.1 | A | Ghi "HelloWorld", rồi fseek tới vị trí 5 tính từ đầu (đếm từ 0): ký tự 'W'.
T: 9
S: Slide Ch09, trang 18–19 – fseek
Q: Kết quả xuất ra của chương trình sau là gì?
> #include <stdio.h>
> void main() {
>     FILE *fp = fopen("note.txt", "w+");
>     fputs("HelloWorld", fp);
>     fseek(fp, 5, SEEK_SET);
>     printf("%c", fgetc(fp));
>     fclose(fp);
> }
A. \`W\`
B. \`o\`
C. \`H\`
D. \`e\`
@C069 | 1.2 | C | for (init; cond; step) body; tương đương: init; while (cond) { body; step; }. Cả for và while đều kiểm tra điều kiện trước.
T: 5
Q: Phát biểu nào sau đây mô tả đúng điểm khác biệt giữa vòng lặp while và vòng lặp for trong C?
A. Vòng lặp while luôn thực hiện thân vòng lặp ít nhất 1 lần, còn for kiểm tra điều kiện trước.
B. Vòng lặp for không bao giờ có thể chạy vô hạn.
C. Về bản chất, vòng lặp \`for (init; cond; step) body;\` tương đương với cấu trúc khởi tạo, kiểm tra điều kiện cond, thực thi thân và cập nhật step.
D. Vòng lặp for chỉ dùng được khi biến đếm tăng dần từng đơn vị.
@C071 | 2.2 | B | \`*(*(grid + 1) + 2)\` chính là grid[1][2] = 7 (hàng {5,6,7,8}, cột 2).
T: 8
Q: Với khai báo \`int grid[3][4] = {{1,2,3,4}, {5,6,7,8}, {9,10,11,12}};\`, biểu thức \`*(*(grid + 1) + 2)\` có giá trị bằng bao nhiêu?
A. 3
B. 7
C. 10
D. 6
@C076 | 1.2 | C | continue chỉ tác động lên vòng lặp trong cùng: bỏ phần còn lại của lần lặp hiện tại và sang bước lặp kế tiếp của vòng trong.
T: 5
Q: Điều gì xảy ra khi câu lệnh continue được thực thi bên trong vòng lặp trong cùng của hai vòng lặp lồng nhau?
A. Bỏ qua phần còn lại của vòng lặp ngoài.
B. Kết thúc cả hai vòng lặp ngay lập tức.
C. Bỏ qua phần còn lại của lần lặp hiện tại ở vòng lặp trong và chuyển sang bước lặp tiếp theo của vòng lặp trong.
D. Đặt lại biến đếm của vòng lặp ngoài về 0.
@C077 | 2.2 | B | Gán đè con trỏ làm mất địa chỉ vùng nhớ cũ nên không thể \`free\` vùng đó nữa: đó là memory leak (rò rỉ bộ nhớ).
T: 8
Q: Hiện tượng rò rỉ bộ nhớ (memory leak) trên heap dễ xảy ra nhất trong trường hợp nào sau đây?
A. Khai báo mảng tĩnh quá lớn trong hàm.
B. Gán đè địa chỉ mới vào con trỏ đang giữ địa chỉ vùng nhớ malloc trước đó mà quên gọi free cho vùng nhớ cũ.
C. Truyền tham số kiểu const vào hàm.
D. Sử dụng toán tử sizeof lên biến con trỏ.
@C079 | 1.2 | D | Thiếu break ở cuối một case thì chương trình chạy tiếp các câu lệnh của case bên dưới (rơi xuyên).
T: 4
S: Slide Ch04, trang 24
Q: Trong câu lệnh switch của C, hiện tượng "rơi xuyên" (fall-through) giữa hai nhánh case xảy ra khi nào?
A. Khi sử dụng toán tử && trong nhãn case.
B. Khi biểu thức điều kiện của switch là số thực.
C. Khi không có nhánh default.
D. Khi nhánh case khớp điều kiện không có câu lệnh break ở cuối nên thực thi tiếp sang nhánh case kế tiếp.
@C081 | 2.2 | C | 12 = 1100₂, 10 = 1010₂. \`&\` (AND) cho bit 1 khi cả hai bit là 1: 1000₂ = 8; \`|\` (OR) cho bit 1 khi có ít nhất một bit 1: 1110₂ = 14.
T: 3
Q: Kết quả xuất ra của chương trình thực hiện phép toán thao tác bit sau là gì?
> unsigned int a = 12, b = 10;
> printf("%u %u", a & b, a | b);
A. \`2 15\`
B. \`6 12\`
C. \`8 14\`
D. \`14 8\`
@C083 | 1.2 | B | Trong vòng for, continue nhảy tới phần cập nhật (i++) rồi mới kiểm tra điều kiện.
T: 5
S: Slide Ch05, trang 14
Q: Trong vòng lặp \`for (int i = 0; i < n; i++) { ... }\`, khi gặp câu lệnh continue, bước nào vẫn được thực hiện trước lần kiểm tra điều kiện kế tiếp?
A. Bỏ qua luôn cả lần kiểm tra i < n.
B. Thực hiện biểu thức cập nhật i++.
C. Khởi tạo lại int i = 0.
D. Thoát khỏi vòng lặp.
@C087 | 1.2 | D | Toán tử phẩy tính từ trái sang và trả về giá trị biểu thức cuối: x = 5, y = 4 · 5 = 20, z = 5 + 20 = 25.
T: 3
Q: Kết quả xuất ra của chương trình sử dụng toán tử phẩy (comma operator) sau là gì?
> int x = 3, y = 4, z;
> z = (x += 2, y *= x, x + y);
> printf("%d %d", y, z);
A. \`12 15\`
B. \`4 7\`
C. \`20 5\`
D. \`20 25\`
@C088 | 2.2 | A | calloc(n, size) cấp phát n phần tử và đặt mọi byte về 0.
T: 8
Q: Hàm nào trong <stdlib.h> cấp phát động một mảng gồm 40 phần tử kiểu int trên heap và khởi tạo toàn bộ các byte về 0?
A. \`calloc(40, sizeof(int))\`
B. \`sizeof(40 * sizeof(int))\`
C. \`realloc(40, sizeof(int))\`
D. \`free(40 * sizeof(int))\`
@C090 | 1.2 | A | else ghép với if gần nhất (\`if (b == 1)\`), bất kể thụt lề. a == 1 sai nên cả khối if-else trong bị bỏ qua; chỉ in "Z".
T: 4
Q: Theo quy tắc ghép cặp else gần nhất (dangling-else), kết quả xuất ra của chương trình sau là gì?
> int a = 0, b = 1;
> if (a == 1)
>     if (b == 1)
>         printf("X");
> else
>     printf("Y");
> printf("Z");
A. \`Z\`
B. \`YZ\`
C. \`XZ\`
D. \`XYZ\`
@C093 | 1.2 | C | ready = 1 đúng nên \`||\` ngắt mạch, không tính \`++count\`. count vẫn là 5.
T: 4
Q: Kết quả xuất ra của chương trình sau là gì (lưu ý cơ chế đánh giá ngắn mạch của toán tử ||)?
> int ready = 1, count = 5;
> if (ready || (++count > 5))
>     printf("%d", count);
> else
>     printf("0");
A. 1
B. 0
C. 5
D. 6
@C094 | 1.1 | B | Biến cục bộ tự động được tạo khi vào khối lệnh và bị hủy khi ra khỏi khối; nó nằm trên stack (vùng nhớ tự cấp và tự thu hồi theo lời gọi hàm).
T: 6
Q: Phát biểu nào sau đây đúng về vòng đời (lifetime) của biến cục bộ tự động (không có static) trong C?
A. Tồn tại vĩnh viễn trên vùng nhớ heap ngay cả sau khi hàm trả về.
B. Thường tồn tại từ khi khối lệnh chứa nó bắt đầu thực thi đến khi thoát khỏi khối lệnh đó.
C. Tồn tại từ lúc chương trình bắt đầu cho tới khi kết thúc.
D. Chỉ tồn tại trong một câu lệnh printf duy nhất.
@C095 | 2.2 | A | Biến struct (không phải con trỏ) truy cập thành viên bằng dấu chấm: \`sv1.gpa\`.
T: 7
Q: Khi làm việc với biến cấu trúc \`struct Student sv1;\` (không phải con trỏ), cú pháp nào dùng để truy cập thành viên gpa của sv1?
A. \`sv1.gpa\`
B. \`sv1->gpa\`
C. \`&sv1->gpa\`
D. \`*sv1.gpa\`
@C096 | 1.2 | A | Macro thay thế văn bản: SQR(n + 1) thành (n + 1 * n + 1) = 3 + 3 + 1 = 7. Muốn đúng phải viết \`#define SQR(x) ((x) * (x))\`.
T: 9
S: Slide Ch09, trang 29–31 – Macro
Q: Kết quả xuất ra của chương trình sử dụng macro #define sau là gì?
> #define SQR(x) (x * x)
> void main() {
>     int n = 3;
>     printf("%d", SQR(n + 1));
> }
A. 7
B. 16
C. 10
D. 12
@C098 | 2.1 | A | Ép kiểu \`(double)\` biến sum thành số thực trước khi chia, nên phép chia là chia số thực và giữ phần thập phân.
T: 3
S: Slide Ch03, trang 22–23 – Ép kiểu
Q: Trong C, việc ép kiểu tường minh như \`(double)sum / count\` có tác dụng chính là gì?
A. Chuyển đổi giá trị tạm thời sang double để phép chia thực hiện chia số thực thay vì chia nguyên.
B. Tăng kích thước vùng nhớ của biến sum vĩnh viễn.
C. Tự động làm tròn số lên số nguyên gần nhất.
D. Ngăn không cho biến count bằng 0.
@C099 | 2.2 | C | feof chỉ báo hết tệp sau khi một lần đọc đã thất bại, nên \`while (!feof(fp))\` thường chạy thừa một lần với dữ liệu cũ. Vì vậy nên kiểm tra giá trị trả về của chính hàm đọc.
T: 9
S: Slide Ch09, trang 11
Q: Tại sao khi đọc tệp trong C, người ta thường kiểm tra trực tiếp giá trị trả về của hàm đọc (fgetc, fscanf, fread) thay vì chỉ dựa vào \`while (!feof(fp))\`?
A. Vì feof làm đóng tệp fp ngay lập tức.
B. Vì hàm feof luôn trả về 1 ở lần gọi đầu tiên.
C. Vì feof(fp) chỉ trở thành khác 0 sau khi đã cố đọc vượt quá cuối tệp, dễ gây lặp thêm một lần cuối với dữ liệu cũ hoặc lỗi.
D. Vì feof không thể dùng cho tệp văn bản.
@C104 | 2.2 | A | buf chỉ chứa được 7 ký tự cộng '\0', nhưng scanf("%s") không kiểm tra giới hạn nên ghi tràn ra ngoài mảng: buffer overflow (tràn bộ đệm).
T: 7
Q: Nguy cơ nào xảy ra khi dùng \`scanf("%s", buf)\` với mảng \`char buf[8];\` mà người dùng nhập chuỗi dài hơn 7 ký tự?
A. Tràn bộ đệm (buffer overflow) do ghi đè vượt quá vùng nhớ của buf (kể cả ký tự null '\0' kết thúc chuỗi), gây lỗi bộ nhớ hoặc hành vi không xác định.
B. Trình biên dịch tự động mở rộng kích thước buf trên stack.
C. scanf tự động cắt chuỗi còn 3 ký tự đầu.
D. Biến buf tự động chuyển sang kiểu int.
@C105 | 1.2 | B | Hiệu hai con trỏ tính theo số phần tử: q − p = 4 − 1 = 3. *(p + 2) = data[3] = 40.
T: 8
Q: Kết quả xuất ra của chương trình thao tác trên con trỏ mảng sau là gì?
> int data[] = {10, 20, 30, 40, 50};
> int *p = data + 1;
> int *q = &data[4];
> printf("%td %d", q - p, *(p + 2));
A. \`3 30\`
B. \`3 40\`
C. \`12 40\`
D. \`4 40\`
@C106 | 3.2 | D | Gọi đệ quy trước rồi mới in, nên ký tự cuối in đầu tiên: chuỗi bị đảo ngược thành "62-C".
T: 6
Q: Xét hàm đệ quy sau. Kết quả của lời gọi \`revPrint("C-26");\` là gì?
> void revPrint(const char *s) {
>     if (*s == '\0') return;
>     revPrint(s + 1);
>     printf("%c", *s);
> }
A. \`62C\`
B. \`-26\`
C. \`C-26\`
D. \`62-C\`
@C107 | 1.1 | B | printf trả về số ký tự đã in (với "Hello" là 5), hoặc số âm nếu lỗi.
T: 2
Q: Khi gọi \`printf("Hello")\`, giá trị nguyên mà printf trả về biểu thị điều gì?
A. Kích thước của chuỗi định dạng tính theo kilobyte.
B. Số lượng ký tự đã được xuất thành công (hoặc một số âm nếu xảy ra lỗi xuất).
C. Luôn bằng 0 khi chạy thành công.
D. Mã ASCII của ký tự đầu tiên ('H').
@C108 | 1.2 | A | op trỏ tới mul: r = 3 · 4 = 12. Sau đó op trỏ tới add: 12 + 5 = 17.
T: 8
S: Slide Ch08, trang 25 – Con trỏ hàm
Q: Kết quả xuất ra của chương trình sử dụng con trỏ hàm sau là gì?
> int add(int a, int b) { return a + b; }
> int mul(int a, int b) { return a * b; }
> void main() {
>     int (*op)(int, int) = mul;
>     int r = op(3, 4);
>     op = add;
>     printf("%d", op(r, 5));
> }
A. 17
B. 35
C. 12
D. 27
@C109 | 2.2 | C | Hàm hoán đổi hai con trỏ (truyền địa chỉ của con trỏ): px trỏ tới y, py trỏ tới x. x, y không đổi. In "99 10".
T: 8
S: Slide Ch08, trang 23
Q: Kết quả xuất ra của chương trình thao tác trên con trỏ cấp hai sau là gì?
> void swapPtr(int **p1, int **p2) {
>     int *tmp = *p1;
>     *p1 = *p2;
>     *p2 = tmp;
> }
> void main() {
>     int x = 10, y = 99;
>     int *px = &x, *py = &y;
>     swapPtr(&px, &py);
>     printf("%d %d", *px, *py);
> }
A. \`10 99\`
B. \`10 10\`
C. \`99 10\`
D. \`99 99\`
@C110 | 2.1 | C | scanf("%s") dừng ở khoảng trắng đầu tiên; fgets đọc cả dòng (tối đa n − 1 ký tự) và giữ lại '\n' nếu còn chỗ.
T: 7
Q: Khi so sánh \`scanf("%s", word)\` và \`fgets(buf, sizeof(buf), stdin)\` để đọc chuỗi từ bàn phím, điểm khác biệt cơ bản nào là đúng?
A. fgets không tự động thêm ký tự '\0' vào cuối chuỗi.
B. scanf("%s", ...) đọc được cả dòng có dấu cách, còn fgets dừng ngay ở dấu cách đầu tiên.
C. scanf("%s", ...) dừng ở khoảng trắng đầu tiên và không lưu khoảng trắng/xuống dòng, còn fgets đọc tới ký tự '\n' (hoặc đủ n − 1 ký tự) và giữ lại '\n' nếu còn chỗ.
D. scanf("%s", ...) luôn kiểm tra giới hạn kích thước mảng đích một cách an toàn.
`});
