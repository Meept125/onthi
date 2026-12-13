/* MÔN PHÂN TÍCH VÀ THIẾT KẾ HTTT (INT1342) - CHƯƠNG 5 → 8 + BÀI MẪU THI THỰC HÀNH */
window.LESSONS = window.LESSONS || [];

LESSONS.push({
  id: 'pttk8', subject: 'pttk', chapter: 'p5',
  title: 'Yêu cầu phần mềm và tài liệu đặc tả yêu cầu',
  summary: 'Yêu cầu là gì, yêu cầu người dùng và hệ thống, chức năng – phi chức năng – miền, tính chính xác, đầy đủ, nhất quán, đo được; tài liệu yêu cầu và các dạng đặc tả.',
  source: 'Slide Chương 5 – Lấy yêu cầu',
  html: `
<h2>1. Yêu cầu (requirements)</h2>
<ul>
<li>Các mô tả (từ chung đến chi tiết) về <b>dịch vụ hệ thống</b> cùng các <b>ràng buộc</b>.</li>
<li>Mục đích: cơ sở cho <b>đề xuất/đấu thầu</b>; cơ sở cho <b>lập hợp đồng</b>.</li>
</ul>
<table>
<tr><th>Yêu cầu người dùng</th><th>Yêu cầu hệ thống</th></tr>
<tr><td>Ngôn ngữ tự nhiên, viết cho khách hàng</td><td>Đặc tả chi tiết, xác định những gì cần cài đặt (một phần hợp đồng)</td></tr>
<tr><td>VD: "Hệ thống sinh báo cáo hàng tháng về giá thuốc được kê tại mỗi phòng khám"</td><td>VD: "Sau 17h30 ngày làm việc cuối tháng, hệ thống tự động in báo cáo tổng hợp về thuốc"</td></tr>
</table>

<h2>2. Phân loại theo nội dung</h2>
<ul>
<li><b>Yêu cầu chức năng</b>: dịch vụ hệ thống cung cấp, cách phản ứng với đầu vào và tình huống; có thể gồm cả những gì hệ thống <b>sẽ không</b> làm. VD: tìm kiếm lịch hẹn; tạo danh sách bệnh nhân; mã nhân viên 8 ký tự.</li>
<li><b>Yêu cầu phi chức năng</b>: ràng buộc về dịch vụ, thời gian, quy trình phát triển (độ tin cậy, thời gian phản hồi, lưu trữ, ngôn ngữ/công cụ); thường áp dụng cho <b>toàn hệ thống</b>; đôi khi <b>quan trọng hơn</b> yêu cầu chức năng. VD: sẵn sàng 8h30–17h30 thứ 2–6, ngừng không quá 5 giây/ngày; xác thực bằng thẻ BHYT.</li>
<li><b>Yêu cầu miền</b>: ràng buộc xuất phát từ miền hoạt động (VD: tuân thủ luật y tế).</li>
</ul>

<h2>3. Chất lượng của yêu cầu</h2>
<ul>
<li><b>Chính xác</b>: tránh nhập nhằng. VD "Tìm kiếm bệnh nhân": người dùng muốn tìm ở mọi phòng khám, người phát triển hiểu là tìm trong một phòng khám.</li>
<li><b>Đầy đủ</b>: mô tả đủ tính năng, dịch vụ. <b>Nhất quán</b>: không xung đột, mâu thuẫn.</li>
<li><b>Đo được</b>: yêu cầu phi chức năng phải được <b>lượng hóa</b>. VD "dễ dùng" → "người dùng dùng được mọi chức năng sau <b>4 giờ đào tạo</b>".</li>
</ul>

<h2>4. Tài liệu yêu cầu</h2>
<ul>
<li>Phát biểu chính thống về những gì cần đạt; gồm định nghĩa yêu cầu người dùng + đặc tả yêu cầu hệ thống. <b>Không phải tài liệu thiết kế</b>: trả lời "Cái gì" chứ không phải "Như thế nào".</li>
<li>Cấu trúc: lời mở đầu, giới thiệu, từ điển thuật ngữ, định nghĩa yêu cầu người dùng, kiến trúc hệ thống, đặc tả yêu cầu hệ thống, các mô hình hệ thống, tiến hóa hệ thống, phụ lục, mục lục.</li>
<li>Dạng đặc tả: <b>ngôn ngữ tự nhiên</b>; ngôn ngữ tự nhiên <b>có cấu trúc</b>; <b>ngôn ngữ mô tả thiết kế</b> (tựa ngôn ngữ lập trình); <b>ký pháp đồ họa</b>; <b>đặc tả hình thức (toán học)</b>.</li>
</ul>
`,
  quiz: [
    {q:'Mục đích chính của yêu cầu phần mềm là:', o:['Cơ sở cho đề xuất/đấu thầu và lập hợp đồng','Cơ sở để chọn ngôn ngữ lập trình','Cơ sở để viết code','Cơ sở để định giá bán'], a:0},
    {q:'Yêu cầu người dùng thường được viết:', o:['Bằng ngôn ngữ tự nhiên cho khách hàng','Bằng đặc tả hình thức toán học','Bằng mã nguồn','Bằng biểu đồ triển khai'], a:0},
    {q:'"Sau 17h30 ngày làm việc cuối tháng, hệ thống tự động in báo cáo" là:', o:['Yêu cầu hệ thống','Yêu cầu người dùng mức cao','Yêu cầu miền','Ràng buộc thiết kế'], a:0},
    {q:'"Hệ thống chỉ được ngừng phục vụ không quá 5 giây trong một ngày" là:', o:['Yêu cầu phi chức năng','Yêu cầu chức năng','Yêu cầu miền','Yêu cầu người dùng'], a:0},
    {q:'"Hệ thống vận hành và tuân thủ theo luật y tế" là:', o:['Yêu cầu miền','Yêu cầu chức năng','Yêu cầu hệ thống chi tiết','Yêu cầu giao diện'], a:0},
    {q:'"Người dùng có thể tìm kiếm lịch hẹn khám của các phòng khám" là:', o:['Yêu cầu chức năng','Yêu cầu phi chức năng','Yêu cầu miền','Yêu cầu quy trình'], a:0},
    {q:'Yêu cầu phi chức năng thường áp dụng cho:', o:['Tổng thể hệ thống','Một chức năng cụ thể','Một lớp thực thể','Một bảng CSDL'], a:0},
    {q:'Viết lại yêu cầu "dễ dùng" thành "dùng được mọi chức năng sau 4 giờ đào tạo" là đảm bảo tính:', o:['Đo được','Nhất quán','Đầy đủ','Hiện thực'], a:0},
    {q:'Tài liệu yêu cầu phần mềm tập trung trả lời câu hỏi:', o:['Cái gì','Như thế nào','Ai lập trình','Bao nhiêu tiền'], a:0},
    {q:'Dạng đặc tả dùng ngôn ngữ tựa ngôn ngữ lập trình là:', o:['Ngôn ngữ mô tả thiết kế','Ngôn ngữ tự nhiên','Ký pháp đồ họa','Đặc tả hình thức'], a:0},
    {q:'Yêu cầu "Tìm kiếm bệnh nhân" bị người dùng và người phát triển hiểu khác nhau là ví dụ về thiếu tính:', o:['Chính xác (nhập nhằng)','Đo được','Hiện thực','Kiểm chứng'], a:0}
  ]
});

