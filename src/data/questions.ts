import { EssayQuestion, LessonInfo, McqQuestion } from '../types/quiz';

export const LESSONS: LessonInfo[] = [
  { id: 'bai-1', code: 'Bài 1', title: 'Hệ điều hành' },
  { id: 'bai-2', code: 'Bài 2', title: 'Thực hành sử dụng hệ điều hành' },
  { id: 'bai-3', code: 'Bài 3', title: 'Phần mềm nguồn mở và phần mềm chạy trên Internet' },
  { id: 'bai-4', code: 'Bài 4', title: 'Bên trong máy tính' },
  { id: 'bai-5', code: 'Bài 5', title: 'Kết nối máy tính với các thiết bị số' },
  { id: 'bai-6', code: 'Bài 6', title: 'Lưu trữ và chia sẻ tệp tin trên Internet' },
  { id: 'bai-7', code: 'Bài 7', title: 'Thực hành tìm kiếm thông tin trên Internet' },
  { id: 'bai-8', code: 'Bài 8', title: 'Thực hành nâng cao sử dụng thư điện tử và mạng xã hội' },
  { id: 'bai-9', code: 'Bài 9', title: 'Giao tiếp an toàn trên Internet' },
  { id: 'bai-25', code: 'Bài 25', title: 'Phần mềm chỉnh sửa ảnh' },
  { id: 'bai-26', code: 'Bài 26', title: 'Công cụ chọn và công cụ tinh chỉnh màu sắc' },
];

export const OFFICIAL_ANSWER_KEY: Record<number, 'A' | 'B' | 'C' | 'D'> = {
  1: 'A', 2: 'B', 3: 'C', 4: 'D', 5: 'A',
  6: 'B', 7: 'C', 8: 'D', 9: 'A', 10: 'B',
  11: 'C', 12: 'D', 13: 'A', 14: 'B', 15: 'C',
  16: 'D', 17: 'A', 18: 'B', 19: 'C', 20: 'D',
  21: 'A', 22: 'B', 23: 'C', 24: 'D', 25: 'A',
  26: 'B', 27: 'C', 28: 'D', 29: 'A', 30: 'B',
  31: 'C', 32: 'D', 33: 'A', 34: 'B', 35: 'C',
};

