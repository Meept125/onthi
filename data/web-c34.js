/* MÔN AN TOÀN ỨNG DỤNG WEB VÀ CSDL - CHƯƠNG 3, 4 */
window.LESSONS = window.LESSONS || [];

LESSONS.push({
  id: 'web8', subject: 'web', chapter: 'w3',
  title: 'Kiểm soát truy cập, xác thực và quản lý phiên',
  summary: 'Ba khâu kiểm soát truy cập, nhân tố xác thực, HTTP Basic/Digest, SSO, chính sách mật khẩu; điểm yếu sinh và dùng token phiên và cách bảo vệ.',
  source: 'Slide WebDBSecurity Chương 3, mục 3.1 – 3.2',
  html: `
<h2>1. Kiểm soát truy cập</h2>
<ul>
<li>Gồm 3 khâu: <b>Xác thực (Authentication)</b> – xác minh bạn là ai; <b>Trao quyền (Authorization)</b> – bạn được làm gì; <b>Quản trị (Administration)</b> – quản lý tài khoản và quyền.</li>
<li>Nhân tố xác thực: <b>cái bạn biết</b> (mật khẩu, PIN), <b>cái bạn có</b> (thẻ, token), <b>bạn là ai</b> (sinh trắc). Càng nhiều nhân tố càng an toàn.</li>
</ul>

<h2>2. Các cơ chế xác thực web</h2>
<table>
<tr><th>Cơ chế</th><th>Đặc điểm</th></tr>
<tr><td><b>HTTP Basic</b></td><td>Máy chủ trả <b>401</b>; trình duyệt gửi <i>username:password</i> mã hóa <b>base64</b> (thực chất là dạng rõ, dễ giải) → chỉ an toàn khi đi kèm SSL/TLS.</td></tr>
<tr><td><b>HTTP Digest</b></td><td>Gửi giá trị <b>băm MD5</b> của mật khẩu kèm nonce, không gửi mật khẩu rõ → an toàn hơn Basic.</td></tr>
<tr><td><b>Xác thực bằng form</b></td><td>Phổ biến nhất; cần HTTPS, lưu mật khẩu dạng băm.</td></tr>
<tr><td><b>SSO (Single Sign-On)</b></td><td>Đăng nhập một lần dùng cho nhiều ứng dụng, ví dụ tài khoản Google, Microsoft.</td></tr>
</table>
<p><b>Chính sách mật khẩu</b>: độ dài tối thiểu, đủ loại ký tự, không trùng tên đăng nhập, đổi định kỳ, không dùng lại, khóa khi sai nhiều lần.</p>
<p><b>Các cơ chế bảo vệ xác thực</b>: truyền thông tin đăng nhập qua HTTPS (POST), lưu mật khẩu băm có salt, thông báo lỗi chung chung ("sai tên hoặc mật khẩu"), chống vét cạn (CAPTCHA, khóa tạm), khôi phục mật khẩu an toàn, ghi log.</p>

<h2>3. Quản lý phiên</h2>
<h3>Điểm yếu</h3>
<ul>
<li><b>Sinh token yếu</b>: token có ý nghĩa (chứa username, thời gian), dễ đoán, có quy luật, ngẫu nhiên yếu.</li>
<li><b>Xử lý token yếu</b>: truyền token không mã hóa, <b>đưa token lên URL</b> (lộ qua log, Referer), không hủy phiên khi đăng xuất, không có timeout, phạm vi cookie (<b>domain/path</b>) quá rộng.</li>
</ul>
<h3>Biện pháp</h3>
<ul>
<li>Sinh token <b>mạnh, ngẫu nhiên, đủ dài</b>.</li>
<li>Dùng <b>HTTPS trong suốt phiên</b>; cookie Secure, HttpOnly.</li>
<li><b>Không truyền token qua URL</b>.</li>
<li>Có chức năng <b>đăng xuất</b> hủy phiên ở máy chủ; <b>timeout</b> phiên không hoạt động.</li>
<li>Hạn chế <b>đăng nhập đồng thời</b> (một phiên/người dùng); dùng <b>token theo từng trang</b> cho thao tác quan trọng.</li>
<li><b>Giám sát</b> các token không hợp lệ; <b>chủ động kết thúc phiên</b> khi phát hiện bất thường.</li>
</ul>
`,
  quiz: [
    {q:'Ba khâu của kiểm soát truy cập là:', o:['Xác thực, trao quyền, quản trị','Mã hóa, băm, ký số','Nhận dạng, ghi log, sao lưu','Lọc, chặn, cảnh báo'], a:0},
    {q:'Trao quyền (Authorization) trả lời câu hỏi:', o:['Người dùng được phép làm gì','Người dùng là ai','Người dùng đăng nhập lúc nào','Người dùng dùng thiết bị gì'], a:0},
    {q:'Trong HTTP Basic Authentication, thông tin đăng nhập được gửi dưới dạng:', o:['Mã hóa base64, dễ dàng giải mã','Băm MD5 kèm nonce','Mã hóa AES','Chữ ký số'], a:0},
    {q:'Máy chủ yêu cầu xác thực HTTP Basic bằng mã trạng thái:', o:['401','403','404','302'], a:0},
    {q:'HTTP Digest an toàn hơn Basic vì:', o:['Gửi giá trị băm (MD5) thay vì mật khẩu rõ','Dùng mã hóa khóa công khai','Không cần mật khẩu','Luôn chạy trên HTTPS'], a:0},
    {q:'SSO (Single Sign-On) là:', o:['Đăng nhập một lần để dùng nhiều ứng dụng','Xác thực bằng một nhân tố','Một loại tường lửa','Mã hóa phiên bằng một khóa'], a:0},
    {q:'Điểm yếu trong sinh token phiên là:', o:['Token có quy luật, chứa thông tin dễ đoán','Token quá dài','Token được sinh ngẫu nhiên mạnh','Token chỉ dùng một lần'], a:0},
    {q:'Vì sao không nên đặt session token trên URL?', o:['Token có thể lộ qua log, lịch sử, header Referer','URL không chứa được chữ số','Trình duyệt sẽ xóa URL','URL luôn được mã hóa'], a:0},
    {q:'Phạm vi cookie quá rộng liên quan đến thuộc tính:', o:['domain và path','HttpOnly','Expires','Secure'], a:0},
    {q:'Biện pháp nào KHÔNG đúng trong quản lý phiên an toàn?', o:['Giữ phiên vô thời hạn để tiện người dùng','Hủy phiên khi đăng xuất','Đặt timeout cho phiên','Dùng HTTPS suốt phiên'], a:0},
    {q:'Thông báo lỗi đăng nhập an toàn nên là:', o:['"Tên đăng nhập hoặc mật khẩu không đúng"','"Mật khẩu sai cho tài khoản admin"','"Tài khoản không tồn tại"','Hiển thị câu SQL bị lỗi'], a:0}
  ]
});

