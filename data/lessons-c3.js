/* CHƯƠNG 3 - PHÂN TÍCH ĐỘNG */
window.LESSONS = window.LESSONS || [];

/* ================= BÀI 10 ================= */
LESSONS.push({
  id: 'b10', chapter: 'c3',
  title: 'Windows Internals cho phân tích mã độc',
  summary: 'Registry & 5 hive, thư mục quan trọng, tiến trình hệ thống, PID/session/tiến trình cha, handle, services, syscall, mutex.',
  source: 'Slide 3.1 "Windows internal"',
  html: `
<h2>1. Windows Registry</h2>
<p>CSDL cấu hình của OS và hầu hết phần mềm, tổ chức dạng <b>cây</b>; gốc cấp cao gọi là <b>hive</b>. Mỗi hive chứa <b>keys</b> và <b>values</b>.</p>
<table>
<tr><th>Hive</th><th>Nội dung</th></tr>
<tr><td><b>HKEY_CLASSES_ROOT (HKCR)</b></td><td>Loại tệp, phần mở rộng, đối tượng <b>COM</b>, shell extension</td></tr>
<tr><td><b>HKEY_CURRENT_USER (HKCU)</b></td><td>Cấu hình của <b>người dùng đang đăng nhập</b>: giao diện, cài đặt ứng dụng</td></tr>
<tr><td><b>HKEY_LOCAL_MACHINE (HKLM)</b></td><td>Cấu hình <b>hệ thống</b> và phần mềm, phần cứng</td></tr>
<tr><td><b>HKEY_USERS (HKU)</b></td><td>Thông tin mọi tài khoản người dùng trên máy</td></tr>
<tr><td><b>HKEY_CURRENT_CONFIG (HKCC)</b></td><td>Cấu hình phần cứng hiện tại (hiển thị, âm thanh, mạng…)</td></tr>
</table>
<ul>
<li>Mã độc dùng Win32 API sửa registry để <b>tự khởi động</b> khi boot/đăng nhập → gọi là <b>cơ chế duy trì (persistence mechanisms)</b>.</li>
<li>Mã độc còn <b>truy vấn registry để phát hiện máy ảo</b>, vd <code>HKLM\\HARDWARE\\DESCRIPTION\\System\\BIOS\\SystemProductName</code> hoặc <code>HKLM\\SOFTWARE\\Microsoft\\Virtual Machine\\Guest\\Parameters\\PhysicalHostName</code> → nếu là VM có thể không thể hiện hành vi thật.</li>
</ul>

<h2>2. Thư mục quan trọng</h2>
<ul>
<li><code>C:\\Windows\\System32</code>: hầu hết chương trình & công cụ hệ thống (smss.exe, svchost.exe, services.exe, winlogon.exe…; explorer.exe nằm ở C:\\Windows).</li>
<li><code>C:\\Program Files</code>, <code>C:\\Program Files (x86)</code>: chương trình người dùng cài.</li>
<li><b>AppData</b>, <b>Roaming</b> (<code>C:\\Users\\&lt;user&gt;\\AppData\\Roaming</code>): mã độc hay <b>sao chép chính nó vào đây và thực thi</b>. Ngoài ra Documents, Desktop.</li>
</ul>

<h2>3. Tiến trình Windows (Processes)</h2>
<p>Tiến trình hệ thống quan trọng: <b>smss.exe, wininit.exe, winlogon.exe, explorer.exe, csrss.exe, userinit.exe, services.exe, lsm.exe, lsass.exe, svchost.exe</b>. Mã độc chạy bằng cách <b>giả mạo</b> tiến trình hệ thống hoặc <b>sửa đổi tiến trình đang chạy</b> qua <b>code injection, process hollowing</b>.</p>
<h3>User-mode và Kernel-mode</h3>
<p>Chương trình chạy ở <b>user-mode</b>; CPU chuyển sang <b>kernel-mode</b> khi cần thao tác đặc quyền với tài nguyên hệ thống (vd mở tệp trên đĩa).</p>
<h3>Các thuộc tính cần kiểm tra để phát hiện tiến trình lạ</h3>
<table>
<tr><th>Thuộc tính</th><th>Quy tắc nghi ngờ</th></tr>
<tr><td><b>Đường dẫn thực thi</b></td><td>Tiến trình hệ thống mặc định nằm trong <code>C:\\Windows\\System32</code>; nếu tên giống nhưng đường dẫn khác → nghi ngờ.</td></tr>
<tr><td><b>PID</b></td><td>PID cố định: <b>System Idle Process = 0</b>, <b>System = 4</b>; chỉ có một bản.</td></tr>
<tr><td><b>Session ID</b></td><td><b>Session 0</b>: phiên phi tương tác, không ai đăng nhập được; dịch vụ và chương trình hệ thống (svchost…) chạy ở session 0. Session 1+ cho người dùng (winlogon, csrss, explorer, taskhost).</td></tr>
<tr><td><b>Tiến trình cha</b></td><td>Một số tiến trình hệ thống có tiến trình cha đặc biệt; tên đúng nhưng cha không khớp cây tiến trình → nghi ngờ.</td></tr>
<tr><td><b>Số instance</b></td><td>Hầu hết chỉ 1 bản; ngoại lệ <b>csrss.exe có 2</b>, <b>svchost.exe có nhiều</b>. Nhiều hơn → nghi mã độc.</td></tr>
</table>
<p>Công cụ: Task Manager, Process Explorer, Process Hacker, CurrProcess; bật các cột PID, CPU, Session ID, File name, User name, Private bytes, Description, I/O total rate.</p>
<h3>Handle</h3>
<p>Tham chiếu gián tiếp (như con trỏ) đến đối tượng trong không gian kernel mà user-mode không truy cập trực tiếp. Mỗi tiến trình có <b>bảng handle riêng</b>. Vd ghi tệp: tiến trình yêu cầu kernel → kernel mở tệp, tạo handle, thêm vào bảng → tiến trình dùng handle để đọc/ghi/đóng.</p>

<h2>4. Windows Services</h2>
<ul>
<li>Tiến trình đặc biệt chạy nền, do OS quản lý; mỗi dịch vụ là <b>tệp thực thi</b> hoặc <b>DLL</b>.</li>
<li>Dịch vụ exe chạy bởi <b>services.exe</b> (thành tiến trình con riêng); dịch vụ DLL được nạp vào <b>svchost.exe</b> (không tạo tiến trình con riêng, chạy bằng một luồng). svchost.exe có tiến trình cha là services.exe.</li>
<li>Mã độc đăng ký làm dịch vụ qua: <b>regsvr32.exe</b>, <b>sc.exe</b>, hoặc <b>Win32 API</b>.</li>
<li>Khóa registry lưu dịch vụ: <code>HKLM\\SYSTEM\\CurrentControlSet\\services</code>, <code>HKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\RunServicesOnce</code>, <code>…\\RunServices</code>.</li>
</ul>

<h2>5. Syscall và Mutex</h2>
<ul>
<li>Vùng user không được tương tác phần cứng trực tiếp → kernel cung cấp <b>syscall</b>, giao tiếp phần cứng qua driver có kiểm soát (chuyển User Mode → Kernel Mode).</li>
<li><b>Mutex</b> (Mutual Exclusion): đối tượng đồng bộ hóa; mã độc dùng để đảm bảo <b>chỉ một instance</b> chạy (tránh tái nhiễm). Xem trong tab <b>Handles</b> của Process Hacker → mutex là <b>IOC tốt</b>.</li>
</ul>
`,
  quiz: [
    { q: 'Hive nào chứa cấu hình của người dùng đang đăng nhập?', o: ['HKEY_CURRENT_USER (HKCU)', 'HKEY_LOCAL_MACHINE (HKLM)', 'HKEY_CLASSES_ROOT (HKCR)', 'HKEY_CURRENT_CONFIG (HKCC)'], a: 0 },
    { q: 'Hive chứa thông tin về loại tệp, phần mở rộng và đối tượng COM là?', o: ['HKCR', 'HKCU', 'HKU', 'HKCC'], a: 0 },
    { q: 'Việc mã độc sửa registry để tự khởi động cùng hệ thống được gọi là?', o: ['Cơ chế duy trì (persistence)', 'Leo thang đặc quyền', 'Lateral movement', 'Exfiltration'], a: 0 },
    { q: 'Mã độc truy vấn khóa HKLM\\HARDWARE\\DESCRIPTION\\System\\BIOS\\SystemProductName nhằm mục đích gì?', o: ['Phát hiện đang chạy trong máy ảo', 'Lấy mật khẩu người dùng', 'Tìm khóa giải mã', 'Tắt tường lửa'], a: 0 },
    { q: 'PID cố định của tiến trình System là?', o: ['4', '0', '1', '8'], a: 0, e: 'System Idle Process = 0, System = 4.' },
    { q: 'Tiến trình hệ thống nào bình thường có 2 instance?', o: ['csrss.exe', 'lsass.exe', 'winlogon.exe', 'services.exe'], a: 0 },
    { q: 'Phát hiện 2 tiến trình lsass.exe đang chạy, nhận định nào hợp lý?', o: ['Có khả năng cao một bản là mã độc giả mạo', 'Bình thường, lsass luôn có nhiều bản', 'Do Windows Update', 'Do máy có 2 CPU'], a: 0 },
    { q: 'Session 0 trong Windows là gì?', o: ['Phiên phi tương tác cho dịch vụ và chương trình hệ thống; không người dùng nào đăng nhập được', 'Phiên của người dùng đầu tiên', 'Phiên dành cho quản trị viên', 'Phiên dành cho mã độc'], a: 0 },
    { q: 'Dịch vụ dạng DLL được chạy như thế nào?', o: ['Nạp vào một tiến trình svchost.exe và chạy bằng một luồng, không tạo tiến trình con riêng', 'Chạy như tiến trình con riêng của explorer.exe', 'Chạy bằng rundll32 mỗi lần đăng nhập', 'Không thể chạy dịch vụ dạng DLL'], a: 0 },
    { q: 'Tiến trình cha hợp lệ của svchost.exe là?', o: ['services.exe', 'explorer.exe', 'winlogon.exe', 'cmd.exe'], a: 0 },
    { q: 'Mã độc thường dùng lệnh nào để tự đăng ký làm dịch vụ?', o: ['sc.exe hoặc regsvr32.exe', 'ping.exe', 'notepad.exe', 'calc.exe'], a: 0 },
    { q: 'Mục đích phổ biến của mã độc khi tạo mutex là?', o: ['Đảm bảo chỉ một instance chạy, tránh tái nhiễm', 'Tăng tốc độ mã hóa', 'Kết nối C2', 'Ẩn tệp'], a: 0 },
    { q: 'Handle trong Windows là gì?', o: ['Tham chiếu gián tiếp từ tiến trình đến đối tượng trong không gian kernel', 'Một loại mã độc', 'Một khóa registry', 'Địa chỉ IP của tiến trình'], a: 0 },
    { q: 'Mã độc thường sao chép chính nó vào thư mục nào để thực thi?', o: ['AppData\\Roaming', 'C:\\Program Files', 'C:\\Windows\\Fonts', 'Thư mục Recycle Bin'], a: 0 },
    { q: 'CPU chuyển từ user-mode sang kernel-mode khi nào?', o: ['Khi cần thực hiện hoạt động đặc quyền với tài nguyên hệ thống (vd mở tệp)', 'Khi người dùng di chuột', 'Khi tắt màn hình', 'Không bao giờ'], a: 0 }
  ]
});

