/* MÔN PHÂN TÍCH VÀ THIẾT KẾ HTTT (INT1342) - CHƯƠNG 1 → 4 */
window.LESSONS = window.LESSONS || [];

LESSONS.push({
  id: 'pttk1', subject: 'pttk', chapter: 'p1',
  title: 'Hệ thống thông tin, phần mềm và công nghệ phần mềm',
  summary: '5 thành phần HTTT, định nghĩa phần mềm (IEEE, ISO, Pressman), đặc trưng và phân loại phần mềm, các định nghĩa CNPM, 3 lớp tiến trình – phương pháp – công cụ, các vấn đề thường gặp.',
  source: 'Slide Chương 1 – Tổng quan về hệ thống thông tin',
  html: `
<h2>1. Hệ thống thông tin (Information System – IS)</h2>
<p>Tập hợp tích hợp gồm <b>5 thành phần</b>: <b>Con người</b> (People), <b>Phần cứng</b> (Hardware), <b>Phần mềm</b> (Software), <b>Dữ liệu</b> (Data) và <b>Quy trình nghiệp vụ</b> (Procedures) nhằm thu thập, lưu trữ, xử lý, truyền tải và cung cấp thông tin để hỗ trợ ra quyết định, quản lý, điều hành trong tổ chức.</p>
<ul>
<li>Con người: người dùng cuối, quản trị viên, chuyên gia nghiệp vụ, kỹ sư vận hành.</li>
<li>Quy trình: quy tắc, chính sách, luồng nghiệp vụ thực tế (quy trình duyệt tín dụng, check-in khách sạn).</li>
<li>Dữ liệu: dữ liệu thô và tri thức miền nghiệp vụ được mô hình hóa.</li>
<li>Phần mềm: mã nguồn, hệ quản trị CSDL, ứng dụng Web/App.</li>
<li>Phần cứng &amp; hạ tầng: máy chủ, mạng, thiết bị đầu cuối.</li>
</ul>

<h2>2. Phần mềm</h2>
<ul>
<li><b>IEEE</b>: chương trình máy tính, thủ tục, tài liệu và dữ liệu liên quan đến hoạt động của hệ thống máy tính.</li>
<li><b>ISO</b>: 4 thành phần: <b>chương trình (code), thủ tục, tài liệu, dữ liệu</b> cần để vận hành.</li>
<li><b>Pressman</b>: các lệnh cung cấp chức năng mong muốn + cấu trúc dữ liệu + tài liệu mô tả thao tác và cách sử dụng.</li>
</ul>
<p>Ví dụ hệ thống quản lý khách sạn: code (checkIn(), checkout(), calculateBill()); dữ liệu (lớp Room, Client, Booking, Bill; bảng tblRoom…); tài liệu (SRS, biểu đồ UML, User Manual); thủ tục (quy trình check-in, quy định hủy cọc trước 24 giờ).</p>
<h3>Đặc trưng của phần mềm</h3>
<ul>
<li>Hàng hóa <b>vô hình</b>.</li>
<li>Chất lượng <b>không mòn đi</b> mà có xu hướng <b>tốt lên</b> sau mỗi lần sửa lỗi.</li>
<li>Vốn chứa lỗi tiềm tàng; quy mô càng lớn khả năng chứa lỗi càng cao.</li>
<li>Lỗi dễ được phát hiện bởi người ngoài.</li>
<li>Chức năng thường biến hóa, thay đổi theo thời gian.</li>
</ul>
<p><b>Phân loại</b>: hệ thống, thời gian thực, nghiệp vụ, khoa học kỹ thuật, nhúng, máy cá nhân, Web, trí tuệ nhân tạo.</p>

<h2>3. Công nghệ phần mềm (Software Engineering)</h2>
<table>
<tr><th>Tác giả</th><th>Định nghĩa</th></tr>
<tr><td>Bauer (1969)</td><td>Thiết lập và sử dụng các nguyên tắc công nghệ học đúng đắn để thu được phần mềm kinh tế, tin cậy, hiệu quả trên máy thực</td></tr>
<tr><td>Parnas (1987)</td><td>Xây dựng phần mềm <b>nhiều phiên bản bởi nhiều người</b></td></tr>
<tr><td>IEEE (1993)</td><td>Áp dụng cách tiếp cận <b>có hệ thống, bài bản và được lượng hóa</b> trong phát triển, vận hành và bảo trì phần mềm</td></tr>
<tr><td>Pressman (1995)</td><td>Tích hợp cả <b>quy trình, phương pháp, công cụ</b></td></tr>
<tr><td>Sommerville (1995)</td><td>Lĩnh vực về lý thuyết, phương pháp và công cụ cho phát triển phần mềm</td></tr>
</table>
<p>Tóm lại: CNPM là lĩnh vực khoa học về <b>phương pháp luận, kỹ thuật và công cụ</b> tích hợp trong quy trình sản xuất và vận hành phần mềm nhằm tạo ra phần mềm có chất lượng mong muốn.</p>
<ul>
<li><b>Mục tiêu</b>: tăng năng suất và chất lượng, lập lịch hiệu quả, giảm chi phí, đáp ứng nhu cầu khách hàng, tăng cường quy trình và thực hành kỹ thuật.</li>
<li><b>Các lớp (Pressman)</b>: nền tảng <b>hướng đến chất lượng</b> (a quality focus) → <b>Tiến trình</b> (gắn kết các lớp, cơ sở quản lý dự án, cột mốc) → <b>Phương pháp</b> (kỹ thuật: giao tiếp, phân tích, thiết kế, xây dựng, kiểm thử) → <b>Công cụ</b> (hỗ trợ tự động/bán tự động).</li>
<li>Thuật ngữ: <b>Client</b> = người đặt hàng; <b>User</b> = người sử dụng; <b>Cost</b> = chi phí phát triển; <b>Price</b> = giá bán; <b>Bug</b> = lỗi trong code; <b>Defect</b> = thiếu sót; <b>QA</b> = đội đảm bảo chất lượng.</li>
</ul>

<h2>4. Các vấn đề thường gặp khi phát triển phần mềm</h2>
<p>Vì sao phần mềm thường <b>chậm tiến độ, vượt ngân sách, khác mô tả ban đầu</b>?</p>
<ul>
<li>Không mô tả rõ yêu cầu → trục trặc sau bàn giao; đặc tả cố định → khó đáp ứng thay đổi.</li>
<li>Phương pháp thiết kế không nhất quán; không có chuẩn tài liệu.</li>
<li>Chỉ kiểm thử ở giai đoạn cuối → bàn giao trễ.</li>
<li>Coi trọng lập trình hơn thiết kế; coi thường tái sử dụng.</li>
<li>Bảo trì kéo dài, tốn nhân lực; quản lý dự án lỏng lẻo; không có tiêu chuẩn ước lượng.</li>
</ul>
`,
  quiz: [
    {q:'Hệ thống thông tin gồm những thành phần nào?', o:['Con người, phần cứng, phần mềm, dữ liệu, quy trình nghiệp vụ','Phần cứng, phần mềm, mạng','Dữ liệu, thuật toán, giao diện','Con người, máy tính, Internet'], a:0},
    {q:'Theo ISO, 4 thành phần cơ bản của phần mềm là:', o:['Chương trình, thủ tục, tài liệu, dữ liệu','Code, giao diện, CSDL, mạng','Phân tích, thiết kế, cài đặt, kiểm thử','Lớp, đối tượng, phương thức, thuộc tính'], a:0},
    {q:'Đặc trưng nào đúng với phần mềm?', o:['Chất lượng không mòn đi mà có xu hướng tốt lên sau mỗi lần sửa lỗi','Là hàng hóa hữu hình','Càng lớn càng ít lỗi','Chức năng không bao giờ thay đổi'], a:0},
    {q:'Định nghĩa CNPM là "xây dựng phần mềm nhiều phiên bản bởi nhiều người" là của:', o:['Parnas','Bauer','IEEE','Sommerville'], a:0},
    {q:'Định nghĩa "áp dụng cách tiếp cận có hệ thống, bài bản và được lượng hóa trong phát triển, vận hành và bảo trì phần mềm" là của:', o:['IEEE','Parnas','Bauer','Pressman'], a:0},
    {q:'Theo Pressman, các lớp của CNPM gồm:', o:['Tiến trình, phương pháp, công cụ, đặt trên nền tảng hướng chất lượng','Phân tích, thiết kế, cài đặt','Phần cứng, phần mềm, con người','Yêu cầu, kiểm thử, bảo trì'], a:0},
    {q:'Lớp nào "gắn kết các lớp với nhau" và là cơ sở cho quản lý dự án phần mềm?', o:['Tiến trình (Process)','Công cụ (Tools)','Phương pháp (Methods)','Chất lượng (Quality)'], a:0},
    {q:'Trong thuật ngữ CNPM, "Client" là:', o:['Người đặt hàng phần mềm','Người sử dụng phần mềm','Người phát triển','Đội đảm bảo chất lượng'], a:0},
    {q:'"Price" khác "Cost" ở chỗ:', o:['Price là giá bán, Cost là chi phí phát triển','Price là chi phí phát triển, Cost là giá bán','Hai từ đồng nghĩa','Price là chi phí bảo trì'], a:0},
    {q:'Quy định "hủy cọc nếu khách hủy phòng trước 24 giờ" thuộc thành phần nào của phần mềm?', o:['Thủ tục (Procedures)','Chương trình','Dữ liệu','Tài liệu kỹ thuật'], a:0},
    {q:'Nguyên nhân nào dẫn đến bàn giao sản phẩm không đúng hạn?', o:['Chỉ kiểm thử ở giai đoạn cuối mới phát hiện lỗi','Kiểm thử ở từng giai đoạn','Tái sử dụng phần mềm','Có chuẩn tài liệu rõ ràng'], a:0},
    {q:'Coi thường việc tái sử dụng phần mềm dẫn đến:', o:['Giảm năng suất lao động','Tăng chất lượng thiết kế','Giảm chi phí bảo trì','Tăng độ tin cậy'], a:0}
  ]
});