LESSONS.push({
  id: 'web9', subject: 'web', chapter: 'w3',
  title: 'Bảo mật máy chủ web',
  summary: 'Lỗi cấu hình (tài khoản/nội dung ngầm định, liệt kê thư mục, phương thức nguy hiểm), lỗ hổng phần mềm máy chủ (tràn bộ đệm, duyệt đường dẫn, mã hóa và chuẩn hóa) và gia cố.',
  source: 'Slide WebDBSecurity Chương 3, mục 3.3',
  html: `
<h2>1. Lỗi cấu hình máy chủ web</h2>
<ul>
<li><b>Tài khoản ngầm định</b> với mật khẩu mặc định (admin/admin…) trên trang quản trị.</li>
<li><b>Nội dung ngầm định</b>: trang debug/test (<b>phpinfo</b>), script mẫu (<b>IIS samples</b>), trang quản trị <b>Tomcat</b>, <b>Oracle PL/SQL gateway</b>… lộ thông tin hoặc bị lạm dụng.</li>
<li><b>Liệt kê thư mục (directory listing)</b>: thư mục không có trang mặc định thì máy chủ hiện danh sách file.</li>
<li><b>Phương thức HTTP nguy hiểm</b>: <b>PUT</b> (tải file lên), <b>DELETE</b>, <b>COPY, MOVE, SEARCH</b> (WebDAV).</li>
</ul>
<p>Cấu hình an toàn: đổi/xóa tài khoản ngầm định, xóa nội dung mẫu, tắt liệt kê thư mục, tắt các phương thức không cần thiết, giới hạn truy nhập trang quản trị.</p>

<h2>2. Lỗ hổng trong phần mềm máy chủ web</h2>
<h3>Tràn bộ đệm (Buffer Overflow)</h3>
<ul>
<li>Mức nghiêm trọng <b>rất cao</b>: cho phép chèn và thực hiện mã độc từ xa, chiếm quyền điều khiển.</li>
<li>Ví dụ: Microsoft IIS ISAPI Extensions (sâu <b>Nimda, Code Red</b> năm 2001), Apache Chunked Encoding, Microsoft IIS <b>WebDav</b> (2003), iPlanet Search.</li>
</ul>
<h3>Duyệt đường dẫn (Path Traversal)</h3>
<ul>
<li>Dùng chuỗi <code>../../</code> hoặc <code>..\\..\\</code> trong tham số tên file để đọc file ngoài thư mục web. Ví dụ: <code>GetImage.aspx?file=..\\..\\windows\\repair\\sam</code> đọc file <b>SAM</b> lưu tài khoản người dùng Windows.</li>
<li>File nhạy cảm: <code>windows/system32/config/sam</code>, <code>/etc/passwd</code>, <code>/etc/shadow</code>.</li>
<li>Phòng chống: hạn chế đọc/ghi file dựa trên tham số người dùng; lọc chuỗi duyệt; giới hạn trong thư mục chỉ định; dùng bộ lọc chuẩn.</li>
</ul>
<h3>Lỗi mã hóa và chuẩn hóa (encoding/canonicalization)</h3>
<ul>
<li><b>Allaire JRun</b>: <code>%3f</code> (mã hóa của <b>?</b>) khiến URL bị coi là file .jsp → <b>liệt kê thư mục</b>.</li>
<li><b>IIS</b>: dùng <b>mã unicode sai</b> <code>..%c0%af</code> để biểu diễn chuỗi duyệt đường dẫn, <b>vượt qua bộ lọc</b>.</li>
</ul>

<h2>3. Đảm bảo an ninh phần mềm máy chủ</h2>
<ul>
<li>Chọn phần mềm của hãng uy tín, được kiểm định, có hỗ trợ tốt.</li>
<li>Cập nhật thường xuyên các <b>bản vá (patches)</b>.</li>
<li><b>Gia cố (hardening)</b>: tắt/gỡ tính năng không dùng; đổi tên tài nguyên ngầm định; chạy ứng dụng với <b>quyền hạn chế</b>.</li>
<li>Theo dõi tin lỗ hổng: <b>Bugtraq, Full Disclosure</b>.</li>
<li>Phòng vệ có chiều sâu: tường lửa, hệ thống file, CSDL, cấu hình ứng dụng, SSL/TLS.</li>
</ul>
`,
  quiz: [
    {q:'Trang phpinfo để lại trên máy chủ thật là ví dụ của:', o:['Nội dung ngầm định gây lộ thông tin','Tràn bộ đệm','SQL injection','CSRF'], a:0},
    {q:'Liệt kê thư mục (directory listing) xảy ra khi:', o:['Thư mục không có trang mặc định và máy chủ cho phép hiển thị danh sách file','Máy chủ dùng HTTPS','Người dùng đăng nhập sai','CSDL bị khóa'], a:0},
    {q:'Phương thức HTTP nguy hiểm cho phép tải file lên máy chủ là:', o:['PUT','GET','HEAD','OPTIONS'], a:0},
    {q:'Nhóm phương thức COPY, MOVE, SEARCH liên quan đến:', o:['WebDAV','FTP','SMTP','DNS'], a:0},
    {q:'Sâu Nimda và Code Red khai thác lỗi gì?', o:['Tràn bộ đệm trong IIS ISAPI extensions','SQL injection','XSS trên MySpace','Duyệt đường dẫn Apache'], a:0},
    {q:'Chuỗi ../../ trong tham số tên file là dấu hiệu của tấn công:', o:['Duyệt đường dẫn (path traversal)','XSS','CSRF','Brute force'], a:0},
    {q:'Trong ví dụ duyệt đường dẫn, tin tặc cố đọc file SAM vì:', o:['File SAM lưu danh sách tài khoản người dùng Windows','File SAM chứa mã nguồn web','File SAM là file log','File SAM chứa cấu hình DNS'], a:0},
    {q:'Trên Linux, file nhạy cảm thường bị nhắm tới khi duyệt đường dẫn là:', o:['/etc/passwd và /etc/shadow','/var/www/index.html','/tmp/cache','/usr/bin/ls'], a:0},
    {q:'Trong lỗi của Allaire JRun, %3f là mã hóa của ký tự:', o:['?','/','.','%'], a:0},
    {q:'Chuỗi ..%c0%af được dùng để:', o:['Vượt bộ lọc duyệt đường dẫn của IIS bằng mã unicode sai','Chèn mã SQL','Đánh cắp cookie','Tạo token CSRF'], a:0},
    {q:'Biện pháp "gia cố" (hardening) máy chủ web gồm:', o:['Tắt/gỡ tính năng không dùng và chạy ứng dụng với quyền hạn chế','Chạy dịch vụ bằng quyền quản trị','Bật mọi phương thức HTTP','Giữ nguyên tài khoản mặc định'], a:0},
    {q:'Nguồn cập nhật thông tin lỗ hổng mới được nêu trong bài giảng là:', o:['Bugtraq và Full Disclosure','Facebook và Twitter','Google Maps','Wikipedia'], a:0}
  ]
});