/* ================= BÀI 11 ================= */
LESSONS.push({
  id: 'b11', chapter: 'c3',
  title: 'Tổng quan và phân loại phân tích động',
  summary: 'Khái niệm, thông tin thu được, vai trò, hạn chế; phân loại theo kiến trúc (hooking, emulation, hypervisor, bare-metal) và theo độ khó.',
  source: 'Bài giảng mục 3.1, 3.2; Slide 3.2',
  html: `
<h2>1. Khái niệm</h2>
<div class="key"><b>Phân tích động</b>(phân tích hành vi) là phân tích mã độc bằng cách <b>cho mẫu thực thi</b> trong môi trường cô lập/kiểm soát và <b>giám sát</b> hoạt động, tương tác, tác động của nó lên hệ thống; phát hiện chỉ số mạng và máy chủ liên quan.</div>
<p>Thường thực hiện <b>sau phân tích tĩnh cơ bản</b>; hiệu quả để xác định chức năng, nhưng không tiết lộ tất cả. Đặc biệt hữu ích với mối đe dọa mới, <b>zero-day</b>.</p>
<p><b>Zero-day vulnerability</b>: lỗ hổng mà nhà phát triển chưa biết và chưa có bản vá ("zero days" để chuẩn bị).</p>
<h3>Thông tin phân tích động có thể tiết lộ</h3>
<ul>
<li>Thay đổi hệ thống tệp; thay đổi registry; thay đổi bảo mật ứng dụng; thay đổi cài đặt mạng; thay đổi tường lửa.</li>
<li>Ghi vào bộ nhớ; tạo/kết thúc/<b>tiêm</b> tiến trình; <b>hook SSDT, IDT, IRP</b>.</li>
<li>Lệnh API được thực thi; kết nối mạng; dấu vết lẩn trốn (detection evasion attempts).</li>
</ul>

<h2>2. Vai trò và hạn chế</h2>
<table><tr><th>Vai trò / ưu điểm</th><th>Hạn chế</th></tr>
<tr><td><ul><li>Vượt qua <b>obfuscation</b> vì quan sát hành vi thực tế, không phải mã bị xáo trộn.</li><li>Phát hiện mã độc chưa biết, biến thể mới, zero-day (không phụ thuộc chữ ký).</li><li>Ghi nhận chi tiết: thao tác tệp, registry, mạng, API, khai thác lỗ hổng, phần cứng, ghi đĩa.</li></ul></td>
<td><ul><li>Thiết lập, vận hành môi trường (VM, emulator) tốn thời gian, tài nguyên.</li><li>Mã độc có cơ chế <b>anti-VM, anti-emulator</b>: phát hiện bị giám sát → đổi/ẩn hành vi, kết quả sai lệch.</li></ul></td></tr></table>

<h2>3. Phân loại theo kiến trúc (4 lớp)</h2>
<table>
<tr><th>Phương pháp</th><th>Cơ chế</th><th>Ưu điểm</th><th>Hạn chế</th></tr>
<tr><td><b>(1) Hooking</b></td><td>Ghi đè một phần mã hàm API trong bộ nhớ tiến trình, chuyển hướng sang mã do người phân tích kiểm soát</td><td>Hiệu quả, tốc độ nhanh</td><td><b>Dễ bị phát hiện</b> qua kiểm tra toàn vẹn API; có thể gây lỗi/xung đột</td></tr>
<tr><td><b>(2) Emulation</b> (giả lập)</td><td>Mô phỏng toàn bộ máy tính bằng phần mềm (CPU, bộ nhớ, thiết bị)</td><td><b>An toàn cao</b>, tách biệt hoàn toàn</td><td>Chậm, hiệu suất thấp, dễ bị phát hiện do khác máy thật</td></tr>
<tr><td><b>(3) Hypervisor</b></td><td>Lớp phần mềm giữa phần cứng và OS giám sát mã độc, quyền cao hơn OS</td><td>Ẩn mình tốt hơn emulation, quan sát đầy đủ, minh bạch</td><td>Giảm hiệu suất; bản thân hypervisor có thể bị tấn công</td></tr>
<tr><td><b>(4) Bare-metal</b></td><td>Chạy trực tiếp trên phần cứng thật, không VM/emulator</td><td><b>Khó bị phát hiện nhất</b> (không có dấu hiệu ảo hóa)</td><td><b>Rủi ro rất cao</b>, thu thập dữ liệu phức tạp</td></tr>
</table>

<h2>4. Phân loại theo độ khó</h2>
<table>
<tr><th>Phân tích động cơ bản</th><th>Phân tích động nâng cao</th></tr>
<tr><td>Công cụ thủ công: <b>Process Hacker, Procmon, Regshot, Wireshark</b>…<br>Công cụ tự động – sandbox: <b>Cuckoo Sandbox</b>, Norman SandBox, GFI Sandbox, Anubis, Joe Sandbox, ThreatExpert, BitBlaze, Comodo Instant Malware Analysis…</td>
<td>Debugger: <b>OllyDbg, x64dbg</b>…<br>Rootkit cần <b>kernel debugger</b>: <b>KDBG</b> (Linux), <b>WinDbg</b> (Windows).</td></tr>
</table>

<h2>5. Sandbox & dịch vụ phân tích trực tuyến (slide)</h2>
<p>Chạy chương trình không tin cậy trong môi trường an toàn; thông tin thu được dùng làm IOC; dạng: tự xây, trả phí, mã nguồn mở.</p>
<ul>
<li><b>Any.run</b>: tương tác trực tiếp với sandbox khi phân tích (Free & Premium).</li>
<li><b>Hybrid Analysis</b>: kết hợp tĩnh + động; tối đa 100 MB (CrowdStrike Falcon).</li>
<li><b>Valkyrie</b> (Comodo): phân tích toàn bộ hành vi, tối đa 150 MB.</li>
<li><b>Intezer Analyze</b>: <b>code DNA mapping</b> – phát hiện tái sử dụng mã; hỗ trợ PE, ELF; tối đa 20 MB.</li>
<li>Vicheck, Online Cuckoo Sandbox, SNDBOX; chuyên dụng: malwaretracker (PDF), AndroTotal (Android), Limon (Linux), DRAKVUF, MISP, FAME.</li>
</ul>
<div class="warn"><b>Nhược điểm sandbox</b>: không đủ tùy chọn; có thể không ghi hết sự kiện (thời gian chờ); mã độc phát hiện VM và dừng/đổi hành vi; thiếu registry/tệp cần thiết; DLL cần đối số bổ sung; OS không phù hợp; <b>có thể lộ thông tin nhạy cảm</b> (sandbox công khai).</div>
`,
  quiz: [
    { q: 'Phân tích động thường được thực hiện vào thời điểm nào trong quy trình?', o: ['Sau phân tích tĩnh cơ bản', 'Trước khi tính hash', 'Chỉ khi phân tích tĩnh thất bại hoàn toàn', 'Không bao giờ kết hợp với phân tích tĩnh'], a: 0 },
    { q: 'Vì sao phân tích động vượt qua được obfuscation tốt hơn phân tích tĩnh?', o: ['Vì quan sát hành vi thực tế thay vì cấu trúc mã đã bị xáo trộn', 'Vì tự động giải mã mọi thuật toán', 'Vì không cần chạy mã', 'Vì dùng chữ ký mới nhất'], a: 0 },
    { q: 'Phương pháp phân tích động nào DỄ bị mã độc phát hiện qua kiểm tra tính toàn vẹn API?', o: ['Hooking', 'Bare-metal', 'Hypervisor', 'Phân tích tĩnh'], a: 0 },
    { q: 'Phương pháp nào khó bị mã độc phát hiện nhất nhưng rủi ro cao nhất?', o: ['Bare-metal', 'Emulation', 'Hooking', 'Sandbox online'], a: 0 },
    { q: 'Emulation (giả lập) có ưu điểm nổi bật nào?', o: ['Mức độ an toàn cao, tách biệt hoàn toàn', 'Tốc độ nhanh nhất', 'Không thể bị phát hiện', 'Chạy trên phần cứng thật'], a: 0 },
    { q: 'Phương pháp dựa trên hypervisor có hạn chế nào?', o: ['Giảm hiệu suất và bản thân hypervisor có thể bị tấn công', 'Không quan sát được hành vi', 'Dễ phát hiện hơn emulation', 'Không hỗ trợ Windows'], a: 0 },
    { q: 'Để phân tích rootkit hoạt động ở mức nhân Windows, cần công cụ nào?', o: ['Kernel debugger như WinDbg', 'Regshot', 'BinText', 'HashMyFiles'], a: 0 },
    { q: 'Công cụ nào sau đây là sandbox tự động?', o: ['Cuckoo Sandbox', 'Process Hacker', 'Regshot', 'x64dbg'], a: 0 },
    { q: 'Intezer Analyze phân loại mã độc dựa trên kỹ thuật gì?', o: ['Code DNA mapping – phát hiện tái sử dụng mã', 'Fuzzy hash ssdeep', 'Chỉ dựa trên tên tệp', 'Phân tích lưu lượng mạng'], a: 0 },
    { q: 'Đâu là một nhược điểm của sandbox trực tuyến công khai?', o: ['Có thể làm lộ thông tin nhạy cảm và bị mã độc phát hiện môi trường ảo', 'Không xuất được báo cáo', 'Chỉ chạy được tệp .txt', 'Bắt buộc cài đặt phức tạp'], a: 0 },
    { q: '"Hook SSDT, IDT, IRP" là loại thông tin mà phương pháp nào có thể tiết lộ?', o: ['Phân tích động', 'Phân tích hash', 'Phân tích thuộc tính tệp', 'Phân tích metadata'], a: 0 },
    { q: 'Zero-day vulnerability là gì?', o: ['Lỗ hổng nhà phát triển chưa biết và chưa có bản vá', 'Lỗ hổng đã vá trong ngày', 'Mã độc tự xóa sau 0 ngày', 'Lỗ hổng chỉ tồn tại 1 ngày'], a: 0 }
  ]
});