LESSONS.push({
  id: 'pttk2', subject: 'pttk', chapter: 'p2',
  title: 'Tiến trình phần mềm và các workflow',
  summary: 'Khái niệm tiến trình phần mềm, 5 workflow (yêu cầu, phân tích, thiết kế, cài đặt, kiểm thử), yêu cầu của tài liệu đặc tả, tiến trình thống nhất với 4 pha.',
  source: 'Slide Chương 2 – Tiến trình phần mềm',
  html: `
<h2>1. Tiến trình phần mềm (Software process)</h2>
<ul>
<li>Là <b>"phương cách" sản xuất ra phần mềm</b>, nghiên cứu cách kết hợp: mô hình vòng đời, công cụ CASE, các cá nhân, các công nghệ.</li>
<li><b>Tiến trình phần mềm = Khía cạnh kỹ thuật + Khía cạnh quản lý.</b></li>
<li>Các tổ chức khác nhau có tiến trình khác nhau (coi trọng tài liệu hay không, chi phí kiểm thử, bảo trì…).</li>
</ul>

<h2>2. Năm workflow</h2>
<table>
<tr><th>Workflow</th><th>Nội dung chính</th></tr>
<tr><td><b>Lấy yêu cầu</b></td><td>Xác định rõ cái khách hàng <b>cần</b> (không phải cái khách hàng muốn); hiểu lĩnh vực ứng dụng; xây dựng mô hình nghiệp vụ (UML); đánh giá khả thi; thống nhất deadline, độ tin cậy, chi phí</td></tr>
<tr><td><b>Phân tích</b></td><td>Phân tích, phân rã và mịn hóa yêu cầu. Tạo 2 loại đặc tả: <b>ngôn ngữ tự nhiên</b> (cho khách hàng) và <b>ngôn ngữ kỹ thuật</b> (cho đội phát triển). Lập kế hoạch dự án tạm thời: ước lượng chi phí, thời gian, milestone, sản phẩm mỗi mốc</td></tr>
<tr><td><b>Thiết kế</b></td><td>Đặc tả trả lời <b>What</b>, thiết kế trả lời <b>How</b>. <b>Thiết kế kiến trúc</b>: phân rã thành mô đun; <b>thiết kế chi tiết</b>: cấu trúc dữ liệu, thuật toán. Giữ lại các quyết định thiết kế cho nhóm bảo trì; thiết kế nên mở</td></tr>
<tr><td><b>Cài đặt</b></td><td>Cài đặt theo class, module rồi tích hợp. Vấn đề: chọn ngôn ngữ, tái sử dụng, thiết kế mở, tính khả chuyển</td></tr>
<tr><td><b>Kiểm thử</b></td><td>Kiểm thử kết quả mọi tiến trình: yêu cầu, phân tích, thiết kế (test tài liệu); cài đặt: <b>unit, integration, product, acceptance test</b></td></tr>
</table>
<p><b>Yêu cầu tài liệu đặc tả</b>: không nhập nhằng; đầy đủ; phi mâu thuẫn; theo dõi được (traceability).</p>

<h2>3. Tiến trình thống nhất (Unified Process – UP)</h2>
<ul>
<li>4 pha: <b>Inception</b> (khởi đầu) → <b>Elaboration</b> (cụ thể hóa/chi tiết hóa) → <b>Construction</b> (xây dựng) → <b>Transition</b> (chuyển giao).</li>
<li>Mỗi bước ứng với 1 trong 5 workflow và 1 trong 4 pha. <b>Workflow = cách nhìn kỹ thuật; pha = cách nhìn nghiệp vụ.</b></li>
</ul>
<table>
<tr><th>Pha</th><th>Mục đích</th></tr>
<tr><td>Khởi đầu</td><td><b>Xác định tính khả thi</b> (về tài chính): hiểu lĩnh vực, mô hình nghiệp vụ, giới hạn sản phẩm, phân tích kinh doanh (giá, quay vòng vốn, chi phí bỏ dự án, trễ hẹn) và phân tích rủi ro (kinh nghiệm team, phần cứng, công cụ)</td></tr>
<tr><td>Cụ thể hóa</td><td><b>Mịn hóa</b> kết quả pha trước; phân tích rủi ro theo mức nghiêm trọng; mịn hóa phân tích kinh doanh; xem lại kế hoạch</td></tr>
<tr><td>Xây dựng</td><td>Xây dựng sản phẩm: <b>cài đặt, kiểm thử, làm tài liệu</b>; ra phiên bản beta</td></tr>
<tr><td>Chuyển giao</td><td>Triển khai; đảm bảo mọi yêu cầu được đáp ứng đúng, lỗi đã sửa, tài liệu hướng dẫn hoàn chỉnh</td></tr>
</table>
`,
  quiz: [
    {q:'Tiến trình phần mềm là:', o:['Phương cách sản xuất ra phần mềm','Một ngôn ngữ lập trình','Một biểu đồ UML','Một công cụ kiểm thử'], a:0},
    {q:'Tiến trình phần mềm gồm những khía cạnh nào?', o:['Kỹ thuật và quản lý','Phần cứng và phần mềm','Giao diện và CSDL','Chi phí và giá bán'], a:0},
    {q:'Mục đích của workflow lấy yêu cầu là xác định:', o:['Cái mà khách hàng cần, không phải cái khách hàng muốn','Cái mà khách hàng muốn','Ngôn ngữ lập trình','Cấu trúc dữ liệu chi tiết'], a:0},
    {q:'Vì sao pha phân tích tạo ra hai loại tài liệu đặc tả?', o:['Khách hàng hiểu ngôn ngữ tự nhiên, đội phát triển làm việc trên ngôn ngữ kỹ thuật','Để dự phòng khi mất tài liệu','Vì luật quy định','Để bán cho hai khách hàng'], a:0},
    {q:'Yêu cầu nào KHÔNG thuộc yêu cầu của tài liệu đặc tả?', o:['Càng dài càng tốt','Không nhập nhằng','Đầy đủ','Theo dõi được'], a:0},
    {q:'Đặc tả và thiết kế lần lượt trả lời câu hỏi:', o:['What và How','How và What','Who và When','Why và Where'], a:0},
    {q:'Thiết kế kiến trúc là:', o:['Phân rã sản phẩm thành các mô đun','Thiết kế thuật toán từng hàm','Viết code','Kiểm thử chấp nhận'], a:0},
    {q:'Kiểm thử ở workflow cài đặt gồm:', o:['Unit, integration, product, acceptance test','Chỉ test tài liệu','Chỉ acceptance test','Review hợp đồng'], a:0},
    {q:'Thứ tự 4 pha của tiến trình thống nhất là:', o:['Inception → Elaboration → Construction → Transition','Elaboration → Inception → Transition → Construction','Construction → Inception → Elaboration → Transition','Inception → Construction → Elaboration → Transition'], a:0},
    {q:'Trong UP, workflow tương ứng với cách nhìn nào?', o:['Kỹ thuật','Nghiệp vụ','Tài chính','Pháp lý'], a:0},
    {q:'Pha khởi đầu (Inception) chủ yếu nhằm:', o:['Xác định tính khả thi của dự án','Cài đặt và kiểm thử','Triển khai sản phẩm','Sửa lỗi sau phát hành'], a:0},
    {q:'Pha xây dựng (Construction) tập trung vào:', o:['Cài đặt, kiểm thử, làm tài liệu','Phân tích kinh doanh','Đánh giá khả thi','Thu thập phản hồi beta cuối cùng'], a:0}
  ]
});