LESSONS.push({
  id: 'web10', subject: 'web', chapter: 'w3',
  title: 'Bảo mật CSDL của ứng dụng web và hệ thống file',
  summary: 'Chèn mã SQL, phân quyền truy nhập CSDL theo vai trò, an toàn thủ tục; quyền truy nhập file, giữ bí mật mã nguồn (file backup, chú thích), che giấu thông tin, liệt kê thư mục, rà log.',
  source: 'Slide WebDBSecurity Chương 3, mục 3.4 – 3.5',
  html: `
<h2>1. Bảo mật CSDL (3.4)</h2>
<ul>
<li><b>Chèn mã SQL</b>: xem bài SQL injection. Phòng: kiểm tra đầu vào, bộ lọc/biểu thức chính quy, thủ tục, hạn chế SQL động.</li>
<li><b>Thiết lập quyền truy nhập</b>: dùng <b>một tài khoản cho mọi mục đích là giải pháp tồi</b>. Nên dùng <b>nhiều tài khoản theo vai trò</b>: chỉ đọc, cập nhật, quản trị dữ liệu, quản trị CSDL.</li>
<li><b>An toàn cho thủ tục (stored procedure)</b>:
<ul><li>Tăng hiệu năng (đã dịch sẵn và lưu trong CSDL).</li>
<li>Ngăn chèn mã do <b>tách dữ liệu khỏi mã</b>.</li>
<li>Chỉ cấp quyền <b>thực hiện thủ tục</b>, không cho truy nhập trực tiếp bảng.</li>
<li>Thủ tục chứa SQL động <b>vẫn có thể bị chèn mã</b> → hạn chế dùng.</li></ul></li>
<li>Tham chiếu các đối tượng không an toàn.</li>
</ul>

<h2>2. Bảo mật hệ thống file (3.5)</h2>
<h3>Thiết lập quyền truy nhập</h3>
<ul>
<li>Trang công cộng: cho mọi người. Trang nội bộ: xác thực username+password hoặc theo phiên.</li>
<li>Trang quản trị: thêm <b>giới hạn theo địa chỉ IP</b>. Trang chứa dữ liệu nhạy cảm của HĐH/máy chủ: hạn chế truy nhập.</li>
</ul>
<h3>Giữ bí mật mã nguồn</h3>
<ul>
<li>Mã diễn dịch: <b>PHP, ASP, Perl</b>. Mã biên dịch: <b>C++ (EXE/DLL), JSP/Java, ASP.NET</b>.</li>
<li><b>Rò rỉ qua file backup</b> (.bak, .backup, .1, .2): máy chủ không coi là script nên <b>trả thẳng mã nguồn</b> cho trình duyệt.</li>
<li>Rò rỉ qua <b>chú thích trong mã</b>.</li>
</ul>
<h3>Che giấu thông tin (obscurity)</h3>
<ul>
<li>Chỉ là biện pháp <b>bổ sung</b>, không dùng làm biện pháp duy nhất.</li>
<li>Ví dụ: cổng không chuẩn (8000, 8080) và URL khó đoán (admin4963) cho trang quản trị.</li>
</ul>
<h3>Liệt kê và duyệt thư mục</h3>
<ul>
<li>Dùng trang ngầm định, hoặc cấm liệt kê và hiện trang báo lỗi.</li>
<li>Chống duyệt thư mục bằng bộ lọc; hạn chế đọc/ghi file theo tên từ người dùng.</li>
<li><b>Định kỳ rà quét web logs</b> tìm lỗi <b>404, 403, 500</b>.</li>
</ul>
`,
  quiz: [
    {q:'Theo bài giảng, dùng một tài khoản CSDL cho mọi mục đích (website và quản trị) là:', o:['Giải pháp tồi','Giải pháp tốt nhất','Bắt buộc với MS SQL','Giúp tăng bảo mật'], a:0},
    {q:'Giải pháp phân quyền CSDL được khuyến nghị là:', o:['Dùng nhiều tài khoản theo vai trò (chỉ đọc, cập nhật, quản trị…)','Dùng tài khoản sa cho tất cả','Không cần tài khoản','Mỗi bảng một mật khẩu chung'], a:0},
    {q:'Thủ tục (stored procedure) giúp ngăn chèn mã SQL vì:', o:['Dữ liệu người dùng được tách khỏi mã lệnh','Thủ tục luôn được mã hóa','Thủ tục chạy trên trình duyệt','Thủ tục không nhận tham số'], a:0},
    {q:'Thủ tục chứa câu lệnh SQL động:', o:['Vẫn có thể bị tấn công chèn mã, nên hạn chế dùng','Hoàn toàn an toàn','Không thể chạy được','Nhanh hơn mọi loại thủ tục'], a:0},
    {q:'Với trang quản trị, ngoài xác thực nên bổ sung:', o:['Giới hạn máy/mạng được truy cập theo địa chỉ IP','Cho phép mọi người truy cập','Hiển thị trên trang chủ','Tắt mật khẩu'], a:0},
    {q:'Ngôn ngữ nào thuộc nhóm mã script diễn dịch?', o:['PHP','C++','ASP.NET (C#)','JSP/Java'], a:0},
    {q:'Vì sao file .bak trên máy chủ web gây nguy hiểm?', o:['Máy chủ không thực thi mà trả thẳng mã nguồn cho trình duyệt','File .bak chứa virus','File .bak làm chậm máy chủ','File .bak bị trình duyệt chặn'], a:0},
    {q:'Phương pháp che giấu thông tin (obscurity) nên được dùng:', o:['Như biện pháp bổ sung, kết hợp các biện pháp khác','Như biện pháp duy nhất','Thay cho xác thực','Thay cho mã hóa'], a:0},
    {q:'Ví dụ về che giấu thông tin là:', o:['Dùng cổng không chuẩn và URL khó đoán cho trang quản trị','Dùng HTTPS','Băm mật khẩu','Dùng CAPTCHA'], a:0},
    {q:'Khi rà web logs định kỳ, cần chú ý các mã lỗi nào?', o:['404, 403, 500','200, 201, 204','301, 302, 304','100, 101, 102'], a:0}
  ]
});

