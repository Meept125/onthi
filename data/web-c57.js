/* MÔN AN TOÀN ỨNG DỤNG WEB VÀ CSDL - CHƯƠNG 5, 6, 7 */
window.LESSONS = window.LESSONS || [];

LESSONS.push({
  id: 'web13', subject: 'web', chapter: 'w5',
  title: 'Khái niệm, yêu cầu, mô hình và các lớp bảo mật CSDL',
  summary: 'CSDL, DBMS, hệ thống CSDL, mô hình truy nhập, đối tượng CSDL; yêu cầu CIA và công thức sẵn dùng; mô hình tổng quát; Top 10 đe dọa Imperva 2015; 7 lớp bảo mật CSDL.',
  source: 'Slide WebDBSecurity Chương 5, mục 5.1 – 5.4',
  html: `
<h2>1. Các khái niệm chung</h2>
<ul>
<li><b>CSDL</b>: tập hợp các dữ liệu có quan hệ với nhau (chặt chẽ như CSDL quan hệ qua trường khóa, hoặc lỏng lẻo như bảng Excel). Kích thước có thể rất lớn (Amazon > 42 TB; Facebook 2,7 tỷ người dùng/tháng).</li>
<li><b>Hệ quản trị CSDL (DBMS)</b>: tập chương trình cho phép <b>định nghĩa, xây dựng, xử lý, chia sẻ</b> CSDL. Ví dụ: Oracle, IBM DB2, MS SQL Server, MySQL, Sybase, Informix, PostgreSQL, SQLite, MariaDB, Access.</li>
<li><b>Hệ thống CSDL</b> = các CSDL + hệ quản trị CSDL.</li>
<li><b>Mô hình truy nhập</b>: trực tiếp; gián tiếp (qua máy chủ ứng dụng); gián tiếp có <b>tường lửa riêng cho CSDL</b> (an toàn nhất).</li>
<li><b>Đối tượng CSDL</b>: User, Table (cột/thuộc tính và dòng/bản ghi), <b>View</b> (bảng logic tạo từ câu truy vấn), <b>Stored Procedure</b> (đã dịch, lưu trong CSDL, nhận tham số, nhanh hơn truy vấn trực tiếp), <b>Function</b> (nhận tham số, có giá trị trả về: giá trị đơn hoặc bảng).</li>
</ul>

<h2>2. Yêu cầu bảo mật CSDL</h2>
<p>Bảo mật CSDL: tập thủ tục, chuẩn, chính sách, công cụ bảo vệ dữ liệu khỏi trộm cắp, lạm dụng, hành động không mong muốn, đột nhập, tấn công. Mục đích đảm bảo <b>CIA</b>:</p>
<table>
<tr><th>Thuộc tính</th><th>Nội dung</th><th>Đảm bảo bằng</th></tr>
<tr><td><b>Bí mật</b></td><td>Chỉ người có thẩm quyền mới truy nhập</td><td>Kiểm soát truy nhập (xác thực + trao quyền), bảo vệ vật lý, tường lửa, mã hóa</td></tr>
<tr><td><b>Toàn vẹn</b></td><td>Chỉ người có thẩm quyền mới sửa; dữ liệu hợp lệ, nhất quán, chính xác</td><td><b>Ràng buộc dữ liệu (constraints)</b>, các phép kiểm tra, cơ chế xử lý dữ liệu</td></tr>
<tr><td><b>Sẵn dùng</b></td><td>Truy nhập được bất cứ khi nào người hợp pháp cần</td><td>Đo bằng uptime, downtime, MTBF, MTTR, thời gian khôi phục</td></tr>
</table>
<p>Tỷ lệ phục vụ: <b>A = Uptime / (Uptime + Downtime)</b>.</p>

<h2>3. Mô hình tổng quát bảo mật CSDL</h2>
<ul>
<li>3 yếu tố: <b>Con người, Phần mềm, Dữ liệu</b>.</li>
<li>Nhân tố liên quan: <b>Rủi ro (Risks), Đe dọa (Threats), Lỗ hổng (Vulnerabilities)</b>.</li>
<li>Nhiều điểm truy nhập → bảo mật phức tạp; cần <b>giới hạn, giảm thiểu điểm truy nhập</b>.</li>
</ul>
<p><b>Top 10 đe dọa CSDL (Imperva 2015)</b>: 1. Đặc quyền quá mức và không dùng; 2. Lạm dụng đặc quyền; 3. Chèn mã đầu vào; 4. Mã độc; 5. Vết kiểm toán yếu; 6. Lộ phương tiện lưu trữ; 7. Khai thác lỗ hổng và CSDL cấu hình sai; 8. Dữ liệu nhạy cảm không được quản lý; 9. Từ chối dịch vụ; 10. Hạn chế về chuyên môn và đào tạo bảo mật.</p>

<h2>4. Các lớp bảo mật CSDL (7 lớp)</h2>
<table>
<tr><th>Lớp</th><th>Biện pháp</th></tr>
<tr><td>Con người</td><td>Hạn chế truy nhập vật lý; nhận dạng, xác thực (ID card, PIN/mật khẩu, sinh trắc); đào tạo; chính sách, thủ tục</td></tr>
<tr><td>Ứng dụng</td><td>Xác thực người dùng; áp dụng đúng quy trình nghiệp vụ; <b>SSO</b> cho nhiều ứng dụng liên kết</td></tr>
<tr><td>Mạng</td><td>Tường lửa; <b>VPN</b>; xác thực</td></tr>
<tr><td>Hệ điều hành</td><td>Xác thực; phát hiện xâm nhập; chính sách mật khẩu; tài khoản người dùng</td></tr>
<tr><td>Hệ quản trị CSDL</td><td>Xác thực, phân quyền, kiểm toán của DBMS</td></tr>
<tr><td>File dữ liệu</td><td>Quyền truy nhập file; giám sát truy nhập file</td></tr>
<tr><td>Dữ liệu</td><td>Kiểm tra dữ liệu; ràng buộc; <b>mã hóa dữ liệu</b></td></tr>
</table>
`,
  quiz: [
    {q:'Hệ thống CSDL bao gồm:', o:['Các CSDL và hệ quản trị CSDL','Chỉ các bảng dữ liệu','Máy chủ web và trình duyệt','Hệ điều hành và mạng'], a:0},
    {q:'Bốn thao tác CSDL mà DBMS cho phép là:', o:['Định nghĩa, xây dựng, xử lý, chia sẻ','Mã hóa, băm, ký, xác thực','Sao lưu, khôi phục, kiểm toán, giám sát','Thêm, sửa, xóa, in'], a:0},
    {q:'View (khung nhìn) là:', o:['Bảng logic được tạo bởi câu lệnh truy vấn dữ liệu','Một file sao lưu','Một tài khoản người dùng','Một chỉ số (index)'], a:0},
    {q:'Điểm khác của Function so với Stored Procedure theo bài giảng là:', o:['Hàm có giá trị trả về (đơn hoặc bảng)','Hàm không nhận tham số','Hàm không lưu trong CSDL','Hàm chạy trên trình duyệt'], a:0},
    {q:'Mô hình truy nhập CSDL an toàn nhất là:', o:['Truy nhập gián tiếp có tường lửa riêng cho CSDL','Truy nhập trực tiếp từ máy khách','Truy nhập trực tiếp qua Internet','Không cần xác thực'], a:0},
    {q:'Tính toàn vẹn CSDL có thể được đảm bảo bởi:', o:['Ràng buộc dữ liệu (constraints), các phép kiểm tra','Tăng băng thông','Dùng nhiều máy chủ web','Tắt ghi log'], a:0},
    {q:'Công thức tỷ lệ phục vụ (sẵn dùng) là:', o:['A = Uptime / (Uptime + Downtime)','A = Downtime / Uptime','A = Uptime × Downtime','A = (Uptime − Downtime) / Uptime'], a:0},
    {q:'Mô hình bảo mật CSDL tổng quát gồm 3 yếu tố:', o:['Con người, phần mềm, dữ liệu','Rủi ro, đe dọa, lỗ hổng','Bí mật, toàn vẹn, sẵn dùng','Mạng, máy chủ, ứng dụng'], a:0},
    {q:'Theo Imperva 2015, đe dọa đứng đầu với CSDL là:', o:['Đặc quyền quá mức và không sử dụng','Từ chối dịch vụ','Mã độc','Hạn chế chuyên môn bảo mật'], a:0},
    {q:'Nhiều điểm truy nhập vào hệ thống CSDL dẫn đến:', o:['Bảo mật phức tạp, khó khăn hơn','Bảo mật đơn giản hơn','Tăng tính bí mật','Không ảnh hưởng'], a:0},
    {q:'Sử dụng VPN để bảo mật dữ liệu trên đường truyền thuộc lớp bảo mật:', o:['Mạng','Con người','Dữ liệu','File dữ liệu'], a:0},
    {q:'Áp dụng SSO cho nhiều ứng dụng liên kết thuộc lớp bảo mật:', o:['Ứng dụng','Hệ điều hành','Mạng','Con người'], a:0},
    {q:'Mã hóa dữ liệu và ràng buộc dữ liệu thuộc lớp bảo mật:', o:['Dữ liệu','Mạng','Ứng dụng','Con người'], a:0}
  ]
});