export const DEFAULT_MCQ_QUESTIONS: McqQuestion[] = [
  // Bài 1. Hệ điều hành
  {
    id: 1,
    lessonId: 'bai-1',
    question: 'Chức năng cơ bản của hệ điều hành là gì?',
    options: [
      { id: 'A', text: 'Quản lí tài nguyên máy tính' },
      { id: 'B', text: 'Thiết kế poster' },
      { id: 'C', text: 'Soạn bài trình chiếu' },
      { id: 'D', text: 'Chỉnh sửa ảnh' },
    ],
    correctAnswer: 'A',
    explanation:
      'Hệ điều hành có chức năng quản lí tài nguyên phần cứng, phần mềm và cung cấp môi trường để các chương trình hoạt động.',
  },
  {
    id: 2,
    lessonId: 'bai-1',
    question: 'Hệ điều hành nào thường được sử dụng trên iPhone?',
    options: [
      { id: 'A', text: 'Windows' },
      { id: 'B', text: 'IOS' },
      { id: 'C', text: 'Ubuntu' },
      { id: 'D', text: 'Android' },
    ],
    correctAnswer: 'B',
    explanation:
      'iPhone sử dụng hệ điều hành iOS do Apple phát triển riêng cho các thiết bị di động của hãng.',
  },
  {
    id: 3,
    lessonId: 'bai-1',
    question: 'Phần mềm nào thuộc nhóm phần mềm hệ thống?',
    options: [
      { id: 'A', text: 'GIMP' },
      { id: 'B', text: 'Google Docs' },
      { id: 'C', text: 'Windows' },
      { id: 'D', text: 'PowerPoint' },
    ],
    correctAnswer: 'C',
    explanation:
      'Windows là hệ điều hành thuộc nhóm phần mềm hệ thống; GIMP, Google Docs và PowerPoint là phần mềm ứng dụng.',
  },

  // Bài 2. Thực hành sử dụng hệ điều hành
  {
    id: 4,
    lessonId: 'bai-2',
    question: 'Trong Windows, tổ hợp phím nào dùng để sao chép tệp đã chọn?',
    options: [
      { id: 'A', text: 'Ctrl+X' },
      { id: 'B', text: 'Ctrl+V' },
      { id: 'C', text: 'Ctrl+Z' },
      { id: 'D', text: 'Ctrl+C' },
    ],
    correctAnswer: 'D',
    explanation:
      'Ctrl+C dùng để sao chép (Copy); Ctrl+X để cắt, Ctrl+V để dán và Ctrl+Z để hoàn tác.',
  },
  {
    id: 5,
    lessonId: 'bai-2',
    question: 'Muốn tổ chức các tệp theo từng môn học, nên làm gì?',
    options: [
      { id: 'A', text: 'Tạo thư mục riêng cho từng môn' },
      { id: 'B', text: 'Đổi mọi tệp thành cùng một tên' },
      { id: 'C', text: 'Xóa phần mở rộng' },
      { id: 'D', text: 'Đưa tất cả vào thùng rác' },
    ],
    correctAnswer: 'A',
    explanation:
      'Tạo thư mục riêng cho từng môn học giúp phân loại dữ liệu khoa học, dễ tìm kiếm và quản lí lâu dài.',
  },
  {
    id: 6,
    lessonId: 'bai-2',
    question: 'Khi muốn khôi phục tệp vừa xóa vào Recycle Bin, chọn lệnh nào?',
    options: [
      { id: 'A', text: 'Rename' },
      { id: 'B', text: 'Restore' },
      { id: 'C', text: 'Copy' },
      { id: 'D', text: 'Properties' },
    ],
    correctAnswer: 'B',
    explanation:
      'Lệnh Restore trong Recycle Bin giúp khôi phục tệp/thư mục về đúng vị trí ban đầu trước khi xóa.',
  },

  // Bài 3. Phần mềm nguồn mở và phần mềm chạy trên Internet
  {
    id: 7,
    lessonId: 'bai-3',
    question: 'Đặc điểm của phần mềm nguồn mở là gì?',
    options: [
      { id: 'A', text: 'Luôn phải trả phí' },
      { id: 'B', text: 'Không có giấy phép' },
      { id: 'C', text: 'Cho phép tiếp cận và sửa mã nguồn theo giấy phép' },
      { id: 'D', text: 'Không được phân phối lại trong mọi trường hợp' },
    ],
    correctAnswer: 'C',
    explanation:
      'Phần mềm nguồn mở công khai mã nguồn, cho phép người dùng tiếp cận, sử dụng, sửa đổi và phân phối lại theo điều khoản giấy phép.',
  },
  {
    id: 8,
    lessonId: 'bai-3',
    question: 'Phần mềm nào sau đây có mã nguồn mở?',
    options: [
      { id: 'A', text: 'Microsoft Word' },
      { id: 'B', text: 'Adobe Photoshop' },
      { id: 'C', text: 'Microsoft Windows' },
      { id: 'D', text: 'GIMP' },
    ],
    correctAnswer: 'D',
    explanation:
      'GIMP là phần mềm chỉnh sửa ảnh mã nguồn mở miễn phí; Word, Photoshop và Windows là phần mềm thương mại nguồn đóng.',
  },
  {
    id: 9,
    lessonId: 'bai-3',
    question: 'Ưu điểm của ứng dụng trực tuyến là gì?',
    options: [
      { id: 'A', text: 'Có thể sử dụng qua trình duyệt trên nhiều thiết bị phù hợp' },
      { id: 'B', text: 'Không bao giờ cần Internet' },
      { id: 'C', text: 'Không có rủi ro bảo mật' },
      { id: 'D', text: 'Luôn hoạt động nhanh hơn phần mềm cài đặt' },
    ],
    correctAnswer: 'A',
    explanation:
      'Ứng dụng trực tuyến (chạy trên Internet) dùng được ngay qua trình duyệt web trên nhiều thiết bị mà không cần cài đặt trực tiếp.',
  },

  // Bài 4. Bên trong máy tính
  {
    id: 10,
    lessonId: 'bai-4',
    question: 'Bộ phận thực hiện các lệnh và xử lí dữ liệu là gì?',
    options: [
      { id: 'A', text: 'RAM' },
      { id: 'B', text: 'CPU' },
      { id: 'C', text: 'Màn hình' },
      { id: 'D', text: 'Ổ cứng' },
    ],
    correctAnswer: 'B',
    explanation:
      'CPU (Central Processing Unit) là bộ xử lí trung tâm, chịu trách nhiệm thực hiện lệnh và xử lí dữ liệu.',
  },
  {
    id: 11,
    lessonId: 'bai-4',
    question: 'Dữ liệu trong RAM thông thường sẽ thế nào khi mất điện?',
    options: [
      { id: 'A', text: 'Tự in ra giấy' },
      { id: 'B', text: 'Luôn được giữ nguyên' },
      { id: 'C', text: 'Bị mất' },
      { id: 'D', text: 'Tự chuyển vào ROM' },
    ],
    correctAnswer: 'C',
    explanation:
      'RAM là bộ nhớ khả biến dùng để lưu dữ liệu tạm thời khi máy hoạt động; khi mất điện dữ liệu trong RAM sẽ bị mất.',
  },
  {
    id: 12,
    lessonId: 'bai-4',
    question: 'Số nhị phân 101101 có giá trị thập phân bằng bao nhiêu?',
    options: [
      { id: 'A', text: '41' },
      { id: 'B', text: '43' },
      { id: 'C', text: '44' },
      { id: 'D', text: '45' },
    ],
    correctAnswer: 'D',
    explanation:
      '101101₂ = 1×2⁵ + 0×2⁴ + 1×2³ + 1×2² + 0×2¹ + 1×2⁰ = 32 + 0 + 8 + 4 + 0 + 1 = 45.',
  },
  {
    id: 13,
    lessonId: 'bai-4',
    question: 'Kết quả phép cộng nhị phân 1011 + 110 là gì?',
    options: [
      { id: 'A', text: '10001' },
      { id: 'B', text: '1111' },
      { id: 'C', text: '10101' },
      { id: 'D', text: '10011' },
    ],
    correctAnswer: 'A',
    explanation:
      '1011₂ (11) + 0110₂ (6) = 10001₂ (17). Cộng từng cột từ phải sang trái nhớ 1 khi tổng bằng 2 (1+1=10₂).',
  },
  {
    id: 14,
    lessonId: 'bai-4',
    question: 'Mạch AND cho kết quả 1 khi nào?',
    options: [
      { id: 'A', text: 'Ít nhất một đầu vào bằng 1' },
      { id: 'B', text: 'Cả hai đầu vào bằng 1' },
      { id: 'C', text: 'Cả hai đầu vào bằng 0' },
      { id: 'D', text: 'Hai đầu vào khác nhau' },
    ],
    correctAnswer: 'B',
    explanation:
      'Cổng logic AND thực hiện phép nhân logic: đầu ra chỉ bằng 1 khi tất cả các đầu vào đều bằng 1.',
  },

  // Bài 5. Kết nối máy tính với các thiết bị số
  {
    id: 15,
    lessonId: 'bai-5',
    question: 'Thiết bị nào có chức năng đưa hình ảnh vào máy tính?',
    options: [
      { id: 'A', text: 'Máy chiếu' },
      { id: 'B', text: 'Loa' },
      { id: 'C', text: 'Máy quét' },
      { id: 'D', text: 'Máy in' },
    ],
    correctAnswer: 'C',
    explanation:
      'Máy quét (Scanner) là thiết bị vào dùng để số hóa hình ảnh, tài liệu giấy đưa vào máy tính; máy chiếu, loa, máy in là thiết bị ra.',
  },
  {
    id: 16,
    lessonId: 'bai-5',
    question: 'Thông số 1920 × 1080 của màn hình biểu thị điều gì?',
    options: [
      { id: 'A', text: 'Kích thước đường chéo' },
      { id: 'B', text: 'Tần số quét' },
      { id: 'C', text: 'Độ sáng' },
      { id: 'D', text: 'Độ phân giải' },
    ],
    correctAnswer: 'D',
    explanation:
      '1920 × 1080 là độ phân giải màn hình (Full HD), cho biết số lượng điểm ảnh theo chiều ngang và chiều dọc.',
  },
  {
    id: 17,
    lessonId: 'bai-5',
    question: 'Cổng HDMI thường dùng để truyền tín hiệu gì?',
    options: [
      { id: 'A', text: 'Hình ảnh và âm thanh số' },
      { id: 'B', text: 'Chỉ dữ liệu bàn phím' },
      { id: 'C', text: 'Chỉ nguồn điện' },
      { id: 'D', text: 'Chỉ tín hiệu chuột' },
    ],
    correctAnswer: 'A',
    explanation:
      'Cổng HDMI truyền đồng thời cả tín hiệu hình ảnh chất lượng cao và âm thanh số qua một dây cáp duy nhất.',
  },

  // Bài 6. Lưu trữ và chia sẻ tệp tin trên Internet
  {
    id: 18,
    lessonId: 'bai-6',
    question: 'Dịch vụ nào hỗ trợ lưu trữ tệp trực tuyến?',
    options: [
      { id: 'A', text: 'Paint' },
      { id: 'B', text: 'Google Drive' },
      { id: 'C', text: 'Calculator' },
      { id: 'D', text: 'Notepad' },
    ],
    correctAnswer: 'B',
    explanation:
      'Google Drive là dịch vụ lưu trữ đám mây trực tuyến phổ biến cho phép tải lên, đồng bộ và chia sẻ tệp qua Internet.',
  },
  {
    id: 19,
    lessonId: 'bai-6',
    question: 'Muốn bạn chỉ đọc tài liệu trên Google Drive, nên cấp quyền nào?',
    options: [
      { id: 'A', text: 'Editor' },
      { id: 'B', text: 'Owner' },
      { id: 'C', text: 'Viewer' },
      { id: 'D', text: 'Commenter' },
    ],
    correctAnswer: 'C',
    explanation:
      'Quyền Viewer (Người xem) chỉ cho phép người được chia sẻ đọc nội dung, không thể nhận xét hay chỉnh sửa tệp.',
  },
  {
    id: 20,
    lessonId: 'bai-6',
    question: 'Khi làm bài nhóm, muốn các thành viên cùng sửa tài liệu, nên cấp quyền nào cho họ?',
    options: [
      { id: 'A', text: 'Viewer' },
      { id: 'B', text: 'Không cấp quyền' },
      { id: 'C', text: 'Commenter' },
      { id: 'D', text: 'Editor' },
    ],
    correctAnswer: 'D',
    explanation:
      'Quyền Editor (Người chỉnh sửa) cho phép các thành viên cùng thêm, sửa và cập nhật nội dung tài liệu trực tuyến.',
  },

  // Bài 7. Thực hành tìm kiếm thông tin trên Internet
  {
    id: 21,
    lessonId: 'bai-7',
    question: 'Muốn tìm chính xác cụm từ an toàn mạng, nên nhập gì?',
    options: [
      { id: 'A', text: '"an toàn mạng"' },
      { id: 'B', text: 'an + toàn + mạng bất kỳ' },
      { id: 'C', text: 'Chỉ từ mạng' },
      { id: 'D', text: 'Một địa chỉ email' },
    ],
    correctAnswer: 'A',
    explanation:
      'Đặt cụm từ khóa trong cặp dấu ngoặc kép "..." giúp máy tìm kiếm chỉ trả về các trang chứa chính xác cụm từ đó.',
  },
  {
    id: 22,
    lessonId: 'bai-7',
    question: 'Cú pháp nào giúp tìm tài liệu PDF về hệ điều hành?',
    options: [
      { id: 'A', text: 'hệ điều hành site:pdf' },
      { id: 'B', text: 'hệ điều hành filetype:pdf' },
      { id: 'C', text: 'hệ điều hành @pdf' },
      { id: 'D', text: 'hệ điều hành #pdf' },
    ],
    correctAnswer: 'B',
    explanation:
      'Toán tử filetype: dùng để lọc kết quả tìm kiếm theo định dạng tệp cụ thể (ví dụ: filetype:pdf).',
  },
  {
    id: 23,
    lessonId: 'bai-7',
    question: 'Khi tìm thông tin phục vụ học tập, nên ưu tiên nguồn nào?',
    options: [
      { id: 'A', text: 'Bài đăng không rõ tác giả' },
      { id: 'B', text: 'Tin đồn trên mạng' },
      { id: 'C', text: 'Trang chính thức có thông tin kiểm chứng được' },
      { id: 'D', text: 'Quảng cáo giật gân' },
    ],
    correctAnswer: 'C',
    explanation:
      'Thông tin phục vụ học tập cần độ chính xác cao nên ưu tiên các trang web chính thống, có tác giả và dẫn chứng kiểm chứng được.',
  },

  // Bài 8. Thực hành nâng cao sử dụng thư điện tử và mạng xã hội
  {
    id: 24,
    lessonId: 'bai-8',
    question: 'Trong Gmail, nhãn (label) có tác dụng gì?',
    options: [
      { id: 'A', text: 'Xóa tài khoản' },
      { id: 'B', text: 'Tăng dung lượng RAM' },
      { id: 'C', text: 'Đổi mật khẩu' },
      { id: 'D', text: 'Phân loại và tổ chức thư' },
    ],
    correctAnswer: 'D',
    explanation:
      'Nhãn (Label) trong Gmail giúp phân loại, gắn thẻ chủ đề và sắp xếp thư điện tử ngăn nắp, dễ tìm kiếm.',
  },
  {
    id: 25,
    lessonId: 'bai-8',
    question: 'Muốn tìm thư Gmail có tệp đính kèm, có thể dùng cú pháp nào?',
    options: [
      { id: 'A', text: 'has:attachment' },
      { id: 'B', text: 'is:photo' },
      { id: 'C', text: 'file:all' },
      { id: 'D', text: 'label:internet' },
    ],
    correctAnswer: 'A',
    explanation:
      'Trong ô tìm kiếm Gmail, từ khóa has:attachment dùng để lọc tất cả các thư có kèm theo tệp tin đính kèm.',
  },
  {
    id: 26,
    lessonId: 'bai-8',
    question: 'Khi đăng bài chỉ muốn bạn bè xem, nên làm gì?',
    options: [
      { id: 'A', text: 'Đặt chế độ công khai' },
      { id: 'B', text: 'Chọn đối tượng xem là bạn bè' },
      { id: 'C', text: 'Chia sẻ mật khẩu' },
      { id: 'D', text: 'Tắt toàn bộ bảo mật' },
    ],
    correctAnswer: 'B',
    explanation:
      'Thiết lập quyền riêng tư đối tượng xem là "Bạn bè" giúp giới hạn người xem bài đăng đúng phạm vi mong muốn.',
  },

  // Bài 9. Giao tiếp an toàn trên Internet
  {
    id: 27,
    lessonId: 'bai-9',
    question: 'Nhận được tin nhắn yêu cầu chuyển tiền gấp từ tài khoản của bạn, nên làm gì?',
    options: [
      { id: 'A', text: 'Chuyển ngay' },
      { id: 'B', text: 'Gửi mã OTP' },
      { id: 'C', text: 'Liên hệ qua kênh đáng tin cậy để xác minh' },
      { id: 'D', text: 'Đăng công khai thông tin ngân hàng' },
    ],
    correctAnswer: 'C',
    explanation:
      'Tài khoản của bạn bè có thể đã bị chiếm đoạt; cần gọi điện hoặc liên hệ qua kênh đáng tin cậy khác để xác minh trực tiếp trước khi chuyển tiền.',
  },
  {
    id: 28,
    lessonId: 'bai-9',
    question: 'Biện pháp nào tăng bảo mật tài khoản?',
    options: [
      { id: 'A', text: 'Dùng chung mật khẩu' },
      { id: 'B', text: 'Công khai mã OTP' },
      { id: 'C', text: 'Dùng ngày sinh làm mật khẩu' },
      { id: 'D', text: 'Bật xác thực hai yếu tố' },
    ],
    correctAnswer: 'D',
    explanation:
      'Xác thực hai yếu tố (2FA) bổ sung lớp bảo vệ thứ hai ngoài mật khẩu, giúp bảo vệ tài khoản an toàn hơn.',
  },
  {
    id: 29,
    lessonId: 'bai-9',
    question: 'Khi bị quấy rối trên mạng, học sinh nên làm gì?',
    options: [
      { id: 'A', text: 'Lưu bằng chứng, chặn và báo người đáng tin cậy' },
      { id: 'B', text: 'Đáp trả bằng lời xúc phạm' },
      { id: 'C', text: 'Công khai địa chỉ nhà' },
      { id: 'D', text: 'Gửi mật khẩu cho người quấy rối' },
    ],
    correctAnswer: 'A',
    explanation:
      'Khi gặp hành vi quấy rối trên mạng, cần giữ bình tĩnh, chụp/lưu bằng chứng, chặn tài khoản đó và báo ngay cho cha mẹ, thầy cô hoặc người đáng tin cậy.',
  },

  // Bài 25. Phần mềm chỉnh sửa ảnh
  {
    id: 30,
    lessonId: 'bai-25',
    question: 'GIMP là phần mềm dùng chủ yếu để làm gì?',
    options: [
      { id: 'A', text: 'Quản lí cơ sở dữ liệu' },
      { id: 'B', text: 'Chỉnh sửa ảnh' },
      { id: 'C', text: 'Lập bảng tính' },
      { id: 'D', text: 'Quét virus' },
    ],
    correctAnswer: 'B',
    explanation:
      'GIMP (GNU Image Manipulation Program) là phần mềm nguồn mở chuyên dùng để thiết kế và chỉnh sửa ảnh bitmap.',
  },
  {
    id: 31,
    lessonId: 'bai-25',
    question: 'Định dạng dự án gốc của GIMP giúp lưu các lớp ảnh là gì?',
    options: [
      { id: 'A', text: 'JPG' },
      { id: 'B', text: 'MP3' },
      { id: 'C', text: 'XCF' },
      { id: 'D', text: 'TXT' },
    ],
    correctAnswer: 'C',
    explanation:
      'XCF là định dạng dự án gốc của GIMP, giúp lưu giữ nguyên vẹn các lớp (layers), vùng chọn và thông tin chỉnh sửa để làm việc tiếp.',
  },
  {
    id: 32,
    lessonId: 'bai-25',
    question: 'Muốn tạo tệp ảnh PNG từ dự án GIMP, nên sử dụng chức năng nào?',
    options: [
      { id: 'A', text: 'Open' },
      { id: 'B', text: 'Undo' },
      { id: 'C', text: 'New' },
      { id: 'D', text: 'Export As' },
    ],
    correctAnswer: 'D',
    explanation:
      'Trong GIMP, lệnh Save chỉ lưu định dạng dự án .xcf; muốn xuất ra ảnh PNG hoặc JPG cần dùng File → Export As.',
  },

  // Bài 26. Công cụ chọn và công cụ tinh chỉnh màu sắc
  {
    id: 33,
    lessonId: 'bai-26',
    question: 'Công cụ Rectangle Select dùng để làm gì?',
    options: [
      { id: 'A', text: 'Tạo vùng chọn hình chữ nhật' },
      { id: 'B', text: 'Xoay toàn bộ ảnh' },
      { id: 'C', text: 'Tăng độ sáng' },
      { id: 'D', text: 'Vẽ đường cong' },
    ],
    correctAnswer: 'A',
    explanation:
      'Rectangle Select Tool cho phép kéo chuột để tạo vùng chọn có dạng hình chữ nhật hoặc hình vuông trên ảnh.',
  },
  {
    id: 34,
    lessonId: 'bai-26',
    question: 'Muốn chọn vùng có hình dạng bất kì bằng cách vạch đường bao, dùng công cụ nào?',
    options: [
      { id: 'A', text: 'Ellipse Select' },
      { id: 'B', text: 'Free Select' },
      { id: 'C', text: 'Zoom' },
      { id: 'D', text: 'Move' },
    ],
    correctAnswer: 'B',
    explanation:
      'Free Select Tool (công cụ chọn tự do / Lasso) cho phép vạch đường bao tự do hoặc đa giác quanh đối tượng có hình dạng bất kì.',
  },
  {
    id: 35,
    lessonId: 'bai-26',
    question: 'Muốn làm ảnh tối trở nên sáng hơn, có thể dùng công cụ nào?',
    options: [
      { id: 'A', text: 'Crop' },
      { id: 'B', text: 'Text' },
      { id: 'C', text: 'Brightness-Contrast' },
      { id: 'D', text: 'Rotate' },
    ],
    correctAnswer: 'C',
    explanation:
      'Công cụ Brightness-Contrast trong bảng chọn Colors dùng để điều chỉnh độ sáng (Brightness) và độ tương phản (Contrast) của ảnh.',
  },
];