LESSONS.push({
  id: 'pttk3', subject: 'pttk', chapter: 'p2',
  title: 'Mô hình năng lực trưởng thành CMM',
  summary: 'CMM do SEI đưa ra năm 1986, không phải mô hình vòng đời; 5 mức: khởi đầu, lặp lại, được định nghĩa, được quản lý, tối ưu hóa.',
  source: 'Slide Chương 2 – Tiến trình phần mềm (CMM)',
  html: `
<h2>1. Khái niệm</h2>
<ul>
<li><b>CMM (Capability Maturity Model)</b>: <b>không phải</b> mô hình vòng đời, mà là <b>bộ tiêu chuẩn đánh giá chiến lược hoàn thiện tiến trình phần mềm</b>.</li>
<li>Ra đời năm <b>1986</b> bởi <b>SEI</b>. Hướng tới hoàn thiện quản lý tiến trình và kỹ thuật. Có <b>5 mức</b>.</li>
</ul>

<h2>2. Năm mức của CMM</h2>
<table>
<tr><th>Mức</th><th>Tên</th><th>Đặc điểm</th></tr>
<tr><td>1</td><td>Khởi đầu (Initial)</td><td>Tiến trình <b>không dự đoán được</b>, hỗn loạn; quản lý chỉ là xử lý rủi ro gặp phải; năng lực dựa vào <b>cá nhân</b>; tiến độ không đo; thường trễ hạn, vượt ngân sách. <b>Mọi công ty đều đạt mức 1</b></td></tr>
<tr><td>2</td><td>Lặp lại (Repeatable)</td><td>Quyết định quản lý dựa vào <b>dự án tương tự trước đó</b>; có đo lường; dùng kết quả để ước lượng dự án sau; quản lý yêu cầu, kế hoạch, kiểm soát thay đổi</td></tr>
<tr><td>3</td><td>Được định nghĩa (Defined)</td><td>Có <b>tài liệu kỹ thuật và quản lý</b>; liên tục nâng chất lượng; xem xét lại thường xuyên; phân tích quyết định có hệ thống</td></tr>
<tr><td>4</td><td>Được quản lý (Managed)</td><td>Chất lượng và quy trình <b>luôn được giám sát</b>; điều chỉnh theo <b>kết quả thống kê</b></td></tr>
<tr><td>5</td><td>Tối ưu hóa (Optimizing)</td><td><b>Không ngừng cải tiến</b>; ghi nhận phản hồi sau mỗi sản phẩm; phát hiện, loại bỏ sớm nguyên nhân hư hỏng; áp dụng công cụ mới</td></tr>
</table>
`,
  quiz: [
    {q:'CMM là:', o:['Bộ tiêu chuẩn đánh giá mức hoàn thiện tiến trình phần mềm','Một mô hình vòng đời phát triển phần mềm','Một ngôn ngữ mô hình hóa','Một công cụ CASE'], a:0},
    {q:'CMM được SEI đưa ra vào năm:', o:['1986','1969','1995','2001'], a:0},
    {q:'CMM có bao nhiêu mức?', o:['5','3','4','7'], a:0},
    {q:'Mức CMM mà mọi công ty đều đạt được là:', o:['Mức 1','Mức 2','Mức 3','Mức 5'], a:0},
    {q:'Ở mức 1, năng lực được đặc trưng dựa trên:', o:['Các cá nhân chứ không phải tổ chức','Tổ chức chứ không phải cá nhân','Thống kê','Công cụ tự động'], a:0},
    {q:'Mức CMM mà quyết định quản lý dựa vào các dự án tương tự trước đó là:', o:['Mức 2','Mức 1','Mức 4','Mức 5'], a:0},
    {q:'Mức CMM có tài liệu kỹ thuật và quản lý, tiến trình được định nghĩa là:', o:['Mức 3','Mức 2','Mức 4','Mức 1'], a:0},
    {q:'Mức CMM điều chỉnh chất lượng theo kết quả thống kê, quy trình luôn được giám sát là:', o:['Mức 4 – Được quản lý','Mức 3 – Được định nghĩa','Mức 2 – Lặp lại','Mức 5 – Tối ưu hóa'], a:0},
    {q:'Đặc trưng của mức 5 (tối ưu hóa) là:', o:['Không ngừng cải tiến, phát hiện và loại bỏ sớm nguyên nhân hư hỏng','Tiến trình hỗn loạn','Chỉ dựa vào cá nhân','Không đo lường tiến độ'], a:0},
    {q:'Ở mức 1, các sản phẩm thường:', o:['Trễ tiến độ và vượt quá ngân sách','Luôn đúng hạn','Được tối ưu thống kê','Có tài liệu đầy đủ'], a:0}
  ]
});