LESSONS.push({
  id: 'web14', subject: 'web', chapter: 'w5',
  title: 'Tấn công CSDL và Top 10 lỗ hổng CSDL',
  summary: 'Tấn công từ chối dịch vụ CSDL (4 dạng và phòng chống), Trojan trên CSDL (4 loại và phòng chống), Top 10 lỗ hổng CSDL trên thực tế.',
  source: 'Slide WebDBSecurity Chương 5, mục 5.5 – 5.6',
  html: `
<h2>1. Các dạng tấn công thường gặp lên CSDL</h2>
<p>Chèn mã SQL, tràn bộ đệm (đã học), <b>từ chối dịch vụ</b>, <b>Trojan trên CSDL</b>.</p>

<h2>2. Tấn công từ chối dịch vụ CSDL</h2>
<ul>
<li><b>Lạm dụng tính năng CSDL</b>: ví dụ giới hạn số lần đăng nhập sai → tin tặc biết tên người dùng cố tình đăng nhập sai để <b>khóa tài khoản</b> nạn nhân; CSDL tự tăng năng lực theo tải → gửi nhiều truy vấn làm cạn tài nguyên.</li>
<li><b>Dùng câu truy vấn phức tạp</b>: nhiều trường tính toán, truy vấn lồng/đệ quy, <b>IN</b> với danh sách rất dài, <b>JOIN</b> cho kết quả rất lớn, hàm do người dùng định nghĩa.</li>
<li><b>Khai thác lỗi, khiếm khuyết</b>: tràn bộ đệm (<b>sâu Slammer</b> tấn công MS SQL 2000), chèn mã SQL, lỗi thiết lập quyền.</li>
<li><b>Tấn công qua lớp ứng dụng</b>: thêm hàng ngàn sản phẩm vào giỏ hàng rồi liên tục tải lại; script liên tục yêu cầu trang có truy vấn nặng.</li>
</ul>
<p><b>Phòng chống</b>: cấu hình máy chủ và CSDL (gỡ tài khoản/tính năng không dùng, không cho kết nối trực tiếp từ ngoài, chỉ cấp quyền thực hiện thủ tục); <b>đặt giới hạn (threshold)</b> tài nguyên mỗi người dùng; cập nhật bản vá; <b>giám sát</b> (tần suất đăng nhập, truy nhập đối tượng quan trọng, CPU/bộ nhớ/đĩa/mạng, yêu cầu bị cấm); <b>tường lửa</b> cho ứng dụng web và tường lửa/proxy cho CSDL.</p>

<h2>3. Trojan trên CSDL</h2>
<ul>
<li>Trojan: phần mềm chứa mã độc giả danh chương trình có ích; thường khai thác cơ chế <b>điều khiển truy nhập tùy quyền (DAC)</b>.</li>
<li>Trojan CSDL thường là <b>đoạn mã SQL độc nhúng vào thủ tục</b>. Chia 4 loại theo ai chèn mã và ai kích hoạt (tin tặc tự làm cả hai, hoặc dùng người dùng/tiến trình khác cho một hay cả hai bước).</li>
<li>Ví dụ: lập trình viên ít kinh nghiệm chép thủ tục từ Internet có chứa trojan; trojan chèn vào thủ tục tính lương chạy định kỳ cuối tháng.</li>
</ul>
<p><b>Phòng chống</b>: <b>không tạo/sửa thủ tục trên máy chủ sản xuất (production)</b>, chỉ trên máy chủ phát triển và test kỹ; không dùng code SQL không rõ nguồn gốc; ghi log và quản lý phiên bản mã thủ tục; giám sát việc thực hiện thủ tục quan trọng; hạn chế quyền thực hiện thủ tục mở rộng/hệ thống.</p>

<h2>4. Top 10 lỗ hổng CSDL trên thực tế</h2>
<ol>
<li><b>Mật khẩu ngầm định và yếu</b>: MS SQL 2000 trở về trước <b>sa / rỗng</b>; MySQL <b>root / rỗng</b>; root/root, admin/admin.</li>
<li>Chèn mã SQL trong DBMS.</li>
<li>Cấp quyền quá mức cho người dùng/nhóm (ví dụ lỗi DBMS JVM EXP PERMS trên Oracle 11g R1).</li>
<li>Bật các tính năng DBMS không cần thiết.</li>
<li>Quản lý cấu hình bị lỗi.</li>
<li>Tràn bộ đệm (Slammer trên MS SQL 2000; heap overflow hàm REPEAT trên IBM DB2).</li>
<li><b>Leo thang đặc quyền</b>: từ user thường thành DBO/DBA (lỗi MDSYS.RESET_INPROG_INDEX trên Oracle 11g R2: tạo trigger trong system schema gọi thủ tục cấp quyền DBA).</li>
<li>Từ chối dịch vụ: Slammer lây <b>75.000 máy chủ MS SQL 2000 trong 10 phút</b>; lỗi Tivoli DB2 monitoring agent.</li>
<li>CSDL không được vá.</li>
<li>Không mã hóa dữ liệu: dữ liệu lưu → mã hóa hệ thống file, <b>TDE</b>; đường truyền → <b>SSL/TLS, Kerberos, Oracle ASO</b>.</li>
</ol>
<p>Thêm: <b>"Không làm gì cả"</b> – chỉ dựa vào lớp bảo vệ bên ngoài như tường lửa là không đủ; không làm gì có tác hại tương đương hành động phá hoại của tin tặc.</p>
`,
  quiz: [
    {q:'Tin tặc cố tình đăng nhập sai nhiều lần để khóa tài khoản người khác là dạng DoS CSDL nào?', o:['Lạm dụng các tính năng của CSDL','Dùng truy vấn phức tạp','Khai thác lỗi tràn bộ đệm','Trojan CSDL'], a:0},
    {q:'Dùng phép IN với danh sách rất dài hoặc JOIN cho kết quả rất lớn là dạng tấn công:', o:['DoS bằng câu truy vấn phức tạp','SQL injection vượt xác thực','Leo thang đặc quyền','Trojan CSDL'], a:0},
    {q:'Sâu Slammer khai thác lỗi tràn bộ đệm trên:', o:['MS SQL Server 2000','Oracle 11g','MySQL 5','IBM DB2 9.7'], a:0},
    {q:'Sâu Slammer lây lan đến khoảng bao nhiêu máy chủ trong 10 phút?', o:['75.000','7.500','750.000','1 triệu'], a:0},
    {q:'Biện pháp "đặt giới hạn (threshold)" trong phòng chống DoS CSDL là:', o:['Giới hạn tài nguyên mỗi người dùng như số truy vấn/phút, số người đăng nhập đồng thời','Giới hạn số bảng trong CSDL','Giới hạn độ dài mật khẩu','Giới hạn số bản sao lưu'], a:0},
    {q:'Trojan trên CSDL thường tồn tại dưới dạng:', o:['Đoạn mã SQL độc nhúng vào thủ tục CSDL','File .exe trên máy khách','Cookie trình duyệt','Gói tin ICMP'], a:0},
    {q:'Trojan thường khai thác cơ chế điều khiển truy nhập nào?', o:['Tùy quyền (DAC)','Bắt buộc (MAC)','Dựa trên vai trò (RBAC)','Dựa trên thuộc tính (ABAC)'], a:0},
    {q:'Biện pháp phòng chống Trojan CSDL là:', o:['Không tạo/sửa thủ tục trên máy chủ sản xuất, chỉ làm trên máy chủ phát triển và test kỹ','Cho mọi user quyền sửa thủ tục','Chép code SQL từ Internet để tiết kiệm thời gian','Tắt ghi log thủ tục'], a:0},
    {q:'Tài khoản ngầm định của MS SQL Server 2000 trở về trước là:', o:['sa với mật khẩu rỗng','root với mật khẩu rỗng','admin/admin','system/manager'], a:0},
    {q:'Leo thang đặc quyền trong CSDL là:', o:['User quyền thấp giành được quyền cao hơn như DBO/DBA','Tăng dung lượng CSDL','Nâng cấp phiên bản DBMS','Sao lưu toàn bộ CSDL'], a:0},
    {q:'Giải pháp mã hóa dữ liệu lưu trữ được nêu trong lỗ hổng "Unencrypted Data" là:', o:['Mã hóa hệ thống file và TDE','SSL/TLS','Kerberos','Oracle ASO'], a:0},
    {q:'"Not Doing Anything" (không làm gì cả) được nhấn mạnh vì:', o:['Chỉ dựa vào lớp bảo vệ bên ngoài như tường lửa là không đủ','Không làm gì là an toàn nhất','Tin tặc sẽ bỏ qua hệ thống không cấu hình','Tường lửa đảm bảo an toàn tuyệt đối'], a:0}
  ]
});

