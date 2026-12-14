/* Bộ câu hỏi: Chương 9 – Tập tin (File) và Macro. Sửa trực tiếp phần văn bản bên dưới theo định dạng @ (xem trang Thêm câu hỏi > Định dạng). */
QB.set({"subject": "co1003", "id": "bank-ch9", "title": "Chương 9 – Tập tin (File) và Macro", "short": "Ngân hàng", "kind": "bank", "ch": 9, "source": "Ngân hàng câu hỏi CO1003", raw: String.raw`
@C186 | 7.1 | C | \`FILE\` là kiểu cấu trúc định nghĩa sẵn, \`fp\` chỉ là con trỏ dùng để liên kết với tập tin; muốn mở phải gọi \`fopen\`.
Q: Dòng khai báo \`FILE *fp;\` có ý nghĩa nào sau đây?
A. \`fp\` là biến nguyên lưu số byte hiện có của tập tin trên đĩa sau mỗi lần ghi.
B. \`fp\` tự động mở tập tin ngay khi được khai báo nên không cần gọi \`fopen\` nữa.
C. \`fp\` là biến con trỏ kiểu \`FILE\` (cấu trúc có sẵn trong \`stdio.h\`), dùng để liên kết với tập tin trên đĩa.
D. \`fp\` chứa toàn bộ nội dung của tập tin đã được nạp sẵn vào bộ nhớ RAM.
@C187 | 7.1 | A | Tập tin truy xuất trực tiếp (random file) gồm các bản ghi (record) cùng độ dài, nên có thể nhảy thẳng tới bản ghi bất kỳ. Hồ sơ sinh viên là một danh sách bản ghi như vậy.
Q: Tập tin lưu hồ sơ sinh viên, gồm nhiều bản ghi cùng độ dài, mỗi bản ghi có nhiều field, thuộc loại tập tin nào?
A. Tập tin truy xuất trực tiếp (random file).
B. Tập tin tuần tự (văn bản), mỗi byte là một ký tự ANSI.
C. Tập tin nhị phân chưa có cấu trúc, như file Word hay Excel.
D. Tập tin khả thi như \`.exe\`, chỉ chứa mã lệnh của chương trình.
@C188 | 7.2 | D | \`r+\` không tạo mới nên f1 = NULL (0); \`w+\` tạo mới nên f2 khác NULL (1); lúc này \`none.txt\` đã tồn tại nên \`r\` mở được, f3 khác NULL (1).
Q: Giả sử tập tin \`none.txt\` chưa tồn tại trên đĩa. Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     FILE *f1 = fopen("none.txt", "r+");
>     FILE *f2 = fopen("none.txt", "w+");
>     FILE *f3 = fopen("none.txt", "r");
>     printf("%d%d%d", f1 != NULL, f2 != NULL, f3 != NULL);
> }
A. \`111\`
B. \`010\`
C. \`001\`
D. \`011\`
@C189 | 7.2 | B | Chế độ \`w\` xóa toàn bộ nội dung cũ khi mở lại, nên chỉ còn \`Z\`.
Q: Giả sử \`t.txt\` chưa tồn tại. Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     FILE *fp = fopen("t.txt", "w");
>     int c;
>     fputs("ABC", fp);
>     fclose(fp);
>     fp = fopen("t.txt", "w");
>     fputs("Z", fp);
>     fclose(fp);
>     fp = fopen("t.txt", "r");
>     while ((c = fgetc(fp)) != EOF)
>         printf("%c", c);
> }
A. \`ZBC\`
B. \`Z\`
C. \`ABCZ\`
D. \`ABC\`
@C190 | 7.2 | A | Chế độ \`a\` mở tập tin có sẵn và ghi nối vào cuối, nên nội dung là \`ABC\` rồi \`Z\`.
Q: Giả sử \`t.txt\` chưa tồn tại. Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     FILE *fp = fopen("t.txt", "w");
>     int c;
>     fputs("ABC", fp);
>     fclose(fp);
>     fp = fopen("t.txt", "a");
>     fputs("Z", fp);
>     fclose(fp);
>     fp = fopen("t.txt", "r");
>     while ((c = fgetc(fp)) != EOF)
>         printf("%c", c);
> }
A. \`ABCZ\`
B. \`Z\`
C. \`ZBC\`
D. \`ZABC\`
@C191 | 7.2 | C | Chế độ \`a+\` ghi nối vào cuối: \`fputc('C')\` làm nội dung thành \`ABC\`; \`rewind\` đưa con trỏ về đầu rồi đọc hết.
Q: Giả sử \`t.txt\` đang chứa đúng hai ký tự \`AB\`. Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     FILE *fp = fopen("t.txt", "a+");
>     int c;
>     fputc('C', fp);
>     rewind(fp);
>     while ((c = fgetc(fp)) != EOF)
>         printf("%c", c);
> }
A. \`C\`
B. \`CAB\`
C. \`ABC\`
D. \`AB\`
@C192 | 7.2 | B | \`fclose\` đóng liên kết với tập tin và đẩy dữ liệu còn trong bộ đệm xuống đĩa.
Q: Vì sao cần gọi \`fclose(fp)\` sau khi xử lý xong tập tin?
A. Để xóa tập tin khỏi đĩa sau khi đã dùng xong.
B. Để kết thúc liên kết với tập tin và bảo đảm dữ liệu đã ghi được lưu xuống đĩa.
C. Vì nếu thiếu \`fclose\` thì lần gọi \`fopen\` sau đó luôn trả về \`NULL\`.
D. Để tự động gán \`fp = NULL\` và giải phóng biến \`fp\` trên STACK.
@C193 | 7.2 | D | Khi mở thất bại (sai đường dẫn, tập tin chưa có ở chế độ \`r\`...), \`fopen\` trả về \`NULL\`; dùng \`fp\` này để đọc hoặc ghi là sai.
Q: Vì sao nên kiểm tra \`fp == NULL\` ngay sau khi gọi \`fopen\`?
A. Vì \`fopen\` luôn trả về \`NULL\` ở lần gọi đầu tiên của chương trình.
B. Vì \`fopen\` chỉ trả về \`NULL\` khi tập tin được mở là tập tin rỗng.
C. Vì nếu không kiểm tra thì tập tin sẽ không được đóng khi chương trình kết thúc.
D. Vì \`fopen\` trả về \`NULL\` khi không mở được tập tin, ví dụ mở chế độ \`"r"\` cho tập tin không tồn tại.
@C194 | 7.3 | A | Con trỏ tập tin tự tăng sau mỗi thao tác đọc hoặc ghi.
Q: Sau khi mở tập tin, mỗi lần đọc hoặc ghi xong một phần dữ liệu, con trỏ tập tin thay đổi như thế nào?
A. Tự động tăng để chỉ đến phần tử kế tiếp trong tập tin.
B. Giữ nguyên vị trí, nên phải gọi \`fseek\` sau mỗi lần đọc hoặc ghi.
C. Tự động quay về đầu tập tin để lần sau đọc lại từ đầu.
D. Luôn chỉ đến byte cuối cùng của tập tin.
@C196 | 7.4 | B | lần 1 đọc 'A', lần 2 đọc 'B', nhưng \`feof\` vẫn chưa khác 0; lần 3 \`fgetc\` chạm cuối tập tin (trả EOF) thì \`feof\` mới khác 0. \`count\` = 3.
Q: Giả sử \`t.txt\` chứa đúng hai ký tự \`AB\` (không có ký tự xuống dòng). Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     FILE *fp = fopen("t.txt", "r");
>     int c, count = 0;
>     while (!feof(fp)) {
>         c = fgetc(fp);
>         count++;
>     }
>     printf("%d", count);
> }
A. \`2\`
B. \`3\`
C. \`4\`
D. \`1\`
@C197 | 7.4 | D | \`feof\` chỉ khác 0 sau khi một lần đọc đã chạm cuối tập tin, vì vậy vòng \`while (!feof(fp))\` thường chạy thừa một lần.
Q: Hàm \`feof(fp)\` trả về giá trị khác 0 vào lúc nào?
A. Ngay khi con trỏ tập tin vừa chỉ đến ký tự cuối cùng, trước khi đọc ký tự đó.
B. Ngay sau khi \`fopen\` mở thành công một tập tin rỗng.
C. Ngay sau khi gọi \`fclose(fp)\`.
D. Khi một thao tác đọc trước đó đã chạm cuối tập tin.
@C198 | 7.4 | A | \`EOF\` (End Of File, báo đã hết tập tin) có giá trị -1, nằm ngoài các mã ký tự 0–255, nên cần kiểu \`int\` để chứa được cả ký tự lẫn EOF.
Q: Vì sao hàm \`fgetc\` trả về kiểu \`int\` chứ không phải \`char\`?
A. Để biểu diễn được cả mã ký tự đọc được lẫn giá trị \`EOF\` (-1) báo hết tập tin.
B. Vì mỗi ký tự trong tập tin được lưu bằng 4 byte.
C. Vì \`fgetc\` chỉ đọc được các ký tự là chữ số.
D. Vì kiểu \`char\` không dùng được với tập tin văn bản.
@C199 | 7.4 | C | \`fgets\` đọc tối đa \`n - 1\` = 3 ký tự vì \`n\` đã tính cả ký tự null cuối: \`BAC\`.
Q: Giả sử \`t.txt\` chứa dòng \`BACH KHOA\`. Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     FILE *fp = fopen("t.txt", "r");
>     char s[20];
>     fgets(s, 4, fp);
>     printf("%s", s);
> }
A. \`BACH\`
B. \`BA\`
C. \`BAC\`
D. \`BACH KHOA\`
@C203 | 7.4 | B | \`SEEK_SET, 2\` đến chỉ số 2 nên đọc 'C' (con trỏ thành 3); \`SEEK_CUR, 3\` đến chỉ số 6 nên đọc 'G'; \`SEEK_END, -1\` đến byte cuối nên đọc 'J'.
Q: Giả sử \`t.txt\` chứa \`ABCDEFGHIJ\` (10 ký tự). Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     FILE *fp = fopen("t.txt", "r");
>     fseek(fp, 2, SEEK_SET);
>     printf("%c", fgetc(fp));
>     fseek(fp, 3, SEEK_CUR);
>     printf("%c", fgetc(fp));
>     fseek(fp, -1, SEEK_END);
>     printf("%c", fgetc(fp));
> }
A. \`CFJ\`
B. \`CGJ\`
C. \`CGI\`
D. \`BFJ\`
@C204 | 7.4 | C | Vị trí xuất phát \`SEEK_END\` là cuối tập tin, lùi 1 byte thì đến byte cuối cùng.
Q: Lệnh nào sau đây đặt con trỏ tập tin tại byte cuối cùng của tập tin?
A. \`fseek(fp, 1, SEEK_END);\`
B. \`fseek(fp, -1, SEEK_SET);\`
C. \`fseek(fp, -1, SEEK_END);\`
D. \`fseek(fp, -1, SEEK_CUR);\`
@C205 | 7.4 | D | ghi 5 ký tự nên \`ftell\` = 5; \`rewind\` rồi đọc 2 ký tự nên \`ftell\` = 2; \`fseek(-1, SEEK_END)\` đến chỉ số 4 nên \`ftell\` = 4.
Q: Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     FILE *fp = fopen("t.txt", "w+");
>     fputs("ABCDE", fp);
>     printf("%ld ", ftell(fp));
>     rewind(fp);
>     fgetc(fp);
>     fgetc(fp);
>     printf("%ld ", ftell(fp));
>     fseek(fp, -1, SEEK_END);
>     printf("%ld", ftell(fp));
> }
A. \`0 2 4\`
B. \`5 2 5\`
C. \`5 3 4\`
D. \`5 2 4\`
@C206 | 7.4 | A | \`fwrite\` ghi nguyên khối byte trong bộ nhớ (dạng nhị phân), nên ghi được cả struct; \`fprintf\` đổi dữ liệu thành chữ (text) rồi mới ghi.
Q: Phát biểu nào sau đây so sánh đúng \`fwrite\` và \`fprintf\`?
A. \`fwrite\` ghi khối dữ liệu dạng nhị phân và ghi được cả struct; \`fprintf\` ghi dạng text theo định dạng.
B. \`fprintf\` ghi được cả struct nguyên khối, còn \`fwrite\` chỉ ghi được chuỗi ký tự.
C. Cả hai đều ghi ra tập tin văn bản, chỉ khác nhau về tên hàm.
D. \`fwrite\` chỉ dùng được cho tập tin văn bản, \`fprintf\` chỉ dùng được cho tập tin nhị phân.
@C207 | 7.4 | B | ghi 3 số; \`fread\` đọc 2 phần tử nên trả về 2 (số phần tử, không phải số byte), \`b\` = {10, 20, 0}.
Q: Giả sử \`int\` là 4 byte. Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     int a[3] = {10, 20, 30}, b[3] = {0, 0, 0}, n;
>     FILE *fp = fopen("t.bin", "w+b");
>     fwrite(a, sizeof(int), 3, fp);
>     rewind(fp);
>     n = fread(b, sizeof(int), 2, fp);
>     printf("%d %d %d %d", n, b[0], b[1], b[2]);
> }
A. \`3 10 20 0\`
B. \`2 10 20 0\`
C. \`2 10 20 30\`
D. \`8 10 20 0\`
@C208 | 7.5 | C | ghi 3 bản ghi, mỗi bản 8 byte; \`fseek\` đến cuối nên \`ftell\` = 24 byte; số bản ghi = 24 / 8 = 3.
Q: Giả sử \`sizeof(Rec)\` là 8 byte. Kết quả xuất ra của chương trình sau là gì?
> typedef struct { char name[4]; int score; } Rec;
> void main() {
>     Rec r = {"An", 9};
>     FILE *fp = fopen("t.bin", "w+b");
>     fwrite(&r, sizeof(Rec), 1, fp);
>     fwrite(&r, sizeof(Rec), 1, fp);
>     fwrite(&r, sizeof(Rec), 1, fp);
>     fseek(fp, 0, SEEK_END);
>     printf("%d %d", (int)ftell(fp), (int)(ftell(fp) / sizeof(Rec)));
> }
A. \`3 24\`
B. \`24 24\`
C. \`24 3\`
D. \`3 3\`
@C209 | 7.5 | D | \`fseek(2 * 4, SEEK_SET)\` đến phần tử chỉ số 2, ghi đè 3 thành 90; đọc lại được 1 2 90 4.
Q: Giả sử \`int\` là 4 byte. Kết quả xuất ra của chương trình sau là gì?
> void main() {
>     int a[4] = {1, 2, 3, 4}, x = 90;
>     FILE *fp = fopen("t.bin", "w+b");
>     fwrite(a, sizeof(int), 4, fp);
>     fseek(fp, 2 * sizeof(int), SEEK_SET);
>     fwrite(&x, sizeof(int), 1, fp);
>     rewind(fp);
>     fread(a, sizeof(int), 4, fp);
>     printf("%d %d %d %d", a[0], a[1], a[2], a[3]);
> }
A. \`1 2 3 4\`
B. \`1 90 3 4\`
C. \`90 2 3 4\`
D. \`1 2 90 4\`
@C210 | 7.5 | B | Bản ghi cùng độ dài nên vị trí của bản ghi k là \`k * sizeof(record)\`, đủ để \`fseek\` tới thẳng.
Q: Vì sao tập tin truy xuất trực tiếp (random file) dùng các bản ghi có cùng độ dài?
A. Để \`fread\` tự động sắp xếp các bản ghi theo thứ tự tăng dần.
B. Để tính được vị trí byte của bản ghi thứ k (đếm từ 0) là k · kích thước bản ghi và nhảy thẳng tới đó bằng \`fseek\`.
C. Vì \`fopen\` bắt buộc mọi bản ghi phải cùng độ dài thì mới mở được tập tin.
D. Để tập tin luôn có kích thước nhỏ nhất có thể.
@C211 | 7.6 | A | Macro (\`#define\`) chỉ thay chữ y nguyên trước khi biên dịch: \`SQ(a + 1)\` thành \`a + 1 * a + 1\` = 3 + 3 + 1 = 7.
Q: Kết quả xuất ra của chương trình sau là gì?
> #define SQ(x) x * x
> void main() {
>     int a = 3;
>     printf("%d", SQ(a + 1));
> }
A. \`7\`
B. \`16\`
C. \`12\`
D. \`9\`
@C212 | 7.6 | C | Macro thay \`A\` bằng \`a++\` ở hai chỗ nên \`a++\` được tính hai lần: so sánh 5 > 4 đúng (a = 6), rồi trả về \`a++\` = 6 (a = 7). In \`6\`, sau đó in \`7\`.
Q: Kết quả xuất ra của chương trình sau là gì?
> #define MAX(A, B) ((A) > (B) ? (A) : (B))
> void main() {
>     int a = 5, b = 4;
>     printf("%d ", MAX(a++, b));
>     printf("%d", a);
> }
A. \`5 6\`
B. \`6 6\`
C. \`6 7\`
D. \`5 7\`
@C213 | 7.6 | A | Macro \`PR\` không có cặp \`{ }\` nên sau khi thay thế, vòng \`for\` chỉ điều khiển \`printf("A");\`, còn \`printf("B");\` nằm ngoài vòng lặp: A, A rồi B.
Q: Kết quả xuất ra của chương trình sau là gì?
> #define PR printf("A"); printf("B");
> void main() {
>     int i;
>     for (i = 0; i < 2; i++)
>         PR
> }
A. \`AAB\`
B. \`ABAB\`
C. \`AB\`
D. \`AABB\`
@C214 | 7.6 | D | Macro được thay bằng chữ ở bước tiền xử lý (trước khi biên dịch), nên không kiểm tra kiểu, khó tìm lỗi, và mỗi lần dùng lại chèn thêm một bản mã.
Q: Phát biểu nào sau đây so sánh đúng macro và hàm?
A. Macro dễ debug hơn hàm vì kiểm tra chặt chẽ kiểu của tham số.
B. Hàm tạo mã inline nên thời gian xử lý luôn ngắn hơn macro.
C. Gọi macro 10 lần trong chương trình chỉ chèn đúng một bản mã duy nhất.
D. Macro được thay bằng mã ở bước tiền xử lý và không quan tâm kiểu tham số, nhưng gọi nhiều lần làm chương trình phình to.
@C215 | 7.6 | B | Dấu \`\u005c\` (backslash, gạch chéo ngược) ở cuối dòng báo rằng định nghĩa macro còn tiếp ở dòng sau.
Q: Để viết một macro gồm nhiều dòng, ký tự nào được đặt ở cuối mỗi dòng cần xuống dòng?
A. \`;\`
B. \`\u005c\`
C. \`/\`
D. \`&\`
`});