LESSONS.push({
  id: 'pttk4', subject: 'pttk', chapter: 'p3',
  title: 'Mô hình vòng đời: xây và sửa, thác nước, bản mẫu, xoắn ốc',
  summary: 'Khái niệm vòng đời, bản chất lặp, các yếu tố ảnh hưởng; đặc điểm, ưu nhược điểm và khi nào dùng của 4 mô hình truyền thống.',
  source: 'Slide Chương 3 – Mô hình vòng đời phát triển phần mềm',
  html: `
<h2>1. Vòng đời phần mềm</h2>
<ul>
<li>Thời kỳ từ khi phần mềm được tạo ra đến khi <b>bị loại bỏ</b>. Các pha chính: lấy yêu cầu, phân tích, thiết kế, lập trình, kiểm thử, bảo trì.</li>
<li>Lý tưởng là tuyến tính, bắt đầu từ con số 0; thực tế lỗi xảy ra mọi lúc, khách hàng thay đổi yêu cầu → các pha kéo dài suốt vòng đời (<b>workflow</b>); bản chất phát triển là <b>lặp</b>.</li>
<li>Ví dụ <b>Winburg Mini</b>: bản đầu → phát hiện lỗi → thiết kế mới (thuật toán nhanh hơn) → yêu cầu thay đổi (độ chính xác cao hơn).</li>
<li>Yếu tố ảnh hưởng: kiểu hệ thống (mới/nâng cấp, phổ biến/đặc thù, yêu cầu xác định/thay đổi, trọng yếu/nghiệp vụ); quy mô; đặc điểm nhóm; kinh phí.</li>
</ul>

<h2>2. Mô hình xây và sửa (Build and fix)</h2>
<p>Không thiết kế, không đặc tả → bảo trì khó. <b>Dễ nhất</b> nhưng <b>đắt nhất</b>.</p>

<h2>3. Mô hình thác nước (Waterfall)</h2>
<ul>
<li>Thứ tự các giai đoạn xác định; kết quả giai đoạn trước là đầu vào giai đoạn sau.</li>
<li>Sau khi bàn giao thì không thay đổi được, chỉ mở lại qua <b>quy trình thay đổi chính thức</b>.</li>
<li>Đặc điểm quan trọng nhất: các giai đoạn <b>không giao nhau, không lặp lại</b>.</li>
<li>Mạnh: hoàn thành giai đoạn trước khi sang giai đoạn sau; nhấn mạnh lập kế hoạch sớm; kiểm tra là phần không thể thiếu; có chất lượng ở mỗi giai đoạn.</li>
<li>Yếu: <b>phụ thuộc yêu cầu xác định sớm</b>; tách yêu cầu khỏi thiết kế; không khả thi khi có nhiều thay đổi; nhấn mạnh sản phẩm hơn quy trình.</li>
</ul>

<h2>4. Mô hình bản mẫu nhanh (Rapid prototyping)</h2>
<ul>
<li>Xây dựng một/một số <b>nguyên mẫu</b> để hiểu chính xác yêu cầu; khách hàng có "cảm nhận thực tế". Nguyên mẫu không phải sản phẩm hoàn chỉnh.</li>
<li>Ưu: người dùng tham gia tích cực; phát hiện lỗi, chức năng thiếu, chức năng khó dùng từ sớm; sớm có phản hồi.</li>
<li>Nhược: người dùng nghĩ phát triển là dễ; không lập kế hoạch từ đầu → khó quản lý thời hạn, ngân sách; kéo dài quá trình; dễ bàn giao nguyên mẫu thay vì sản phẩm thật.</li>
<li>Khi dùng: yêu cầu không xác định được lúc đầu; người dùng không diễn đạt rõ; phát triển <b>giao diện (look and feel)</b>; cần chứng minh khả thi; cần demo cho lãnh đạo; thử nghiệm công nghệ.</li>
</ul>

<h2>5. Mô hình xoắn ốc (Spiral)</h2>
<ul>
<li>= <b>Bản mẫu nhanh + phân tích rủi ro</b> ở mỗi pha. Nếu rủi ro không giảm được thì <b>dừng dự án ngay</b>.</li>
<li>Trước mỗi pha: giải pháp và phân tích rủi ro; sau mỗi pha: đánh giá và lập kế hoạch pha tiếp. <b>Bán kính = chi phí tích lũy</b>; chiều góc = tiến triển theo vòng.</li>
<li>Ưu: giảm rủi ro; hợp dự án <b>lớn, quan trọng</b>; thêm chức năng sau; có phiên bản sớm.</li>
<li>Nhược: chi phí cao; phân tích rủi ro đòi hỏi kỹ năng cao; phụ thuộc giai đoạn phân tích; <b>không hợp dự án nhỏ</b>.</li>
</ul>
`,
  quiz: [
    {q:'Bản chất của tiến trình phát triển phần mềm trên thực tế là:', o:['Lặp','Tuyến tính tuyệt đối','Ngẫu nhiên','Một lần duy nhất'], a:0},
    {q:'Mô hình được mô tả là "dễ nhất nhưng đắt nhất" là:', o:['Xây và sửa','Thác nước','Xoắn ốc','Agile'], a:0},
    {q:'Đặc điểm quan trọng nhất của mô hình thác nước là:', o:['Các giai đoạn không giao nhau, không lặp lại','Có phân tích rủi ro mỗi pha','Xây dựng nhiều nguyên mẫu','Phát hành theo sprint'], a:0},
    {q:'Điểm yếu lớn nhất của mô hình thác nước là:', o:['Phụ thuộc vào yêu cầu được xác định sớm từ đầu','Không có kế hoạch','Không có kiểm thử','Chi phí phân tích rủi ro cao'], a:0},
    {q:'Trong mô hình thác nước, sau khi bàn giao muốn thay đổi phải:', o:['Thông qua một quy trình thay đổi chính thức','Sửa trực tiếp trong code','Làm lại từ đầu','Không bao giờ thay đổi được'], a:0},
    {q:'Mô hình bản mẫu nhanh phù hợp nhất khi:', o:['Yêu cầu không thể xác định rõ lúc bắt đầu dự án','Yêu cầu đã rất rõ và cố định','Dự án quân sự cần phân tích rủi ro','Hệ thống nhúng thời gian thực đơn giản'], a:0},
    {q:'Mô hình bản mẫu đặc biệt phù hợp để phát triển phần nào của hệ thống?', o:['Giao diện (look and feel)','Thuật toán mã hóa','Trình điều khiển phần cứng','Hệ quản trị CSDL'], a:0},
    {q:'Nhược điểm của mô hình bản mẫu là:', o:['Người phát triển có xu hướng bàn giao nguyên mẫu thay vì sản phẩm hoàn thiện','Người dùng không được tham gia','Phát hiện lỗi muộn','Không có phản hồi từ người dùng'], a:0},
    {q:'Mô hình xoắn ốc là sự kết hợp của:', o:['Bản mẫu nhanh và phân tích rủi ro','Thác nước và xây sửa','Agile và CMM','UP và Scrum'], a:0},
    {q:'Trong mô hình xoắn ốc, chiều bán kính biểu diễn:', o:['Chi phí tích lũy','Thời gian còn lại','Số lượng nhân sự','Số lỗi'], a:0},
    {q:'Trong mô hình xoắn ốc, nếu rủi ro không được làm giảm thì:', o:['Dự án bị kết thúc ngay','Chuyển sang pha tiếp','Tăng ngân sách','Bỏ qua rủi ro'], a:0},
    {q:'Mô hình xoắn ốc KHÔNG phù hợp với:', o:['Dự án nhỏ','Dự án lớn','Dự án quan trọng đặc biệt','Dự án nhiều rủi ro'], a:0}
  ]
});

