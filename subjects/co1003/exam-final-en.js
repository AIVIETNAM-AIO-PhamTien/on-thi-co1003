/* Bộ câu hỏi: Final Exam CO1003 (tiếng Anh, có tự luận). Sửa trực tiếp phần văn bản bên dưới theo định dạng @ (xem trang Thêm câu hỏi > Định dạng). */
QB.set({"subject": "co1003", "id": "exam-final-en", "title": "Final Exam CO1003 (tiếng Anh, có tự luận)", "short": "Final EN", "kind": "exam", "duration": 60, "verified": false, "source": "Studocu – Introduction to Computer Programming Final Exam CO1003", "note": "Đề gốc gồm 3 phần: trắc nghiệm, trả lời ngắn và tự luận. Các câu phụ thuộc phần dữ kiện (stimulus) bị mất trong bản PDF đã được bỏ. Đáp án và đáp án mẫu do Claude soạn; phần tự luận bạn tự so với đáp án mẫu.", raw: String.raw`
@M01 | 2.1 | D | Cả ba đều tạo kiểu do người dùng định nghĩa: \`typedef\` đặt tên mới cho kiểu, \`struct\` gom nhiều trường, \`typedef enum\` tạo kiểu liệt kê.
T: 7
S: Slide Ch07, trang 31–36
Q: Which of the following is a valid method for defining a user-defined data type in C?
A. \`typedef int new_type;\`
B. \`struct Point { int x; int y; };\`
C. \`typedef enum {Tue, Wed} Days;\`
D. All of the above
@M02 | 2.1 | C | "Hello World" có 11 ký tự (tính cả dấu cách). strlen không đếm '\0' và không quan tâm kích thước mảng 20.
T: 7
Q: If a character array is declared as \`char a[20] = "Hello World";\`, what is the value returned by \`strlen(a)\`?
A. 20
B. 12
C. 11
D. 21
@M03 | 2.2 | C | Đọc khai báo từ phải sang trái: \`int * const p\` là "p là hằng, kiểu con trỏ tới int", tức p không đổi sang địa chỉ khác được.
T: 8
S: Slide Ch08, trang 22 – Con trỏ và const
Q: Which is the correct syntax to declare a constant pointer to an integer (the address stored in the pointer cannot be changed)?
A. \`constant int * p;\`
B. \`int const * p;\`
C. \`int * const p;\`
D. \`const int * p;\`
@M04 | 1.7 | A | \`%03d\`: độ rộng 3, đệm số 0 bên trái: 005.
T: 2
S: Slide Ch02, trang 12
Q: What is the result of \`printf("%03d", 5);\`?
A. \`005\`
B. \`5\`
C. \`05\`
D. \`500\`
@M05 | 7.2 | C | fopen trả về con trỏ NULL khi không mở được tập tin, vì vậy luôn phải kiểm tra \`if (fp == NULL)\`.
T: 9
S: Slide Ch09, trang 9
Q: In C, what is the return value of \`fopen()\` if the file to be opened for reading ("r") does not exist?
A. A runtime error occurs
B. -1
C. NULL
D. 0
@M06 | 4.3 | D | Truyền con trỏ chỉ sao chép một địa chỉ (vài byte); truyền tham trị sao chép toàn bộ struct, tốn thời gian và bộ nhớ.
T: 6
Q: When passing a large structure to a function, which method is generally more efficient for performance?
A. Global variables
B. Efficiency is the same
C. Pass by value
D. Pass by reference (using pointers)
@M07 | 2.6 | D | Struct chứa một struct khác làm thành viên gọi là cấu trúc lồng nhau (nested structure).
T: 7
Q: If structure A is a member of structure B, this is known as:
A. Self-referential structures
B. Parallel structures
C. Structure pointers
D. Nested structures
@M08 | 6.3 | A | Cần con trỏ để giữ địa chỉ malloc trả về, và số byte cần cấp là 5 · sizeof(int).
E: Bản PDF bị mất dấu * nên phương án A được khôi phục.
T: 8
S: Slide Ch08, trang 18–19 – malloc
Q: Which of the following is correct to declare a dynamic integer array with 5 elements using malloc?
A. \`int *arr = (int*)malloc(5 * sizeof(int));\`
B. \`int *arr = malloc(5, sizeof(int));\`
C. \`int *arr = malloc(5);\`
D. \`int arr = malloc(5 * sizeof(int));\`
@M09 | 3.2 | C | Cần cả hai điều kiện nên dùng \`&&\`: \`strlen(s) == 5\` kiểm tra độ dài, \`s[0] == 'C'\` kiểm tra ký tự đầu.
T: 7
Q: A validation function checkID requires that an ID string is exactly 5 characters long and starts with 'C'. Which logic is correct for returning true?
A. \`if (strlen(s) == 5 || s[0] == 'C')\`
B. \`if (strlen(s) == 5 && s == "C")\`
C. \`if (strlen(s) == 5 && s[0] == 'C')\`
D. \`if (sizeof(s) == 5 && s[0] == 'C')\`
@M10 | 7.3 | B | \`fscanf\` đọc dữ liệu theo định dạng (như \`%d\`, \`%s\`) từ tập tin, giống scanf nhưng đọc từ file.
T: 9
S: Slide Ch09, trang 16
Q: Which function is used to read formatted data from a file stream in C?
A. \`fgets()\`
B. \`fscanf()\`
C. \`read()\`
D. \`fread()\`
@M11 | 2.1 | A | 2 byte = 16 bit, trong đó 1 bit dấu, nên giá trị lớn nhất là 2¹⁵ − 1 = 32767.
T: 3
S: Slide Ch03, trang 15
Q: What is the maximum value of a signed integer that occupies 2 bytes of storage?
A. 2^15 − 1
B. 2^8 − 1
C. 2^16 − 1
D. 2^4 − 1
@M12 | 3.1 | A | 3 >= 3 đúng nên biểu thức điều kiện trả về 1.
T: 4
Q: In a Car struct, if numberOfCustomers is 3, what would the function isFull return based on the logic \`(numberOfCustomers >= 3 ? 1 : 0)\`?
A. 1
B. 0
C. 3
D. TRUE
@M13 | 5.3 | C | strlen đếm số ký tự trước '\0', không tính '\0', khai báo trong string.h.
T: 7
Q: Which statement about \`strlen()\` is correct?
A. It includes the null terminator in the count.
B. It returns the size of the array allocated in memory.
C. It returns the number of characters excluding the null terminator.
D. It is defined in the stdio.h library.
@M14 | 6.2 | A | Truy cập thành viên qua con trỏ struct dùng \`ptr->id\`, tương đương \`(*ptr).id\`.
T: 8
S: Slide Ch08, trang 21
Q: How do you access a member named id in a structure pointed to by a pointer ptr?
A. \`ptr->id\`
B. \`*ptr.id\`
C. \`ptr.id\`
D. \`ptr->(id)\`
@M15 | 6.3 | A | Không free thì vùng nhớ bị chiếm suốt lúc chương trình chạy: rò rỉ bộ nhớ (memory leak). Khi chương trình kết thúc, hệ điều hành mới thu hồi lại.
T: 8
Q: What happens if you use malloc and do not call free() before the program ends in a modern operating system?
A. A memory leak occurs during program execution.
B. The computer will crash immediately.
C. The memory is permanently lost even after reboot.
D. The compiler will not build the code.
@M16 | 3.3 | D | Vòng lặp nhập lại khi giá trị chưa hợp lệ, tức lặp khi a <= 0: \`while (a <= 0) scanf(...)\`.
T: 5
Q: Which logic represents a "reinput" loop for an integer a that must be positive?
A. \`do { scanf("%d", &a); } while (a > 0);\`
B. \`for (int i = 0; i < a; i++) { scanf("%d", &a); }\`
C. \`if (a <= 0) { scanf("%d", &a); }\`
D. \`while (a <= 0) { scanf("%d", &a); }\`
@M17 | 5.3 | B | "Node-1 " có dấu cách ở cuối chuỗi.
T: 7
Q: In the string validation criteria for checkDescription, which input is INVALID because it ends with a space?
A. \`"Node,1."\`
B. \`"Node-1 "\`
C. \`" Node-1"\`
D. \`"Node-1:OK"\`
@M18 | 1.7 | C | Chuỗi định dạng "%d%d" không có ký tự ngăn cách nên hai số in liền: 1020.
T: 2
Q: Given \`int x = 10, y = 20;\`, what is the output of \`printf("%d%d", x, y);\`?
A. \`10,20\`
B. \`10 20\`
C. \`1020\`
D. \`2010\`
@M19 | 4.1 | A | Trả về int nên kiểu trả về là int; không có tham số thì ghi \`(void)\`.
T: 6
Q: When a function returns an integer but takes no parameters, its prototype is:
A. \`int func(void);\`
B. \`void func(void);\`
C. \`void func(int);\`
D. \`int func(int);\`
@M20 | 5.3 | D | strcat(s1, s2) nối s2 vào cuối s1 (s1 phải đủ chỗ).
T: 7
S: Slide Ch07, trang 27–29
Q: In string manipulation, what is the effect of \`strcat(s1, s2)\`?
A. Compares s1 and s2
B. Copies s2 into s1
C. Returns the length of s1
D. Appends s2 to the end of s1
@M21 | 6.1 | C | Đặt \`const\` sau dấu \`*\` (\`int * const p = &x;\`) thì p không trỏ sang địa chỉ khác được.
T: 8
Q: Which keyword is used to prevent a pointer from pointing to a different address after initialization?
A. immutable
B. static
C. const
D. fixed
@M22 | 2.4 | D | Hai toán hạng đều nguyên nên chia nguyên, cắt phần thập phân: 5 / 2 = 2.
T: 3
S: Slide Ch02, trang 26
Q: What is the result of \`5 / 2\` in C if both operands are integers?
A. 3
B. 2.5
C. 0
D. 2
@S01 | 2.6 | * | Struct gom các trường khác kiểu; nhớ dấu chấm phẩy sau dấu ngoặc đóng.
T: 7
Q: (Short answer) Define a structure named Student that contains a 50-character string name and an integer id.
= Khai báo kiểu struct có hai trường:
=> struct Student {
=>     char name[50];
=>     int id;
=> };
= Có thể kèm typedef để khỏi viết lại từ khóa struct:
=> typedef struct { char name[50]; int id; } Student;
@S02 | 6.3 | * | Ý chính để ghi điểm: calloc khởi tạo 0, malloc thì không, và hai hàm có tham số khác nhau.
T: 8
Q: (Short answer) Explain the difference between malloc() and calloc() regarding memory initialization.
= malloc(size) cấp phát size byte nhưng không khởi tạo: vùng nhớ chứa giá trị rác.
= calloc(n, size) cấp phát n phần tử, mỗi phần tử size byte, và đặt toàn bộ các byte về 0.
= Khác về tham số: malloc nhận tổng số byte, calloc nhận số phần tử và kích thước mỗi phần tử. Cả hai trả về NULL nếu cấp phát thất bại.
@S03 | 7.2 | * | Luôn kiểm tra NULL sau fopen và đóng tập tin khi xong.
T: 9
Q: (Short answer) Write a snippet of code to open a file named "data.txt" for writing and check if it opened successfully.
=> FILE *fp = fopen("data.txt", "w");
=> if (fp == NULL) {
=>     printf("Cannot open file\n");
=>     return 1;
=> }
=> /* ... ghi dữ liệu ... */
=> fclose(fp);
@S04 | 4.2 | * | Có thể viết gọn: \`return n > 0;\` vì biểu thức so sánh trả về 1 hoặc 0.
T: 6
Q: (Short answer) Write a C function isPositive that takes an integer and returns 1 if it is greater than zero, and 0 otherwise.
=> int isPositive(int n) {
=>     if (n > 0) return 1;
=>     return 0;
=> }
@S05 | 5.3 | * | Không có '\0', các hàm như printf("%s"), strlen sẽ đọc tràn sang vùng nhớ khác.
T: 7
Q: (Short answer) What is the purpose of the null terminator \`\0\` in C strings?
= C không lưu độ dài chuỗi. Ký tự '\0' (giá trị 0) đánh dấu nơi chuỗi kết thúc, để các hàm như strlen, strcpy, printf("%s") biết dừng ở đâu.
= Vì vậy mảng N phần tử chỉ chứa được tối đa N − 1 ký tự thật.
@S06 | 1.7 | * | \`%.2f\` làm tròn tới 2 chữ số thập phân.
T: 2
Q: (Short answer) Write a printf statement to display a floating-point number pi = 3.14159 with exactly 2 decimal places.
=> printf("%.2f", pi);   /* in ra 3.14 */
@L01 | 6.2 | * | Ý chính: gán max = phần tử đầu, duyệt bằng con trỏ, cập nhật khi gặp giá trị lớn hơn; đừng quên trường hợp n = 0.
T: 8
Q: (Long answer) Describe the logic required to find the maximum value in a dynamic array of size n using pointers. Provide a small code snippet.
= Ý tưởng: đặt max bằng phần tử đầu tiên, dùng con trỏ p đi từ phần tử thứ hai tới cuối mảng (arr + n). Mỗi bước so *p với max, lớn hơn thì cập nhật.
=> int findMax(const int *arr, int n) {
=>     int max = *arr;
=>     for (const int *p = arr + 1; p < arr + n; p++)
=>         if (*p > max) max = *p;
=>     return max;
=> }
= Mảng động được tạo bằng \`int *arr = malloc(n * sizeof(int));\`, kiểm tra NULL, dùng xong thì \`free(arr);\`.
@L02 | 5.3 | * | Kiểm tra độ dài trước rồi mới duyệt từng ký tự.
T: 7
Q: (Long answer) Write a function validateCode that takes a string and returns 1 if the string is exactly 4 characters long AND consists only of digits ('0'–'9').
=> int validateCode(const char *s) {
=>     if (strlen(s) != 4) return 0;
=>     for (int i = 0; i < 4; i++)
=>         if (s[i] < '0' || s[i] > '9') return 0;
=>     return 1;
=> }
= Có thể dùng isdigit((unsigned char)s[i]) trong ctype.h thay cho phép so sánh.
@L03 | 4.3 | * | Đây là ví dụ kinh điển về truyền tham trị và truyền địa chỉ.
T: 6
S: Slide Ch06, trang 14–16 – Truyền tham số
Q: (Long answer) Explain how to swap two integers using a function and pointers. Why is passing by value insufficient for this task?
= Truyền tham trị: hàm nhận bản sao của biến, nên hoán đổi bản sao không ảnh hưởng biến gốc ở hàm gọi.
= Truyền địa chỉ: hàm nhận con trỏ tới hai biến và đổi giá trị qua *a, *b, nên biến gốc thay đổi.
=> void swap(int *a, int *b) {
=>     int t = *a;
=>     *a = *b;
=>     *b = t;
=> }
=> /* gọi: */ swap(&x, &y);
@L04 | 5.3 | * | Hai chỉ số chạy từ hai đầu vào giữa, hoán đổi từng cặp.
T: 7
Q: (Long answer) Describe how to implement a function that reverses a string in place (without using a second array).
= Dùng hai chỉ số i ở đầu và j ở cuối chuỗi (strlen − 1). Khi i < j: hoán đổi s[i] với s[j], rồi i++, j--. Ký tự '\0' giữ nguyên vị trí.
=> void reverse(char *s) {
=>     int i = 0, j = strlen(s) - 1;
=>     while (i < j) {
=>         char t = s[i]; s[i] = s[j]; s[j] = t;
=>         i++; j--;
=>     }
=> }
`});