LESSONS.push({
  id: 'pttk9', subject: 'pttk', chapter: 'p5',
  title: 'Kỹ nghệ lấy yêu cầu và ví dụ hệ thống khách sạn',
  summary: '4 hoạt động kỹ nghệ yêu cầu, khó khăn khi thu thập, kỹ thuật khám phá, nội dung và kỹ thuật thẩm định, quản lý thay đổi yêu cầu; ví dụ xác định actor và use case cho hệ thống quản lý khách sạn.',
  source: 'Slide Chương 5 – Lấy yêu cầu',
  html: `
<h2>1. Các hoạt động kỹ nghệ yêu cầu</h2>
<p><b>Thu thập → Đặc tả → Thẩm định → Quản lý yêu cầu</b>; các hoạt động lặp và chồng lên nhau.</p>
<h3>Thu thập (elicitation/discovery)</h3>
<ul>
<li>Khó khăn: các bên liên quan không thực sự biết họ muốn gì; diễn đạt theo ngôn ngữ riêng; yêu cầu xung đột; chính sách tổ chức ảnh hưởng; yêu cầu thay đổi trong quá trình phân tích.</li>
<li>Các bước: (1) <b>khám phá</b> yêu cầu; (2) <b>phân loại, tổ chức</b>; (3) <b>thương lượng, gán độ ưu tiên</b>, giải xung đột; (4) <b>đặc tả</b>.</li>
<li>Khám phá: thu thập thông tin về <b>system-as-is</b> và <b>system-to-be</b>.</li>
<li>Kỹ thuật khám phá: <b>phỏng vấn</b>; <b>kịch bản (scenarios)</b>; <b>quan sát</b>; <b>nghiên cứu hệ thống tương tự</b>; <b>hỗ trợ chuyên gia</b>.</li>
</ul>
<h3>Thẩm định (validation)</h3>
<ul>
<li>Đảm bảo yêu cầu xác định đúng hệ thống khách hàng mong đợi. Rất quan trọng vì chi phí sửa lỗi yêu cầu tăng <b>hàng trăm lần</b> nếu phát hiện muộn.</li>
<li>Nội dung: <b>hợp lệ</b> (validity), <b>nhất quán</b>, <b>đầy đủ</b>, <b>hiện thực</b> (realism – cài đặt được trong ngân sách, kỹ thuật), <b>kiểm chứng được</b> (verifiability).</li>
<li>Kỹ thuật: <b>kiểm định (review) yêu cầu</b> thủ công; <b>làm bản mẫu</b>; <b>sinh ca kiểm thử</b>.</li>
</ul>
<h3>Quản lý yêu cầu</h3>
<p>Quản lý <b>thay đổi</b> yêu cầu (xuất hiện cả lúc phát triển và vận hành); duy trì phụ thuộc giữa yêu cầu để phân tích ảnh hưởng; lập quy trình tiếp nhận đề xuất thay đổi. Nguyên nhân thay đổi: môi trường nghiệp vụ/kỹ thuật; người dùng cuối thường không phải người chi trả; cộng đồng người dùng lớn, đa dạng.</p>

<h2>2. Ví dụ: hệ thống quản lý khách sạn</h2>
<ul>
<li>Phạm vi: ứng dụng nội bộ, nhiều máy nhân viên, <b>CSDL tập trung</b> tại một máy chủ; người dùng: lễ tân, bán hàng, quản trị, quản lý.</li>
<li><b>Actor trực tiếp</b>: Manager, Admin, Seller, Receptionist (kiêm thu ngân) – cùng <b>kế thừa Employee</b>. <b>Actor gián tiếp</b>: Client (không thao tác nhưng phải có mặt khi đặt chỗ, check-in, check-out, thanh toán).</li>
<li>UC: Manager: room manage, hotel manage, view report; Admin: account manage; Seller: Book via phone, Cancel via phone; Receptionist: Book on site, Cancel on site, Checkin, Checkout, thanh toán.</li>
<li>Book on site và Book via phone <b>kế thừa</b> Book a room; tương tự Cancel.</li>
<li>Quản lý phòng: Add room, Edit room, Delete room; Edit/Delete <b>cần Search room</b> (tìm theo tên hoặc ID).</li>
<li>Quan hệ đối tượng: khách sạn có nhiều phòng; phòng được đặt bởi nhiều khách ở các thời điểm khác nhau; khách đoàn có thể đứng tên nhiều phòng cùng lúc.</li>
</ul>
`,
  quiz: [
    {q:'Bốn hoạt động chung của kỹ nghệ yêu cầu là:', o:['Thu thập, đặc tả, thẩm định, quản lý yêu cầu','Phân tích, thiết kế, cài đặt, kiểm thử','Khởi đầu, chi tiết hóa, xây dựng, chuyển giao','Phỏng vấn, quan sát, bản mẫu, review'], a:0},
    {q:'Khó khăn điển hình khi thu thập yêu cầu là:', o:['Các bên liên quan không thực sự biết họ muốn gì','Có quá nhiều công cụ CASE','Ngôn ngữ lập trình quá khó','Máy chủ thiếu tài nguyên'], a:0},
    {q:'Kỹ thuật khám phá yêu cầu dựa vào các ví dụ cụ thể để thu thập và phân tích là:', o:['Kịch bản (scenarios)','Phỏng vấn','Quan sát','Nghiên cứu hệ thống tương tự'], a:0},
    {q:'"system-as-is" và "system-to-be" lần lượt là:', o:['Hệ thống hiện tại và hệ thống được yêu cầu','Hệ thống cũ và hệ thống đối thủ','Bản mẫu và sản phẩm','Thiết kế và cài đặt'], a:0},
    {q:'Vì sao thẩm định yêu cầu rất quan trọng?', o:['Chi phí sửa lỗi yêu cầu tăng hàng trăm lần nếu phát hiện muộn','Vì khách hàng yêu cầu','Vì để chọn ngôn ngữ lập trình','Vì giảm số trang tài liệu'], a:0},
    {q:'Nội dung thẩm định "các yêu cầu có thể được cài đặt trong ràng buộc ngân sách và kỹ thuật" là tính:', o:['Hiện thực (realism)','Hợp lệ (validity)','Nhất quán','Kiểm chứng'], a:0},
    {q:'Kỹ thuật thẩm định yêu cầu nào dùng mô hình thực thi được của hệ thống?', o:['Làm bản mẫu','Kiểm định yêu cầu thủ công','Sinh ca kiểm thử','Phỏng vấn'], a:0},
    {q:'Quản lý yêu cầu là quá trình:', o:['Quản lý các thay đổi yêu cầu','Viết code theo yêu cầu','Ký hợp đồng','Đào tạo người dùng'], a:0},
    {q:'Trong ví dụ khách sạn, Client là:', o:['Actor gián tiếp','Actor trực tiếp','Một use case','Một lớp điều khiển'], a:0},
    {q:'Trong ví dụ khách sạn, Manager, Admin, Seller, Receptionist có quan hệ gì với Employee?', o:['Kế thừa (generalization) từ Employee','Include Employee','Extend Employee','Không có quan hệ'], a:0},
    {q:'Trong UC quản lý phòng, Edit room và Delete room cần thực hiện UC nào trước?', o:['Search room','Add room','View report','Book a room'], a:0}
  ]
});

