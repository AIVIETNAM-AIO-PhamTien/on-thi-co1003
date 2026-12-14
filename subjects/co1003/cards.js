/* Bộ câu hỏi: Flashcard khái niệm. Sửa trực tiếp phần văn bản bên dưới theo định dạng @ (xem trang Thêm câu hỏi > Định dạng). */
QB.set({"subject": "co1003", "id": "cards", "title": "Flashcard khái niệm", "short": "Flashcard", "kind": "cards", "source": "Claude soạn từ slide Ch01–Ch09", raw: String.raw`
@K101 | 1.1 | ~ | 
T: 1
Q: Bốn bước để từ mã nguồn C ra file chạy được?
= Soạn thảo → Tiền xử lý (#include, #define) → Biên dịch (ra mã đối tượng .o/.obj) → Liên kết (ghép thư viện, ra .exe).
@K102 | 1.1 | ~ | 
T: 1
Q: Compiler, interpreter, assembler khác nhau thế nào?
= Compiler dịch toàn bộ chương trình cấp cao sang mã máy một lần (C).
= Interpreter dịch và chạy từng câu lệnh (Python).
= Assembler dịch hợp ngữ sang mã máy.
@K103 | 1.8 | ~ | 
T: 1
Q: Các ký hiệu lưu đồ chính?
= Bầu dục: bắt đầu/kết thúc · Hình chữ nhật: xử lý · Hình bình hành: nhập/xuất · Hình thoi: điều kiện · Mũi tên: luồng điều khiển.
@K201 | 1.7 | ~ | 
T: 2
Q: Cấu trúc đầy đủ của một đặc tả printf?
= \`%[cờ][độ rộng][.độ chính xác]kiểu\`, ví dụ \`%-08.2f\`.
= Cờ \`-\`: canh trái; \`0\`: đệm số 0; \`+\`: luôn in dấu. Với \`%s\`, độ chính xác là số ký tự tối đa được in.
@K202 | 1.7 | ~ | 
T: 2
Q: scanf bỏ qua khoảng trắng khi nào?
= \`%d\`, \`%f\`, \`%s\` tự bỏ khoảng trắng ở đầu. \`%c\` thì KHÔNG, nên hay đọc nhầm '\n' còn sót. Thêm dấu cách: \`" %c"\`.
@K301 | 2.1 | ~ | 
T: 3
Q: Kích thước điển hình các kiểu cơ bản?
= char 1 · short 2 · int 4 · long 4 hoặc 8 · long long 8 · float 4 (khoảng 6 chữ số) · double 8 (khoảng 15 chữ số) · con trỏ 8 (máy 64 bit).
@K302 | 2.4 | ~ | 
T: 3
Q: Thứ tự ưu tiên toán tử (cao → thấp), bản rút gọn?
= \`() [] -> .\` › một ngôi \`! ~ ++ -- * & (kiểu) sizeof\` › \`* / %\` › \`+ -\` › \`<< >>\` › \`< <= > >=\` › \`== !=\` › \`&\` › \`^\` › \`|\` › \`&&\` › \`||\` › \`?:\` › gán \`= += …\` › dấu phẩy.
@K303 | 2.4 | ~ | Chuẩn C, quy tắc chuyển kiểu
T: 3
Q: Quy tắc chuyển kiểu ngầm trong biểu thức số học?
= char/short luôn được thăng lên int trước khi tính.
= Nếu có số thực thì kiểu "lớn hơn" thắng (int → float → double).
= Trộn signed với unsigned cùng cỡ thì signed bị đổi sang unsigned, nên −1 < 1u là SAI.
@K304 | 2.4 | ~ | Chuẩn C
T: 3
Q: Ba loại hành vi "không chắc chắn" trong C?
= Không xác định (undefined): chuẩn không đảm bảo gì, ví dụ tràn số có dấu, \`i = i++\`, truy cập ngoài mảng.
= Không chỉ định (unspecified): có vài khả năng hợp lệ, ví dụ thứ tự tính đối số hàm.
= Do cài đặt quy định (implementation-defined): mỗi trình biên dịch tự chọn và ghi rõ, ví dụ char có dấu hay không, sizeof(int).
@K401 | 3.1 | ~ | 
T: 4
Q: Quy tắc của switch-case?
= Biểu thức phải là kiểu nguyên hoặc enum. Nhãn case là hằng nguyên và không trùng nhau.
= Không có break thì rơi xuyên xuống case dưới. default có thể đặt ở bất kỳ đâu.
@K402 | 3.1 | ~ | 
T: 4
Q: Quy tắc dangling else?
= else luôn ghép với if gần nhất chưa có else (trong cùng khối), bất kể thụt lề. Dùng \`{ }\` để ép ghép với if ngoài.
@K501 | 3.3 | ~ | 
T: 5
Q: break và continue khác nhau thế nào, và tác động tới vòng nào?
= break thoát hẳn vòng lặp (hoặc switch) trong cùng. continue bỏ phần còn lại của lần lặp hiện tại; trong for, nó vẫn chạy biểu thức cập nhật.
= Cả hai chỉ tác động lên vòng lặp trong cùng chứa nó.
@K502 | 3.3 | ~ | 
T: 5
Q: Viết lại \`for (init; cond; step) body;\` bằng while?
=> init;
=> while (cond) {
=>     body;
=>     step;
=> }
= (Khác biệt nhỏ: continue trong for vẫn chạy step, còn bản while ở trên thì bỏ qua step.)
@K601 | 4.3 | ~ | 
T: 6
Q: Bốn kiểu lưu trữ biến trong C?
= auto: biến cục bộ mặc định, sống trong khối, nằm trên stack.
= static: sống suốt chương trình, khởi tạo một lần; ở phạm vi file thì chỉ thấy trong file đó.
= extern: dùng biến định nghĩa ở file khác.
= register: gợi ý đặt vào thanh ghi, không lấy được địa chỉ.
@K602 | 4.3 | ~ | 
T: 6
Q: Truyền tham trị và truyền địa chỉ?
= Tham trị: hàm nhận bản sao, sửa không ảnh hưởng biến gốc.
= Địa chỉ (con trỏ): hàm sửa được biến gốc qua \`*p\`. Mảng luôn được truyền như con trỏ, nên sizeof trong hàm cho ra kích thước con trỏ.
@K603 | 3.5 | ~ | 
T: 6
Q: Hai thành phần bắt buộc của hàm đệ quy?
= Điểm dừng (trường hợp cơ sở) và lời gọi đệ quy tiến dần về điểm dừng. Thiếu một trong hai là đệ quy vô hạn, gây tràn stack.
@K701 | 5.3 | ~ | 
T: 7
Q: Các hàm chuỗi chính trong <string.h>?
= strlen (không đếm '\0') · strcpy/strncpy (strncpy có thể không thêm '\0') · strcat/strncat · strcmp (0 nếu bằng, âm/dương theo thứ tự từ điển) · strchr/strstr (trả về con trỏ hoặc NULL) · strtok (sửa chuỗi gốc).
@K702 | 5.2 | ~ | 
T: 7
Q: Công thức địa chỉ phần tử mảng 2 chiều \`a[R][C]\`?
= \`&a[i][j] = a + (i·C + j)·sizeof(phần tử)\`, vì mảng được lưu theo hàng. Khi truyền vào hàm phải ghi rõ số cột: \`int a[][C]\`.
@K703 | 5.3 | ~ | 
T: 7
Q: \`char s[] = "hi"\` khác \`char *s = "hi"\` thế nào?
= Mảng: bản sao 3 byte trên stack, sửa được; sizeof(s) = 3.
= Con trỏ: trỏ tới hằng chuỗi chỉ đọc, sửa là hành vi không xác định; sizeof(s) = kích thước con trỏ.
@K801 | 6.3 | ~ | 
T: 8
Q: Các vùng nhớ của một chương trình C?
= TEXT: mã lệnh (chỉ đọc).
= DATA/BSS: biến toàn cục và static.
= HEAP: cấp phát động (malloc), tồn tại tới khi free.
= STACK: biến cục bộ và tham số, tự hủy khi hàm kết thúc.
@K802 | 6.3 | ~ | 
T: 8
Q: malloc, calloc, realloc, free?
= malloc(bytes): không khởi tạo · calloc(n, size): khởi tạo 0 · realloc(p, bytes): đổi kích thước, có thể dời vùng nhớ, trả về NULL nếu thất bại · free(p): giải phóng, free(NULL) an toàn. Sau free nên gán p = NULL.
@K803 | 6.2 | ~ | 
T: 8
Q: Đọc các khai báo const với con trỏ?
= \`const int *p\` (hoặc \`int const *p\`): không sửa được *p, đổi p được.
= \`int * const p\`: đổi p không được, sửa *p được.
= \`const int * const p\`: không sửa được gì. Mẹo: đọc từ phải sang trái.
@K804 | 6.1 | ~ | 
T: 8
Q: Phép toán hợp lệ trên con trỏ?
= Cộng/trừ số nguyên (tiến/lùi theo số phần tử) · trừ hai con trỏ cùng mảng (ra số phần tử) · so sánh con trỏ cùng mảng · so với NULL. Không cộng hai con trỏ; không làm số học với void*.
@K901 | 7.2 | ~ | 
T: 9
Q: Các chế độ mở tập tin của fopen?
= "r": đọc, file phải có sẵn · "w": ghi, xóa nội dung cũ hoặc tạo mới · "a": ghi nối cuối · thêm "+" để vừa đọc vừa ghi ("r+" không tạo mới) · thêm "b" cho nhị phân.
@K902 | 7.3 | ~ | 
T: 9
Q: fseek, ftell, rewind?
= \`fseek(fp, offset, SEEK_SET | SEEK_CUR | SEEK_END)\`: di chuyển vị trí đọc/ghi · \`ftell(fp)\`: vị trí hiện tại (byte) · \`rewind(fp)\`: về đầu tập tin.
@K903 | 7.3 | ~ | 
T: 9
Q: Ba quy tắc viết macro an toàn?
= Bọc ngoặc từng tham số và toàn bộ thân: \`#define SQ(x) ((x) * (x))\`.
= Không đặt dấu \`;\` ở cuối.
= Tránh truyền biểu thức có tác dụng phụ như \`a++\`, vì tham số có thể bị tính nhiều lần.
`});