LESSONS.push({
  id: 'web15', subject: 'web', chapter: 'w6',
  title: 'Xác thực, trao quyền, bảo mật mật khẩu và đối tượng CSDL',
  summary: 'Nhân tố xác thực, phương pháp xác thực CSDL (DB2, MS SQL, Oracle), quản lý tài khoản quản trị, độ mạnh và tuổi thọ mật khẩu, chính sách mật khẩu, GRANT/DENY/REVOKE.',
  source: 'Slide WebDBSecurity Chương 6, mục 6.1 – 6.2',
  html: `
<h2>1. Xác thực và trao quyền</h2>
<ul>
<li><b>Xác thực</b>: xác minh tính chân thực của thông tin nhận dạng. <b>Trao quyền</b>: xác định tài nguyên được truy nhập sau khi xác thực.</li>
<li>Thông tin nhận dạng: <b>bạn là ai</b> (CMND, bằng lái, vân tay), <b>cái bạn biết</b> (mật khẩu, PIN), <b>cái bạn có</b> (thẻ ATM, thẻ tín dụng).</li>
<li>Xác thực 1 nhân tố (mật khẩu), 2 nhân tố (<b>thẻ ATM + PIN</b>), 3 nhân tố (thẻ + vân tay + PIN). Càng nhiều nhân tố càng an toàn.</li>
</ul>
<h3>Phương pháp xác thực CSDL</h3>
<ul>
<li>Các lựa chọn: không xác thực/tin tưởng máy khách (<b>không nên dùng</b>); dựa trên <b>hệ điều hành</b> (<b>khuyến nghị</b> vì HĐH quản lý tốt hơn); dựa trên DBMS; hỗn hợp.</li>
<li><b>DB2 UDB 8.2</b>: SERVER_ENCRYPT, KERBEROS, KRB_SERVER_ENCRYPT, DATA_ENCRYPT (mã hóa cả dữ liệu phiên), DATA_ENCRYPT_CMP, GSSPLUGIN, GSS_SERVER_ENCRYPT.</li>
<li><b>MS SQL Server</b>: <b>Windows authentication</b> (Microsoft khuyến nghị) và <b>Mixed</b> (Windows qua NTLM/Kerberos hoặc SQL Server).</li>
<li><b>Oracle</b>: xác thực bởi HĐH và bởi Oracle Server.</li>
</ul>
<p>Người dùng quản trị CSDL: nhận dạng và giám sát; <b>hạn chế tối thiểu số lượng</b>; <b>không dùng tài khoản quản trị cho thao tác dữ liệu của ứng dụng</b>.</p>

<h2>2. Bảo mật mật khẩu</h2>
<ul>
<li>Mật khẩu phổ biến vì: đảm bảo mức an toàn tối thiểu, đơn giản, chi phí thấp.</li>
<li>Độ mạnh dựa trên: <b>độ khó đoán</b> (đủ loại ký tự: thường, hoa, số, đặc biệt; ví dụ abc1234 tồi, aBc*1#24 tốt) và <b>độ dài</b>: người dùng <b>≥ 8</b>, quản trị <b>≥ 10</b>, truy nhập CSDL từ ứng dụng: đủ 4 loại và từ 10 ký tự trở lên.</li>
<li><b>Tuổi thọ</b>: không hết hạn (không nên), có thời hạn (1, 2, 3 hoặc 6 tháng), dùng một lần (ít dùng cho CSDL).</li>
<li>Tránh mật khẩu ngầm định/yếu (SQL Server 7, 2000 cho sa không mật khẩu), mật khẩu ngắn dễ đoán, <b>dùng một mật khẩu cho nhiều hệ thống</b>.</li>
<li>Chính sách mạnh trên MS SQL: <b>Enforce password policy</b>, <b>Enforce password expiration</b>, <b>User must change password at next logon</b>. Chính sách áp dụng là chính sách an ninh của HĐH Windows.</li>
<li>Ghi log đăng nhập; dùng công cụ crack (<b>SQLDict</b>) để kiểm tra mật khẩu; dùng trình quản lý mật khẩu (<b>KeePass</b>).</li>
</ul>

<h2>3. Bảo mật đối tượng trong CSDL</h2>
<ul>
<li>Người dùng được cấp quyền qua việc gán vào nhóm/vai trò (server roles trong MS SQL); quyền với từng đối tượng có thể gán riêng.</li>
<li>Đối tượng: bảng, view, thủ tục, hàm, trigger.</li>
</ul>
<table>
<tr><th>Lệnh</th><th>Ý nghĩa</th></tr>
<tr><td><code>GRANT &lt;quyền&gt; ON &lt;đối tượng&gt; TO &lt;user&gt;</code></td><td>Cấp quyền</td></tr>
<tr><td><code>DENY &lt;quyền&gt; ON &lt;đối tượng&gt; TO &lt;user&gt;</code></td><td>Từ chối quyền</td></tr>
<tr><td><code>REVOKE &lt;quyền&gt; ON &lt;đối tượng&gt; FROM &lt;user&gt;</code></td><td>Hủy quyền đã GRANT hoặc DENY</td></tr>
</table>
<p>Quyền: <b>EXECUTE</b> với thủ tục, hàm, trigger; <b>SELECT, INSERT, UPDATE, DELETE</b> với bảng, view.</p>
`,
  quiz: [
    {q:'Thẻ ATM kết hợp mã PIN là ví dụ của xác thực:', o:['2 nhân tố','1 nhân tố','3 nhân tố','Không nhân tố'], a:0},
    {q:'Vân tay thuộc nhóm thông tin nhận dạng nào?', o:['Bạn là ai (Who you are)','Cái bạn biết','Cái bạn có','Bạn ở đâu'], a:0},
    {q:'Phương pháp xác thực CSDL được bài giảng khuyến nghị là:', o:['Xác thực dựa trên hệ điều hành','Không xác thực','Tin tưởng máy khách','Xác thực bằng địa chỉ MAC'], a:0},
    {q:'Phương pháp xác thực Microsoft khuyến nghị cho SQL Server là:', o:['Windows authentication','Mixed authentication','Anonymous','Basic'], a:0},
    {q:'Trong DB2, phương pháp mã hóa cả dữ liệu trao đổi trong phiên làm việc là:', o:['DATA_ENCRYPT','SERVER_ENCRYPT','GSSPLUGIN','KERBEROS'], a:0},
    {q:'Theo bài giảng, mật khẩu quản trị tốt cần có độ dài tối thiểu:', o:['10 ký tự','6 ký tự','8 ký tự','16 ký tự'], a:0},
    {q:'Mật khẩu người dùng tốt nên có độ dài từ:', o:['8 ký tự trở lên','4 ký tự trở lên','6 ký tự trở lên','20 ký tự trở lên'], a:0},
    {q:'Loại mật khẩu nào KHÔNG nên dùng theo tuổi thọ?', o:['Mật khẩu không hết hạn','Mật khẩu có thời hạn 3 tháng','Mật khẩu có thời hạn 1 tháng','Mật khẩu có thời hạn 6 tháng'], a:0},
    {q:'Tùy chọn "User must change password at next logon" trên MS SQL có nghĩa:', o:['Bắt buộc người dùng đổi mật khẩu ở lần đăng nhập tiếp theo','Mật khẩu không bao giờ hết hạn','Khóa tài khoản ngay','Xóa mật khẩu cũ'], a:0},
    {q:'Công cụ dùng để kiểm tra (crack) mật khẩu CSDL được nêu là:', o:['SQLDict','KeePass','Zabbix','ApexSQL Audit'], a:0},
    {q:'Lệnh hủy quyền đã được cấp bởi GRANT hoặc DENY là:', o:['REVOKE','DROP','REMOVE','DELETE'], a:0},
    {q:'Quyền áp dụng cho thủ tục, hàm và trigger là:', o:['EXECUTE','SELECT','INSERT','UPDATE'], a:0},
    {q:'Với người dùng có quyền quản trị CSDL, KHÔNG nên:', o:['Dùng tài khoản quản trị cho thao tác dữ liệu của ứng dụng','Giám sát hoạt động của họ','Hạn chế số lượng','Nhận dạng danh sách'], a:0}
  ]
});