LESSONS.push({
  id: 'pttk10', subject: 'pttk', chapter: 'p6',
  title: 'Pha phân tích: lớp thực thể – biên – điều khiển, kịch bản, trích lớp',
  summary: 'Mục đích và công việc pha phân tích, 3 loại lớp (entity, boundary, control), 3 bước mô hình hóa, viết scenario, trích danh từ, CRC, đề xuất lớp điều khiển và lớp biên, phân tích tĩnh và động.',
  source: 'Slide Chương 6 – Phân tích',
  html: `
<h2>1. Khái quát</h2>
<ul>
<li>Mục đích: giúp đội phát triển <b>hiểu sâu hơn yêu cầu</b>; đặc tả yêu cầu dưới dạng làm <b>đầu vào cho thiết kế và cài đặt</b>.</li>
<li>Công việc: đặc tả và mô hình hóa nghiệp vụ UC; xác định thực thể và <b>biểu đồ lớp thực thể</b>; mô hình hóa động UC.</li>
</ul>
<table>
<tr><th>Loại lớp</th><th>Vai trò</th><th>Ví dụ</th></tr>
<tr><td><b>Thực thể (entity)</b></td><td>Biểu diễn dữ liệu xử lý, trao đổi; thường chỉ có thuộc tính và get/set</td><td>KhachHang, LichHen, Room, Booking</td></tr>
<tr><td><b>Biên (boundary)</b></td><td>Giao diện, giao tiếp giữa người dùng/hệ thống ngoài và hệ thống; mỗi lớp biên thường gắn một thiết bị vào/ra</td><td>GDDatLich, LoginFrm, SearchRoomFrm</td></tr>
<tr><td><b>Điều khiển (control)</b></td><td>Mô hình tính toán, thuật toán phức tạp; hệ đơn giản có thể dùng 1 lớp điều khiển</td><td>ManagerCtr, ReceptCtr, LichHenDAO</td></tr>
</table>

<h2>2. Ba bước mô hình hóa (lặp và tăng dần)</h2>
<ol>
<li><b>Mô hình hóa chức năng (use case)</b>: viết kịch bản cho các UC (mỗi kịch bản là một thể hiện của UC).</li>
<li><b>Mô hình hóa lớp</b>: xác định lớp thực thể, thuộc tính, quan hệ → <b>biểu đồ lớp</b>.</li>
<li><b>Mô hình hóa động</b>: hành động thực hiện bởi/đối với mỗi lớp → <b>biểu đồ trạng thái</b> (và tuần tự/giao tiếp).</li>
</ol>

<h2>3. Viết kịch bản (scenario)</h2>
<p>Mỗi use case viết <b>ít nhất một</b> scenario: một kịch bản cụ thể khi người dùng tương tác với hệ thống, ghi rõ từng bước người dùng làm gì, hệ thống hiển thị gì, với <b>dữ liệu cụ thể</b>; kèm các <b>ngoại lệ</b> (xem bài mẫu GaraMan).</p>

<h2>4. Trích lớp thực thể</h2>
<ul>
<li>Phương pháp: trích từ use case và kịch bản; dùng <b>thẻ CRC</b> (Class – Responsibility – Collaboration) nếu có tri thức miền; <b>trích rút danh từ</b>.</li>
<li><b>Trích rút danh từ</b>: mô tả hoạt động ứng dụng trong một đoạn văn → lấy các danh từ làm <b>ứng viên lớp thực thể</b> → xét từng danh từ là <b>lớp hay thuộc tính</b> (danh từ chỉ người dùng hệ thống, khái niệm trừu tượng thì loại).</li>
<li>Đề xuất <b>lớp điều khiển</b>: mỗi module một lớp (ManagerCtr, AdminCtr, SellerCtr, ReceptCtr).</li>
<li>Đề xuất <b>lớp biên</b>: mỗi giao diện (trang web, form) là một lớp biên; mỗi báo cáo, biểu mẫu là một lớp biên; thông báo xác nhận có thể là lớp biên riêng hoặc thành phần.</li>
</ul>

<h2>5. Phân tích module</h2>
<ul>
<li><b>Phân tích tĩnh</b>: các lớp biên và lớp thực thể cần thiết trong chức năng → <b>biểu đồ lớp</b>.</li>
<li><b>Phân tích động</b>: các bước hoạt động của chức năng → <b>biểu đồ tuần tự/cộng tác</b>.</li>
</ul>
`,
  quiz: [
    {q:'Mục đích của pha phân tích là:', o:['Hiểu sâu hơn yêu cầu và đặc tả làm đầu vào cho thiết kế, cài đặt','Viết mã nguồn','Triển khai hệ thống','Ký hợp đồng'], a:0},
    {q:'Lớp thực thể thường chỉ có:', o:['Các thuộc tính và phương thức truy nhập get/set','Các thuật toán phức tạp','Các thành phần giao diện','Các lệnh SQL'], a:0},
    {q:'Lớp biểu diễn giao diện giữa người dùng và hệ thống là:', o:['Lớp biên (boundary)','Lớp thực thể','Lớp điều khiển','Lớp liên kết'], a:0},
    {q:'Lớp dùng để mô hình các tính toán và thuật toán phức tạp là:', o:['Lớp điều khiển (control)','Lớp biên','Lớp thực thể','Lớp trừu tượng'], a:0},
    {q:'Mỗi kịch bản (scenario) là:', o:['Một thể hiện của use case','Một lớp thực thể','Một bảng CSDL','Một gói'], a:0},
    {q:'Mỗi use case cần viết bao nhiêu scenario?', o:['Ít nhất một','Đúng ba','Không cần','Tối đa một'], a:0},
    {q:'Phương pháp trích rút danh từ dùng để:', o:['Tìm ứng viên lớp thực thể từ đoạn mô tả hoạt động','Tìm phương thức của lớp','Tìm tác nhân ngoài','Sinh ca kiểm thử'], a:0},
    {q:'CRC trong thẻ CRC là viết tắt của:', o:['Class – Responsibility – Collaboration','Control – Request – Command','Code – Review – Commit','Class – Relation – Composition'], a:0},
    {q:'Theo slide, mỗi giao diện (trang web, form) nên được đề xuất là:', o:['Một lớp biên','Một lớp thực thể','Một lớp điều khiển','Một use case'], a:0},
    {q:'Phân tích động một module là phân tích:', o:['Các bước hoạt động của chức năng bằng biểu đồ tuần tự/cộng tác','Các lớp cần thiết bằng biểu đồ lớp','Cấu trúc bảng dữ liệu','Kiến trúc triển khai'], a:0},
    {q:'Bước mô hình hóa động trong pha phân tích biểu diễn thông tin chủ yếu bằng:', o:['Biểu đồ trạng thái','Biểu đồ use case','Biểu đồ triển khai','Biểu đồ gói'], a:0}
  ]
});

LESSONS.push({
  id: 'pttk11', subject: 'pttk', chapter: 'p7',
  title: 'Thiết kế phần mềm và kiến trúc phần mềm',
  summary: 'Khái quát pha thiết kế, thiết kế mức cao và mức thấp, nguyên tắc thiết kế, vai trò kiến trúc, kiến trúc nguyên khối và phân tán, khuôn mẫu thiết kế, framework, các bước xây dựng kiến trúc.',
  source: 'Slide Chương 7 – Thiết kế phần mềm',
  html: `
<h2>1. Khái quát pha thiết kế</h2>
<ul>
<li>Tạo các biểu diễn của hệ thống từ kết quả phân tích; kết quả là <b>mô hình thiết kế</b> đủ chi tiết để lập trình, dễ sửa hơn mã chương trình.</li>
<li>Trả lời câu hỏi <b>"Như thế nào?"</b>; mô tả, đánh giá, chọn giải pháp tốt nhất. Thiết kế tồi/không thiết kế → tăng công viết mã, bảo trì, khó mở rộng.</li>
<li><b>Thiết kế kiến trúc / mức cao</b>: mô hình tổng thể, phân rã mô đun, quan hệ và trao đổi thông tin giữa mô đun.</li>
<li><b>Thiết kế chi tiết / mức thấp</b>: thiết kế lớp, module, thuật toán, dữ liệu, giao diện.</li>
<li>Nguyên tắc: đáp ứng mọi yêu cầu rõ ràng và tiềm ẩn; dễ hiểu cho người code và test; bức tranh hoàn chỉnh; dùng pattern được công nhận; thành phần độc lập chức năng; giảm phức tạp kết nối; thích ứng thay đổi; <b>"Thiết kế không phải là coding, coding không phải là thiết kế"</b>; đánh giá chất lượng ngay khi tạo ra.</li>
</ul>

<h2>2. Kiến trúc phần mềm</h2>
<p>Vai trò: khung làm việc rõ ràng; đảm bảo hiệu suất, mở rộng; tối ưu ngân sách; dễ bảo trì; giảm rủi ro; tăng bảo mật; hỗ trợ quyết định kỹ thuật; tăng hợp tác.</p>
<table>
<tr><th>Nguyên khối (Monolithic)</th><th>Phân tán (Distributed)</th></tr>
<tr><td>Phân lớp (Layered), Client-server, Đường ống (Pipeline), Vi nhân (Microkernel)</td><td>Hướng sự kiện (Event-driven), Microservices, Hướng không gian (Space-based), Hướng dịch vụ (SOA)</td></tr>
</table>
<h3>Khuôn mẫu (patterns)</h3>
<ul>
<li>Phương pháp có hệ thống mô tả vấn đề lặp lại và cốt lõi lời giải có thể <b>tái sử dụng</b>.</li>
<li>Loại theo phạm vi: <b>Architectural</b>, <b>Data</b>, <b>Component</b> (mẫu thiết kế), <b>Interface design</b>, <b>WebApp</b> patterns.</li>
<li>Mẫu thiết kế: <b>Khởi tạo (Creational)</b> – Abstract factory, Factory method; <b>Cấu trúc (Structural)</b> – Adapter, Aggregate; <b>Hành vi (Behavioral)</b> – Chain of responsibility, Command.</li>
<li><b>Framework</b>: không phải mẫu kiến trúc mà là bộ khung với tập các <b>điểm nối</b> để thích ứng với một miền vấn đề.</li>
</ul>
<h3>Các bước xây dựng kiến trúc</h3>
<ol><li>Thu thập kịch bản.</li><li>Gợi ý yêu cầu, ràng buộc, môi trường.</li><li>Mô tả phong cách kiến trúc chọn (góc nhìn mô-đun, quá trình, dòng dữ liệu).</li><li>Đánh giá từng thuộc tính chất lượng riêng rẽ.</li><li>Xác định mức đáp ứng thuộc tính chất lượng.</li><li>Xem xét các kiến trúc ứng viên.</li></ol>
`,
  quiz: [
    {q:'Pha thiết kế trả lời câu hỏi:', o:['Như thế nào?','Cái gì?','Ai?','Khi nào?'], a:0},
    {q:'Thiết kế mức cao (high level design) là:', o:['Thiết kế kiến trúc: phân rã hệ thống thành mô đun và quan hệ giữa chúng','Thiết kế thuật toán từng hàm','Thiết kế giao diện chi tiết','Thiết kế bảng CSDL'], a:0},
    {q:'Thiết kế chi tiết (low level) KHÔNG gồm:', o:['Ký hợp đồng với khách hàng','Thiết kế lớp, module','Thiết kế dữ liệu','Thiết kế giao diện'], a:0},
    {q:'Câu nguyên tắc nào đúng theo slide?', o:['Thiết kế không phải là coding, coding không phải là thiết kế','Thiết kế nên được đánh giá sau khi code xong','Thiết kế không cần thích ứng thay đổi','Thiết kế chỉ cần đáp ứng yêu cầu rõ ràng'], a:0},
    {q:'Kiến trúc nào thuộc nhóm phân tán?', o:['Microservices','Phân lớp (Layered)','Đường ống (Pipeline)','Vi nhân (Microkernel)'], a:0},
    {q:'Kiến trúc nào thuộc nhóm nguyên khối?', o:['Client-server','Hướng sự kiện','Hướng dịch vụ (SOA)','Space-based'], a:0},
    {q:'Factory method thuộc nhóm khuôn mẫu:', o:['Khởi tạo (Creational)','Cấu trúc (Structural)','Hành vi (Behavioral)','Kiến trúc'], a:0},
    {q:'Adapter thuộc nhóm khuôn mẫu:', o:['Cấu trúc (Structural)','Khởi tạo','Hành vi','Dữ liệu'], a:0},
    {q:'Chain of responsibility và Command thuộc nhóm khuôn mẫu:', o:['Hành vi (Behavioral)','Khởi tạo','Cấu trúc','Giao diện'], a:0},
    {q:'Framework khác khuôn mẫu kiến trúc ở chỗ:', o:['Là bộ khung với các điểm nối để thích ứng một miền vấn đề cụ thể','Là một mô tả trừu tượng không có mã','Là một biểu đồ UML','Là một mô hình vòng đời'], a:0},
    {q:'Không có thiết kế hoặc thiết kế tồi dẫn đến:', o:['Tăng công sức viết mã và bảo trì, khó mở rộng','Giảm chi phí','Tăng tốc độ phát triển lâu dài','Không ảnh hưởng gì'], a:0}
  ]
});