LESSONS.push({
  id: 'pttk5', subject: 'pttk', chapter: 'p3',
  title: 'Tiến trình thống nhất (UP), Agile và Scrum',
  summary: 'UP với 4 pha tăng và sản phẩm chuyển giao mỗi pha; Agile (2001) với 4 giá trị, 12 nguyên lý, ưu nhược điểm; Scrum với sprint, backlog, họp đứng hằng ngày.',
  source: 'Slide Chương 3 – Mô hình vòng đời phát triển phần mềm',
  html: `
<h2>1. Mô hình tiến trình thống nhất (UP)</h2>
<ul>
<li>4 pha là các <b>quá trình tăng</b>: Inception, Elaboration, Construction, Transition (lý thuyết số lần tăng bất kỳ, thực tế thường 4).</li>
<li><b>Khởi đầu</b>: xác định sản phẩm có làm được về <b>tài chính</b> không. Sản phẩm: bản đầu mô hình lĩnh vực, mô hình nghiệp vụ, tài liệu yêu cầu; bản sơ bộ phân tích, kiến trúc; danh sách rủi ro ban đầu; use case; kế hoạch pha chi tiết hóa.</li>
<li><b>Chi tiết hóa</b>: làm mịn yêu cầu, kiến trúc, rủi ro, trường hợp nghiệp vụ; đưa ra <b>kế hoạch quản lý dự án</b>. Sản phẩm: mô hình lĩnh vực, nghiệp vụ, tài liệu yêu cầu, phân tích <b>hoàn thiện</b>; kiến trúc cập nhật.</li>
<li><b>Xây dựng</b>: phiên bản chất lượng sẵn sàng hoạt động đầu tiên (<b>beta</b>); tập trung cài đặt và kiểm thử. Sản phẩm: sổ tay người dùng ban đầu, <b>kiến trúc hoàn thiện</b>.</li>
<li><b>Chuyển giao</b>: đảm bảo yêu cầu khách hàng được đáp ứng; sửa lỗi; hoàn thiện sổ tay; tìm rủi ro chưa nhận dạng; dựa trên phản hồi bản beta.</li>
</ul>

<h2>2. Phương pháp Agile</h2>
<ul>
<li>Là <b>triết lý</b> (không phải bộ công cụ hay phương pháp duy nhất) đưa ra năm <b>2001</b>; phản ứng nhanh với thay đổi, kết hợp tạo mẫu và thử nghiệm, liên tục xác nhận yêu cầu, nhanh đưa ra sản phẩm.</li>
<li><b>4 giá trị</b> (Tuyên ngôn Agile):
<ol><li><b>Cá nhân và tương tác</b> hơn quy trình và công cụ</li>
<li><b>Phần mềm chạy được</b> hơn tài liệu toàn diện</li>
<li><b>Cộng tác với khách hàng</b> hơn đàm phán hợp đồng</li>
<li><b>Đáp ứng thay đổi</b> hơn tuân theo kế hoạch</li></ol></li>
<li><b>12 nguyên lý</b> (trích): làm hài lòng khách hàng qua phân phối sớm, liên tục; <b>hoan nghênh thay đổi</b> kể cả giai đoạn muộn; giao phần mềm thường xuyên (vài tuần đến vài tháng, ưu tiên ngắn); nghiệp vụ và phát triển làm việc cùng nhau <b>hằng ngày</b>; tin tưởng cá nhân có động lực; <b>trò chuyện trực tiếp</b> là hiệu quả nhất; <b>phần mềm chạy được là thước đo chính</b> của tiến độ; phát triển bền vững; xuất sắc kỹ thuật; <b>đơn giản</b>; nhóm tự tổ chức; định kỳ phản ánh và điều chỉnh.</li>
<li>Ưu: hợp dự án <b>nhỏ, yêu cầu không rõ, thay đổi thường xuyên</b>; khách hàng xem trước từng phần; họp ngắn hằng ngày; tỷ lệ thành công cao.</li>
<li>Nhược/rủi ro: khó xác định loại dự án phù hợp; tổ chức lớn khó chuyển đổi; rủi ro khi quy mô lớn, nhóm phân tán, khách hàng không đáng tin, nhà phát triển thiếu kinh nghiệm.</li>
</ul>

<h2>3. Scrum</h2>
<ul>
<li>Tên từ một đội hình trong bóng bầu dục. Nhiệm vụ: <b>tăng tốc phát hành sản phẩm</b>.</li>
<li>Chia thành các lần lặp gọi là <b>sprint</b>. Trước sprint: xác định công việc còn tồn (<b>backlog</b>). Cuối sprint: xem xét kinh nghiệm, kiểm tra tiến độ.</li>
<li><b>Họp hằng ngày</b> (họp đứng, ngắn): mỗi người nêu việc hôm qua và hôm nay.</li>
<li>Khi backlog đủ để phát hành: kiểm tra tích hợp, đào tạo, làm tài liệu rồi phát hành.</li>
</ul>
`,
  quiz: [
    {q:'Trong UP, sản phẩm "kế hoạch quản lý dự án" được đưa ra ở pha nào?', o:['Chi tiết hóa (Elaboration)','Khởi đầu (Inception)','Chuyển giao (Transition)','Không có pha nào'], a:0},
    {q:'Phiên bản beta đầu tiên của sản phẩm được tạo ra ở pha nào của UP?', o:['Xây dựng (Construction)','Khởi đầu','Chi tiết hóa','Chuyển giao'], a:0},
    {q:'Kiến trúc hoàn thiện là sản phẩm chuyển giao của pha:', o:['Xây dựng','Khởi đầu','Chi tiết hóa','Chuyển giao'], a:0},
    {q:'Agile được đưa ra vào năm:', o:['2001','1986','1995','2010'], a:0},
    {q:'Agile là:', o:['Một triết lý phát triển phần mềm','Một công cụ CASE','Một mô hình thác nước cải tiến','Một tiêu chuẩn CMM'], a:0},
    {q:'Theo tuyên ngôn Agile, giá trị nào được ưu tiên hơn "tài liệu toàn diện"?', o:['Phần mềm chạy được','Quy trình và công cụ','Đàm phán hợp đồng','Tuân theo kế hoạch'], a:0},
    {q:'Theo Agile, thước đo chính của sự tiến bộ là:', o:['Phần mềm làm việc được','Số trang tài liệu','Số dòng code','Số cuộc họp'], a:0},
    {q:'Theo Agile, phương pháp hiệu quả nhất để truyền tải thông tin trong nhóm là:', o:['Trò chuyện trực tiếp','Email','Tài liệu chính thức','Báo cáo tuần'], a:0},
    {q:'Agile phù hợp nhất với dự án:', o:['Nhỏ, yêu cầu không rõ và thay đổi thường xuyên','Rất lớn, nhóm phân tán','Yêu cầu cố định, hợp đồng chặt','Hệ thống quân sự trọng yếu'], a:0},
    {q:'Trong Scrum, các lần lặp phát triển được gọi là:', o:['Sprint','Phase','Milestone','Iteration plan'], a:0},
    {q:'Danh sách các công việc còn tồn trong Scrum gọi là:', o:['Backlog','Burndown','Baseline','Blueprint'], a:0},
    {q:'Cuộc họp hằng ngày trong Scrum có đặc điểm:', o:['Ngắn, họp đứng, mỗi người nêu việc đã làm và sẽ làm','Kéo dài cả buổi','Chỉ trưởng nhóm tham dự','Chỉ họp cuối sprint'], a:0}
  ]
});