LESSONS.push({
  id: 'web16', subject: 'web', chapter: 'w6',
  title: 'Mã hóa trong CSDL và các biện pháp bảo mật khác',
  summary: 'Mã hóa và băm, mã hóa dữ liệu trong bảng, TDE, mã hóa đường truyền (SSL/TLS, IPSec), thiết bị lưu trữ mã hóa; bảo vệ chuỗi kết nối, tường lửa CSDL, OTP, CAPTCHA.',
  source: 'Slide WebDBSecurity Chương 6, mục 6.3 – 6.4',
  html: `
<h2>1. Mã hóa và băm</h2>
<table>
<tr><th></th><th>Mã hóa (Encryption)</th><th>Băm (Hashing)</th></tr>
<tr><td>Đặc điểm</td><td>Dùng giải thuật + <b>khóa</b>, giải mã được</td><td>Chuyển dữ liệu độ dài bất kỳ thành chuỗi <b>độ dài cố định</b>; hàm băm 1 chiều không giải mã được</td></tr>
<tr><td>Ví dụ</td><td>DES, 3DES, AES, RC2, RC4</td><td>MD4, MD5, MD6, SHA1, SHA2, SHA3</td></tr>
<tr><td>Dùng cho</td><td>Dữ liệu cần đọc lại</td><td>Thường dùng <b>lưu mật khẩu</b></td></tr>
</table>

<h2>2. Các mức mã hóa CSDL</h2>
<ul>
<li><b>Mã hóa dữ liệu trong bảng</b>: dùng hàm mã hóa trong CSDL hoặc mã hóa tại <b>lớp ứng dụng</b>. Nhược điểm: <b>khó lập chỉ số và tìm kiếm</b>, tăng tải máy chủ → cần chọn dữ liệu cần mã hóa.</li>
<li><b>Mã hóa toàn bộ – TDE (Transparent Data Encryption)</b>: mã hóa từng khối khi ghi vào CSDL, giải mã khi đọc vào bộ nhớ. Hỗ trợ bởi MS SQL, Oracle, IBM DB2.
<ul><li>Ưu: <b>trong suốt với người dùng</b>.</li><li>Nhược: tăng tải; nếu kẻ tấn công truy cập được CSDL thì vẫn trích xuất được dữ liệu (đã giải mã).</li></ul></li>
<li><b>Mã hóa đường truyền</b>:
<ul><li><b>SSL/TLS</b>: chứng chỉ số cho máy chủ; khóa công khai trao đổi khóa phiên; khóa phiên mã hóa dữ liệu; MAC/HMAC đảm bảo toàn vẹn; xác thực thực thể.</li>
<li><b>IPSec</b>: đường hầm an toàn; 2 chế độ <b>Transport/Tunnel</b>; 2 phương thức <b>AH và ESP</b>.</li>
<li>Nhược: giảm hiệu năng → chỉ nên áp dụng khi máy khách và máy chủ CSDL <b>không cùng mạng LAN</b>.</li></ul></li>
<li><b>Thiết bị lưu trữ đặc biệt</b> (HDD, RAID) hỗ trợ sẵn mã hóa/giải mã.</li>
</ul>

<h2>3. Các biện pháp khác</h2>
<ul>
<li><b>Bảo vệ chuỗi kết nối (connection string)</b>: thường lưu dạng text, chứa server, tên CSDL, user, mật khẩu → cần <b>mã hóa</b>.</li>
<li><b>Tường lửa CSDL</b>: giám sát, phân tích câu lệnh gửi tới CSDL, chặn câu lệnh độc hại theo tập luật; nhược điểm <b>giảm hiệu năng</b>.</li>
<li><b>OTP</b>: sinh ngẫu nhiên, dùng một lần cho một phiên/giao dịch; chuyển giao qua giấy in danh sách, SMS, e-token. Ưu: <b>chống tấn công replay</b>. Nhược: khó nhớ.</li>
<li><b>CAPTCHA</b> cho form, trang web.</li>
</ul>
`,
  quiz: [
    {q:'Điểm khác cơ bản giữa băm một chiều và mã hóa là:', o:['Băm một chiều không giải mã được, mã hóa thì giải mã được bằng khóa','Băm cần khóa, mã hóa không cần','Băm cho kết quả độ dài thay đổi','Mã hóa không dùng giải thuật'], a:0},
    {q:'Giải thuật nào là giải thuật băm?', o:['SHA2','AES','3DES','RC4'], a:0},
    {q:'Giải thuật nào là giải thuật mã hóa?', o:['AES','MD5','SHA1','SHA3'], a:0},
    {q:'Băm thường được dùng để:', o:['Lưu mật khẩu','Mã hóa đường truyền','Nén CSDL','Sao lưu dữ liệu'], a:0},
    {q:'Nhược điểm khi mã hóa dữ liệu trong bảng là:', o:['Khó lập chỉ số và tìm kiếm, tăng tải máy chủ','Không bảo vệ được dữ liệu','Không hỗ trợ trên mọi DBMS mới','Làm mất dữ liệu'], a:0},
    {q:'TDE (Transparent Data Encryption) có ưu điểm chính là:', o:['Hoàn toàn trong suốt với người dùng','Không làm tăng tải máy chủ','Chống được người đã truy cập vào CSDL','Không cần khóa'], a:0},
    {q:'Nhược điểm của TDE là:', o:['Nếu kẻ tấn công truy cập được CSDL vẫn có thể trích xuất dữ liệu','Phải sửa toàn bộ ứng dụng','Chỉ chạy trên MySQL','Không mã hóa file dữ liệu'], a:0},
    {q:'Hai chế độ làm việc của IPSec là:', o:['Transport và Tunnel','AH và ESP','Client và Server','Online và Offline'], a:0},
    {q:'Mã hóa đường truyền giữa máy khách và máy chủ CSDL chỉ nên áp dụng khi:', o:['Máy khách và máy chủ CSDL không cùng mạng LAN','Luôn luôn bắt buộc','Máy chủ có ít người dùng','CSDL không có dữ liệu nhạy cảm'], a:0},
    {q:'Vì sao cần mã hóa chuỗi kết nối CSDL?', o:['Thường lưu dạng text chứa thông tin máy chủ, user, mật khẩu','Để tăng tốc kết nối','Vì DBMS yêu cầu','Để nén dữ liệu'], a:0},
    {q:'Nhược điểm của tường lửa CSDL là:', o:['Làm giảm hiệu năng do phân tích cú pháp câu lệnh và chạy tập luật','Không chặn được câu lệnh độc hại','Không giám sát được câu lệnh','Không cần cấu hình luật'], a:0},
    {q:'Ưu điểm chính của OTP là:', o:['Tránh được tấn công replay','Dễ nhớ','Không cần thiết bị','Không bao giờ hết hạn'], a:0}
  ]
});