LESSONS.push({
  id: 'pttk12', subject: 'pttk', chapter: 'p7',
  title: 'Thiết kế chi tiết: lớp thực thể, CSDL, giao diện, MVC',
  summary: 'Thiết kế lớp thực thể (kiểu dữ liệu, id, chuyển quan hệ), 5 bước thiết kế CSDL, nguyên tắc thiết kế giao diện, 3 quy tắc vàng, phân tích người dùng, thiết kế module theo MVC với DAO.',
  source: 'Slide Chương 7 – Thiết kế phần mềm',
  html: `
<h2>1. Thiết kế lớp thực thể</h2>
<ul>
<li>Bổ sung <b>kiểu dữ liệu</b> cho thuộc tính.</li>
<li>Bổ sung thuộc tính <b>id</b> cho các lớp không kế thừa lớp khác.</li>
<li>Chuyển quan hệ association thành <b>quan hệ thành phần</b>. VD: Room + Booking → <b>BookedRoom</b>: Room là thành phần của BookedRoom, BookedRoom là thành phần của Booking; BookedRoom + Service → <b>UsedService</b>.</li>
<li>Bổ sung các thuộc tính tương ứng quan hệ thành phần (VD LichHen có thuộc tính <code>khachHang: KhachHang</code>).</li>
</ul>

<h2>2. Thiết kế cơ sở dữ liệu – 5 bước</h2>
<ol>
<li>Mỗi <b>lớp thực thể → một bảng</b>.</li>
<li>Lấy các thuộc tính <b>kiểu cơ bản</b> (không phải kiểu lớp khác) làm cột.</li>
<li>Giữa hai lớp có quan hệ thành phần/liên kết/hợp → hai bảng có quan hệ <b>n-n, 1-n hoặc 1-1</b>.</li>
<li>Định nghĩa <b>khóa chính và khóa ngoại</b>.</li>
<li><b>Gộp bảng nếu quan hệ 1-1, tách bảng nếu quan hệ n-n</b>.</li>
</ol>
<p>VD GaraMan: gộp cả cây kế thừa NhanVien vào <code>tblNhanVien</code> (cột viTri); các lớp liên kết n-n thành bảng <code>tblDichVuSuDung</code>, <code>tblPhuTungSuDung</code>; <code>tblHoaDon.idPhieuSuaChua</code> UNIQUE (1-1).</p>

<h2>3. Thiết kế giao diện</h2>
<ul>
<li>Nguyên tắc: <b>dễ học</b>; <b>quen thuộc</b> với người dùng; <b>nhất quán</b>; <b>ngạc nhiên tối thiểu</b>; <b>khôi phục được</b> sau lỗi; <b>hướng dẫn người dùng</b>; <b>người dùng đa dạng</b>.</li>
<li><b>3 quy tắc vàng</b>: (1) <b>Đặt người dùng trong sự kiểm soát</b> (tương tác linh hoạt, cho ngắt và hoàn tác, ẩn kỹ thuật bên trong); (2) <b>Giảm tải bộ nhớ</b> (mặc định có ý nghĩa, phím tắt trực quan, ẩn dụ thế giới thực, tiết lộ thông tin lũy tiến); (3) <b>Đảm bảo tính nhất quán</b>.</li>
<li>Chuẩn <b>ISO 9241-210</b> (thiết kế lấy người dùng làm trung tâm). Phân tích người dùng: trình độ, tuổi, ngôn ngữ, kỹ năng gõ, hậu quả khi lỗi…</li>
</ul>

<h2>4. Thiết kế chi tiết module theo MVC</h2>
<ul>
<li><b>Tầng giao diện (view)</b>: LoginFrm, ManagerHomeFrm, ManageRoomFrm, SearchRoomFrm, EditRoomFrm.</li>
<li><b>Tầng điều khiển</b>: <b>UserDAO, RoomDAO</b> – lớp truy cập dữ liệu, đều <b>kế thừa lớp DAO</b> (dùng chung kết nối CSDL).</li>
<li><b>Tầng thực thể (model)</b>: User, Room.</li>
<li>Thiết kế tĩnh → biểu đồ lớp thiết kế; thiết kế động → biểu đồ tuần tự/giao tiếp.</li>
</ul>
`,
  quiz: [
    {q:'Khi thiết kế lớp thực thể, thuộc tính id được bổ sung cho:', o:['Các lớp không kế thừa từ lớp khác','Mọi lớp con','Chỉ lớp giao diện','Không lớp nào'], a:0},
    {q:'Quan hệ Room + Booking được chuyển thành lớp nào trong ví dụ khách sạn?', o:['BookedRoom','UsedService','Bill','RoomBooking DAO'], a:0},
    {q:'Bước 1 của thiết kế CSDL là:', o:['Mỗi lớp thực thể đề xuất thành một bảng','Định nghĩa khóa ngoại','Gộp bảng 1-1','Chọn hệ quản trị CSDL'], a:0},
    {q:'Thuộc tính nào được lấy làm cột của bảng ở bước 2?', o:['Thuộc tính kiểu cơ bản (không phải kiểu lớp thực thể khác)','Mọi thuộc tính kiểu lớp','Chỉ khóa chính','Chỉ phương thức'], a:0},
    {q:'Bước 5 của thiết kế CSDL quy định:', o:['Gộp bảng nếu quan hệ 1-1, tách bảng nếu quan hệ n-n','Tách bảng nếu 1-1, gộp nếu n-n','Luôn gộp mọi bảng','Không tách bảng'], a:0},
    {q:'Trong đáp án GaraMan, cây kế thừa NhanVien được ánh xạ thành:', o:['Một bảng tblNhanVien với cột viTri','Bốn bảng riêng không liên quan','Không có bảng','Bảng tblKhachHang'], a:0},
    {q:'Nguyên tắc giao diện "người dùng không bao giờ bị bất ngờ" là:', o:['Ngạc nhiên tối thiểu','Khôi phục được','Dễ học','Người dùng đa dạng'], a:0},
    {q:'Ba quy tắc vàng thiết kế giao diện là:', o:['Đặt người dùng trong kiểm soát, giảm tải bộ nhớ, đảm bảo nhất quán','Đẹp, nhanh, rẻ','Dễ học, dễ nhớ, dễ dùng','Màu sắc, phông chữ, bố cục'], a:0},
    {q:'"Thiết lập các mặc định có ý nghĩa" thuộc quy tắc:', o:['Giảm tải bộ nhớ','Đặt người dùng trong kiểm soát','Đảm bảo nhất quán','Ngạc nhiên tối thiểu'], a:0},
    {q:'Trong thiết kế module theo MVC của slide, UserDAO và RoomDAO thuộc tầng:', o:['Điều khiển (truy cập dữ liệu)','Giao diện','Thực thể','Triển khai'], a:0},
    {q:'Vì sao UserDAO, RoomDAO kế thừa lớp DAO?', o:['Để dùng chung cơ chế kết nối truy cập CSDL','Để hiển thị giao diện','Để lưu thuộc tính thực thể','Vì bắt buộc của Java'], a:0}
  ]
});