LESSONS.push({
  id: 'web11', subject: 'web', chapter: 'w3',
  title: 'Bảo mật trình duyệt web',
  summary: 'Kiến trúc trình duyệt (7 thành phần), các phương thức bị tấn công, mục đích, tính năng gây rủi ro (ActiveX, Java, plug-in, cookie, JS), biện pháp và tiêu chí đánh giá.',
  source: 'Slide WebDBSecurity Chương 3, mục 3.6',
  html: `
<h2>1. Kiến trúc trình duyệt</h2>
<table>
<tr><th>Thành phần</th><th>Nhiệm vụ</th></tr>
<tr><td>User Interface</td><td>Giao diện: menu, thanh địa chỉ, thanh công cụ, bookmark, tab</td></tr>
<tr><td>Browser Engine</td><td>Trung gian chuyển đầu vào từ UI đến Rendering Engine</td></tr>
<tr><td>Rendering Engine</td><td>Hiển thị nội dung: phân tích HTML, dùng style dựng cây trình diễn, sắp đặt</td></tr>
<tr><td>Networking</td><td>Thực hiện lời gọi mạng: gửi yêu cầu HTTP, nhận phản hồi</td></tr>
<tr><td>JavaScript Interpreter</td><td>Diễn dịch và thực hiện mã JS</td></tr>
<tr><td>UI Backend</td><td>Vẽ các đối tượng: cửa sổ, combo box, danh sách</td></tr>
<tr><td>Data Storage</td><td>CSDL cục bộ: cache, <b>cookies</b>, history</td></tr>
</table>

<h2>2. Các vấn đề bảo mật</h2>
<ul>
<li>Bị đe dọa khi: HĐH nền bị tấn công/nhiễm mã độc đọc sửa bộ nhớ trình duyệt; bản thân trình duyệt, các thành phần, <b>plug-in/add-on</b> bị tấn công; giao tiếp mạng bị chặn bắt.</li>
<li>Mục đích: hiện quảng cáo pop-up, đánh cắp thông tin cá nhân, tiếp thị, theo dõi hành vi, cài adware/virus/spyware/trojan, <b>clickjacking, likejacking</b>.</li>
<li>Tính năng tiềm ẩn rủi ro: <b>ActiveX</b> (IE trên Windows, nhiều lỗi), <b>Java Applet</b> (chạy trong sandbox, nguy hiểm nếu JVM có lỗi), <b>plug-in/extension</b> (thêm giao diện tấn công, có thể là mã độc), <b>Cookies</b> (bị đánh cắp qua XSS), <b>JavaScript</b> (tạo điều kiện XSS), <b>VBScript</b> (chỉ IE).</li>
</ul>

<h2>3. Biện pháp tăng cường</h2>
<ul>
<li>Cấu hình an ninh, riêng tư: <b>cấm cookie bên thứ ba</b>; cân nhắc cho phép/cấm ActiveX, Java, plug-in, JavaScript.</li>
<li>Luôn cập nhật trình duyệt, nên bật cập nhật tự động.</li>
<li>Đăng ký tiện ích cảnh báo (Google Alerts).</li>
<li>Cẩn trọng khi cài plug-in; cài phần mềm diệt virus chạy thời gian thực.</li>
<li>Plug-in an ninh: <b>HTTPS Everywhere</b> (luôn mở HTTPS nếu site hỗ trợ), <b>Web of Trust</b> (xanh: an toàn, vàng: cẩn thận, đỏ: không nên mở), <b>LongURL.org</b> (hiện URL đầy đủ sau link rút gọn).</li>
</ul>
<p><b>Tiêu chí đánh giá</b> độ bảo mật trình duyệt: tần suất cập nhật; số lỗ hổng phát hiện/khai thác; tính năng <b>sandbox</b>; khả năng chặn mã độc dùng kỹ thuật xã hội.</p>
`,
  quiz: [
    {q:'Thành phần nào của trình duyệt chịu trách nhiệm phân tích HTML và hiển thị nội dung?', o:['Rendering Engine','Browser Engine','Networking','UI Backend'], a:0},
    {q:'Thành phần làm trung gian chuyển đầu vào từ giao diện người dùng đến Rendering Engine là:', o:['Browser Engine','Data Storage','JavaScript Interpreter','Networking'], a:0},
    {q:'Cookies, cache, history được lưu ở thành phần nào?', o:['Data Storage','UI Backend','Rendering Engine','User Interface'], a:0},
    {q:'Thành phần vẽ các đối tượng như cửa sổ, combo box là:', o:['UI Backend','Browser Engine','Networking','Data Storage'], a:0},
    {q:'ActiveX được hỗ trợ bởi:', o:['Microsoft Internet Explorer trên Windows','Mozilla Firefox trên Linux','Safari trên macOS','Mọi trình duyệt'], a:0},
    {q:'Clickjacking và likejacking là:', o:['Công cụ/kỹ thuật lừa người dùng bấm vào nội dung ẩn','Giao thức mã hóa','Plug-in an ninh','Thuật toán băm'], a:0},
    {q:'Plug-in HTTPS Everywhere có tác dụng:', o:['Luôn mở trang ở chế độ HTTPS nếu website hỗ trợ','Chặn mọi cookie','Đánh giá độ tin cậy trang web','Hiển thị URL đầy đủ'], a:0},
    {q:'Trong Web of Trust, biểu tượng màu đỏ có nghĩa:', o:['Không nên mở trang','An toàn','Cần cẩn thận','Trang đang bảo trì'], a:0},
    {q:'LongURL.org dùng để:', o:['Hiển thị URL đầy đủ ẩn sau các link rút gọn','Rút gọn URL','Mã hóa URL','Chặn quảng cáo'], a:0},
    {q:'Thiết lập riêng tư được khuyến nghị cho cookie là:', o:['Cấm cookie của bên thứ ba','Cho phép mọi cookie','Lưu cookie vĩnh viễn','Chia sẻ cookie giữa các site'], a:0},
    {q:'Tiêu chí nào KHÔNG dùng để đánh giá độ bảo mật trình duyệt trong bài giảng?', o:['Giao diện đẹp','Tần suất cập nhật','Tính năng sandbox','Số lỗ hổng bị phát hiện/khai thác'], a:0}
  ]
});