/* ================= BÀI 12 ================= */
LESSONS.push({
  id: 'b12', chapter: 'c3',
  title: 'Quy trình phân tích động cơ bản và bộ công cụ giám sát',
  summary: 'Chuẩn bị môi trường, 2 tình huống thuận lợi, 4 nhóm hành vi (process, network, registry, file), registry keys cần chú ý, rundll32, Procmon, quy trình 4 phase.',
  source: 'Bài giảng mục 3.3; Slide 3.2 và 3.3',
  html: `
<h2>1. Mục tiêu, ưu – nhược điểm phân tích động cơ bản</h2>
<ul>
<li>Kiểm chứng nhận định từ phân tích tĩnh; ghi nhận thao tác tệp/registry, hoạt động mạng (IP, giao thức, dữ liệu), lời gọi API và tham số.</li>
<li>Cơ sở xây <b>chữ ký phát hiện</b>; xác định tệp/khóa bị đổi để <b>gỡ bỏ và khôi phục</b>.</li>
<li><b>Ưu</b>: dễ thực hiện (không cần assembly), trực quan theo thời gian thực, hữu ích phân loại.</li>
<li><b>Nhược</b>: không bao quát toàn bộ mã (nhánh cần điều kiện đặc biệt); mã độc phát hiện môi trường; tốn thời gian chờ và tài nguyên.</li>
</ul>

<h2>2. Chuẩn bị môi trường</h2>
<ul>
<li>Máy ảo <b>VMware/VirtualBox</b>; ngắt mạng hoặc <b>Host-Only</b>; cần hành vi mạng thì dùng mạng ảo riêng (<b>Internal Network</b>).</li>
<li><b>Snapshot</b> trước khi phân tích.</li>
<li>Cài sẵn Process Hacker, Process Monitor, Wireshark, công cụ chụp bộ nhớ <b>DumpIt, LiME</b>.</li>
<li>Mô hình lab (slide): <b>VM Linux (sniffer, 192.168.0.1)</b> chạy INetSim/Wireshark làm DNS & gateway + <b>VM Windows (victim, 192.168.0.2)</b>, cả hai ở chế độ host-only.</li>
</ul>

<h2>3. Hai tình huống thuận lợi</h2>
<p>Trước hết thu thông tin cơ bản (tên, kiểu, kích thước, hash) → so với VirusTotal. Hai hướng: <b>thủ công</b> (Process Hacker, Procmon, Process Explorer, Regshot, Wireshark) hoặc <b>tự động</b> (Falcon Sandbox, Cuckoo – đọc báo cáo).</p>
<ul>
<li><b>Thuận lợi 1 – Mã độc đã có trong CSDL</b>: dùng báo cáo AV engines, họ mã độc → tra <b>MITRE ATT&CK</b> các technique họ đó hay dùng → kiểm chứng bằng công cụ, đưa vào báo cáo.</li>
<li><b>Thuận lợi 2 – Mã độc không lẩn trốn</b>: khởi động công cụ giám sát → chạy mẫu → chờ đủ lâu → dừng giám sát → trích lọc hành vi theo 4 nhóm.</li>
</ul>
<p>Với Regshot phải chụp <b>lần 1 (1st shot) trước</b> khi chạy mẫu.</p>

<h2>4. Bốn nhóm hành vi cần kiểm tra</h2>
<h3>a) Process Activities (tiến trình & dịch vụ)</h3>
<ul>
<li>Tạo tiến trình mới (lọc <code>CreateProcess</code>), kết thúc tiến trình (<code>TerminateProcess</code>, nhất là tiến trình bảo mật).</li>
<li><b>Tiêm mã / DLL</b> vào tiến trình khác; thay đổi quyền, ưu tiên.</li>
<li>IPC: pipes, sockets, shared memory; <b>Task Scheduler</b> bất thường; <b>Services</b> mới.</li>
<li>API đáng ngờ: <code>CreateRemoteThread</code>, <code>WriteProcessMemory</code>, <code>VirtualAllocEx</code>.</li>
</ul>
<div class="key"><b>Ví dụ: kỹ thuật trì hoãn & tự xóa (Delay & Self-Delete)</b><code>cmd.exe /C ping 1.1.1.1 -n 1 -w 3000 &gt; Nul &amp; Del /f /q "…\\Dropper.DownloadFromURL.exe"</code> → ping để chờ ~3 giây rồi xóa chính tệp thực thi.</div>
<h3>b) Network Activities</h3>
<ul>
<li>Ghi nhận kết nối: IP, cổng; dữ liệu tải lên/xuống (đánh cắp hoặc tải thêm mã độc).</li>
<li>Tra cứu IP/domain: <b>VirusTotal</b>, <b>IPVoid</b> (blacklist), <b>AbuseIPDB</b> (lịch sử báo cáo).</li>
<li>Vd Wireshark thấy kết nối tới <code>ssl-6582datamanager.helpdeskbros.local</code>.</li>
</ul>
<h3>c) Registry Activities</h3>
<table>
<tr><th>Nhóm khóa</th><th>Đường dẫn</th></tr>
<tr><td>Run Keys</td><td><code>HKCU|HKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\Run</code> và <code>…\\RunOnce</code></td></tr>
<tr><td>Startup Entries</td><td><code>HKCU|HKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\Policies\\Explorer\\Run</code></td></tr>
<tr><td>Winlogon</td><td><code>HKCU|HKLM\\Software\\Microsoft\\Windows NT\\CurrentVersion\\Winlogon</code></td></tr>
<tr><td>Shell Folders</td><td><code>…\\CurrentVersion\\Explorer\\Shell Folders</code> (đường dẫn thư mục hệ thống)</td></tr>
<tr><td>Uninstall</td><td><code>…\\CurrentVersion\\Uninstall</code> (ứng dụng đã cài)</td></tr>
</table>
<p>Vd mã độc truy vấn supported language, Internet Settings, proxy server → chuẩn bị mở phiên kết nối Internet.</p>
<h3>d) File Activities</h3>
<ul>
<li>Tạo/sửa tệp (Procmon filter <code>Operation=CreateFile</code>), xóa tệp (xóa log che giấu), truy cập tệp cấu hình/nhạy cảm.</li>
<li>Đường dẫn chú ý: <code>AppData\\Roaming</code>, <code>AppData\\Local</code>, <code>AppData\\Local\\Temp</code>, <code>C:\\Windows\\Temp</code>, <code>C:\\Windows\\System32</code>, <code>shell:startup</code>, <code>shell:common startup</code>.</li>
</ul>

<h2>5. Chạy DLL: rundll32.exe</h2>
<p>Kẻ tấn công dùng DLL vì: không chạy bằng double-click, cần tiến trình chủ → nạp vào tiến trình hợp pháp để <b>ẩn</b>; DLL truy cập toàn bộ bộ nhớ tiến trình; phân tích DLL khó hơn EXE; mã độc có thể tự xóa sau khi nạp DLL.</p>
<pre><code>rundll32.exe &lt;full_path_to_DLL&gt;,&lt;export_function&gt; [args]
rundll32.exe &lt;full_path_to_DLL&gt;,#&lt;ordinal&gt; [args]
vd: rundll32.exe lab03-02.dll,Install   |  rundll32.exe lab03-02.dll,#1</code></pre>
<p>Nếu DLL <b>không có hàm export</b>, chức năng độc có thể nằm trong <b>DllMain</b>: chạy <code>rundll32 abcd.dll,test</code> báo lỗi "Missing entry: test" nhưng DllMain vẫn đã thực thi. Chạy tự động mọi export: <b>DLLRunner</b>.</p>

<h2>6. Bốn loại giám sát & công cụ</h2>
<table>
<tr><th>Giám sát</th><th>Công cụ</th></tr>
<tr><td>Process monitoring</td><td>Process Hacker, Process Monitor, Process Explorer</td></tr>
<tr><td>File system monitoring</td><td>Process Monitor, Noriben</td></tr>
<tr><td>Registry monitoring</td><td>Regshot, Process Monitor</td></tr>
<tr><td>Network monitoring</td><td>Wireshark, INetSim, Netcat, ApateDNS, FakeNet-NG</td></tr>
</table>
<p><i>Lưu ý: chạy công cụ với quyền admin.</i></p>
<ul>
<li><b>Process Hacker</b>: xem thuộc tính tiến trình, dịch vụ, kết nối mạng, ổ đĩa; tab Handles xem mutex; tạo dump.</li>
<li><b>Process Monitor (Procmon)</b>: giám sát registry, file system, mạng, process/thread theo thời gian thực bằng cách theo dõi lời gọi hệ thống; lưu sự kiện trong RAM (có thể làm treo VM) → dùng <b>Filter</b> (Process Name, Operation, Detail; vd RegSetValue, CreateFile). Năm nhóm sự kiện: Registry, File System, Network, Process & Thread, Profiling. Thủ thuật: <b>Boot Logging</b>, Drop Filtered Events, History Depth, Backing Files.</li>
<li><b>Noriben</b>: script Python chạy cùng Procmon, có bộ lọc mặc định giảm nhiễu, xuất .txt (phân loại) và .csv (theo thời gian).</li>
<li><b>Process Explorer</b>: cây tiến trình cha–con, DLL, handle; tab Threads, TCP/IP, Image; nút <b>Verify</b> chữ ký (vô dụng nếu bị thay thế tiến trình → so sánh strings trên đĩa vs bộ nhớ).</li>
<li><b>Dependency Walker</b>: kiểm tra DLL độc được tiến trình nào dùng; so DLL nạp sau khi khởi động.</li>
<li><b>ApateDNS</b>: giả phản hồi DNS về IP chỉ định, lắng nghe <b>UDP 53</b>. Bước: Set IP → chọn interface → Start server → chạy mẫu → xem DNS request.</li>
<li><b>Netcat</b>: <code>nc -l -p 80</code> lắng nghe để mã độc (đã bị ApateDNS chuyển hướng) kết nối tới.</li>
<li><b>Wireshark</b>: filter, packet list, detail, hex; <b>Follow TCP Stream</b> xem nội dung phiên.</li>
<li><b>INetSim</b> (Linux): giả lập DNS, HTTP/HTTPS, FTP, IRC, SMTP… → mã độc "tưởng" có Internet (vd phân giải được domain C&C và tải settings.ini).</li>
<li><b>Regshot</b>: chụp registry trước → chạy mẫu → chụp sau → so sánh.</li>
<li>Sysinternals khác: <b>Listdlls</b> (DLL nạp vào tiến trình), <b>Handle</b> (liệt kê handle).</li>
</ul>

<h2>7. Quy trình thực hành (slide 3.2)</h2>
<ol>
<li><b>Khôi phục snapshot sạch</b> cho cả VM Windows và Linux.</li>
<li>Chạy công cụ: Process Hacker (admin) → Noriben (+Procmon) → <b>Regshot shot 1</b> → INetSim/ApateDNS trên Linux VM → Wireshark.</li>
<li><b>Thực thi mẫu</b> với quyền admin khoảng <b>40–60 giây</b>.</li>
<li>Dừng: Noriben → INetSim & Wireshark → <b>Regshot shot 2</b>.</li>
<li>Phân tích kết quả.</li>
</ol>
<h3>Quy trình 4 phase (slide 3.3)</h3>
<div class="flow"><span>Phase 1: Baseline</span><i>→</i><span>Phase 2: Pre-Execution</span><i>→</i><span>Phase 3: Post-Execution</span><i>→</i><span>Phase 4: Analyze & Document</span></div>
<ul>
<li><b>Baseline</b>: tạo VM, cài công cụ, tạo snapshot.</li>
<li><b>Pre-Execution</b>: cấu hình riêng, chuyển mẫu vào VM, khởi động công cụ giám sát/debug.</li>
<li><b>Post-Execution</b>: chạy mẫu, theo dõi hành vi, syscall, truy cập tệp, lưu lượng mạng; chụp màn hình, bộ nhớ, cấu hình, tệp giải nén…</li>
<li><b>Analyze & Document</b>: phân tích, ghi chú mọi thứ. Phase 2–4 thường <b>lặp nhiều lần</b>.</li>
</ul>
`,
  quiz: [
    { q: 'Bốn nhóm hành vi cần chú ý khi phân tích động cơ bản là?', o: ['Process, Network, Registry, File activities', 'Hash, String, Attribute, Metadata', 'Hooking, Emulation, Hypervisor, Bare-metal', 'Identification, Containment, Eradication, Recovery'], a: 0 },
    { q: 'Khi dùng Regshot, bước nào phải làm TRƯỚC khi chạy mẫu?', o: ['Chụp snapshot registry lần 1 (1st shot)', 'Chụp lần 2', 'So sánh kết quả', 'Xóa registry'], a: 0 },
    { q: 'Bộ ba API CreateRemoteThread, WriteProcessMemory, VirtualAllocEx gợi ý hành vi gì?', o: ['Tiêm mã (code injection) vào tiến trình khác', 'Ghi log hệ thống', 'Tạo giao diện', 'Đọc registry'], a: 0 },
    { q: 'Lệnh "cmd.exe /C ping 1.1.1.1 -n 1 -w 3000 > Nul & Del /f /q <file>" thể hiện kỹ thuật gì?', o: ['Trì hoãn và tự xóa (Delay & Self-Delete)', 'Quét mạng nội bộ', 'Kiểm tra kết nối C2', 'Tạo persistence'], a: 0 },
    { q: 'Khóa registry nào thường dùng để mã độc tự khởi động?', o: ['HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run', 'HKCR\\.txt', 'HKCC\\System\\Display', 'HKLM\\HARDWARE\\DESCRIPTION\\System\\BIOS'], a: 0 },
    { q: 'Dịch vụ nào dùng để kiểm tra lịch sử báo cáo hoạt động độc hại của một IP?', o: ['AbuseIPDB', 'HashMyFiles', 'ExeinfoPE', 'Ghidra'], a: 0 },
    { q: 'ApateDNS hoạt động thế nào?', o: ['Lắng nghe UDP 53 và trả phản hồi DNS giả về IP do người dùng chỉ định', 'Mã hóa truy vấn DNS', 'Chặn toàn bộ DNS', 'Bắt gói tin TCP 443'], a: 0 },
    { q: 'INetSim được dùng để làm gì?', o: ['Giả lập các dịch vụ Internet (DNS, HTTP/S, FTP, SMTP…) trong lab', 'Dịch ngược mã máy', 'Tính fuzzy hash', 'Quét virus'], a: 0 },
    { q: 'Nếu DLL không export hàm nào, chức năng độc hại có thể được đặt ở đâu?', o: ['Trong hàm DllMain (chạy ngay khi DLL được nạp)', 'Trong section .rsrc', 'Trong registry', 'Không thể chạy được'], a: 0 },
    { q: 'Cú pháp đúng để gọi hàm export theo thứ tự (ordinal) số 1 của lab03-02.dll là?', o: ['rundll32.exe lab03-02.dll,#1', 'rundll32.exe #1 lab03-02.dll', 'regsvr32.exe lab03-02.dll 1', 'sc.exe start lab03-02.dll'], a: 0 },
    { q: 'Vì sao Procmon có thể làm treo máy ảo nếu chạy lâu?', o: ['Lưu sự kiện trong RAM cho đến khi dừng', 'Vì nó tự chạy mã độc', 'Vì nó tắt tường lửa', 'Vì nó mã hóa ổ đĩa'], a: 0 },
    { q: 'Noriben là gì?', o: ['Script Python chạy cùng Procmon, lọc nhiễu và tạo báo cáo hành vi', 'Một debugger', 'Một packer', 'Một sandbox trực tuyến'], a: 0 },
    { q: 'Trong quy trình thực hành, nên cho mẫu chạy khoảng bao lâu?', o: ['40–60 giây với quyền admin', '1 giây', 'Đúng 24 giờ', 'Không cần chạy'], a: 0 },
    { q: 'Quy trình phân tích động 4 phase theo slide gồm?', o: ['Baseline → Pre-Execution → Post-Execution → Analyze & Document', 'Preparation → Identification → Containment → Recovery', 'Acquisition → Analysis → Reporting → Archive', 'Static → Dynamic → Hybrid → Report'], a: 0 },
    { q: 'Wireshark: thao tác nào giúp xem nội dung một phiên TCP?', o: ['Chuột phải gói TCP → Follow TCP Stream', 'File → Export Registry', 'Statistics → Hash', 'Edit → Unpack'], a: 0 },
    { q: 'Công cụ tạo ảnh bộ nhớ được cài sẵn trong VM phân tích là?', o: ['DumpIt hoặc LiME', 'UPX', 'BinText', 'YARA'], a: 0 }
  ]
});