LESSONS.push({
  id: 'pttk13', subject: 'pttk', chapter: 'p8',
  title: 'Lập trình, coding convention, refactoring và review code',
  summary: 'Coding, documenting, unit testing; mục tiêu lập trình; lập trình hướng cấu trúc, hướng đối tượng, hướng dịch vụ; quy ước viết mã; refactoring, clean code, review code.',
  source: 'Slide Chương 8 – Cài đặt và kiểm thử',
  html: `
<h2>1. Lập trình</h2>
<ul>
<li><b>Coding</b>: chuyển thiết kế chi tiết thành mã nguồn theo từng unit/module rồi tích hợp. <b>Documenting</b>: tài liệu đi kèm mã. <b>Unit testing</b>: kiểm thử từng unit độc lập ngay giai đoạn này.</li>
<li>Mục tiêu: sản phẩm tốt, hiệu quả kinh tế; hạn chế lỗi; <b>dễ bảo trì</b>; <b>tái sử dụng cao</b>.</li>
<li>Chương trình = cấu trúc dữ liệu + thuật giải; hệ thống lớn hơn chương trình, thường dùng thư viện, framework.</li>
</ul>
<table>
<tr><th>Mô thức</th><th>Đặc điểm</th></tr>
<tr><td>Hướng cấu trúc</td><td>Nguồn gốc lý thuyết hàm số; chương trình là tập các hàm; đặc trưng <b>module hóa</b>; tiếp cận <b>top-down</b></td></tr>
<tr><td>Hướng đối tượng</td><td>Tập trung vào <b>khái niệm</b> (Book, Product) thay vì thao tác; dễ tái sử dụng, mở rộng, định vị thay đổi</td></tr>
<tr><td>Hướng dịch vụ (SOA)</td><td>Xây ứng dụng từ các <b>dịch vụ</b> giao tiếp đa nền tảng; tương tác tốt, liên kết ít phụ thuộc, nhanh ra thị trường</td></tr>
</table>

<h2>2. Coding convention</h2>
<ul>
<li>Mã tốt là mã <b>dễ đọc</b>. Nguyên tắc: <b>nhất quán</b>, <b>tường minh</b> (mỗi hàm một nhiệm vụ, ngắn, ít tham số), <b>rõ ràng</b> (chú thích), <b>bao đóng</b> (hàm chỉ tác động giá trị trả về; không đổi biến chạy trong vòng lặp).</li>
<li>Đặt tên: biến, class là <b>danh từ</b>; class <b>viết hoa chữ cái đầu</b>; phương thức là <b>động từ</b>, chữ đầu viết thường.</li>
<li>Chú thích cho từng hàm (mục đích, input, output) và từng <b>khối lệnh</b>, không chú thích từng dòng.</li>
</ul>

<h2>3. Refactoring, clean code, review code</h2>
<ul>
<li><b>Refactoring</b>: cải thiện mã nguồn <b>không thêm chức năng mới</b>, làm mã sạch hơn. Mã trước khi refactor phải đã chạy, đã test; sau khi refactor <b>mọi test phải pass</b>. Thực hiện khi thêm tính năng, sửa bug, review code.</li>
<li><b>Clean code</b>: dễ đọc, dễ hiểu, dễ bảo trì.</li>
<li><b>Review code</b>: mã/thiết kế được xem xét bởi người khác thay vì tác giả. Lợi ích: góc nhìn khác, chia sẻ tri thức, phát hiện lỗi sớm, giảm làm lại. Hình thức: formal review, <b>walkthrough</b>.</li>
</ul>
`,
  quiz: [
    {q:'Ba hoạt động chính của giai đoạn lập trình là:', o:['Coding, documenting, unit testing','Phân tích, thiết kế, triển khai','Phỏng vấn, quan sát, bản mẫu','Alpha, beta, acceptance'], a:0},
    {q:'Đặc trưng cơ bản của lập trình hướng cấu trúc là:', o:['Module hóa chương trình, tiếp cận top-down','Tập trung vào khái niệm/đối tượng','Ghép các dịch vụ đa nền tảng','Không dùng hàm'], a:0},
    {q:'Lập trình hướng đối tượng tập trung vào:', o:['Các khái niệm (đối tượng) thay vì các thao tác','Các hàm toán học','Các dịch vụ web','Các câu lệnh goto'], a:0},
    {q:'Theo quy ước, tên class nên:', o:['Là danh từ, viết hoa chữ cái đầu','Là động từ, viết thường','Viết toàn chữ hoa','Bắt đầu bằng số'], a:0},
    {q:'Theo quy ước, tên phương thức nên:', o:['Là động từ, chữ cái đầu viết thường','Là danh từ, viết hoa chữ đầu','Là tính từ','Có dấu gạch dưới đầu'], a:0},
    {q:'Theo slide, nên chú thích như thế nào?', o:['Cho từng hàm và từng khối lệnh, không chú thích từng dòng','Mỗi dòng một chú thích','Không cần chú thích','Chỉ chú thích ở cuối file'], a:0},
    {q:'Refactoring là:', o:['Cải thiện mã nguồn mà không thêm chức năng mới','Thêm tính năng mới','Viết lại toàn bộ hệ thống','Sửa yêu cầu khách hàng'], a:0},
    {q:'Sau khi refactoring cần đảm bảo:', o:['Tất cả test đều pass và không thêm chức năng mới','Có thêm chức năng','Mã dài hơn','Bỏ qua kiểm thử'], a:0},
    {q:'Review code là:', o:['Mã nguồn được xem xét bởi người khác thay vì chính tác giả','Tác giả tự đọc lại mã','Chạy công cụ biên dịch','Kiểm thử beta'], a:0},
    {q:'Nguyên tắc "bao đóng" trong lập trình yêu cầu:', o:['Không thay đổi giá trị biến chạy trong thân vòng lặp','Dùng nhiều biến toàn cục','Hàm thay đổi nhiều giá trị bên ngoài','Đặt tên biến ngắn nhất có thể'], a:0}
  ]
});