LESSONS.push({
  id: 'web17', subject: 'web', chapter: 'w6',
  title: 'Mô hình bảo mật MS SQL Server, Oracle và MySQL',
  summary: 'Thành phần MS SQL (CSDL hệ thống, file, mô hình phục hồi, engine), kiến trúc Oracle (instance, SGA/PGA, tiến trình ngầm, VPD, Database Vault…), kiến trúc và mô hình an ninh MySQL.',
  source: 'Slide WebDBSecurity Chương 6, mục 6.5',
  html: `
<h2>1. MS SQL Server</h2>
<ul>
<li>Thành phần: Databases, file và file group, transaction logs, backup &amp; recovery, Microsoft Cluster Server, protocols, disaster recovery.</li>
<li><b>CSDL hệ thống</b>: <b>Master</b> (dữ liệu hệ thống, gồm tài khoản truy nhập), <b>MSDB</b> (siêu dữ liệu quản lý, ví dụ lịch job), <b>Model</b> (mẫu để tạo CSDL khác), <b>TempDB</b> (đối tượng trung gian).</li>
<li>File: dữ liệu <b>*.mdf, *.ndf</b>; log giao dịch <b>*.ldf</b>; file sao lưu.</li>
<li><b>Mô hình phục hồi</b>: <b>Simple</b> (không cần sao lưu log, chỉ khôi phục đến bản sao lưu gần nhất); <b>Full</b> (cần sao lưu log, khôi phục đầy đủ, theo thời điểm); <b>Bulk-logged</b> (như Full nhưng thao tác theo lô log tối thiểu, không khôi phục theo thời điểm khi có thao tác đó).</li>
<li>Kiến trúc: <b>Relational Engine</b> (bộ xử lý truy vấn), <b>Storage Engine</b> (lưu, đọc dữ liệu), <b>SQL OS</b> (bộ nhớ, buffer pool, log buffer, phát hiện deadlock, CLR).</li>
</ul>

<h2>2. Oracle</h2>
<ul>
<li><b>Oracle Server</b> = <b>Oracle Instance</b> (phương tiện truy nhập, mở <b>một và chỉ một</b> CSDL; gồm cấu trúc bộ nhớ và tiến trình ngầm) + <b>Oracle Database</b> (3 loại file: <b>dữ liệu, điều khiển, redo log</b>).</li>
<li>Bộ nhớ: <b>SGA</b> (System Global Area: Shared Pool, Database Buffer Cache, Redo Log Buffer) và <b>PGA</b> (Program Global Area).</li>
<li>Tiến trình: người dùng, máy chủ, tiến trình ngầm: <b>DBWn, LGWR, SMON, PMON, CKPT, ARCn</b>.</li>
<li>Vấn đề bảo mật: quản lý tài khoản, xác thực, quyền và vai trò, an toàn ứng dụng, ngữ cảnh ứng dụng, <b>CSDL riêng ảo (VPD)</b>: kiểm soát truy cập <b>mức dòng và cột</b> bằng cách <b>tự động thêm mệnh đề WHERE</b>.</li>
<li>Giải pháp: <b>Advanced Security – TDE</b>; <b>Secure Backup</b> (mã hóa bản sao lưu ra băng từ/đám mây); <b>Data Masking</b> (che dữ liệu nhạy cảm trong môi trường phát triển); <b>Database Vault</b> (phân tách nhiệm vụ, hạn chế cả người dùng đặc quyền); Monitoring &amp; Auditing; Secure Change Tracking; Vulnerability Assessment.</li>
</ul>

<h2>3. MySQL</h2>
<ul>
<li>Kiến trúc: Connectors, Connection Pool, Query Engine (SQL Interface, Parser, Optimizer, Caches &amp; Buffers), <b>Pluggable Storage Engines</b>, Files and Logs, Management Services.</li>
<li>Mô hình an ninh: <b>Authentication</b> (Windows AD, Linux/LDAP, MySQL, custom); <b>Authorization</b> (đặc quyền, quyền, đối tượng, proxy users); <b>Encryption</b> (SSL/TLS, khóa công khai/riêng, chữ ký số); <b>Firewall &amp; Auditing</b> (MySQL Firewall chặn đe dọa, kiểm toán, giám sát tuân thủ).</li>
</ul>
`,
  quiz: [
    {q:'CSDL hệ thống nào của MS SQL chứa thông tin tài khoản truy nhập?', o:['Master','Model','TempDB','MSDB'], a:0},
    {q:'CSDL Model trong MS SQL dùng để:', o:['Làm mẫu để tạo các CSDL khác','Lưu đối tượng trung gian','Lưu siêu dữ liệu quản lý','Lưu tài khoản'], a:0},
    {q:'File log giao dịch của MS SQL có phần mở rộng:', o:['.ldf','.mdf','.ndf','.bak'], a:0},
    {q:'Mô hình phục hồi nào của MS SQL cho phép khôi phục theo thời điểm cụ thể và không mất dữ liệu?', o:['Full','Simple','Bulk-logged khi có thao tác log tối thiểu','Không mô hình nào'], a:0},
    {q:'Mô hình phục hồi Simple có đặc điểm:', o:['Không yêu cầu sao lưu log, chỉ khôi phục từ bản sao lưu gần nhất','Yêu cầu sao lưu log','Khôi phục theo thời điểm','Log đầy đủ mọi thao tác'], a:0},
    {q:'Oracle Server gồm hai thành phần:', o:['Oracle Instance và Oracle Database','SGA và PGA','DBWn và LGWR','Client và Listener'], a:0},
    {q:'Một Oracle Instance thường mở:', o:['Một và chỉ một CSDL','Nhiều CSDL cùng lúc','Không CSDL nào','Hai CSDL'], a:0},
    {q:'Ba loại file của CSDL Oracle là:', o:['File dữ liệu, file điều khiển, file redo log','.mdf, .ndf, .ldf','File cấu hình, file log, file backup','File bảng, file view, file index'], a:0},
    {q:'Tiến trình ngầm của Oracle chịu trách nhiệm ghi log redo là:', o:['LGWR','DBWn','PMON','SMON'], a:0},
    {q:'CSDL riêng ảo (VPD) của Oracle hoạt động bằng cách:', o:['Tự động thêm mệnh đề WHERE theo chính sách để kiểm soát mức dòng/cột','Mã hóa toàn bộ CSDL','Sao lưu ra đám mây','Che dữ liệu trong môi trường phát triển'], a:0},
    {q:'Oracle Data Masking dùng để:', o:['Che dữ liệu nhạy cảm trong môi trường phát triển','Mã hóa bản sao lưu','Phân tách nhiệm vụ người dùng đặc quyền','Giám sát thay đổi'], a:0},
    {q:'Oracle Database Vault dùng để:', o:['Phân tách nhiệm vụ và hạn chế quyền của người dùng đặc quyền','Nén dữ liệu','Tăng tốc truy vấn','Sao lưu tự động'], a:0},
    {q:'Thành phần đặc trưng trong kiến trúc MySQL cho phép thay đổi cách lưu trữ là:', o:['Pluggable Storage Engines','SGA','Relational Engine','Database Vault'], a:0}
  ]
});