/* ================= BÀI 13 ================= */
LESSONS.push({
  id: 'b13', chapter: 'c3',
  title: 'Phân tích động nâng cao với debugger',
  summary: 'Mục tiêu, công cụ (OllyDbg, x64dbg, IDA, WinDbg, ScyllaHide, IDAPython), source-level vs assembly-level, user vs kernel mode, stepping, breakpoint, patch IsDebuggerPresent.',
  source: 'Bài giảng mục 3.4',
  html: `
<h2>1. Tổng quan</h2>
<p>Kiểm tra chi tiết hoạt động nội bộ của mã độc ở cấp <b>mã assembly khi đang chạy</b>; dùng khi phân tích động cơ bản không đủ hoặc gặp kỹ thuật chống phân tích.</p>
<ul>
<li>Theo dõi luồng thực thi; xác định API được gọi cùng tham số, giá trị trả về.</li>
<li>Buộc mã độc đi qua nhiều <b>nhánh điều kiện</b> để lộ hành vi ẩn.</li>
<li>Sửa mã độc thời gian thực để vô hiệu kỹ thuật chống phân tích.</li>
<li>Kiểm tra cấu trúc dữ liệu, vùng nhớ.</li>
</ul>
<h3>Công cụ</h3>
<ul>
<li><b>OllyDbg</b> (phổ biến trên Windows, 32-bit, không hỗ trợ kernel), <b>IDA Pro</b> (disassembler + debugger, nhiều kiến trúc), <b>x64dbg</b> (mã nguồn mở, 64-bit), <b>WinDbg</b> (công cụ phổ biến duy nhất hỗ trợ <b>gỡ lỗi nhân</b>).</li>
<li>Plugin/script: <b>ScyllaHide</b> (che giấu debugger trước anti-debug, cho OllyDbg/x64dbg), <b>IDAPython</b> (script tự động trong IDA).</li>
</ul>
<h3>Kỹ thuật</h3>
<ul><li><b>Breakpoints</b>, <b>stepping</b> (từng lệnh), <b>tracing</b> (ghi chuỗi lệnh/API đã chạy), <b>dumping memory</b> (trích bộ nhớ ra tệp: chuỗi đã giải mã, payload ẩn, cấu hình).</li></ul>
<table><tr><th>Ưu điểm</th><th>Hạn chế</th></tr>
<tr><td>Chi tiết ở cấp assembly; kiểm soát cao, ép đi qua nhánh; vượt anti-analysis bằng sửa mã thời gian thực</td><td>Cần kiến thức sâu CPU, assembly, OS; phức tạp, tốn thời gian; vẫn có rủi ro nếu môi trường không cô lập kỹ</td></tr></table>

<h2>2. Phân biệt khái niệm</h2>
<table>
<tr><th>Khái niệm</th><th>Mô tả</th></tr>
<tr><td><b>Source-level debugger</b></td><td>Tích hợp IDE, breakpoint theo dòng mã nguồn – dành cho lập trình viên.</td></tr>
<tr><td><b>Assembly-level (low-level) debugger</b></td><td>Làm việc trên mã hợp ngữ, không cần mã nguồn → người phân tích mã độc dùng loại này.</td></tr>
<tr><td><b>User-mode debugging</b></td><td>Debugger chạy <b>cùng hệ thống</b> với mã được gỡ lỗi; chỉ một tệp thực thi.</td></tr>
<tr><td><b>Kernel-mode debugging</b></td><td>Cần <b>hai hệ thống</b> (vì chỉ có một nhân; khi nhân dừng ở breakpoint thì không ứng dụng nào chạy được): một máy chạy mã, một máy chạy debugger; OS phải cấu hình cho phép và hai máy phải kết nối. SoftICE từng làm được trên cùng máy nhưng ngừng hỗ trợ từ 2007.</td></tr>
</table>

<h2>3. Ứng dụng debugging trong phân tích mã độc</h2>
<ul><li>Kiểm tra luồng thực thi từ <b>Entry Point</b>; kiểm tra/sửa giá trị biến; phân tích bộ nhớ; đặt breakpoint; chèn mã kiểm tra giả thuyết.</li></ul>
<p><b>Cần debugging khi</b>: phân tích cơ bản không đủ (vd thấy kết nối nhưng không biết dữ liệu gửi); mã độc dùng lẩn trốn (mã hóa, che chuỗi, packing); cần kiểm tra một nhánh cụ thể; cần sửa hành vi mã độc.</p>

<h2>4. Dùng debugger</h2>
<p>Hai cách: <b>khởi động chương trình bằng debugger</b> (dừng ngay trước entry point) hoặc <b>gắn (attach) vào tiến trình đang chạy</b> (mọi luồng tạm dừng).</p>
<h3>a) Theo dõi mã – stepping</h3>
<ul>
<li><b>Single-stepping</b>: từng lệnh (tốn thời gian nếu dùng cho cả chương trình).</li>
<li><b>Step-over</b>: bỏ qua chi tiết hàm con, tập trung luồng chính (vd gặp <code>LoadLibrary</code>). Rủi ro: bỏ sót chức năng quan trọng; hàm <b>không bao giờ trả về</b> → mất kiểm soát.</li>
<li><b>Step-into</b>: đi vào từng lệnh của hàm được gọi.</li>
</ul>
<h3>b) Breakpoint</h3>
<p>Tạm dừng tại vị trí xác định để xem thanh ghi, bộ nhớ. <b>Conditional breakpoint</b>: chỉ dừng khi thỏa điều kiện (vd tại <code>GetProcAddress</code> khi tham số là <code>RegSetValue</code>) – nhưng có thể làm chương trình <b>chậm đáng kể</b>, hoặc không bao giờ dừng nếu điều kiện không thỏa.</p>
<h3>c) Xem bộ nhớ & thanh ghi</h3>
<h3>d) Tình huống anti-debugger</h3>
<p>Nạp mẫu vào OllyDbg/x64dbg, đặt breakpoint tại hàm quan trọng (<code>CreateProcess, WriteFile, RegSetValue</code>) hoặc hàm lẩn trốn (<code>IsDebuggerPresent(), CheckRemoteDebuggerPresent(), NtQueryInformationProcess()</code>).</p>
<div class="key"><b>Ví dụ vượt IsDebuggerPresent</b>
IsDebuggerPresent/CheckRemoteDebuggerPresent kiểm tra cờ <b>BeingDebugged trong PEB</b> (1 = đang bị debug). Cách vượt:
<ol style="margin:4px 0 0">
<li>Sửa cờ BeingDebugged từ 1 → 0 (PEB tìm qua <b><code>FS:[30h]</code></b> trên x86).</li>
<li>Hoặc <b>patch lệnh rẽ nhánh</b>: kết quả trả về trong <b>EAX</b>, mã độc dùng <code>test eax, eax</code> rồi nhảy có điều kiện → sửa lệnh nhảy (trong x64dbg: chọn dòng, nhấn <kbd>Space</kbd>, sửa lệnh, <b>Save patch</b> thành tệp mới) rồi tiếp tục phân tích.</li>
</ol></div>
`,
  quiz: [
    { q: 'Người phân tích mã độc thường dùng loại debugger nào?', o: ['Assembly-level (cấp hợp ngữ)', 'Source-level tích hợp IDE', 'Debugger SQL', 'Debugger trình duyệt'], a: 0 },
    { q: 'Vì sao gỡ lỗi kernel-mode thường cần hai hệ thống?', o: ['Chỉ có một nhân; khi nhân dừng ở breakpoint thì không ứng dụng nào trên máy đó chạy được', 'Vì WinDbg chỉ chạy trên Linux', 'Vì cần gấp đôi RAM', 'Vì luật pháp yêu cầu'], a: 0 },
    { q: 'Debugger phổ biến duy nhất hiện nay hỗ trợ gỡ lỗi nhân Windows là?', o: ['WinDbg', 'OllyDbg', 'x64dbg', 'Ghidra'], a: 0 },
    { q: 'ScyllaHide dùng để làm gì?', o: ['Che giấu sự hiện diện của debugger trước kỹ thuật anti-debug', 'Giải nén UPX', 'Giả lập DNS', 'Tính imphash'], a: 0 },
    { q: 'Khác biệt giữa step-over và step-into?', o: ['Step-over bỏ qua chi tiết hàm con; step-into đi vào từng lệnh bên trong hàm được gọi', 'Step-over chạy ngược; step-into chạy xuôi', 'Hai lệnh giống nhau', 'Step-into chỉ dùng cho kernel'], a: 0 },
    { q: 'Rủi ro khi dùng step-over với hàm không bao giờ trả về là gì?', o: ['Debugger có thể mất quyền kiểm soát chương trình', 'Chương trình chạy nhanh hơn', 'Breakpoint bị xóa', 'Không có rủi ro'], a: 0 },
    { q: 'Nhược điểm của conditional breakpoint?', o: ['Có thể làm chương trình chạy chậm đáng kể và có thể không bao giờ dừng nếu điều kiện không thỏa', 'Không thể đặt tại API', 'Chỉ dùng được trong IDE', 'Xóa bộ nhớ chương trình'], a: 0 },
    { q: 'Khi khởi động chương trình bằng debugger, chương trình dừng ở đâu?', o: ['Ngay trước khi entry point được thực thi', 'Ở cuối chương trình', 'Ở hàm main của DLL đầu tiên', 'Không dừng'], a: 0 },
    { q: 'IsDebuggerPresent kiểm tra cờ nào?', o: ['BeingDebugged trong PEB', 'ZF trong EFLAGS', 'NX bit', 'Cờ Trap trong IDT'], a: 0 },
    { q: 'Trên x86, địa chỉ PEB có thể tìm qua?', o: ['FS:[30h]', 'GS:[60h] trên x86', 'CR3', 'EIP'], a: 0, e: 'x86: FS:[0x30]; x64: GS:[0x60].' },
    { q: 'Sau "call IsDebuggerPresent", mã độc thường dùng lệnh nào để kiểm tra kết quả?', o: ['test eax, eax rồi nhảy có điều kiện', 'mov esp, ebp', 'push ebp', 'int 3'], a: 0 },
    { q: 'Dumping memory trong phân tích động nâng cao giúp gì?', o: ['Trích nội dung bộ nhớ ra tệp để phân tích ngoại tuyến: chuỗi đã giải mã, payload ẩn, cấu hình', 'Xóa mã độc khỏi bộ nhớ', 'Tăng tốc CPU', 'Tạo snapshot VM'], a: 0 },
    { q: 'Khi nào cần debugging thay vì chỉ phân tích động cơ bản?', o: ['Khi thấy kết nối mạng nhưng không biết chi tiết dữ liệu gửi đi, hoặc mã độc dùng mã hóa/packing', 'Khi chỉ cần biết hash', 'Khi muốn biết kích thước tệp', 'Khi mẫu đã có đầy đủ báo cáo trên VirusTotal'], a: 0 },
    { q: 'IDAPython là gì?', o: ['Ngôn ngữ script tích hợp trong IDA Pro để tự động hóa phân tích', 'Một sandbox Python', 'Phiên bản IDA cho Linux', 'Một packer viết bằng Python'], a: 0 }
  ]
});