LESSONS.push({
  id: 'pttk14', subject: 'pttk', chapter: 'p8',
  title: 'Kiểm thử và bảo trì phần mềm',
  summary: 'Các cấp độ kiểm thử (đơn vị, tích hợp bottom-up/top-down/sandwich, hệ thống, chấp nhận alpha/beta), ca kiểm thử, kỹ thuật hộp đen và hộp trắng, 4 hình thái bảo trì.',
  source: 'Slide Chương 8 – Cài đặt và kiểm thử',
  html: `
<h2>1. Các cấp độ kiểm thử</h2>
<p>Bắt đầu từ từng module rồi tích hợp dần đến toàn hệ thống; dự án lớn nên có <b>nhóm kiểm thử độc lập</b>; kiểm thử và sửa lỗi là hai hoạt động độc lập.</p>
<table>
<tr><th>Cấp độ</th><th>Nội dung</th></tr>
<tr><td><b>Đơn vị (unit)</b></td><td>Kiểm tra từng đơn vị/module riêng lẻ, do <b>nhà phát triển</b> thực hiện; giảm khiếm khuyết, giảm chi phí vì phát hiện sớm, hỗ trợ tái cấu trúc</td></tr>
<tr><td><b>Tích hợp</b></td><td>Từ các module đã qua unit test, xây cấu trúc chương trình theo thiết kế. 3 chiến lược: <b>bottom-up</b> (dưới lên), <b>top-down</b> (trên xuống), <b>sandwich</b> (kết hợp)</td></tr>
<tr><td><b>Hệ thống</b></td><td>Đánh giá hoạt động, độ tin cậy, chất lượng toàn hệ thống; phát hiện lỗi giao tiếp với phần mềm/phần cứng ngoài (deadlock, chiếm dụng bộ nhớ). Phương pháp <b>hộp đen</b>; người thực hiện: <b>kiểm thử viên</b></td></tr>
<tr><td><b>Chấp nhận (acceptance)</b></td><td>Vận hành trong môi trường người sử dụng. <b>Alpha</b>: người dùng, <b>số liệu giả lập</b>, <b>môi trường phát triển</b>. <b>Beta</b>: người dùng, <b>số liệu thực</b>, <b>môi trường thực</b></td></tr>
</table>

<h2>2. Ca kiểm thử (test case)</h2>
<p>Bộ 3 thông tin: <b>{tập dữ liệu đầu vào, thứ tự thực hiện, tập kết quả kỳ vọng}</b>.</p>
<ul>
<li><b>Hộp đen</b> (dựa trên đặc tả): phân lớp tương đương, giá trị biên, bảng quyết định, chuyển trạng thái.</li>
<li><b>Hộp trắng</b> (dựa trên mã): kiểm thử luồng điều khiển, kiểm thử luồng dữ liệu.</li>
</ul>

<h2>3. Bảo trì phần mềm</h2>
<p>Tu sửa, thay đổi phần mềm đã phát triển (chương trình, dữ liệu, tài liệu). 4 hình thái:</p>
<table>
<tr><th>Hình thái</th><th>Nội dung</th></tr>
<tr><td><b>Chỉnh sửa (corrective)</b></td><td>Khắc phục khiếm khuyết: hiểu nhầm yêu cầu, lỗi tiềm ẩn, thiết kế sai… Có thể dùng <b>kỹ nghệ ngược (reverse engineering)</b></td></tr>
<tr><td><b>Thích nghi (adaptive)</b></td><td>Theo thay đổi <b>môi trường</b>: phần cứng, hệ điều hành, cấu trúc tệp/CSDL</td></tr>
<tr><td><b>Cải tiến (perfective)</b></td><td>Hoàn thiện hơn: nâng hiệu suất, <b>thêm chức năng mới</b>, cải tiến quản lý, thay đổi người dùng/thao tác</td></tr>
<tr><td><b>Phòng ngừa (preventive)</b></td><td>Tính đến mở rộng, thay đổi trong <b>tương lai</b>; ít gặp nếu phần mềm thiết kế tốt</td></tr>
</table>
`,
  quiz: [
    {q:'Kiểm thử đơn vị thường do ai thực hiện?', o:['Nhà phát triển','Khách hàng','Người dùng cuối','Ban giám đốc'], a:0},
    {q:'Ba chiến lược kiểm thử tích hợp là:', o:['Bottom-up, top-down, sandwich','Alpha, beta, gamma','Hộp đen, hộp trắng, hộp xám','Unit, system, acceptance'], a:0},
    {q:'Kiểm thử hệ thống chủ yếu dùng phương pháp:', o:['Hộp đen','Hộp trắng','Review mã','Walkthrough'], a:0},
    {q:'Kiểm thử hệ thống đặc biệt thích hợp phát hiện lỗi:', o:['Giao tiếp với phần mềm/phần cứng bên ngoài như deadlock','Chính tả trong chú thích','Đặt tên biến','Định dạng mã'], a:0},
    {q:'Kiểm thử alpha có đặc điểm:', o:['Người dùng thực hiện với số liệu giả lập trong môi trường phát triển','Người dùng thực hiện với số liệu thực trong môi trường thực','Lập trình viên kiểm thử từng hàm','Kiểm thử tự động không cần người'], a:0},
    {q:'Kiểm thử beta có đặc điểm:', o:['Người dùng thực hiện với số liệu thực trong môi trường ứng dụng thực','Số liệu giả lập trong môi trường phát triển','Do lập trình viên thực hiện','Chỉ kiểm thử tài liệu'], a:0},
    {q:'Một ca kiểm thử gồm bộ ba thông tin:', o:['Dữ liệu đầu vào, thứ tự thực hiện, kết quả kỳ vọng','Tên, ngày, người thực hiện','Mã nguồn, biên dịch, chạy','Yêu cầu, thiết kế, code'], a:0},
    {q:'Kỹ thuật nào là kiểm thử hộp đen?', o:['Phân lớp tương đương và giá trị biên','Kiểm thử luồng điều khiển','Kiểm thử luồng dữ liệu','Phủ câu lệnh'], a:0},
    {q:'Kỹ thuật nào là kiểm thử hộp trắng?', o:['Kiểm thử luồng điều khiển','Bảng quyết định','Giá trị biên','Chuyển trạng thái'], a:0},
    {q:'Đổi hệ điều hành dẫn đến phải sửa phần mềm là hình thái bảo trì:', o:['Thích nghi','Chỉnh sửa','Cải tiến','Phòng ngừa'], a:0},
    {q:'Thêm chức năng mới cho hệ thống là hình thái bảo trì:', o:['Cải tiến','Thích nghi','Chỉnh sửa','Phòng ngừa'], a:0},
    {q:'Kỹ nghệ ngược (reverse engineering) được nhắc đến trong hình thái bảo trì:', o:['Chỉnh sửa','Cải tiến','Thích nghi','Phòng ngừa'], a:0},
    {q:'Hình thái bảo trì ít gặp nếu phần mềm được thiết kế tốt là:', o:['Phòng ngừa','Chỉnh sửa','Thích nghi','Cải tiến'], a:0}
  ]
});