export const DEFAULT_ESSAY_QUESTIONS: EssayQuestion[] = [
  {
    id: 1,
    lessonId: 'bai-3',
    title: 'Câu 1: Phần mềm chạy trên Internet',
    prompt:
      'Hiện nay, phần mềm chạy trên Internet ngày càng được sử dụng rộng rãi trong học tập và đời sống. Theo em, việc sử dụng phần mềm chạy trên Internet mang lại những lợi ích và hạn chế gì đối với học sinh? Hãy kể tên một số phần mềm chạy trên Internet mà em biết.',
    keyPoints: [
      {
        id: 'internet-sw-benefits',
        title: 'Lợi ích khi sử dụng phần mềm chạy trên Internet',
        keywords: [
          'mọi lúc',
          'mọi nơi',
          'trình duyệt',
          'không cần cài đặt',
          'tiết kiệm dung lượng',
          'chi phí',
          'miễn phí',
          'chia sẻ',
          'làm việc nhóm',
          'cộng tác',
          'cập nhật tự động',
        ],
        hint: 'Sử dụng mọi lúc, mọi nơi qua trình duyệt web mà không cần cài đặt trực tiếp; tiết kiệm dung lượng và chi phí; dễ lưu trữ, chia sẻ, làm việc nhóm trực tuyến và tự động cập nhật.',
      },
      {
        id: 'internet-sw-limitations',
        title: 'Hạn chế của phần mềm chạy trên Internet',
        keywords: [
          'phụ thuộc',
          'chất lượng kết nối',
          'kết nối internet',
          'mất mạng',
          'an toàn',
          'bảo mật',
          'thông tin cá nhân',
          'trả phí',
          'tính năng nâng cao',
        ],
        hint: 'Phụ thuộc vào chất lượng kết nối Internet; tiềm ẩn nguy cơ mất an toàn, bảo mật thông tin cá nhân; một số tính năng nâng cao yêu cầu trả phí.',
      },
      {
        id: 'internet-sw-examples',
        title: 'Ví dụ một số phần mềm chạy trên Internet',
        keywords: [
          'google docs',
          'google sheets',
          'google slides',
          'canva',
          'photopea',
          'gmail',
          'google drive',
          'office online',
        ],
        hint: 'Ví dụ: Google Docs, Google Sheets, Google Slides, Canva, Photopea, Gmail.',
      },
    ],
    sampleAnswer:
      'Lợi ích:\n' +
      '- Có thể sử dụng mọi lúc, mọi nơi khi có kết nối Internet.\n' +
      '- Không cần cài đặt phần mềm trực tiếp trên máy tính khi sử dụng qua trình duyệt web.\n' +
      '- Tiết kiệm dung lượng lưu trữ và chi phí sử dụng đối với các phần mềm miễn phí.\n' +
      '- Dễ dàng lưu trữ, chia sẻ tài liệu và hỗ trợ làm việc nhóm trực tuyến.\n' +
      '- Phần mềm thường được cập nhật tự động.\n\n' +
      'Một số hạn chế:\n' +
      '- Phụ thuộc vào chất lượng kết nối Internet.\n' +
      '- Tiềm ẩn nguy cơ mất an toàn và bảo mật thông tin cá nhân.\n' +
      '- Một số tính năng nâng cao có thể yêu cầu trả phí.\n\n' +
      'Ví dụ một số phần mềm chạy trên Internet: Google Docs, Google Sheets, Google Slides, Canva, Photopea, Gmail.',
  },
  {
    id: 2,
    lessonId: 'bai-9',
    title: 'Câu 2: Sử dụng mạng xã hội an toàn, văn minh và có trách nhiệm',
    prompt:
      'Mạng xã hội mang lại nhiều lợi ích nhưng cũng tiềm ẩn những nguy cơ đối với học sinh. Theo em, học sinh cần làm gì để trở thành người sử dụng mạng xã hội an toàn, văn minh và có trách nhiệm? Hãy nêu một tình huống thực tế và đề xuất cách xử lí.',
    keyPoints: [
      {
        id: 'sns-security',
        title: 'Bảo mật thông tin cá nhân và tài khoản',
        keywords: [
          'không chia sẻ',
          'thông tin cá nhân',
          'mật khẩu',
          'otp',
          'mật khẩu mạnh',
          'xác thực hai lớp',
          'hai yếu tố',
          '2fa',
        ],
        hint: 'Không chia sẻ thông tin cá nhân, mật khẩu và mã OTP; sử dụng mật khẩu mạnh và bật xác thực hai lớp.',
      },
      {
        id: 'sns-civilized',
        title: 'Ứng xử văn minh và kiểm chứng thông tin',
        keywords: [
          'kiểm chứng',
          'trước khi chia sẻ',
          'giao tiếp lịch sự',
          'lịch sự',
          'tôn trọng',
          'văn minh',
        ],
        hint: 'Kiểm chứng thông tin trước khi chia sẻ; giao tiếp lịch sự, tôn trọng người khác.',
      },
      {
        id: 'sns-three-rules',
        title: 'Thực hiện nguyên tắc phòng tránh rủi ro',
        keywords: [
          'chậm lại',
          'kiểm tra ngay',
          'dừng lại không gửi',
          'dừng lại',
          'nguyên tắc',
        ],
        hint: 'Thực hiện nguyên tắc: Chậm lại, kiểm tra ngay, dừng lại không gửi.',
      },
      {
        id: 'sns-situation',
        title: 'Tình huống thực tế và cách xử lí',
        keywords: [
          'tình huống',
          'ví dụ',
          'mượn tiền',
          'chuyển tiền',
          'liên hệ trực tiếp',
          'xác minh',
          'giao dịch',
          'chặn',
          'báo người lớn',
        ],
        hint: 'Ví dụ: Khi nhận được tin nhắn mượn tiền từ tài khoản của bạn bè, cần liên hệ trực tiếp để xác minh trước khi thực hiện giao dịch.',
      },
    ],
    sampleAnswer:
      'Để trở thành người sử dụng mạng xã hội an toàn, văn minh và có trách nhiệm, học sinh cần:\n' +
      '• Không chia sẻ thông tin cá nhân, mật khẩu và mã OTP.\n' +
      '• Sử dụng mật khẩu mạnh và xác thực hai lớp.\n' +
      '• Kiểm chứng thông tin trước khi chia sẻ.\n' +
      '• Giao tiếp lịch sự, tôn trọng người khác.\n' +
      '• Thực hiện nguyên tắc: Chậm lại, kiểm tra ngay, dừng lại không gửi.\n\n' +
      'Ví dụ tình huống thực tế và cách xử lí: Khi nhận được tin nhắn mượn tiền từ tài khoản của bạn bè, cần liên hệ trực tiếp (gọi điện thoại hoặc gặp trực tiếp) để xác minh trước khi thực hiện giao dịch.',
  },
  {
    id: 3,
    lessonId: 'bai-25',
    title: 'Câu 3: Phần mềm chỉnh sửa ảnh',
    prompt:
      'Hiện nay, phần mềm chỉnh sửa ảnh được sử dụng rộng rãi trong học tập, công việc và đời sống. Em hãy trình bày những lợi ích của việc sử dụng phần mềm chỉnh sửa ảnh và kể tên một số phần mềm chỉnh sửa ảnh mà em biết.',
    keyPoints: [
      {
        id: 'img-enhance',
        title: 'Nâng cao chất lượng và cắt ghép, khắc phục khuyết điểm ảnh',
        keywords: [
          'chất lượng hình ảnh',
          'độ sáng',
          'tương phản',
          'màu sắc',
          'độ nét',
          'cắt ghép',
          'loại bỏ',
          'khuyết điểm',
        ],
        hint: 'Nâng cao chất lượng hình ảnh (độ sáng, độ tương phản, màu sắc, độ nét); cắt ghép ảnh, loại bỏ chi tiết không cần thiết và khắc phục khuyết điểm.',
      },
      {
        id: 'img-study-media',
        title: 'Hỗ trợ học tập, thiết kế truyền thông và sáng tạo',
        keywords: [
          'học tập',
          'thuyết trình',
          'minh họa',
          'poster',
          'quảng cáo',
          'truyền thông',
          'giới thiệu sản phẩm',
          'sáng tạo',
          'thẩm mĩ',
          'phục hồi',
          'kỉ niệm',
        ],
        hint: 'Hỗ trợ học tập, thiết kế bài thuyết trình và hình minh họa; thiết kế poster, quảng cáo, truyền thông; phát huy sáng tạo, tư duy thẩm mĩ; phục hồi và lưu giữ ảnh kỉ niệm.',
      },
      {
        id: 'img-examples',
        title: 'Kể tên các phần mềm chỉnh sửa ảnh phổ biến',
        keywords: [
          'gimp',
          'photoshop',
          'adobe photoshop',
          'paint.net',
          'photopea',
          'lightroom',
          'adobe lightroom',
          'snapseed',
        ],
        hint: 'Ví dụ: GIMP, Adobe Photoshop, Paint.NET, Photopea, Adobe Lightroom, Snapseed.',
      },
    ],
    sampleAnswer:
      'a) Lợi ích của phần mềm chỉnh sửa ảnh:\n' +
      '- Nâng cao chất lượng hình ảnh thông qua việc điều chỉnh độ sáng, độ tương phản, màu sắc và độ nét.\n' +
      '- Cắt ghép ảnh, loại bỏ những chi tiết không cần thiết và khắc phục khuyết điểm của ảnh.\n' +
      '- Hỗ trợ học tập, thiết kế bài thuyết trình và hình ảnh minh họa.\n' +
      '- Hỗ trợ thiết kế poster, quảng cáo, truyền thông và giới thiệu sản phẩm.\n' +
      '- Phát huy khả năng sáng tạo và tư duy thẩm mĩ.\n' +
      '- Phục hồi và lưu giữ những hình ảnh kỉ niệm.\n\n' +
      'b) Một số phần mềm chỉnh sửa ảnh phổ biến:\n' +
      '- GIMP.\n' +
      '- Adobe Photoshop.\n' +
      '- Paint.NET.\n' +
      '- Photopea.\n' +
      '- Adobe Lightroom.\n' +
      '- Snapseed.',
  },
];