LESSONS.push({
  id: 'pttk6', subject: 'pttk', chapter: 'p4',
  title: 'UML và biểu đồ use case',
  summary: 'Mô hình và mục đích, UML là gì, tác nhân và cách tìm, use case và cách tìm, quan hệ include/extend/generalization, đặc tả use case (summary, flow, additional).',
  source: 'Slide Chương 4 – UML',
  html: `
<h2>1. Mô hình và UML</h2>
<ul>
<li><b>Mô hình</b>: biểu diễn sự vật theo cách khác, nắm khía cạnh quan trọng, bỏ qua khía cạnh không quan trọng, theo tập ký hiệu và quy tắc.</li>
<li>Mục đích: nắm chính xác yêu cầu và tri thức miền; thể hiện tư duy thiết kế; hỗ trợ ra quyết định; tổ chức, kiểm tra thông tin hệ thống lớn; làm chủ hệ thống phức tạp.</li>
<li><b>UML (Unified Modeling Language)</b>: ngôn ngữ để <b>trực quan hóa, đặc tả, xây dựng, tài liệu hóa</b>. UML là <b>ngôn ngữ chứ không phải phương pháp</b>; dùng được cho mọi pha. Quy trình đi kèm: <b>Rational Unified Process (RUP)</b>.</li>
<li>Ra đời do năm 1994 có hơn <b>50 phương pháp</b> mô hình hóa hướng đối tượng với ký pháp khác nhau → cần chuẩn hóa.</li>
<li>Các biểu đồ trong môn: Use case, Activity, Sequence, Communication, Class, State, Component, Deployment (và Package khi thiết kế).</li>
</ul>

<h2>2. Biểu đồ use case</h2>
<ul>
<li>Mô tả hành vi hệ thống: <b>What, not How</b>. Là tập <b>tác nhân, use case và quan hệ</b>; đi kèm <b>kịch bản (scenario)</b>. Như bản hợp đồng giữa người phát triển và khách hàng.</li>
<li><b>Tác nhân (actor)</b>: bất kỳ thứ gì tương tác, trao đổi dữ liệu với hệ thống: người dùng, thiết bị, hệ thống khác. Là <b>một lớp/vai trò</b> chứ không phải người cụ thể; <b>không phải một phần của hệ thống</b>. Tên là <b>danh từ</b>.</li>
<li>Tìm tác nhân: ai yêu cầu hệ thống làm việc giúp? ai kích hoạt chức năng? ai duy trì, quản trị? có tương tác thiết bị/phần mềm ngoài?</li>
<li><b>Use case</b>: tên là <b>động từ</b> (có thể kèm danh từ), chỉ rõ kết quả tương tác. Tìm bằng cách hỏi: tác nhân yêu cầu gì? công việc chính? tạo/thay đổi dữ liệu gì? thông báo gì cho hệ thống/cần thông tin gì?</li>
</ul>
<h3>Quan hệ</h3>
<table>
<tr><th>Quan hệ</th><th>Ý nghĩa</th><th>Ví dụ</th></tr>
<tr><td>Giao tiếp (association)</td><td>Tác nhân – use case</td><td>Khách hàng — Đặt lịch hẹn</td></tr>
<tr><td>Khái quát hóa (generalization)</td><td>Giữa tác nhân hoặc giữa use case (kế thừa)</td><td>NV bán hàng, NV kho kế thừa Nhân viên; Book on site, Book via phone kế thừa Book a room</td></tr>
<tr><td><b>«include»</b> (bao hàm)</td><td>UC gốc <b>luôn</b> gọi UC được bao hàm; mũi tên từ UC gốc → UC con</td><td>Nhận xe vào sửa «include» Tìm kiếm khách hàng</td></tr>
<tr><td><b>«extend»</b> (mở rộng)</td><td>UC mở rộng chỉ xảy ra <b>trong điều kiện nhất định</b>; mũi tên từ UC mở rộng → UC gốc</td><td>Thêm khách hàng mới «extend» Tìm kiếm khách hàng</td></tr>
</table>

<h2>3. Đặc tả use case</h2>
<ol>
<li><b>Summary</b>: tên, mã, mô tả, actor, priority, <b>trigger</b> (điều kiện kích hoạt), <b>pre-condition</b>, <b>post-condition</b>.</li>
<li><b>Flow</b>: <b>Basic flow</b> (luồng chính thành công), <b>Alternative flow</b> (luồng thay thế vẫn thành công), <b>Exception flow</b> (luồng ngoại lệ, thất bại).</li>
<li><b>Additional information</b>: business rule, yêu cầu phi chức năng.</li>
</ol>
`,
  quiz: [
    {q:'UML là:', o:['Ngôn ngữ mô hình hóa, không phải phương pháp','Một phương pháp phát triển phần mềm','Một ngôn ngữ lập trình','Một hệ quản trị CSDL'], a:0},
    {q:'Bốn mục đích của UML là:', o:['Trực quan hóa, đặc tả, xây dựng, tài liệu hóa','Lập trình, biên dịch, kiểm thử, triển khai','Phân tích, thiết kế, cài đặt, bảo trì','Thu thập, lưu trữ, xử lý, truyền tải'], a:0},
    {q:'Quy trình phát triển đi kèm UML là:', o:['Rational Unified Process','Scrum','Waterfall','CMM'], a:0},
    {q:'Biểu đồ use case mô tả:', o:['Hệ thống làm gì (What), không phải làm thế nào (How)','Chi tiết thuật toán','Cấu trúc bảng CSDL','Trình tự thời gian các thông điệp'], a:0},
    {q:'Phát biểu nào đúng về tác nhân (actor)?', o:['Là một vai trò/lớp người dùng, không phải một phần của hệ thống','Là một người cụ thể','Là một lớp thực thể trong hệ thống','Luôn là con người'], a:0},
    {q:'Tên use case nên là:', o:['Động từ, có thể kèm danh từ bổ nghĩa','Danh từ','Tính từ','Tên người dùng'], a:0},
    {q:'Quan hệ mà use case gốc LUÔN thực hiện use case kia là:', o:['«include»','«extend»','Generalization','Association'], a:0},
    {q:'"Thêm khách hàng mới" chỉ xảy ra khi tìm không thấy khách hàng. Quan hệ phù hợp với "Tìm kiếm khách hàng" là:', o:['«extend»','«include»','Generalization','Dependency giữa tác nhân'], a:0},
    {q:'"Book on site" và "Book via phone" cùng giống "Book a room". Quan hệ phù hợp là:', o:['Generalization (kế thừa)','«include»','«extend»','Composition'], a:0},
    {q:'Trong đặc tả use case, điều kiện cần có trước khi UC thực hiện gọi là:', o:['Pre-condition','Post-condition','Trigger','Business rule'], a:0},
    {q:'Luồng tương tác mà use case thực hiện thất bại gọi là:', o:['Exception flow','Basic flow','Alternative flow','Main flow'], a:0},
    {q:'Câu hỏi nào dùng để tìm tác nhân?', o:['Nhóm người nào sẽ duy trì và quản trị hệ thống?','Hệ thống dùng thuật toán gì?','Bảng dữ liệu có khóa chính nào?','Lớp nào kế thừa lớp nào?'], a:0},
    {q:'Năm 1994 có khoảng bao nhiêu phương pháp mô hình hóa hướng đối tượng, dẫn đến nhu cầu chuẩn hóa UML?', o:['Hơn 50','Khoảng 5','Khoảng 10','Hơn 500'], a:0}
  ]
});