LESSONS.push({
  id: 'web18', subject: 'web', chapter: 'w7',
  title: 'Sao lưu và khôi phục dự phòng CSDL',
  summary: 'Khái niệm, vai trò, 3 loại sự cố; các dạng sao lưu (full, differential, log, file), mô hình khôi phục, lệnh BACKUP/RESTORE; kiểu khôi phục; an toàn dữ liệu sao lưu và offsite backup.',
  source: 'Slide WebDBSecurity Chương 7, mục 7.1',
  html: `
<h2>1. Giới thiệu</h2>
<ul>
<li><b>Sao lưu (backup)</b>: tạo bản sao một phần hoặc toàn bộ CSDL, lưu cùng hoặc khác phương tiện; định kỳ hoặc không định kỳ theo chính sách.</li>
<li><b>Khôi phục dự phòng (recovery)</b>: khôi phục CSDL sau sự cố dùng một phần hoặc toàn bộ bản sao.</li>
<li>Vai trò: khâu <b>chủ động</b> đối phó sự cố, đảm bảo <b>tính sẵn dùng và toàn vẹn</b>.</li>
<li>Chu kỳ sao lưu phụ thuộc: yêu cầu an toàn, khả năng lưu trữ, tải hệ thống; kết hợp <b>on-site và off-site</b>.</li>
</ul>
<p><b>3 loại sự cố</b>: sự cố hệ quản trị CSDL (<b>Instance failures</b> – lỗi DBMS, HĐH); sự cố ứng dụng/giao dịch (<b>Application/Transaction failures</b>); sự cố phương tiện lưu trữ (<b>Media failures</b> – đĩa, RAID, băng từ).</p>

<h2>2. Sao lưu CSDL (SQL Server)</h2>
<ul>
<li>Dạng sao lưu: <b>CSDL</b>, <b>log giao dịch</b>, <b>file</b>.</li>
<li><b>Full backup</b>: toàn bộ dữ liệu; dùng cho lần đầu; tốn thời gian và dung lượng.</li>
<li><b>Incremental/Differential</b>: chỉ phần thay đổi từ lần sao lưu gần nhất; nhanh, ít dung lượng; nhưng <b>khôi phục có thể lâu hơn</b>.</li>
<li>Sao lưu <b>log giao dịch</b>: cần thiết để <b>khôi phục theo thời điểm</b> và khống chế kích thước log.</li>
<li>Sao lưu <b>file</b>: Full, Partial, Differential cho từng file/nhóm file.</li>
<li>Mô hình khôi phục: <b>Simple</b> (không sao lưu log, không khôi phục theo thời điểm/trang), <b>Full</b> (log đầy đủ, khôi phục mọi kiểu), <b>Bulk_log</b> (như Full, thao tác theo mẻ log tối thiểu). Thực tế Simple và Full được dùng nhiều nhất.</li>
<li>Lệnh: <code>BACKUP DATABASE test_db TO DISK = 'D:/backups/test_db.bak'</code> (thêm <code>WITH DIFFERENTIAL</code> cho sao lưu thay đổi). Có thể tạo nhiệm vụ tự động bằng <b>Maintenance Plan</b>.</li>
</ul>

<h2>3. Khôi phục dự phòng</h2>
<ul>
<li>Là nhiệm vụ khó, đòi hỏi kiến thức và kinh nghiệm. Dùng bản sao lưu CSDL, file sao lưu, log giao dịch.</li>
<li>Kiểu khôi phục: <b>toàn bộ</b> (Full recovery); <b>một phần</b> (Partial – đến một thời điểm); <b>theo giao dịch</b> (Transactional – cần công cụ bên thứ ba).</li>
<li><b>Kiểm tra sau khôi phục</b> để đảm bảo dữ liệu đầy đủ, chính xác.</li>
<li>Lệnh: <code>RESTORE DATABASE ... FROM &lt;backup_device&gt; WITH RECOVERY | NORECOVERY ...</code></li>
</ul>

<h2>4. An toàn dữ liệu sao lưu</h2>
<ul>
<li>Ghi đè/dọn dẹp file sao lưu cũ, hạn chế "rác".</li>
<li><b>Đặt mật khẩu</b> cho phương tiện lưu trữ và file sao lưu (tránh khôi phục ngẫu nhiên).</li>
<li><b>Mã hóa file sao lưu</b>: LiteSpeed for SQL Server, Red Gate SQL HyperBac, giải pháp bên thứ ba, <b>TDE</b>.</li>
<li>Kết hợp <b>nén và mã hóa</b> để giảm kích thước.</li>
<li><b>Offsite backup</b>: sao lưu sang hệ thống/địa điểm khác (kể cả đám mây) phòng sự cố tòa nhà/khu vực; cần mã hóa file, mã hóa đường truyền, dùng nhân viên tin cậy khi vận chuyển.</li>
</ul>
`,
  quiz: [
    {q:'Vai trò của sao lưu và khôi phục dự phòng là đảm bảo chủ yếu tính:', o:['Sẵn dùng và toàn vẹn','Bí mật và xác thực','Chống chối bỏ','Ẩn danh'], a:0},
    {q:'Hỏng đĩa cứng hoặc RAID thuộc loại sự cố nào?', o:['Media failures','Instance failures','Transaction failures','Network failures'], a:0},
    {q:'Lỗi bên trong hệ quản trị CSDL hoặc HĐH thuộc loại sự cố:', o:['Instance failures','Media failures','Application failures','Human failures'], a:0},
    {q:'Nhược điểm của Full backup là:', o:['Tốn nhiều thời gian và dung lượng đĩa','Không khôi phục được','Chỉ sao lưu phần thay đổi','Không dùng cho lần đầu'], a:0},
    {q:'Nhược điểm của sao lưu phần thay đổi (differential/incremental) là:', o:['Thời gian khôi phục có thể dài hơn','Tốn nhiều dung lượng hơn full','Sao lưu chậm hơn full','Không thể tự động hóa'], a:0},
    {q:'Sao lưu log giao dịch là cần thiết để:', o:['Hỗ trợ khôi phục theo thời điểm và khống chế kích thước log','Tăng tốc truy vấn','Mã hóa CSDL','Xóa dữ liệu cũ'], a:0},
    {q:'Mô hình khôi phục nào không hỗ trợ sao lưu log?', o:['Simple','Full','Bulk_log','Cả Full và Bulk_log'], a:0},
    {q:'Lệnh sao lưu CSDL trong MS SQL là:', o:['BACKUP DATABASE','SAVE DATABASE','COPY DATABASE','EXPORT DATABASE'], a:0},
    {q:'Kiểu khôi phục đòi hỏi công cụ bổ sung của bên thứ ba là:', o:['Khôi phục theo giao dịch (Transactional recovery)','Khôi phục toàn bộ','Khôi phục một phần','Khôi phục từ full backup'], a:0},
    {q:'Mục đích của offsite backup là:', o:['Bảo vệ dữ liệu khi có sự cố với tòa nhà hoặc khu vực','Tăng tốc độ sao lưu','Giảm chi phí lưu trữ','Không cần mã hóa'], a:0},
    {q:'Công cụ nào được nêu để mã hóa file sao lưu?', o:['LiteSpeed for SQL Server','Zabbix','SQLDict','Firesheep'], a:0},
    {q:'Sau khi khôi phục CSDL, cần:', o:['Kiểm tra dữ liệu để đảm bảo khôi phục đầy đủ, chính xác','Xóa ngay bản sao lưu','Tắt ghi log','Đổi tên CSDL'], a:0}
  ]
});

