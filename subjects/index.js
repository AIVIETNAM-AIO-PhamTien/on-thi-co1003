/* Danh sách môn học. Thêm môn mới: tạo thư mục subjects/<mã-môn>/ chứa các file bộ câu hỏi,
   rồi thêm một khối QB.subject({...}) như bên dưới. Môn tạo trong app (trang Thêm câu hỏi) không cần sửa file này. */
QB.subject({
  id: 'co1003',
  name: 'Nhập môn Lập trình',
  code: 'CO1003',
  version: 2,
  chapters: {
    1: 'Giới thiệu máy tính & lập trình',
    2: 'Cấu trúc chương trình C',
    3: 'Tổ chức dữ liệu & toán tử',
    4: 'Cấu trúc rẽ nhánh',
    5: 'Cấu trúc lặp',
    6: 'Hàm',
    7: 'Array, String, Struct',
    8: 'Con trỏ',
    9: 'File & Macro'
  },
  files: [
    'co1003/bank-ch2.js', 'co1003/bank-ch3.js', 'co1003/bank-ch4.js', 'co1003/bank-ch5.js',
    'co1003/bank-ch6.js', 'co1003/bank-ch7.js', 'co1003/bank-ch8.js', 'co1003/bank-ch9.js',
    'co1003/bkel-quiz.js',
    'co1003/theory.js', 'co1003/theory-deep.js', 'co1003/cards.js',
    'co1003/exam-4100.js', 'co1003/exam-2312.js', 'co1003/exam-final-en.js',
    'co1003/harmony-1.js', 'co1003/harmony-2.js', 'co1003/harmony-3.js', 'co1003/harmony-4.js'
  ]
});
