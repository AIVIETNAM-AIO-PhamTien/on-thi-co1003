/* Bộ câu hỏi: Lý thuyết từ slide bài giảng. Sửa trực tiếp phần văn bản bên dưới theo định dạng @ (xem trang Thêm câu hỏi > Định dạng). */
QB.set({"subject": "co1003", "id": "theory", "title": "Lý thuyết từ slide bài giảng", "short": "Lý thuyết", "kind": "theory", "source": "Claude soạn từ slide Ch01–Ch09", "note": "Câu hỏi lý thuyết do Claude soạn dựa trên nội dung slide.", raw: String.raw`
@T101 | 1.1 | C | Phần cứng là các bộ phận lắp ráp thành máy tính (CPU, bộ nhớ, bàn phím…). Hệ điều hành là phần mềm.
T: 1
S: Slide Ch01, trang 9–11
Q: Thành phần nào sau đây KHÔNG phải là phần cứng máy tính?
A. Bo mạch chủ (mainboard)
B. Bộ nhớ RAM
C. Hệ điều hành Linux
D. Ổ đĩa cứng HDD
@T102 | 1.1 | B | ALU (Arithmetic and Logic Unit: bộ số học và luận lý) nằm trong CPU, thực hiện các phép tính số học (+, −, *, /) và luận lý (Not, And, Or, Xor).
T: 1
S: Slide Ch01, trang 23
Q: Bộ phận nào trong CPU đảm nhiệm việc tính toán các phép số học và luận lý?
A. Khối điều khiển (Control Unit)
B. Bộ số học luận lý (ALU)
C. Bộ nhớ ROM
D. Khối nhập (Input Unit)
@T103 | 1.1 | D | Bộ nhớ thứ cấp (HDD, SSD, USB…) lưu lượng lớn dữ liệu lâu dài. RAM mất dữ liệu khi tắt máy.
T: 1
S: Slide Ch01, trang 22–24
Q: Thiết bị nào thuộc bộ nhớ thứ cấp, dùng để lưu dữ liệu lâu dài?
A. RAM
B. Thanh ghi trong CPU
C. Bộ nhớ cache
D. SSD
@T104 | 1.1 | A | Máy tính chỉ thực thi trực tiếp ngôn ngữ máy (dãy bit 0/1); các ngôn ngữ khác đều phải được dịch sang ngôn ngữ máy.
T: 1
S: Slide Ch01, trang 26 và 58
Q: Máy tính có thể thực thi trực tiếp đoạn mã được viết bằng:
A. Ngôn ngữ máy
B. Ngôn ngữ cấp cao
C. Ngôn ngữ Assembly
D. Mã giả
@T105 | 1.1 | B | Assembler là chương trình dịch hợp ngữ (assembly) sang mã máy.
T: 1
S: Slide Ch01, trang 27
Q: Bộ chuyển ngữ từ hợp ngữ (assembly) sang mã máy được gọi là gì?
A. Compiler
B. Assembler
C. Interpreter
D. Linker
@T106 | 1.2 | C | Quy trình: soạn thảo mã nguồn → tiền xử lý (thay các #define, chèn #include) → biên dịch (sinh mã đối tượng) → liên kết (ghép mã đối tượng với thư viện, tạo .exe).
T: 1
S: Slide Ch01, trang 34–35
Q: Thứ tự đúng các bước để tạo chương trình thực thi từ mã nguồn C là:
A. Biên dịch → Tiền xử lý → Liên kết
B. Liên kết → Biên dịch → Tiền xử lý
C. Tiền xử lý → Biên dịch → Liên kết
D. Tiền xử lý → Liên kết → Biên dịch
@T107 | 1.2 | D | Bộ liên kết (linker) ghép mã đối tượng (kết quả biên dịch) với thư viện để tạo tập tin chạy được (*.exe).
T: 1
S: Slide Ch01, trang 35
Q: Bước nào tạo ra tập tin thực thi (*.exe)?
A. Soạn thảo
B. Tiền xử lý
C. Biên dịch
D. Liên kết
@T108 | 1.8 | B | Mã giả bắt chước ngôn ngữ lập trình nhưng không bị ràng buộc bởi cú pháp chặt chẽ, để dễ đọc.
T: 1
S: Slide Ch01, trang 40–41
Q: Phát biểu nào đúng về mã giả (pseudocode)?
A. Mã giả phải tuân thủ đúng cú pháp của ngôn ngữ C
B. Mã giả bắt chước ngôn ngữ lập trình nhưng không bị ràng buộc chặt bởi cú pháp
C. Mã giả chỉ được viết bằng tiếng Anh
D. Mã giả có thể được máy tính thực thi trực tiếp
@T109 | 1.9 | A | Lập trình có cấu trúc dùng ba kiểu điều khiển: tuần tự, rẽ nhánh và lặp.
T: 1
S: Slide Ch01, trang 41
Q: Ba cấu trúc điều khiển cơ bản trong lập trình có cấu trúc là:
A. Tuần tự, rẽ nhánh, lặp
B. Tuần tự, đệ quy, con trỏ
C. Rẽ nhánh, hàm, mảng
D. Nhập, xử lý, xuất
@T110 | 1.8 | C | Trong lưu đồ, hình thoi (Decision: quyết định) dùng để kiểm tra điều kiện và rẽ hai nhánh đúng/sai.
T: 1
S: Slide Ch01, trang 46–47
Q: Trong lưu đồ, khối nào dùng để kiểm tra một điều kiện?
A. Terminal (hình bầu dục)
B. Process (hình chữ nhật)
C. Decision (hình thoi)
D. Input/Output (hình bình hành)
@T111 | 1.1 | B | 110100010111₂ = 2048 + 1024 + 256 + 16 + 4 + 2 + 1 = 3351.
T: 1
S: Slide Ch01, trang 60 – Ôn tập
Q: Giá trị 110100010111 trong hệ nhị phân, chuyển sang hệ thập phân bằng:
A. 3350
B. 3351
C. 3352
D. 3353
@T112 | 1.1 | A | Mỗi chữ số hệ 16 ứng với 4 bit: A = 1010, 3 = 0011, C = 1100, 7 = 0111.
T: 1
S: Slide Ch01, trang 60 – Ôn tập
Q: Giá trị A3C7 trong hệ 16, chuyển sang hệ nhị phân bằng:
A. 1010001111000111
B. 1010001111000101
C. 1010101111000111
D. 1010001101000111
@T201 | 1.4 | D | Một chương trình C bắt buộc có một và chỉ một hàm main; chương trình bắt đầu chạy từ đó.
T: 2
S: Slide Ch02, trang 7
Q: Phát biểu nào đúng về hàm main trong chương trình C?
A. Một chương trình có thể có nhiều hàm main
B. Hàm main là tùy chọn
C. Chương trình bắt đầu chạy từ hàm đầu tiên được viết trong file
D. Bắt buộc phải có một và chỉ một hàm main
@T202 | 1.4 | A | \`#include <stdio.h>\` là chỉ thị tiền xử lý: yêu cầu nạp nội dung thư viện stdio.h trước khi biên dịch.
T: 2
S: Slide Ch02, trang 5
Q: Dòng \`#include <stdio.h>\` có vai trò gì?
A. Chỉ thị tiền xử lý, yêu cầu nạp thư viện nhập xuất chuẩn trước khi biên dịch
B. Khai báo biến toàn cục stdio
C. Một câu lệnh được thực thi khi chương trình chạy
D. Một dòng chú thích
@T203 | 1.7 | C | \`%x\` (hoặc \`%X\`) in số nguyên ở hệ 16 (hexadecimal).
T: 2
S: Slide Ch02, trang 8
Q: Đặc tả nào dùng để in số nguyên ở hệ 16 với printf?
A. \`%o\`
B. \`%e\`
C. \`%x\`
D. \`%g\`
@T204 | 1.7 | B | Mặc định dữ liệu canh phải trong độ rộng đã cho; thêm dấu trừ để canh trái, ví dụ \`%-8d\`.
T: 2
S: Slide Ch02, trang 11
Q: Muốn in số nguyên canh lề TRÁI trong độ rộng 8 ký tự, ta dùng:
A. \`%8d\`
B. \`%-8d\`
C. \`%08d\`
D. \`%+8d\`
@T205 | 1.7 | D | \`%010.2f\` với 123.456 cho 0000123.46 (độ rộng 10, 2 chữ số lẻ, đệm 0).
T: 2
S: Slide Ch02, trang 12
Q: Lệnh \`printf("%010.2f", 123.456);\` in ra:
A. \`123.456000\`
B. \`    123.46\`
C. \`123.46\`
D. \`0000123.46\`
@T206 | 1.7 | A | Trong chuỗi, \`\\u005c\` là escape sequence (cách viết ký tự đặc biệt bằng dấu \`\u005c\`) cho một dấu \`\u005c\`, nên \`\\t\` in ra ký tự \`\u005c\` rồi chữ \`t\`, không phải tab.
T: 2
S: Slide Ch02, trang 9 và 38
Q: Câu lệnh \`printf("Tab\\tExample");\` xuất ra màn hình:
A. \`Tab\tExample\`
B. \`Tab\\tExample\`
C. Tab, một khoảng tab, rồi Example
D. \`"Tab\\tExample"\`
@T207 | 1.5 | C | Theo quy tắc đặt tên thường dùng, hằng toàn cục viết hoa toàn bộ, các từ nối bằng \`_\`.
T: 2
S: Slide Ch02, trang 35–36
Q: Theo quy tắc đặt tên trong slide, hằng toàn cục nên được đặt tên như thế nào?
A. \`aGlobalConstant\`
B. \`g_a_global_constant\`
C. \`A_GLOBAL_CONSTANT\`
D. \`ptrGlobalConstant\`
@T208 | 1.4 | C | Mỗi câu lệnh phải kết thúc bằng dấu chấm phẩy; dòng chú thích và chỉ thị #include thì không.
T: 2
S: Slide Ch02, trang 38
Q: Câu nào sau đây đúng?
A. Mỗi dòng trong chương trình phải kết thúc bằng dấu chấm phẩy
B. Mỗi dòng chú thích phải kết thúc bằng dấu chấm phẩy
C. Mỗi câu lệnh trong chương trình phải kết thúc bằng dấu chấm phẩy
D. Không thể khai báo nhiều biến trên cùng một dòng lệnh
@T301 | 2.2 | B | Hằng có thể định nghĩa bằng \`const <type> <name> = <value>;\` hoặc \`#define <NAME> <value>\` (không có dấu = và chấm phẩy).
T: 3
S: Slide Ch03, trang 7
Q: Cách nào định nghĩa hằng MAX bằng 15 là đúng?
A. \`#define MAX = 15;\`
B. \`const int MAX = 15;\`
C. \`const MAX 15;\`
D. \`define MAX 15\`
@T302 | 2.1 | D | Số nguyên bắt đầu bằng 0 là hệ 8 (octal), bắt đầu bằng 0x là hệ 16. 020 = 16 và 0x20 = 32.
T: 3
S: Slide Ch03, trang 4–5
Q: Ba lệnh \`printf("%d ", 20); printf("%d ", 020); printf("%d", 0x20);\` in ra:
A. \`20 20 20\`
B. \`20 2 32\`
C. \`20 16 20\`
D. \`20 16 32\`
@T303 | 2.1 | C | Kiểu dẫn xuất (derived: tạo ra từ kiểu khác) là mảng và con trỏ.
T: 3
S: Slide Ch03, trang 14
Q: Theo slide, kiểu nào sau đây là kiểu dữ liệu dẫn xuất (derived)?
A. char
B. enum
C. Con trỏ (pointer)
D. float
@T304 | 2.1 | A | float 4 byte, khoảng 6 chữ số thập phân; double 8 byte, khoảng 15 chữ số.
T: 3
S: Slide Ch03, trang 16
Q: Kiểu double chiếm bao nhiêu byte và có độ chính xác khoảng bao nhiêu chữ số thập phân?
A. 8 byte, khoảng 15 chữ số
B. 4 byte, khoảng 6 chữ số
C. 8 byte, khoảng 6 chữ số
D. 10 byte, khoảng 19 chữ số
@T305 | 2.1 | B | enum Days { sun = 1, mon, ... }: sun = 1 nên mon = 2, tue = 3, …, fri = 6.
T: 3
S: Slide Ch03, trang 20
Q: Với \`enum Days { sun = 1, mon, tue, wed, thu, fri, sat };\`, giá trị của fri là:
A. 5
B. 6
C. 7
D. 4
@T306 | 2.4 | C | \`a = 5 + (b = 4);\` gán b = 4 trước, rồi a = 5 + 4 = 9.
T: 3
S: Slide Ch03, trang 29
Q: Sau câu lệnh \`a = 5 + (b = 4);\`, giá trị của a và b là:
A. a = 5, b = 4
B. a = 4, b = 4
C. a = 9, b = 4
D. Lỗi biên dịch
@T307 | 2.4 | D | Với char a = 5 (00000101₂): ~a = 11111010₂, hiểu là số có dấu thì bằng −6; gán vào unsigned char thì là 250.
T: 3
S: Slide Ch03, trang 37
Q: Cho \`char a = 5;\`. Lệnh \`printf("%d", ~a);\` in ra:
A. 250
B. 5
C. -5
D. -6
@T308 | 2.4 | A | Toán tử 3 ngôi duy nhất trong C là toán tử điều kiện \`cond ? v1 : v2\`.
T: 3
S: Slide Ch03, trang 27 và 38
Q: Toán tử nào là toán tử 3 ngôi trong C?
A. \`? :\`
B. \`&&\`
C. \`%\`
D. \`!\`
@T401 | 3.1 | B | Câu lệnh rỗng chỉ gồm một dấu \`;\`. Đây là lý do \`if (x == 2);\` làm thân if trở thành rỗng.
T: 4
S: Slide Ch04, trang 5
Q: Câu lệnh rỗng trong C là gì?
A. Một cặp ngoặc nhọn \`{ }\` có chứa lệnh
B. Chỉ có dấu \`;\` đứng một mình
C. Một dòng chú thích
D. Lệnh \`return;\`
@T402 | 3.1 | C | Biểu thức của switch phải thuộc kiểu số nguyên (hoặc dẫn xuất từ nó qua typedef) hoặc kiểu enum, không dùng số thực hay chuỗi.
T: 4
S: Slide Ch04, trang 22
Q: Biểu thức điều khiển (mã trường hợp) của switch có thể thuộc kiểu nào?
A. float hoặc double
B. Chuỗi ký tự
C. Kiểu số nguyên hoặc enum
D. Bất kỳ kiểu nào
@T403 | 3.2 | A | Điểm là số thực và mỗi loại là một khoảng giá trị, mà switch chỉ so sánh với từng giá trị nguyên cụ thể, nên không dùng được.
T: 4
S: Slide Ch04, trang 31
Q: Vì sao không dùng switch-case cho bài toán xếp loại sinh viên theo điểm (ví dụ 6.5 ≤ điểm < 8 là Khá)?
A. Vì điểm không phải kiểu số nguyên và điều kiện là khoảng giá trị
B. Vì switch chỉ cho phép tối đa 3 case
C. Vì switch chạy chậm hơn if-else
D. Vì switch không có nhánh default
@T404 | 3.2 | D | Không có break thì chương trình chạy tiếp lần lượt các câu lệnh của các case bên dưới, kể cả default, cho tới khi gặp break hoặc hết switch.
T: 4
S: Slide Ch04, trang 24
Q: Trong switch-case, nếu case thứ i khớp và không có lệnh break nào, chương trình sẽ:
A. Chỉ thực hiện câu lệnh của case i
B. Báo lỗi biên dịch
C. Thực hiện câu lệnh default rồi dừng
D. Thực hiện lần lượt các câu lệnh từ case i trở xuống, kể cả default
@T405 | 3.3 | D | \`a += a + 1\` nghĩa là a = a + (a + 1) = 2a + 1, không phải tăng 1.
T: 4
S: Slide Ch04, trang 32
Q: Câu lệnh nào sau đây KHÔNG tăng giá trị của biến a lên 1?
A. \`a++;\`
B. \`a += 1;\`
C. \`a = a + 1;\`
D. \`a += a + 1;\`
@T406 | 3.3 | C | Vế trái của phép gán phải là một biến (lvalue: thứ có chỗ lưu trong bộ nhớ); \`x + 1\` chỉ là giá trị tính ra nên không gán được.
T: 4
S: Slide Ch04, trang 32
Q: Câu lệnh nào dưới đây KHÔNG hợp lệ?
A. \`x = y;\`
B. \`x = x + 1;\`
C. \`x + 1 = x;\`
D. \`x += x * x;\`
@T501 | 3.1 | A | Một vòng lặp gồm 3 phần: khởi động, thân vòng lặp, điều khiển vòng lặp.
T: 5
S: Slide Ch05, trang 3
Q: Một vòng lặp thường gồm những phần nào?
A. Khởi động, thân vòng lặp, điều khiển vòng lặp
B. Khai báo, nhập, xuất
C. Điều kiện, break, continue
D. Hàm, tham số, giá trị trả về
@T502 | 3.1 | B | while kiểm tra điều kiện trước (điều kiện đi trước), số lần lặp có thể chưa biết trước. do…while có điều kiện đi sau.
T: 5
S: Slide Ch05, trang 7 và 18
Q: Vòng lặp while thuộc loại nào?
A. Điều kiện đi sau, luôn chạy ít nhất 1 lần
B. Điều kiện đi trước, số lần lặp có thể chưa biết trước
C. Luôn biết trước số lần lặp
D. Không có điều kiện
@T503 | 3.3 | C | continue bỏ qua các lệnh phía sau trong lần lặp hiện tại và quay lại kiểm tra điều kiện (với for là chạy phần thay đổi biến trước).
T: 5
S: Slide Ch05, trang 14
Q: Khi gặp lệnh continue trong thân vòng lặp, chương trình sẽ:
A. Thoát hẳn khỏi vòng lặp
B. Kết thúc chương trình
C. Bỏ qua các lệnh còn lại của lần lặp hiện tại và sang lần lặp kế tiếp
D. Quay lại khởi tạo vòng lặp từ đầu
@T504 | 3.3 | D | Cú pháp for luôn có đúng 2 dấu chấm phẩy; cả 3 phần đều có thể để trống.
T: 5
S: Slide Ch05, trang 25
Q: Phát biểu nào đúng về cú pháp vòng for?
A. Phải có đủ cả 3 phần khởi tạo, điều kiện, thay đổi
B. Chỉ được để trống phần khởi tạo
C. Có thể có 3 dấu chấm phẩy nếu khai báo nhiều biến
D. Luôn có đúng 2 dấu chấm phẩy, cả 3 phần đều có thể để trống
@T505 | 3.3 | A | Biến khai báo trong phần khởi tạo của for là biến cục bộ của vòng for, không dùng được ở ngoài.
T: 5
S: Slide Ch05, trang 25
Q: Với \`for (int i = 0; i < 5; i++) { ... }\`, biến i có dùng được sau vòng for không?
A. Không, i chỉ tồn tại trong vòng for
B. Có, i bằng 5
C. Có, i bằng 4
D. Có, nhưng giá trị không xác định
@T506 | 3.3 | B | do-while chạy thân trước rồi mới kiểm tra, nên s = 5 dù điều kiện (i > 4) sai ngay từ đầu.
T: 5
S: Slide Ch05, trang 20
Q: Với \`int s = 0, i = 0; do { s += 5; i++; } while (i > 4);\`, giá trị cuối của s là:
A. 0
B. 5
C. 25
D. Lặp vô hạn
@T601 | 4.1 | A | Hàm giúp tránh lặp mã, chia chương trình rõ ràng, dễ bảo trì và dùng lại được; nó không làm chương trình tự chạy nhanh hơn.
T: 6
S: Slide Ch06, trang 3
Q: Điều nào KHÔNG phải là lợi ích của việc dùng hàm theo slide?
A. Chương trình luôn chạy nhanh hơn
B. Tránh lặp lại mã nguồn
C. Dễ bảo trì, phát triển
D. Có thể chia sẻ cho nhiều dự án
@T602 | 4.1 | C | main trả về 0 (EXIT_SUCCESS) để báo chương trình kết thúc thành công.
T: 6
S: Slide Ch06, trang 4
Q: Giá trị trả về 0 (EXIT_SUCCESS) của hàm main mang ý nghĩa gì?
A. Chương trình bị lỗi
B. Chương trình chưa chạy
C. Chương trình kết thúc thành công
D. Chương trình cần chạy lại
@T603 | 4.3 | B | Biến static giữ giá trị qua các lần gọi: lần đầu in 1, lần sau a đã tăng lên 2.
T: 6
S: Slide Ch06, trang 11
Q: Hàm \`void TT() { static int a = 1; printf("%d ", a); a++; }\` được gọi 2 lần liên tiếp. Kết quả in ra là:
A. \`1 1\`
B. \`1 2\`
C. \`2 3\`
D. \`0 1\`
@T604 | 4.3 | D | Truyền bằng địa chỉ thì tham số thực phải là biến (gọi swap(&x, &y)); không thể truyền hằng hay biểu thức.
T: 6
S: Slide Ch06, trang 15
Q: Với \`void swap(int *a, int *b)\`, lời gọi nào hợp lệ?
A. \`swap(10, 100);\`
B. \`swap(x + 10, y + 2);\`
C. \`swap(x, y);\`
D. \`swap(&x, &y);\`
@T605 | 3.5 | C | Đệ quy gián tiếp (foo gọi bar, bar gọi lại foo) vẫn dừng được nếu có điểm dừng, nên nói nó luôn gây đệ quy vô hạn là sai.
T: 6
S: Slide Ch06, trang 18 và 38
Q: Nhận định nào sau đây KHÔNG đúng về đệ quy vô hạn?
A. Đệ quy vô hạn khiến chương trình bị treo
B. Đệ quy vô hạn tiêu tốn bộ nhớ và làm chương trình kết thúc bất thường
C. Gọi đệ quy gián tiếp luôn gây ra đệ quy vô hạn
D. Nếu lời gọi đệ quy không đi tới điểm dừng thì sẽ đệ quy vô hạn
@T606 | 4.4 | A | Tệp header (.h) có thể bị #include nhiều lần; khối \`#if !defined(...) #define ... #endif\` đảm bảo nội dung chỉ dùng một lần, tránh lỗi định nghĩa lặp lại.
T: 6
S: Slide Ch06, trang 27 và 30
Q: Trong file header my_math.h, cặp chỉ thị \`#if !defined(MY_MATH_HEADER)\` … \`#endif\` dùng để làm gì?
A. Tránh lỗi định nghĩa lặp lại khi header được include nhiều lần
B. Tăng tốc độ thực thi
C. Khai báo biến toàn cục
D. Bật chế độ gỡ lỗi
@T607 | 4.4 | B | Từ khóa \`extern\` khai báo một biến hoặc hàm đã được định nghĩa ở tệp .c khác, để dùng được ở tệp hiện tại.
T: 6
S: Slide Ch06, trang 8 và 29
Q: Từ khóa extern dùng để:
A. Định nghĩa biến cục bộ
B. Khai báo biến hoặc hàm đã được định nghĩa ở module khác
C. Giải phóng bộ nhớ
D. Khai báo hàm inline
@T701 | 5.2 | C | Địa chỉ phần tử k = địa chỉ phần tử đầu + k · kích thước phần tử. Với int 4 byte: 1000 + 3 · 4 = 1012.
T: 7
S: Slide Ch07, trang 4–5
Q: Mảng int a[10] bắt đầu ở địa chỉ 1000, mỗi int 4 byte. Địa chỉ của a[3] là:
A. 1003
B. 1004
C. 1012
D. 1016
@T702 | 5.1 | A | Số phần tử của mảng tĩnh phải biết lúc biên dịch và là hằng không âm (dùng #define hoặc hằng).
T: 7
S: Slide Ch07, trang 7
Q: Kích thước của mảng tĩnh khi khai báo phải là:
A. Hằng số không âm, biết trước lúc biên dịch
B. Bất kỳ biến nào nhập từ bàn phím
C. Số âm hoặc dương đều được
D. Luôn bằng 100
@T703 | 5.2 | D | Mảng 2 chiều được lưu theo hàng: hết hàng này mới tới hàng kế tiếp. Địa chỉ [hàng][cột] = đầu + (hàng · số cột + cột) · kích thước.
T: 7
S: Slide Ch07, trang 15–16
Q: Mảng 2 chiều trong C được lưu trong bộ nhớ như thế nào?
A. Lưu theo cột, hết cột này tới cột kế
B. Mỗi hàng ở một vùng nhớ rời nhau
C. Lưu ngẫu nhiên
D. Lưu theo hàng, hết hàng này tới hàng kế
@T704 | 5.4 | B | Truyền tên mảng là truyền địa chỉ (kiểu tham chiếu), hàm sửa được phần tử. Thêm \`const\` để ngăn hàm sửa mảng.
T: 7
S: Slide Ch07, trang 20–21
Q: Khi truyền mảng vào hàm \`void modifyArray(int b[], int size)\`, điều gì xảy ra?
A. Hàm nhận một bản sao toàn bộ mảng
B. Hàm nhận địa chỉ mảng nên sửa được các phần tử gốc
C. Không thể truyền mảng vào hàm
D. Hàm chỉ đọc được phần tử đầu tiên
@T705 | 5.3 | C | Chuỗi kết thúc bằng '\0' nên mảng N phần tử chứa tối đa N − 1 ký tự.
T: 7
S: Slide Ch07, trang 24
Q: Mảng \`char s[10];\` chứa được chuỗi dài tối đa bao nhiêu ký tự?
A. 10
B. 11
C. 9
D. 8
@T706 | 5.3 | A | strcmp trả về 0 khi hai chuỗi bằng nhau, số âm khi s1 < s2, số dương khi s1 > s2 (so theo thứ tự từ điển).
T: 7
S: Slide Ch07, trang 29
Q: \`strcmp(s1, s2)\` trả về 0 khi nào?
A. Khi hai chuỗi giống hệt nhau
B. Khi s1 ngắn hơn s2
C. Khi s1 dài hơn s2
D. Khi hai chuỗi có cùng độ dài
@T707 | 2.6 | D | Dùng typedef với struct thì khi khai báo biến có thể bỏ từ khóa struct.
T: 7
S: Slide Ch07, trang 31 và 36
Q: Tác dụng của typedef khi dùng với struct là gì?
A. Cấp phát động bộ nhớ cho struct
B. Bắt buộc các trường cùng kiểu
C. Tự khởi tạo các trường bằng 0
D. Đặt tên mới cho kiểu, khai báo biến không cần viết từ khóa struct
@T801 | 6.1 | B | Toán tử & lấy địa chỉ của biến; toán tử * lấy giá trị tại địa chỉ.
T: 8
S: Slide Ch08, trang 7–9
Q: Cho \`int a = 5; int *p = &a;\`. Biểu thức nào cho giá trị 5?
A. \`p\`
B. \`*p\`
C. \`&p\`
D. \`&a\`
@T802 | 6.1 | C | Cộng 1 vào con trỏ int làm địa chỉ tăng sizeof(int) byte, tức trỏ tới phần tử kế tiếp: 2000 + 4 = 2004.
T: 8
S: Slide Ch08, trang 10–11
Q: Con trỏ \`int *p\` đang giữ địa chỉ 2000 (int 4 byte). Sau \`p++\`, p giữ địa chỉ:
A. 2001
B. 2002
C. 2004
D. 2008
@T803 | 6.3 | A | Bộ nhớ cấp bằng malloc nằm ở HEAP (vùng cấp phát động), không tự giải phóng cho tới khi gọi free.
T: 8
S: Slide Ch08, trang 3–5
Q: Bộ nhớ cấp phát bằng malloc nằm ở vùng nào?
A. HEAP
B. STACK
C. TEXT (code segment)
D. Thanh ghi CPU
@T804 | 6.3 | D | malloc trả về NULL khi không cấp phát được, nên phải kiểm tra trước khi dùng.
T: 8
S: Slide Ch08, trang 19
Q: Hàm malloc trả về gì khi không cấp phát được vùng nhớ?
A. -1
B. 0 byte nhưng con trỏ hợp lệ
C. Chương trình tự dừng
D. NULL
@T805 | 6.2 | B | \`const int *p\`: không sửa được giá trị qua p (*p = … lỗi) nhưng p trỏ sang biến khác được.
T: 8
S: Slide Ch08, trang 22
Q: Với \`const int *p;\`, câu lệnh nào gây lỗi biên dịch?
A. \`p = &a;\`
B. \`*p = 10;\`
C. \`p = &b;\`
D. \`int x = *p;\`
@T806 | 6.2 | C | \`void*\` là con trỏ chưa gắn kiểu, có thể ép về kiểu cần dùng; malloc cũng trả về \`void*\`.
T: 8
S: Slide Ch08, trang 24
Q: Phát biểu nào đúng về con trỏ void (void *ptr)?
A. Không thể ép sang kiểu khác
B. Luôn trỏ tới NULL
C. Là con trỏ chưa định kiểu, có thể ép về kiểu mong muốn
D. Chỉ dùng được cho hàm
@T807 | 6.2 | A | Mảng tĩnh (như \`int a[10]\` khai báo trong hàm) nằm trên STACK, còn vùng malloc cấp cho mảng động nằm trên HEAP (vùng cấp phát động).
T: 8
S: Slide Ch08, trang 17
Q: Điểm khác nhau giữa mảng tĩnh và mảng động dùng con trỏ là gì?
A. Mảng tĩnh nằm trên STACK, mảng động (malloc) nằm trên HEAP
B. Mảng tĩnh nằm trên HEAP, mảng động nằm trên STACK
C. Cả hai đều nằm trên HEAP
D. Không có khác biệt nào
@T901 | 7.1 | B | Kiểu FILE là kiểu cấu trúc định nghĩa sẵn trong stdio.h; ta khai báo con trỏ \`FILE *fp\` để liên kết với tập tin.
T: 9
S: Slide Ch09, trang 6
Q: Kiểu FILE được định nghĩa trong thư viện nào?
A. \`<stdlib.h>\`
B. \`<stdio.h>\`
C. \`<string.h>\`
D. \`<file.h>\`
@T902 | 7.2 | A | Chế độ "w" tạo tập tin mới để ghi; nếu tập tin đã có thì nội dung cũ bị xóa.
T: 9
S: Slide Ch09, trang 8
Q: Mở tập tin đã có nội dung bằng chế độ "w" thì điều gì xảy ra?
A. Nội dung cũ bị xóa, ghi từ đầu
B. Ghi nối vào cuối
C. Báo lỗi vì tập tin đã tồn tại
D. Chỉ được đọc
@T903 | 7.2 | C | Trong chuỗi C, dấu \`\u005c\` mở đầu escape sequence (ký tự đặc biệt), nên muốn có một dấu \`\u005c\` phải viết \`\\u005c\`: "c:\\temp\\vidu.txt".
T: 9
S: Slide Ch09, trang 7 và 9
Q: Cách viết đường dẫn tập tin nào đúng trong C (Windows)?
A. \`fopen("c:\temp\vidu.txt", "r")\`
B. \`fopen(c:\\temp\\vidu.txt, "r")\`
C. \`fopen("c:\\temp\\vidu.txt", "r")\`
D. \`fopen('c:\temp\vidu.txt', 'r')\`
@T904 | 7.3 | D | fgets(str, n, fp) đọc tối đa n − 1 ký tự (chừa chỗ cho '\0'), dừng sớm nếu gặp xuống dòng.
T: 9
S: Slide Ch09, trang 14
Q: \`fgets(str, 10, fp)\` đọc tối đa bao nhiêu ký tự từ tập tin?
A. 10
B. 11
C. Cả dòng, không giới hạn
D. 9
@T905 | 7.3 | B | \`rewind(fp)\` đưa con trỏ tập tin về đầu tập tin.
T: 9
S: Slide Ch09, trang 18–21
Q: Hàm nào đưa con trỏ tập tin về đầu tập tin?
A. \`ftell(fp)\`
B. \`rewind(fp)\`
C. \`feof(fp)\`
D. \`fclose(fp)\`
@T906 | 7.3 | A | \`fwrite\` ghi nguyên khối byte trong bộ nhớ (dạng nhị phân), nên ghi được cả một struct trong một lần.
T: 9
S: Slide Ch09, trang 24–27
Q: Muốn ghi nguyên một biến struct xuống tập tin nhị phân, ta dùng hàm nào?
A. \`fwrite\`
B. \`fprintf\`
C. \`fputs\`
D. \`fputc\`
@T907 | 7.3 | C | Macro (#define) được thay bằng chữ ở giai đoạn tiền xử lý, trước khi biên dịch.
T: 9
S: Slide Ch09, trang 29–31
Q: Macro (#define) được xử lý ở giai đoạn nào?
A. Khi chương trình đang chạy
B. Khi liên kết
C. Tiền xử lý, trước khi biên dịch
D. Khi gọi hàm
@T908 | 7.3 | D | Để viết macro trên nhiều dòng, cuối mỗi dòng (trừ dòng cuối) đặt ký tự \.
T: 9
S: Slide Ch09, trang 32
Q: Muốn viết một macro trải trên nhiều dòng, ta đặt ký tự gì ở cuối mỗi dòng?
A. \`;\`
B. \`,\`
C. \`/\`
D. \`\u005c\`
`});