LESSONS.push({
  id: 'web19', subject: 'web', chapter: 'w7',
  title: 'Kiểm toán và giám sát hoạt động CSDL',
  summary: 'Khái niệm kiểm toán CSDL, 7 dạng kiểm toán, xử lý dữ liệu kiểm toán, hệ thống kiểm toán độc lập, lưu trữ và bảo mật dữ liệu kiểm toán, công cụ.',
  source: 'Slide WebDBSecurity Chương 7, mục 7.2',
  html: `
<h2>1. Giới thiệu</h2>
<ul>
<li>Kiểm toán CSDL trả lời: <b>Who did what to which data, when and how?</b> (Ai làm gì trên dữ liệu nào, khi nào, bằng cách nào?)</li>
<li>Là việc <b>giám sát hành vi của người dùng</b> trên CSDL; giúp truy tìm nguyên nhân sự cố; giám sát thường xuyên và xem xét định kỳ.</li>
<li><b>Kiểm toán CSDL = Giám sát CSDL + Xem xét việc tuân thủ chính sách quản trị và bảo mật</b>. Giám sát là khâu bắt buộc để thu thập dữ liệu cho kiểm toán.</li>
<li>Giám sát tập trung có thể dùng <b>Zabbix</b>.</li>
</ul>

<h2>2. Các dạng kiểm toán CSDL</h2>
<ol>
<li><b>Đăng nhập/đăng xuất</b>: thu username, IP client, tên ứng dụng, thời gian, trạng thái (thành công/thất bại); ghi bằng trigger; tạm khóa tài khoản khi sai nhiều lần.</li>
<li><b>Nguồn sử dụng CSDL</b>: IP, tên ứng dụng, nút mạng kết nối và thực hiện lệnh SQL.</li>
<li><b>Hoạt động DDL</b>: thay đổi lược đồ, cấu trúc bảng; dùng tính năng của CSDL, hệ thống độc lập, hoặc <b>so sánh snapshot lược đồ</b>.</li>
<li><b>Lỗi CSDL</b>: phát hiện lỗ hổng/nỗ lực tấn công (ví dụ tin tặc chèn ký tự đặc biệt gây lỗi để dò SQL injection).</li>
<li><b>Thay đổi mã nguồn thủ tục, hàm, trigger</b>: ai sửa, nội dung, thời gian; dùng công cụ quản lý mã nguồn.</li>
<li><b>Thay đổi đặc quyền và thông tin truy nhập</b>: thêm/xóa user, login, role; đổi ánh xạ; đổi đặc quyền; đổi mật khẩu; thay đổi thuộc tính an ninh.</li>
<li><b>Thay đổi dữ liệu nhạy cảm</b>: lưu cả bản ghi <b>trước và sau</b> thay đổi; chỉ dùng khi thật cần vì dữ liệu lớn.</li>
</ol>

<h2>3. Một số vấn đề liên quan</h2>
<ul>
<li><b>Xử lý dữ liệu kiểm toán</b> để ra hành động: đăng nhập sai nhiều lần → cảnh báo + tạm khóa; truy nhập dữ liệu nhạy cảm ngoài giờ → cảnh báo, tạm khóa.</li>
<li><b>Hệ thống kiểm toán độc lập</b> so với tính năng có sẵn của CSDL:
<ul><li>Tính năng của CSDL: đơn giản, rẻ; nhưng hạn chế, độ an toàn không cao.</li>
<li>Hệ thống độc lập: thiết kế theo <b>defense-in-depth</b>, an toàn cao, thu thập/xử lý phong phú, <b>ít ảnh hưởng hiệu năng</b> CSDL.</li></ul></li>
<li>3 kiến trúc hệ thống kiểm toán độc lập: kiểm tra <b>cấu trúc dữ liệu nội bộ</b> của CSDL; kiểm tra <b>mọi giao tiếp</b> với CSDL; kiểm tra các <b>yếu tố được tạo ra</b> bởi CSDL khi hoạt động.</li>
<li><b>Lưu trữ</b>: dữ liệu kiểm toán rất lớn; lưu tại máy chủ CSDL hoặc hệ thống chuyên dụng (RAID, NAS, SAN); định kỳ chuyển sang thiết bị khác.</li>
<li><b>Bảo mật dữ liệu kiểm toán</b> tại 4 vị trí: kho chứa, file trên máy chủ kiểm toán, file khi vận chuyển, file tại nơi lưu trữ lâu dài.</li>
<li><b>Kiểm toán hệ thống kiểm toán</b>: giám sát cả việc sử dụng dữ liệu kiểm toán.</li>
</ul>

<h2>4. Giám sát hoạt động CSDL (DAM – bài giảng 2021)</h2>
<p><b>DAM (Database Activity Monitoring)</b>: công cụ nhận dạng, thông báo hành vi gian lận, bất hợp pháp đến CSDL mà <b>ảnh hưởng tối thiểu</b> đến hệ thống.</p>
<p><b>Tính năng tối thiểu</b>: giám sát, kiểm toán độc lập mọi hoạt động (cả của quản trị viên); lưu dữ liệu an toàn ra <b>máy chủ bên ngoài</b>; tổng hợp, tương quan hoạt động từ nhiều DBMS; đảm bảo tài khoản dịch vụ chỉ truy cập 1 CSDL từ 1 IP xác định với nhóm nhỏ truy vấn được phép; phân chia nhiệm vụ bằng giám sát DBA; cảnh báo vi phạm theo luật hoặc kinh nghiệm.</p>
<table>
<tr><th>5 điều nên</th><th>5 điều không nên</th></tr>
<tr><td>1. Dùng giải pháp <b>dựa trên agent</b>, CPU và đĩa tiêu thụ <b>1–3%</b></td><td>1. Không cài đặt đối tượng, script, tài khoản nào vào CSDL được giám sát</td></tr>
<tr><td>2. Giám sát liên tục, thời gian thực lưu lượng SQL cục bộ</td><td>2. Không thay đổi file cấu hình, tham số, bản thân CSDL</td></tr>
<tr><td>3. Chặn phiên bằng thông báo TCP (như máy khách mất kết nối)</td><td>3. Không yêu cầu khởi động lại máy chủ</td></tr>
<tr><td>4. Tiêu thụ băng thông mạng tối thiểu</td><td>4. Không yêu cầu tài khoản người dùng CSDL mới hoặc có sẵn</td></tr>
<tr><td>5. Giao diện đồ họa đơn nhất để xử lý sự cố</td><td>5. Không ghi vào hệ thống file, trừ khi mất kết nối</td></tr>
</table>

<h2>5. Công cụ kiểm toán CSDL</h2>
<p><b>ApexSQL Audit</b>, <b>Enforcive</b>, <b>DB Audit</b>, <b>PowerBroker Auditor</b>, <b>Zabbix</b>.</p>
`,
  quiz: [
    {q:'Kiểm toán CSDL giúp trả lời câu hỏi:', o:['Ai đã làm gì trên dữ liệu nào, khi nào và bằng cách nào','CSDL có bao nhiêu bảng','Máy chủ có bao nhiêu RAM','Ai là người thiết kế CSDL'], a:0},
    {q:'Theo bài giảng, kiểm toán CSDL bằng:', o:['Giám sát CSDL + xem xét việc tuân thủ chính sách quản trị và bảo mật','Sao lưu + khôi phục','Mã hóa + băm','Xác thực + trao quyền'], a:0},
    {q:'Khâu bắt buộc để thu thập dữ liệu cho kiểm toán CSDL là:', o:['Giám sát','Sao lưu','Mã hóa','Nén dữ liệu'], a:0},
    {q:'Thông tin nào KHÔNG thuộc nhóm cần thu thập khi kiểm toán đăng nhập/đăng xuất?', o:['Nội dung các bảng dữ liệu','Username','Địa chỉ IP client','Trạng thái thành công/thất bại'], a:0},
    {q:'Kiểm toán hoạt động DDL là kiểm toán:', o:['Việc thay đổi lược đồ hoặc cấu trúc bảng','Việc đọc dữ liệu','Việc đăng nhập','Việc sao lưu'], a:0},
    {q:'Một cách kiểm toán DDL không cần tính năng CSDL là:', o:['So sánh các snapshot của lược đồ CSDL','Đếm số bản ghi','Đo CPU','Xem cookie'], a:0},
    {q:'Kiểm toán lỗi CSDL có thể giúp phát hiện:', o:['Nỗ lực dò lỗ hổng chèn mã SQL qua các lệnh gây lỗi','Hỏng ổ cứng','Mất điện','Lỗi giao diện web'], a:0},
    {q:'Khi kiểm toán thay đổi dữ liệu nhạy cảm, cần lưu:', o:['Bản ghi trước và sau thay đổi','Chỉ thời gian thay đổi','Chỉ tên bảng','Không cần lưu gì'], a:0},
    {q:'Ưu điểm của hệ thống giám sát – kiểm toán độc lập so với tính năng có sẵn của CSDL là:', o:['An toàn cao, xử lý phong phú, ít ảnh hưởng hiệu năng CSDL','Rẻ và đơn giản hơn','Không cần cấu hình','Không cần lưu trữ'], a:0},
    {q:'Tính năng giám sát – kiểm toán có sẵn trong CSDL có nhược điểm:', o:['Tính năng hạn chế, độ an toàn không cao','Đắt tiền','Phức tạp','Không thể bật'], a:0},
    {q:'Truy nhập dữ liệu nhạy cảm ngoài giờ vận hành thông thường nên dẫn đến:', o:['Cảnh báo và tạm khóa truy nhập','Bỏ qua','Tự động cấp thêm quyền','Xóa dữ liệu'], a:0},
    {q:'Dữ liệu kiểm toán cần được bảo mật tại bao nhiêu vị trí theo bài giảng?', o:['4','2','3','5'], a:0},
    {q:'Theo khuyến nghị giám sát CSDL, giải pháp agent nên tiêu thụ CPU và đĩa khoảng:', o:['1–3%','10–20%','30–50%','Trên 50%'], a:0},
    {q:'Điều nào thuộc nhóm KHÔNG nên trong giải pháp giám sát hoạt động CSDL?', o:['Cài thêm script và tài khoản vào CSDL được giám sát','Dùng giải pháp dựa trên agent','Giám sát thời gian thực','Dùng giao diện đồ họa đơn nhất'], a:0},
    {q:'Công cụ nào là công cụ kiểm toán/giám sát CSDL?', o:['ApexSQL Audit','SQLmap','NoScript','KeePass'], a:0}
  ]
});