/* ================= BÀI 14 ================= */
LESSONS.push({
  id: 'b14', chapter: 'c3',
  title: 'Thách thức trong phân tích động: kỹ thuật lẩn trốn và cách vượt qua',
  summary: 'Anti-debug, anti-VM, trì hoãn thực thi, obfuscation nhiều lớp; phân loại Category–Tactic–Technique; bảng kỹ thuật & countermeasure.',
  source: 'Bài giảng mục 3.4.3 (Bảng 3.1), 3.5',
  html: `
<h2>1. Thách thức chung</h2>
<ul>
<li>Đa dạng và phức tạp của <b>anti-debugging</b>.</li>
<li><b>Anti-VM</b>: VM là môi trường chuẩn để phân tích; mã độc phát hiện ảo hóa thì đổi/ẩn hành vi.</li>
<li><b>Che giấu & trì hoãn thực thi</b>: yêu cầu điều kiện cụ thể (thời gian, tương tác người dùng…) trước khi kích hoạt.</li>
<li>Mã độc phức tạp: nhiều lớp <b>obfuscation</b> và mã hóa tinh vi.</li>
</ul>

<h2>2. Hệ thống phân loại kỹ thuật lẩn trốn</h2>
<div class="flow"><span>Category (Hạng mục)</span><i>→</i><span>Tactic (Chiến thuật)</span><i>→</i><span>Technique (Kỹ thuật)</span></div>
<ul>
<li><b>Category</b>: phương pháp tổng quát & mục tiêu lẩn trốn (vd phát hiện trình gỡ lỗi trực tiếp, suy diễn theo thời gian, thoát khỏi debugger…). Mỗi hạng mục gồm nhiều chiến thuật.</li>
<li><b>Tactic</b>: cách cụ thể để đạt mục tiêu (vd đọc PEB, tìm breakpoint, tìm dấu vết hệ thống, đặt bẫy…).</li>
<li><b>Technique</b>: cách thực thi cụ thể (vd gọi <code>IsDebuggerPresent()</code>).</li>
</ul>
<p>Tiêu chí đánh giá: <b>efficacy</b> (hiệu quả né tránh) và <b>pervasiveness</b> (mức độ phổ biến trong mẫu thực tế).</p>

<h2>3. Bảng kỹ thuật lẩn trốn anti-debugger & cách vượt qua (rút gọn Bảng 3.1)</h2>
<table>
<tr><th>Chiến thuật</th><th>Kỹ thuật mã độc dùng</th><th>Countermeasure (cách vượt)</th></tr>
<tr><td rowspan="1"><b>Đọc PEB</b></td><td><code>IsDebuggerPresent()</code>, <code>CheckRemoteDebuggerPresent()</code>, <code>ProcessHeap</code>, <code>NtGlobalFlags</code></td><td>Đặt cờ <b>BeingDebugged = 0</b>; đặt <code>heap_growable</code> và <code>ForceFlags</code> về 0; khởi tạo tiến trình trước rồi mới attach debugger</td></tr>
<tr><td><b>Tìm breakpoint</b></td><td>Tự quét lệnh <b>INT 3</b>; tự kiểm tra toàn vẹn; đọc thanh ghi debug <b>DR</b> (GetThreadContext)</td><td>Đặt breakpoint ở byte đầu luồng; reset cờ CONTEXT_DEBUG_REGISTERS trước/sau NtGetContextThread</td></tr>
<tr><td><b>Tìm dấu vết hệ thống</b></td><td>Kiểm tra <b>tiến trình cha</b>; <code>FindWindow()</code>, <code>FindProcess()</code>, <code>FindFirstFile()</code></td><td>Ngẫu nhiên hóa tham số/biến (tên cửa sổ, tên tiến trình)</td></tr>
<tr><td><b>Khai thác hàm NT / Object</b></td><td><code>ProcessDebugObjectHandle</code>, <code>ProcessDebugFlags</code>, <code>ProcessBasicInformation</code> (qua NtQueryInformationProcess); <code>CreateToolhelp32Snapshot + Process32First/Next</code></td><td>Thay thế trạng thái tiến trình sau khi gọi; dùng API hook; nhảy qua các API này</td></tr>
<tr><td><b>Suy diễn theo thời gian</b> (Timing-based)</td><td><b>RDTSC</b>, <code>timeGetTime()</code>, <code>GetTickCount()</code>, <code>QueryPerformanceCounter</code>, <code>GetLocalTime()</code>, <code>GetSystemTime()</code>; truy vấn nguồn thời gian ngoài (NTP)</td><td>Hạn chế truy cập RDTSC; hook các API thời gian trả về giá trị nhất quán (với NTP: chưa có giải pháp)</td></tr>
<tr><td><b>Lợi dụng ngắt / ngoại lệ</b></td><td>Interrupt <b>0x41</b>, <b>INT3</b>, <b>0x2D</b>; tiền tố lệnh (instruction prefixes)</td><td>Đặt breakpoint trên exception handler; cho phép ngoại lệ single-step/breakpoint tự chuyển tới handler</td></tr>
<tr><td><b>Tự gỡ lỗi</b> (self-debugging)</td><td><code>DebugActiveProcess()</code>, <code>DbgUiDebugActiveProcess()</code>, <code>NtDebugActiveProcess()</code></td><td>Đặt cổng gỡ lỗi (debug port) = 0</td></tr>
<tr><td><b>Ẩn luồng / tạm dừng / đa luồng</b></td><td><code>NtSetInformationThread()</code> (ẩn luồng khỏi debugger), <code>SuspendThread()</code>, <code>CreateThread()</code></td><td>Skip các API; đặt breakpoint tại mọi entry point của luồng</td></tr>
<tr><td><b>Đặc thù từng debugger</b></td><td>OllyDbg: <code>OutputDebugString()</code>; SoftICE: Interrupt 1</td><td>Patch kernel32!OutputDebugString; đặt breakpoint trong kernel32!CreateFileW</td></tr>
<tr><td><b>Vô hiệu hóa khóa</b> (thoát debugger)</td><td><code>BlockInput()</code>, <code>SwitchDesktop()</code></td><td>Skip các API này</td></tr>
<tr><td><b>Fileless (AVT)</b></td><td>Tấn công dựa trên web, mức cao hệ thống</td><td>N/A</td></tr>
</table>

<h2>4. Quy trình xử lý tình huống anti-debugger</h2>
<ol>
<li>Nạp mẫu vào OllyDbg/x64dbg.</li>
<li>Đặt breakpoint tại hàm quan trọng (CreateProcess, WriteFile, RegSetValue) và hàm lẩn trốn (IsDebuggerPresent, CheckRemoteDebuggerPresent, NtQueryInformationProcess, các hàm trong bảng).</li>
<li>Khi dừng: áp dụng countermeasure (sửa cờ PEB, sửa EAX, patch lệnh nhảy, skip API).</li>
<li>Lưu bản đã patch, tiếp tục phân tích; dùng graph, strings… để hiểu luồng.</li>
</ol>

<h2>5. Anti-VM và trì hoãn (tổng hợp)</h2>
<ul>
<li>Anti-VM: truy vấn registry/BIOS (<code>SystemProductName</code>, khóa Virtual Machine\\Guest), tìm tiến trình/dịch vụ/driver của VMware/VirtualBox, MAC address ảo, ít CPU/RAM.</li>
<li>Vượt qua: làm VM giống máy thật (đổi chuỗi định danh, xóa tools đặc trưng), dùng sandbox hypervisor/bare-metal, patch nhánh kiểm tra trong debugger.</li>
<li>Trì hoãn: sleep dài, chờ tương tác chuột, chờ ngày giờ → tăng thời gian chạy, mô phỏng tương tác (sandbox tương tác như Any.run), hook hàm Sleep/thời gian.</li>
</ul>
`,
  quiz: [
    { q: 'Hệ thống phân loại kỹ thuật lẩn trốn trong bài giảng gồm ba cấp nào?', o: ['Category – Tactic – Technique', 'Tactic – Technique – Procedure', 'Low – Medium – High', 'Static – Dynamic – Hybrid'], a: 0 },
    { q: 'Hai tiêu chí đánh giá kỹ thuật lẩn trốn là?', o: ['Efficacy (hiệu quả) và Pervasiveness (mức phổ biến)', 'Tốc độ và kích thước', 'Độ phức tạp và giá thành', 'Tính bí mật và toàn vẹn'], a: 0 },
    { q: 'Kỹ thuật dùng lệnh RDTSC thuộc chiến thuật nào?', o: ['Phát hiện debugger bằng suy diễn thời gian (timing-based)', 'Đọc PEB', 'Tìm dấu vết hệ thống', 'Vô hiệu hóa bàn phím'], a: 0 },
    { q: 'Cách vượt qua kỹ thuật dựa trên GetTickCount/QueryPerformanceCounter là?', o: ['Hook hoặc sửa các API thời gian để trả về giá trị nhất quán', 'Tắt mạng', 'Đổi tên debugger', 'Đặt BeingDebugged = 1'], a: 0 },
    { q: 'Mã độc kiểm tra tiến trình cha và gọi FindWindow/FindProcess thuộc chiến thuật nào?', o: ['Tìm dấu vết hệ thống', 'Đặt bẫy logic', 'Tự gỡ lỗi', 'Ẩn luồng'], a: 0 },
    { q: 'Countermeasure với kỹ thuật tìm dấu vết hệ thống (FindWindow…) là?', o: ['Ngẫu nhiên hóa các tham số, biến (tên cửa sổ, tiến trình debugger)', 'Đặt debug port = 0', 'Hạn chế RDTSC', 'Không có cách'], a: 0 },
    { q: 'NtSetInformationThread() được mã độc dùng để?', o: ['Ẩn luồng khỏi debugger', 'Tạo dịch vụ', 'Đọc PEB', 'Mã hóa file'], a: 0 },
    { q: 'Mã độc gọi DebugActiveProcess() lên chính nó (tự gỡ lỗi) nhằm?', o: ['Chiếm chỗ debugger để debugger khác không attach được; vượt bằng cách đặt debug port = 0', 'Tăng tốc độ', 'Kết nối C2', 'Tạo mutex'], a: 0 },
    { q: 'BlockInput() và SwitchDesktop() thuộc nhóm kỹ thuật nào?', o: ['Vô hiệu hóa khóa / thoát khỏi debugger', 'Đọc PEB', 'Timing-based', 'Fileless'], a: 0 },
    { q: 'OutputDebugString() là kỹ thuật đặc thù nhắm vào debugger nào?', o: ['OllyDbg', 'WinDbg', 'IDA Pro', 'GDB'], a: 0 },
    { q: 'Kỹ thuật lẩn trốn nào trong bảng được ghi là chưa có giải pháp (N/A)?', o: ['Truy vấn nguồn thời gian bên ngoài như máy chủ NTP', 'IsDebuggerPresent', 'FindWindow', 'INT3 scanning'], a: 0 },
    { q: 'Thách thức "trì hoãn thực thi" trong phân tích động nghĩa là?', o: ['Mã độc yêu cầu điều kiện cụ thể (thời gian, tương tác…) trước khi kích hoạt hành vi độc', 'Máy ảo khởi động chậm', 'Debugger chạy chậm', 'Mạng bị trễ'], a: 0 },
    { q: 'Để chống mã độc quét lệnh INT 3 (breakpoint phần mềm), có thể dùng?', o: ['Breakpoint phần cứng/đặt ở vị trí khác, hoặc che giấu breakpoint', 'Tăng RAM', 'Đổi hash', 'Gỡ cài debugger'], a: 0 }
  ]
});