LESSONS.push({
  id: 'web12', subject: 'web', chapter: 'w4',
  title: 'Bảo mật trong phát triển và triển khai ứng dụng web',
  summary: 'Bảo mật suốt vòng đời, hai hướng tiếp cận, mô hình MSDL/CLASP/SAMM/BSIMM, định hướng thiết kế an toàn, đánh giá mã nguồn và triển khai, 10 lời khuyên, 10 quy tắc quản trị bảo mật.',
  source: 'Slide WebDBSecurity Chương 4',
  html: `
<h2>1. Đặt vấn đề</h2>
<ul>
<li>Bảo mật cần thực hiện <b>suốt vòng đời</b>: phát triển & triển khai (phân tích, thiết kế, lập trình, kiểm thử, triển khai, bảo trì) và vận hành (giám sát, vá lỗi, nâng cấp).</li>
<li>Thực hiện bảo mật <b>càng sớm</b> trong vòng đời thì <b>hiệu quả càng cao, chi phí càng thấp</b>.</li>
<li>Hai hướng tiếp cận: <b>"Thâm nhập và vá" (penetrate and patch)</b> và <b>tiếp cận toàn diện</b>.</li>
<li>Mô hình phát triển an toàn: <b>MSDL</b> (Microsoft SDL), <b>CLASP</b>, <b>SAMM</b>, <b>BSIMM</b>.</li>
</ul>

<h3>Các mô hình phát triển an toàn (bài giảng 2021)</h3>
<ul>
<li><b>Microsoft SDL</b> (Security Development Lifecycle) gồm 7 pha: <b>Training</b> (huấn luyện) → <b>Requirements</b> (xác định yêu cầu: yêu cầu bảo mật/riêng tư, ngưỡng lỗi, đánh giá rủi ro) → <b>Design</b> (thiết kế, mô hình mối đe dọa) → <b>Implementation</b> (cài đặt) → <b>Verification</b> (kiểm tra) → <b>Release</b> (phát hành, kế hoạch phản ứng sự cố) → <b>Response</b> (phản ứng, thực thi kế hoạch sự cố).</li>
<li><b>OWASP CLASP</b>: gồm Views, Best Practices, <b>24 Activities</b>, Resources, Taxonomy. OWASP đã ngừng hỗ trợ CLASP, thay bằng SAMM.</li>
<li><b>OWASP SAMM</b> (Software Assurance Maturity Model, từ 2009, SAMM 2.0 năm 2017) gồm 4 nghiệp vụ chính: <b>Governance</b> (chiến lược &amp; đo kiểm, chính sách &amp; tuân thủ, giáo dục &amp; hướng dẫn); <b>Construction</b> (đánh giá mối đe dọa, yêu cầu bảo mật, kiến trúc bảo mật); <b>Verification</b> (đánh giá thiết kế, đánh giá mã, kiểm thử bảo mật); <b>Deployment</b> (quản lý lỗ hổng, gia cố môi trường, kích hoạt vận hành).</li>
</ul>

<h2>2. Định hướng thiết kế an toàn</h2>
<table>
<tr><th>Vấn đề</th><th>Định hướng</th></tr>
<tr><td>Kiểm tra đầu vào</td><td>Không tin đầu vào; kiểm tra tập trung; không chỉ dựa vào client; tối thiểu kiểm tra <b>kiểu, kích thước, định dạng, phạm vi</b></td></tr>
<tr><td>Xác thực</td><td>Chia site theo quyền (khách, thành viên, quản trị); mật khẩu mạnh; không lưu mật khẩu dạng rõ; SSL/TLS</td></tr>
<tr><td>Trao quyền</td><td>Quyền tối thiểu; quyền chi tiết; tách đặc quyền; hạn chế truy cập tài nguyên hệ thống</td></tr>
<tr><td>Quản lý cấu hình</td><td>Chạy dịch vụ bằng tài khoản quyền tối thiểu; xác thực mạnh và kênh an toàn cho phần quản trị</td></tr>
<tr><td>Dữ liệu nhạy cảm</td><td>Tránh lưu khóa; mã hóa khi truyền; không lưu trong cookie cố định; <b>tránh gửi bằng HTTP-GET</b></td></tr>
<tr><td>Quản lý phiên</td><td>Đặt thời gian phiên; mã hóa cookie xác thực; bảo vệ trạng thái phiên</td></tr>
<tr><td>Mã hóa</td><td><b>Không tự phát triển mô đun mã hóa</b>; thuật toán/khóa phù hợp; đổi khóa định kỳ; lưu khóa an toàn</td></tr>
<tr><td>Ngoại lệ</td><td>Xử lý ngoại lệ có cấu trúc; không lộ chi tiết; không log mật khẩu; khung quản lý ngoại lệ tập trung</td></tr>
<tr><td>Kiểm toán, logs</td><td>Nhận dạng hành vi đáng ngờ; xác định mẫu lưu lượng bình thường; log ở mọi lớp; giới hạn truy nhập file log; sao lưu, phân tích định kỳ</td></tr>
</table>

<h2>3. Đánh giá bảo mật</h2>
<ul>
<li><b>Xem xét mã nguồn</b>: tìm chuỗi hard-code, dùng công cụ; tìm lỗ hổng XSS, SQL injection, tràn bộ đệm; xem mã truy cập dữ liệu.</li>
<li><b>Xem xét triển khai</b>: cấu hình máy chủ nền, máy chủ web, ứng dụng web, máy chủ CSDL, mạng.</li>
</ul>

<h2>4. 10 lời khuyên (nền tảng Microsoft)</h2>
<ol>
<li>Không bao giờ tin đầu vào trực tiếp từ người dùng.</li>
<li>Dịch vụ không được cấp quyền hệ thống/quản trị (dùng Domain User Account, cấm đăng nhập console, đổi mật khẩu định kỳ).</li>
<li>Thực tế tốt nhất với SQL Server: không dùng <b>SA</b>; dùng Roles và Logins; cấm service account truy nhập trực tiếp bảng; thủ tục tham số hóa; <b>SQL Server Best Practices Analyzer</b>.</li>
<li>Bảo vệ tài nguyên: khóa mật mã (dùng <b>HSM</b>), thông tin tài khoản dịch vụ, dữ liệu cá nhân.</li>
<li>Có Kiểm toán, Ghi logs, Báo cáo: giữ log an toàn, <b>ký dữ liệu log</b>, tập trung hóa.</li>
<li>Phân tích mã nguồn (tràn bộ đệm, tràn số nguyên, XSS, hàm nguy hiểm).</li>
<li>Phòng vệ nhiều lớp: kiến trúc 2–3 lớp (<b>CSDL không kết nối trực tiếp từ Internet</b>), SSL/TLS, tường lửa, phân đoạn mạng.</li>
<li><b>Tắt thông báo lỗi chi tiết</b> đến người dùng (chỉ hiện cục bộ, gửi về back-end).</li>
<li>Nắm 10 quy tắc quản trị bảo mật.</li>
<li>Có kế hoạch phản ứng sự cố mất ATTT.</li>
</ol>

<h2>5. 10 quy tắc quản trị bảo mật (trích)</h2>
<ul>
<li>Biện pháp bảo mật chỉ hiệu quả nếu dễ sử dụng.</li>
<li>Không cập nhật bản vá thì mạng của bạn sẽ không thuộc về bạn lâu.</li>
<li>Mạng an toàn nhất là mạng được quản trị tốt; mạng càng phức tạp càng khó quản trị.</li>
<li><b>An ninh không phải là tránh rủi ro mà là quản lý rủi ro.</b></li>
<li>Công nghệ không phải thuốc chữa bách bệnh.</li>
</ul>
`,
  quiz: [
    {q:'Vì sao nên thực hiện bảo mật từ giai đoạn sớm của vòng đời ứng dụng?', o:['Hiệu quả cao hơn và chi phí thấp hơn','Vì giai đoạn sau không thể vá lỗi','Vì luật bắt buộc','Vì giai đoạn sớm không có lỗi'], a:0},
    {q:'Hai hướng tiếp cận bảo mật ứng dụng web là:', o:['"Thâm nhập và vá" và tiếp cận toàn diện','Mã hóa và băm','Chủ động và thụ động','Tập trung và phân tán'], a:0},
    {q:'Mô hình nào KHÔNG phải mô hình phát triển ứng dụng an toàn được nêu?', o:['OSI','MSDL','CLASP','BSIMM'], a:0},
    {q:'Pha đầu tiên của Microsoft SDL là:', o:['Training (huấn luyện)','Requirements','Design','Verification'], a:0},
    {q:'Pha cuối cùng của Microsoft SDL là:', o:['Response (phản ứng)','Release (phát hành)','Verification (kiểm tra)','Implementation (cài đặt)'], a:0},
    {q:'OWASP SAMM chia bảo mật ứng dụng thành 4 nghiệp vụ chính là:', o:['Governance, Construction, Verification, Deployment','Plan, Do, Check, Act','Identify, Protect, Detect, Respond','Training, Design, Release, Response'], a:0},
    {q:'OWASP đã thay thế CLASP bằng mô hình:', o:['SAMM','BSIMM','MSDL','ISO 27001'], a:0},
    {q:'Theo định hướng thiết kế, tối thiểu cần kiểm tra dữ liệu đầu vào về:', o:['Kiểu, kích thước, định dạng và phạm vi','Màu sắc và phông chữ','Chỉ độ dài','Chỉ định dạng'], a:0},
    {q:'Về mã hóa, định hướng thiết kế khuyến nghị:', o:['Không tự phát triển mô đun mã hóa, dùng mô đun có sẵn đã kiểm chứng','Tự viết thuật toán riêng','Không bao giờ đổi khóa','Lưu khóa trong mã nguồn'], a:0},
    {q:'Không nên gửi dữ liệu nhạy cảm bằng phương thức:', o:['HTTP-GET','HTTP-POST qua HTTPS','TLS','IPSec'], a:0},
    {q:'Thiết bị phần cứng được khuyến nghị để bảo vệ khóa mật mã là:', o:['HSM (Hardware Security Module)','Switch','Router','RAID'], a:0},
    {q:'Theo lời khuyên về SQL Server, KHÔNG nên:', o:['Dùng tài khoản ngầm định SA','Dùng Roles và Logins','Dùng thủ tục tham số hóa','Dùng Best Practices Analyzer'], a:0},
    {q:'Theo nguyên tắc phòng vệ nhiều lớp, CSDL nên:', o:['Không được kết nối trực tiếp từ Internet','Đặt chung máy với web server công khai','Mở cổng ra Internet','Không cần tường lửa'], a:0},
    {q:'Vì sao cần tắt thông báo lỗi chi tiết đến người dùng?', o:['Chúng cung cấp nhiều thông tin hữu ích cho tin tặc','Chúng làm chậm trang web','Chúng chiếm dung lượng CSDL','Chúng gây lỗi trình duyệt'], a:0},
    {q:'Để đảm bảo dữ liệu log không bị sửa đổi, nên:', o:['Ký dữ liệu logs','Xóa logs hằng ngày','Lưu logs ở dạng rõ trên web','Cho mọi người truy cập logs'], a:0},
    {q:'Theo 10 quy tắc quản trị bảo mật, an ninh là:', o:['Quản lý rủi ro, không phải tránh rủi ro','Loại bỏ hoàn toàn rủi ro','Chỉ là vấn đề công nghệ','Trách nhiệm riêng của tin tặc'], a:0},
    {q:'Xem xét/đánh giá việc triển khai KHÔNG bao gồm:', o:['Xem xét giao diện đồ họa trang chủ','Cấu hình máy chủ web','Cấu hình máy chủ CSDL','Cấu hình mạng'], a:0}
  ]
});