LESSONS.push({
  id: 'pttk15', subject: 'pttk', chapter: 'p9',
  title: 'Bài mẫu thi thực hành: hệ thống gara ô tô GaraMan (có đáp án)',
  summary: 'Đề kiểm tra ôn tập 5 câu × 2 điểm và đáp án tham khảo: use case, kịch bản, lớp thực thể, biểu đồ lớp, biểu đồ giao tiếp, lớp thiết kế, bảng dữ liệu, code Java, biểu đồ gói, biểu đồ triển khai J2EE.',
  source: 'ONCUOIKY: Mau bai kiem tra (on tap).pdf, GaraMan_DapAn_NganGon.pdf',
  html: `
<h2>Đề bài</h2>
<p>Hệ thống quản lý gara ô tô <b>GaraMan</b> cho nhân viên quản lý, bán hàng, kho sử dụng (sau đăng nhập):</p>
<ul>
<li><b>NV quản lý</b>: xem thống kê dịch vụ, phụ tùng, khách hàng, nhà cung cấp; quản lý thông tin dịch vụ, phụ tùng.</li>
<li><b>NV kho</b>: nhập phụ tùng từ nhà cung cấp; quản lý nhà cung cấp.</li>
<li><b>NV bán hàng</b>: nhận khách, nhận yêu cầu dịch vụ và phụ tùng, phân công NV kỹ thuật, nhận thanh toán.</li>
<li><b>Khách hàng</b>: tìm thông tin dịch vụ, đặt lịch hẹn trực tuyến.</li>
<li><b>Đặt lịch hẹn trực tuyến</b>: chọn menu → chọn ngày giờ → nhập thông tin cá nhân, xác nhận → báo thành công.</li>
<li><b>Nhận xe vào sửa</b>: chọn menu → tìm, chọn khách theo tên (thêm mới nếu chưa có) → lặp: tìm, chọn phụ tùng/dịch vụ theo tên → chọn NV kỹ thuật → xác nhận → báo thành công.</li>
</ul>
<table>
<tr><th>Câu</th><th>a (1 điểm)</th><th>b (1 điểm)</th></tr>
<tr><td>1</td><td>Biểu đồ use case cho 2 chức năng</td><td>Kịch bản cho 2 use case</td></tr>
<tr><td>2</td><td>Lớp thực thể (tên, thuộc tính)</td><td>Biểu đồ lớp phân tích</td></tr>
<tr><td>3</td><td>Biểu đồ giao tiếp cho 2 use case</td><td>Biểu đồ lớp thiết kế cho 2 use case</td></tr>
<tr><td>4</td><td>Bảng dữ liệu từ các lớp thực thể</td><td>Sinh code Java (khung lớp, phạm vi, giải thích phương thức)</td></tr>
<tr><td>5</td><td>Biểu đồ gói</td><td>Biểu đồ triển khai 3 tầng J2EE</td></tr>
</table>
<p><b>Lưu ý thi phòng máy</b> (thầy dặn): vào phần mềm <b>PTIT CODE</b>; được dùng Word, Excel, NetBeans, Visual Paradigm…, gộp tất cả vào <b>một file Word</b>, đóng file rồi <b>nén</b> mới nộp được; nên nộp nhiều lần, lần sau phải chứa cả nội dung lần trước (<b>chỉ chấm file nộp cuối</b>); tuyệt đối không dùng trình duyệt/ChatGPT, không dùng điện thoại (0 điểm).</p>

<h2>Câu 1a. Biểu đồ use case</h2>
<img src="assets/img/garaman/h1.jpg" alt="Biểu đồ use case GaraMan" loading="lazy">
<ul>
<li>Tác nhân: Khách hàng; NV bán hàng (kế thừa Nhân viên, dùng chung UC Đăng nhập).</li>
<li>Đặt lịch hẹn trực tuyến «include» Chọn ngày giờ hẹn, Nhập thông tin khách hàng.</li>
<li>Nhận xe vào sửa «include» Tìm kiếm khách hàng, Tìm kiếm dịch vụ/phụ tùng, Chọn NV kỹ thuật; <b>Thêm khách hàng mới «extend» Tìm kiếm khách hàng</b>.</li>
</ul>

<h2>Câu 1b. Kịch bản</h2>
<h3>Đặt lịch hẹn trực tuyến (tác nhân: Khách hàng)</h3>
<p><b>Tiền điều kiện</b>: truy cập được trang web (không cần đăng nhập). <b>Hậu điều kiện</b>: lịch hẹn mới lưu với trạng thái "Chờ xác nhận", thông tin khách được lưu/cập nhật.</p>
<ol>
<li>Khách chọn menu Đặt lịch hẹn. 2. Hệ thống hiện giao diện chọn ngày.</li>
<li>Khách chọn ngày 15/12/2026, click Xem giờ trống. 4. Hệ thống hiện khung giờ trống: 08:00, 09:00, 10:00, 14:30, 15:30.</li>
<li>Khách chọn 09:00, click Tiếp tục. 6. Hệ thống hiện form họ tên, SĐT, email, biển số, ghi chú.</li>
<li>Khách nhập Nguyễn Văn An – 0912345678 – … – 30A-123.45 – "Bảo dưỡng định kỳ", click Xác nhận.</li>
<li>Hệ thống lưu khách hàng, lịch hẹn, báo "Đặt lịch thành công – LH0123".</li>
</ol>
<p><b>Ngoại lệ</b>: 4.1 ngày kín lịch → chọn ngày khác; 7.1 bỏ trống/sai định dạng → báo lỗi tại ô; 8.1 khung giờ vừa bị đặt hết → quay lại bước 4; 8.2 SĐT đã có → dùng lại bản ghi khách cũ.</p>
<h3>Nhận xe vào sửa (tác nhân: NV bán hàng)</h3>
<p><b>Tiền điều kiện</b>: đã đăng nhập. <b>Hậu điều kiện</b>: phiếu sửa chữa mới gồm khách hàng, DS dịch vụ (kèm NV kỹ thuật), DS phụ tùng, tổng tiền tạm tính.</p>
<p>Luồng chính: chọn menu Nhận xe → nhập "An", Tìm → chọn KH01 → hiện phiếu nhận xe → nhập biển số, từ khóa "dầu", Tìm → chọn DV01 Thay dầu (150.000đ), SL 1, Thêm → lặp với PT05 Dầu Castrol, PT12 Lọc dầu → Chọn NV kỹ thuật KT01 cho DV01 → Xác nhận → "Nhận xe thành công – PS0456 – 920.000đ".</p>
<p><b>Ngoại lệ</b>: 4.1 không có khách → Thêm mới; 8.1 không tìm thấy DV/PT; 9.1 số lượng vượt tồn kho; 12.1 chưa có DV/PT hoặc DV chưa gán NV kỹ thuật.</p>

<h2>Câu 2. Lớp thực thể và biểu đồ lớp phân tích</h2>
<table>
<tr><th>Lớp</th><th>Thuộc tính</th><th>Ghi chú</th></tr>
<tr><td>NhanVien</td><td>id, tenDangNhap, matKhau, hoTen, sdt, viTri</td><td>Lớp cha; NVQuanLi, NVKho, NVBanHang kế thừa</td></tr>
<tr><td>NVKyThuat</td><td>chuyenMon (+ kế thừa NhanVien)</td><td>Được phân công làm dịch vụ</td></tr>
<tr><td>KhachHang</td><td>id, hoTen, sdt, email, diaChi</td><td></td></tr>
<tr><td>LichHen</td><td>id, ngayHen, gioHen, bienSoXe, ghiChu, trangThai</td><td></td></tr>
<tr><td>DichVu / PhuTung</td><td>id, ten, moTa, donGia / id, ten, hangSX, donGia, soLuongTon</td><td></td></tr>
<tr><td>PhieuSuaChua</td><td>id, ngayNhan, bienSoXe, trangThai, tongTien</td><td>Phiếu nhận xe</td></tr>
<tr><td>DichVuSuDung, PhuTungSuDung</td><td>id, soLuong, donGia</td><td><b>Lớp liên kết n–n</b> với PhieuSuaChua</td></tr>
<tr><td>HoaDon</td><td>id, ngayThanhToan, tongTien, hinhThucTT</td><td></td></tr>
<tr><td>NhaCungCap, PhieuNhap, PhuTungNhap</td><td>…</td><td>PhuTungNhap là lớp liên kết PhieuNhap–PhuTung</td></tr>
</table>
<img src="assets/img/garaman/h2.jpg" alt="Biểu đồ lớp phân tích GaraMan" loading="lazy">
<ul>
<li>KhachHang 1 – 0..* LichHen; KhachHang 1 – 0..* PhieuSuaChua; NVBanHang 1 – 0..* PhieuSuaChua.</li>
<li>PhieuSuaChua 1 ◆– 0..* DichVuSuDung (hợp thành); DichVuSuDung 0..* – 1 DichVu; DichVuSuDung 0..* – 1 NVKyThuat.</li>
<li>PhieuSuaChua 1 – 0..1 HoaDon; PhieuNhap 1 ◆– 1..* PhuTungNhap.</li>
</ul>

<h2>Câu 3a. Biểu đồ giao tiếp</h2>
<p>Mẫu: Tác nhân → lớp biên (GD…) → lớp điều khiển (…DAO) → lớp thực thể, thông điệp đánh số.</p>
<img src="assets/img/garaman/h3.jpg" alt="Biểu đồ giao tiếp Đặt lịch hẹn" loading="lazy">
<img src="assets/img/garaman/h4.jpg" alt="Biểu đồ giao tiếp Nhận xe vào sửa" loading="lazy">

<h2>Câu 3b. Biểu đồ lớp thiết kế</h2>
<img src="assets/img/garaman/h5.jpg" alt="Lớp thiết kế Đặt lịch hẹn" loading="lazy">
<img src="assets/img/garaman/h6.jpg" alt="Lớp thiết kế Nhận xe vào sửa" loading="lazy">

<h2>Câu 4a. Bảng dữ liệu</h2>
<ul>
<li><code>tblNhanVien</code>(id PK, tenDangNhap UNIQUE, matKhau, hoTen, sdt, viTri, chuyenMon) – <b>gộp cả cây kế thừa</b>.</li>
<li><code>tblKhachHang</code>(id PK, hoTen, sdt UNIQUE, email, diaChi); <code>tblLichHen</code>(…, idKhachHang FK).</li>
<li><code>tblPhieuSuaChua</code>(…, idKhachHang FK, idNVBanHang FK); <code>tblDichVuSuDung</code>(id, idPhieuSuaChua FK, idDichVu FK, idNVKyThuat FK, soLuong, donGia); <code>tblPhuTungSuDung</code>(…).</li>
<li><code>tblHoaDon</code>(id, idPhieuSuaChua FK UNIQUE → 1–1, idNVBanHang FK, …); <code>tblPhieuNhap</code>, <code>tblPhuTungNhap</code>.</li>
</ul>

<h2>Câu 4b. Sinh code Java</h2>
<pre>package garaman.model;
public class LichHen implements java.io.Serializable {
    private int id;                    // private: truy cập qua getter/setter
    private Date ngayHen;
    private String gioHen, bienSoXe, ghiChu, trangThai;
    private KhachHang khachHang;       // liên kết n-1
    // constructor, getter/setter public
}
package garaman.dao;
public class DAO { protected static Connection con; public DAO() { /* nạp JDBC, mở kết nối */ } }
public class LichHenDAO extends DAO {
    public List&lt;String&gt; getKhungGioTrong(Date ngay) { ... }
    public boolean themLichHen(LichHen lh) { ... }
}
public class PhieuSuaChuaDAO extends DAO {
    // giao tác: INSERT phiếu → INSERT các dòng chi tiết; lỗi thì rollback
    public boolean luuPhieuSuaChua(PhieuSuaChua psc) { ... }
}</pre>
<p>Lớp giao diện (GDDatLich, GDNhapThongTin, GDTimKhachHang, GDNhanXe…) cài bằng JSP, gọi DAO theo đúng thứ tự thông điệp trong biểu đồ giao tiếp.</p>

<h2>Câu 5a. Biểu đồ gói</h2>
<img src="assets/img/garaman/h7.jpg" alt="Biểu đồ gói GaraMan" loading="lazy">
<p>Tổ chức theo tầng <b>view → dao → model</b>, dao phụ thuộc java.sql; phụ thuộc một chiều, không vòng.</p>

<h2>Câu 5b. Biểu đồ triển khai J2EE ba tầng</h2>
<img src="assets/img/garaman/h8.jpg" alt="Biểu đồ triển khai GaraMan" loading="lazy">
<ul>
<li><b>Tầng trình bày</b>: máy khách chạy trình duyệt, HTTP/HTTPS (80/443).</li>
<li><b>Tầng nghiệp vụ</b>: máy chủ ứng dụng J2EE container (Tomcat/GlassFish), triển khai <code>garaman.war</code> (JSP, DAO, model).</li>
<li><b>Tầng dữ liệu</b>: máy chủ MySQL chứa garaman_db, kết nối qua <b>JDBC (TCP/IP 3306)</b>.</li>
</ul>

<h2>Kiểm tra lại đáp án: đúng ở đâu, cần lưu ý gì</h2>
<p>Đã đối chiếu từng câu với đề và lý thuyết trong slide (chương 4–7). <b>Kết luận: đáp án đúng về cơ bản</b>, các biểu đồ nhất quán với nhau (tên lớp, tên phương thức, thứ tự thông điệp khớp giữa câu 3a, 3b, 4b, 5a). Phép tính trong kịch bản 2 cũng đúng: 150.000 + 650.000 + 120.000 = 920.000đ. Không có lỗi sai kiến thức, chỉ có vài chỗ thiếu nhất quán nhỏ. Khi tự làm bài thi nên tránh những chỗ này:</p>
<table>
<tr><th>Câu</th><th>Chỗ cần lưu ý</th><th>Nên làm thế nào</th></tr>
<tr><td>1b</td><td>Phần ngoại lệ trong file gốc gọi tác nhân là "A", "B", trong khi luồng chính gọi là "Khách hàng", "NV bán hàng".</td><td>Dùng một tên duy nhất cho tác nhân trong cả kịch bản.</td></tr>
<tr><td>2b</td><td>NVKyThuat kế thừa NhanVien nên có cả tenDangNhap, matKhau, nhưng theo đề NV kỹ thuật không đăng nhập hệ thống.</td><td>Chấp nhận được (gộp chung bảng nhân viên). Muốn chặt chẽ hơn: tách lớp TaiKhoan riêng, hoặc ghi chú NV kỹ thuật để trống tài khoản.</td></tr>
<tr><td>2b</td><td>Biển số xe nằm lặp ở cả LichHen và PhieuSuaChua, không có lớp Xe; LichHen cũng không liên kết với PhieuSuaChua.</td><td>Không sai vì đề không yêu cầu quản lý xe. Có thể thêm lớp <i>Xe</i> (KhachHang 1 – 0..* Xe) để điểm cao hơn.</td></tr>
<tr><td>3a (h4)</td><td>Biểu đồ giao tiếp Nhận xe không vẽ luồng "Thêm khách hàng mới", nhưng biểu đồ lớp thiết kế (h6) lại có GDThemKhachHang.</td><td>Đề chỉ cần luồng chính nên vẫn đúng. Nếu còn thời gian, vẽ thêm nhánh này để 3a và 3b khớp nhau.</td></tr>
<tr><td>3b (h5)</td><td>Trong biểu đồ giao tiếp, GDNhapThongTin gọi <code>new KhachHang(...)</code>, nhưng biểu đồ lớp thiết kế thiếu mũi tên phụ thuộc GDNhapThongTin → KhachHang.</td><td>Thêm mũi tên phụ thuộc này. Quy tắc: lớp nào gửi thông điệp cho lớp nào ở 3a thì 3b phải có quan hệ tương ứng.</td></tr>
<tr><td>3b (h6)</td><td>PhieuSuaChua liên kết với <i>NhanVien</i>, trong khi biểu đồ lớp phân tích (h2) liên kết với <i>NVBanHang</i>. Thuộc tính tongTien ở h2 cũng đổi thành phương thức getTongTien() ở h6 (bảng dữ liệu vẫn có cột tongTien).</td><td>Giữ thống nhất giữa phân tích và thiết kế, hoặc ghi một dòng giải thích (gộp cây kế thừa, tongTien là giá trị tính ra).</td></tr>
<tr><td>4b</td><td>luuPhieuSuaChua không nói đến việc trừ soLuongTon của phụ tùng, dù kịch bản có kiểm tra tồn kho (9.1). Tiền dùng kiểu float.</td><td>Ghi thêm: trong cùng giao tác, UPDATE tblPhuTung trừ tồn kho. Tiền nên dùng long/BigDecimal (float vẫn được chấp nhận trong bài thi).</td></tr>
</table>
<p>Những phần đúng chuẩn, nên làm theo: chiều mũi tên «include» (từ UC gốc tới UC con) và «extend» (từ UC mở rộng về UC gốc); quan hệ n–n được tách thành lớp liên kết (DichVuSuDung, PhuTungSuDung, PhuTungNhap); hợp thành (hình thoi đặc) giữa phiếu và các dòng chi tiết; tiền và hậu điều kiện trong kịch bản; DAO kế thừa lớp DAO chung với <code>protected Connection</code>; gói phụ thuộc một chiều, không vòng; biểu đồ triển khai có đủ 3 node, artifact .war và giao thức HTTP, JDBC.</p>
`,
  quiz: [
    {q:'Trong đáp án GaraMan, quan hệ giữa "Thêm khách hàng mới" và "Tìm kiếm khách hàng" là:', o:['«extend»','«include»','Generalization','Association'], a:0},
    {q:'Vì sao NV bán hàng dùng được UC Đăng nhập trong biểu đồ use case GaraMan?', o:['Vì kế thừa tác nhân Nhân viên','Vì include Đăng nhập','Vì extend Đăng nhập','Vì là khách hàng'], a:0},
    {q:'Hậu điều kiện của UC Đặt lịch hẹn trực tuyến là:', o:['Lịch hẹn mới được lưu với trạng thái "Chờ xác nhận"','Khách hàng đã đăng nhập','Phiếu sửa chữa được tạo','Hóa đơn được thanh toán'], a:0},
    {q:'Quan hệ PhieuSuaChua – DichVu được xử lý bằng lớp:', o:['DichVuSuDung','HoaDon','LichHen','PhieuNhap'], a:0},
    {q:'Quan hệ giữa PhieuSuaChua và DichVuSuDung trong đáp án là:', o:['Hợp thành (hình thoi đặc)','Kế thừa','Phụ thuộc','Tập hợp (hình thoi rỗng)'], a:0},
    {q:'Bảng tblHoaDon có cột idPhieuSuaChua đặt UNIQUE để thể hiện quan hệ:', o:['1–1 với phiếu sửa chữa','1–n','n–n','Kế thừa'], a:0},
    {q:'Trong biểu đồ giao tiếp GaraMan, lớp LichHenDAO thuộc loại lớp:', o:['Điều khiển (control)','Biên (boundary)','Thực thể (entity)','Gói'], a:0},
    {q:'Trong code Java của đáp án, thuộc tính của lớp thực thể có phạm vi:', o:['private, truy cập qua getter/setter public','public','protected','static'], a:0},
    {q:'Thuộc tính con trong lớp DAO được khai báo protected vì:', o:['Các lớp DAO con dùng chung kết nối','Để ai cũng truy cập được','Để không ai truy cập','Vì bắt buộc của JDBC'], a:0},
    {q:'Phương thức luuPhieuSuaChua dùng giao tác để:', o:['Rollback toàn bộ nếu lỗi ở bất kỳ bước INSERT nào','Tăng tốc truy vấn','Hiển thị giao diện','Mã hóa dữ liệu'], a:0},
    {q:'Thứ tự phụ thuộc giữa các gói trong biểu đồ gói GaraMan là:', o:['view → dao → model','model → dao → view','dao → view → model','Phụ thuộc vòng giữa các gói'], a:0},
    {q:'Trong biểu đồ triển khai, tầng nghiệp vụ kết nối tầng dữ liệu qua:', o:['JDBC, TCP/IP cổng 3306','HTTP cổng 80','FTP cổng 21','SMTP cổng 25'], a:0},
    {q:'Ở biểu đồ giao tiếp, lớp A gửi thông điệp new KhachHang() cho lớp KhachHang. Ở biểu đồ lớp thiết kế cần:', o:['Có quan hệ (phụ thuộc/liên kết) từ A tới KhachHang','Không cần quan hệ gì','Quan hệ kế thừa từ KhachHang tới A','Quan hệ hợp thành từ KhachHang tới A'], a:0},
    {q:'Mũi tên «extend» trong biểu đồ use case đi theo chiều:', o:['Từ UC mở rộng về UC gốc','Từ UC gốc tới UC mở rộng','Từ tác nhân tới UC','Không có chiều'], a:0},
    {q:'Khi thi phòng máy nộp bài nhiều lần, thầy chấm:', o:['Chỉ file nộp cuối cùng','File nộp đầu tiên','Tất cả các file','File lớn nhất'], a:0}
  ]
});