LESSONS.push({
  id: 'pttk7', subject: 'pttk', chapter: 'p4',
  title: 'Các biểu đồ UML: hoạt động, tương tác, lớp, trạng thái, thành phần, triển khai',
  summary: 'Activity, Sequence và Communication, Class và các quan hệ lớp (kết hợp, kế thừa, tập hợp, hợp thành, phụ thuộc, bội số), State, Component, Deployment, Package.',
  source: 'Slide Chương 4 – UML (bổ sung ký pháp dùng trong bài thi thực hành)',
  html: `
<h2>1. Biểu đồ hoạt động (Activity diagram)</h2>
<p>Mô tả các <b>hoạt động và hành động trong một use case</b>, sự đồng bộ và chuyển tiếp giữa các hoạt động; dùng để xác định hành động trong một phương thức, việc của một đối tượng, nhóm hành động liên quan giữa các đối tượng. Ký hiệu: nút bắt đầu/kết thúc, hoạt động, nút quyết định (rẽ nhánh), thanh đồng bộ (fork/join), swimlane.</p>

<h2>2. Biểu đồ tương tác</h2>
<p>Các đối tượng cộng tác qua <b>thông điệp</b>; không đối tượng nào tự làm được mọi việc.</p>
<table>
<tr><th></th><th>Biểu đồ tuần tự (Sequence)</th><th>Biểu đồ giao tiếp (Communication/Collaboration)</th></tr>
<tr><td>Nhấn mạnh</td><td><b>Trình tự thời gian</b> của thông điệp</td><td><b>Tổ chức các đối tượng</b> và liên kết giữa chúng</td></tr>
<tr><td>Chỉ ra</td><td>Đối tượng tham gia, <b>thời gian sống (lifeline)</b>, trình tự thông điệp</td><td>Các liên kết giữa đối tượng, thông điệp được <b>đánh số thứ tự</b> (1, 2, 3…)</td></tr>
</table>
<p>Trong bài thi, biểu đồ giao tiếp thường theo mẫu: <b>Tác nhân → lớp biên (GD…) → lớp điều khiển (…DAO) → lớp thực thể</b>, ví dụ <code>1: click "Đặt lịch hẹn"</code>, <code>2: new()</code>, <code>5: getKhungGioTrong(ngay)</code>…</p>

<h2>3. Biểu đồ lớp (Class diagram)</h2>
<ul>
<li>Chỉ ra các lớp và quan hệ trong thiết kế logic; <b>cấu trúc tĩnh</b>; không đưa thông tin tạm thời. Lớp gồm 3 ngăn: tên, thuộc tính, phương thức.</li>
<li>Phạm vi: <code>-</code> private, <code>+</code> public, <code>#</code> protected.</li>
</ul>
<table>
<tr><th>Quan hệ</th><th>Ký hiệu</th><th>Ý nghĩa / ví dụ</th></tr>
<tr><td>Kết hợp (association)</td><td>Đường liền, ghi bội số</td><td>KhachHang 1 — 0..* LichHen</td></tr>
<tr><td>Kế thừa (generalization)</td><td>Mũi tên tam giác rỗng chỉ về lớp cha</td><td>NVBanHang → NhanVien</td></tr>
<tr><td>Tập hợp (aggregation)</td><td>Hình thoi <b>rỗng</b> ở phía tổng thể</td><td>Bộ phận có thể tồn tại độc lập</td></tr>
<tr><td>Hợp thành (composition)</td><td>Hình thoi <b>đặc</b> ở phía tổng thể</td><td>Bộ phận không tồn tại độc lập: PhieuSuaChua ◆— DichVuSuDung</td></tr>
<tr><td>Phụ thuộc (dependency)</td><td>Mũi tên nét đứt</td><td>Lớp biên dùng lớp DAO</td></tr>
</table>
<p>Bội số: <code>1</code>, <code>0..1</code>, <code>0..*</code>, <code>1..*</code>. Quan hệ <b>n–n</b> giữa hai lớp thực thể thường được tách ra thành <b>lớp liên kết</b> (ví dụ PhieuSuaChua – DichVu → DichVuSuDung).</p>

<h2>4. Các biểu đồ khác</h2>
<ul>
<li><b>Biểu đồ trạng thái (State)</b>: sự thay đổi trạng thái của đối tượng (ví dụ lịch hẹn: Chờ xác nhận → Đã xác nhận → Hoàn thành/Hủy).</li>
<li><b>Biểu đồ thành phần (Component)</b>: các thành phần phần mềm cấu thành hệ thống; mỗi thành phần như hộp đen, là gói được xây dựng cho triển khai.</li>
<li><b>Biểu đồ triển khai (Deployment)</b>: kiến trúc cài đặt dưới dạng <b>các node</b> và liên kết truyền thông (mạng, TCP/IP).</li>
<li><b>Biểu đồ gói (Package)</b>: nhóm các lớp theo gói/tầng và quan hệ phụ thuộc giữa gói (ví dụ view → dao → model).</li>
</ul>
`,
  quiz: [
    {q:'Biểu đồ nào nhấn mạnh trình tự thời gian của các thông điệp?', o:['Biểu đồ tuần tự','Biểu đồ giao tiếp','Biểu đồ lớp','Biểu đồ triển khai'], a:0},
    {q:'Biểu đồ nào nhấn mạnh việc tổ chức các đối tượng và liên kết giữa chúng, thông điệp được đánh số?', o:['Biểu đồ giao tiếp','Biểu đồ tuần tự','Biểu đồ hoạt động','Biểu đồ trạng thái'], a:0},
    {q:'Biểu đồ chỉ ra cấu trúc tĩnh của hệ thống là:', o:['Biểu đồ lớp','Biểu đồ tuần tự','Biểu đồ hoạt động','Biểu đồ trạng thái'], a:0},
    {q:'Biểu đồ mô tả sự thay đổi trạng thái của đối tượng là:', o:['Biểu đồ trạng thái','Biểu đồ thành phần','Biểu đồ gói','Biểu đồ use case'], a:0},
    {q:'Biểu đồ biểu diễn kiến trúc cài đặt dưới dạng các node là:', o:['Biểu đồ triển khai','Biểu đồ thành phần','Biểu đồ lớp','Biểu đồ giao tiếp'], a:0},
    {q:'Biểu đồ dùng mô tả các hoạt động và hành động trong một use case là:', o:['Biểu đồ hoạt động','Biểu đồ lớp','Biểu đồ triển khai','Biểu đồ gói'], a:0},
    {q:'Ký hiệu hình thoi đặc trên biểu đồ lớp biểu diễn quan hệ:', o:['Hợp thành (composition)','Tập hợp (aggregation)','Kế thừa','Phụ thuộc'], a:0},
    {q:'Ký hiệu mũi tên tam giác rỗng chỉ về lớp cha biểu diễn:', o:['Kế thừa (generalization)','Hợp thành','Phụ thuộc','Kết hợp'], a:0},
    {q:'Ký hiệu "-" trước thuộc tính trong lớp có nghĩa:', o:['private','public','protected','static'], a:0},
    {q:'Quan hệ n–n giữa PhieuSuaChua và DichVu thường được xử lý thế nào?', o:['Tách thành lớp liên kết DichVuSuDung','Gộp hai lớp thành một','Bỏ quan hệ','Chuyển thành kế thừa'], a:0},
    {q:'Bội số "0..*" nghĩa là:', o:['Không hoặc nhiều','Đúng một','Một hoặc nhiều','Không hoặc một'], a:0},
    {q:'Biểu đồ dùng nhóm các lớp theo tầng (view, dao, model) và chỉ phụ thuộc giữa chúng là:', o:['Biểu đồ gói','Biểu đồ trạng thái','Biểu đồ use case','Biểu đồ hoạt động'], a:0}
  ]
});
