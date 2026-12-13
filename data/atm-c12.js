/* MÔN AN TOÀN MẠNG - CHƯƠNG 1, 2 */
window.LESSONS = window.LESSONS || [];

LESSONS.push({
  id: 'atm1', subject: 'atm', chapter: 'a1',
  title: 'Ôn tập mô hình OSI và bộ giao thức TCP/IP',
  summary: '7 tầng OSI và chức năng, 4 tầng TCP/IP, thiết bị/địa chỉ theo tầng, giao thức và cổng dịch vụ thông dụng.',
  source: 'Slide ATM Chương 1, mục 1.1',
  html: `
<h2>1. Mô hình OSI</h2>
<p><b>OSI (Open Systems Interconnection Reference Model)</b>: mô hình tham chiếu kết nối các hệ thống mở do <b>ISO và ITU-T</b> khởi xướng, còn gọi là mô hình <b>7 tầng</b>.</p>
<table>
<tr><th>Tầng</th><th>Chức năng chính</th><th>Ghi nhớ</th></tr>
<tr><td>7. Application (Ứng dụng)</td><td>Giao diện cho người dùng/ứng dụng truy cập mạng</td><td>HTTP, Telnet, FTP, SMTP, IMAP</td></tr>
<tr><td>6. Presentation (Trình diễn)</td><td>Chuyển đổi định dạng (ASCII ↔ EBCDIC), nén, <b>mã hóa/giải mã</b></td><td>Trung gian giữa ứng dụng và phiên</td></tr>
<tr><td>5. Session (Phiên)</td><td>Thiết lập, quản lý, kết thúc phiên; duplex/half-duplex/simplex; <b>checkpointing</b></td><td></td></tr>
<tr><td>4. Transport (Giao vận)</td><td>Chuyển dữ liệu end-to-end, <b>kiểm soát độ tin cậy</b> của kết nối</td><td>TCP, UDP</td></tr>
<tr><td>3. Network (Mạng)</td><td><b>Định tuyến</b>, chuyển gói qua nhiều mạng, giữ QoS</td><td><b>Router</b>, địa chỉ logic (<b>IP</b>)</td></tr>
<tr><td>2. Data Link (Liên kết dữ liệu)</td><td>Truy cập đường truyền, phát hiện/sửa lỗi tầng vật lý</td><td><b>Switch</b>, địa chỉ vật lý <b>MAC</b>, LLC</td></tr>
<tr><td>1. Physical (Vật lý)</td><td>Đặc tả điện, vật lý; điều chế (modulation); chia sẻ tài nguyên truyền</td><td>Cáp, tín hiệu</td></tr>
</table>

<h2>2. Bộ giao thức TCP/IP</h2>
<p>Tên gọi đến từ 2 giao thức nền tảng <b>TCP</b> (Transmission Control Protocol) và <b>IP</b> (Internet Protocol). Gồm 4 tầng:</p>
<table>
<tr><th>Tầng TCP/IP</th><th>Tương ứng OSI</th><th>Giao thức</th></tr>
<tr><td>Application</td><td>Session + Presentation + Application</td><td>HTTP, HTTPS, FTP, SMTP, POP, IMAP, DHCP, DNS, Telnet, SSH, SNMP, RDP…</td></tr>
<tr><td>Transport</td><td>Transport</td><td>TCP (hướng kết nối), UDP (không kết nối), SCTP</td></tr>
<tr><td>Internet (Network)</td><td>Network</td><td><b>IP, ARP, ICMP, IGMP</b></td></tr>
<tr><td>Link (Network Access)</td><td>Data Link + Physical</td><td>Ethernet, IEEE 802.11 (WLAN), PPP, PPPoE</td></tr>
</table>
<ul>
<li><b>Cổng nguồn/cổng đích</b> có trong tiêu đề gói của <b>TCP và UDP</b>.</li>
<li>TCP: hướng kết nối, đảm bảo chất lượng, kiểm soát lỗi, chậm hơn. UDP: không kết nối, không đảm bảo, nhanh.</li>
<li>ICMP header gồm <b>Type, Code, Checksum</b>.</li>
</ul>

<h2>3. Cổng dịch vụ chuẩn cần nhớ</h2>
<table>
<tr><th>Dịch vụ</th><th>Cổng</th><th>Dịch vụ</th><th>Cổng</th></tr>
<tr><td>HTTP / HTTPS</td><td>80 / 443</td><td>DNS</td><td><b>UDP 53</b></td></tr>
<tr><td>FTP</td><td>TCP 21 (điều khiển), 20 (dữ liệu)</td><td>DHCP</td><td>67/68</td></tr>
<tr><td>SMTP</td><td>25; 465/587 (bảo mật)</td><td>Telnet / SSH</td><td>23 / 22</td></tr>
<tr><td>POP3 / IMAP</td><td>110 / 143</td><td>SNMP / SMB</td><td>162 / 445</td></tr>
</table>
`,
  quiz: [
    { q: 'Tên đầy đủ của mô hình OSI là?', o: ['Open Systems Interconnection Reference Model', 'Open System Interconnect Model', 'Open Systems Intercomm Reference Model', 'Organization Standard Interconnection'], a: 0 },
    { q: 'Chức năng định tuyến được thực hiện ở tầng nào của OSI?', o: ['Network', 'Transport', 'Data Link', 'Session'], a: 0 },
    { q: 'Địa chỉ MAC thuộc tầng nào của OSI?', o: ['Data Link', 'Network', 'Physical', 'Transport'], a: 0 },
    { q: 'Mã hóa/giải mã và nén dữ liệu thuộc chức năng tầng nào của OSI?', o: ['Presentation', 'Session', 'Application', 'Transport'], a: 0 },
    { q: 'Kiểm soát độ tin cậy của một kết nối là chức năng của tầng?', o: ['Transport', 'Network', 'Session', 'Physical'], a: 0 },
    { q: 'Switch hoạt động chủ yếu ở tầng nào?', o: ['Data Link', 'Network', 'Transport', 'Application'], a: 0 },
    { q: 'Các giao thức thuộc tầng Internet của TCP/IP là?', o: ['IP, ARP, ICMP, IGMP', 'TCP, ARP, ICMP, IGMP', 'IP, TCP, UDP, ICMP', 'IP, ARP, ICMP, SNMP'], a: 0 },
    { q: 'Tầng Application của TCP/IP tương ứng các tầng nào của OSI?', o: ['Session, Presentation, Application', 'Transport, Session, Application', 'Chỉ Application', 'Network, Transport, Application'], a: 0 },
    { q: 'Cổng chuẩn của DNS là?', o: ['UDP 53', 'TCP 25', 'UDP 67', 'TCP 110'], a: 0 },
    { q: 'Trong FTP, cổng TCP 21 và TCP 20 dùng cho?', o: ['21: luồng điều khiển, 20: luồng dữ liệu', '21: dữ liệu, 20: điều khiển', 'Cả hai dùng luân phiên', 'Cả hai chỉ dùng cho dữ liệu'], a: 0 },
    { q: 'Cổng nguồn và cổng đích có trong tiêu đề gói của giao thức nào?', o: ['TCP và UDP', 'IP và ICMP', 'ARP và IP', 'Chỉ TCP'], a: 0 },
    { q: 'ICMP header gồm các thành phần?', o: ['Type, Code, Checksum', 'Type, Flags, Checksum', 'Type, Code, Hashing', 'Source, Destination, TTL'], a: 0 },
  ]
});

LESSONS.push({
  id: 'atm2', subject: 'atm', chapter: 'a1',
  title: 'Yêu cầu và định hướng đảm bảo an toàn mạng',
  summary: '5 yêu cầu cơ bản + yêu cầu bổ sung, mô hình 3D, 5 bước nâng cao an toàn, chiến lược vs chiến thuật, liên kết yếu nhất, không có viên đạn bạc.',
  source: 'Slide ATM Chương 1, mục 1.2',
  html: `
<h2>1. Yêu cầu đảm bảo an toàn mạng</h2>
<p><b>An toàn mạng</b> liên quan đến bảo vệ <b>dữ liệu, phần cứng, phần mềm</b> trên mạng. 5 yêu cầu cơ bản:</p>
<table>
<tr><th>Yêu cầu</th><th>Ý nghĩa</th><th>Biện pháp</th></tr>
<tr><td><b>Bí mật</b> (Confidentiality)</td><td>Chỉ người có thẩm quyền được truy cập</td><td>Bảo vệ vật lý, mã hóa, lọc/xác thực (tường lửa, IDS/IPS)</td></tr>
<tr><td><b>Toàn vẹn</b> (Integrity)</td><td>Chỉ người có thẩm quyền được chỉnh sửa</td><td><b>Hàm băm, chữ ký số</b>, ràng buộc (mã hóa KHÔNG phải kỹ thuật toàn vẹn)</td></tr>
<tr><td><b>Sẵn dùng</b> (Availability)</td><td>Luôn sẵn sàng cho người dùng hợp pháp</td><td>Máy chủ dự phòng, cân bằng tải</td></tr>
<tr><td><b>Xác thực</b> (Authenticity)</td><td>Nguồn gốc tin cậy, xác minh được</td><td></td></tr>
<tr><td><b>Truy vết được</b> (Accountability)</td><td>Lưu trữ thông tin hoạt động để điều tra, quy trách nhiệm</td><td>Log</td></tr>
</table>
<p><b>Yêu cầu bổ sung:</b> Accuracy, Awareness, Non-repudiation, Completeness, Response, Consistency, Utility.</p>

<h2>2. Mô hình bảo mật 3 chữ D</h2>
<div class="flow"><span>Defense (Phòng thủ)</span><i>→</i><span>Deterrence (Răn đe)</span><i>→</i><span>Detection (Phát hiện)</span></div>
<ul>
<li><b>Phòng thủ</b>: phương thức <b>đầu tiên</b>, giảm khả năng xâm nhập thành công → giảm rủi ro, tiết kiệm chi phí cho các sự cố <b>không tránh được</b>. Biện pháp: tường lửa, ACL router, định tuyến tĩnh, bộ lọc spam/mã độc, kiểm soát thay đổi. Không nên là thành phần duy nhất.</li>
<li><b>Răn đe</b>: như luật hình sự – vi phạm sẽ bị trừng phạt. Biện pháp: email nhắc chính sách, danh sách web được phép, chương trình nâng cao ý thức, khuyến khích tuân thủ.</li>
<li><b>Phát hiện</b>: thiếu khâu này, chiến lược bỏ qua tội phạm đang diễn ra. Biện pháp: <b>ghi log</b>, <b>HIDS/NIDS</b>, báo cáo tổng hợp duyệt hàng ngày, trình bày với lãnh đạo.</li>
</ul>
<p>Ví dụ ngôi nhà có nhẫn kim cương: <b>khóa tốt</b> (phòng thủ), <b>luật/chó dữ</b> (răn đe), <b>camera, cảm biến</b> (phát hiện). Ba phương thức quan trọng ngang nhau; thiếu Răn đe → dễ bị tấn công nội bộ; thiếu Phát hiện → lỗi không ai biết; thiếu Phòng thủ → hứng mọi mối đe dọa.</p>

<h2>3. 5 bước nâng cao an toàn</h2>
<div class="flow"><span>Assets</span><i>→</i><span>Risks</span><i>→</i><span>Protections</span><i>→</i><span>Tools</span><i>→</i><span>Priorities</span></div>
<ol>
<li><b>Assets</b>: cái gì cần bảo vệ? (dữ liệu khách hàng, máy chủ, mạng…)</li>
<li><b>Risks</b>: đe dọa, lỗ hổng, rủi ro là gì? → phân tích rủi ro.</li>
<li><b>Protections</b>: xác định chính sách, tiến trình, kỹ thuật cung cấp mức bảo vệ phù hợp dựa trên mức rủi ro.</li>
<li><b>Tools</b>: cái gì sẽ được triển khai? → danh sách các bước bảo vệ.</li>
<li><b>Priorities</b>: thứ tự thực hiện khi không đủ nguồn lực (vd: tường lửa → cấu hình máy chủ web → mã hóa → bảo mật CSDL).</li>
</ol>

<h2>4. Các định hướng khác</h2>
<ul>
<li><b>Chiến lược bảo mật</b>: các thành phần <b>kiến trúc và chính sách</b> tạo kế hoạch hoàn chỉnh cho 3D – tính <b>chủ động (proactive)</b>.</li>
<li><b>Chiến thuật bảo mật</b>: các <b>hoạt động hàng ngày</b> của cá nhân và <b>công nghệ</b> – tính <b>phản ứng (reactive)</b>.</li>
<li><b>Liên kết yếu nhất (weakest link)</b>: điểm dễ tổn thương nhất, thường bị khai thác (cửa chính → cửa sổ → lối khác → mái, tường).</li>
<li><b>Không có "viên đạn bạc" (no silver bullet)</b>: không giải pháp đơn lẻ nào đảm bảo an toàn tuyệt đối → cần hệ thống giải pháp.</li>
<li><b>Quy trình nghiệp vụ + kiểm soát kỹ thuật</b>: chọn công cụ theo luồng nghiệp vụ; không đạt 100% an toàn nhưng "quản lý được rủi ro".</li>
</ul>
`,
  quiz: [
    { q: 'Yêu cầu nào đảm bảo hệ thống lưu thông tin hoạt động để điều tra, quy trách nhiệm?', o: ['Accountability (truy vết được)', 'Availability', 'Authenticity', 'Integrity'], a: 0 },
    { q: 'Kỹ thuật nào KHÔNG dùng để đảm bảo tính toàn vẹn?', o: ['Mã hóa', 'Hàm băm', 'Chữ ký số', 'Các ràng buộc'], a: 0 },
    { q: 'Đâu không phải yêu cầu bổ sung đảm bảo an toàn mạng?', o: ['Authenticity', 'Non-repudiation', 'Accuracy', 'Consistency'], a: 0, e: 'Authenticity là yêu cầu cơ bản.' },
    { q: 'Ba thành phần của mô hình 3D là?', o: ['Defense, Deterrence, Detection', 'Defend, Deter, Detect', 'Defense, Difference, Detection', 'Design, Deploy, Detect'], a: 0 },
    { q: 'Phương thức cần triển khai đầu tiên của mô hình 3D là?', o: ['Phòng thủ', 'Răn đe', 'Phát hiện', 'Ứng phó'], a: 0 },
    { q: 'Nếu thiếu khâu nào, chiến lược an ninh thường bỏ qua tội phạm đang diễn ra?', o: ['Phát hiện', 'Phòng thủ', 'Răn đe', 'Phục hồi'], a: 0 },
    { q: 'Sử dụng HIDS/NIDS và ghi log thuộc nhóm biện pháp nào?', o: ['Phát hiện', 'Phòng thủ', 'Răn đe', 'Chiến thuật'], a: 0 },
    { q: 'Email nhắc nhở nhân viên về chính sách bảo mật là biện pháp?', o: ['Răn đe', 'Phòng thủ', 'Phát hiện', 'Khắc phục'], a: 0 },
    { q: 'Thứ tự 5 bước nâng cao an toàn là?', o: ['Assets, Risks, Protections, Tools, Priorities', 'Risks, Assets, Tools, Protections, Priorities', 'Assets, Protections, Risks, Tools, Priorities', 'Priorities, Assets, Risks, Tools, Protections'], a: 0 },
    { q: 'Bước nào xác định chính sách, tiến trình, kỹ thuật cung cấp mức bảo vệ phù hợp dựa trên mức rủi ro?', o: ['Protections', 'Tools', 'Priorities', 'Assets'], a: 0 },
    { q: 'Chiến lược bảo mật gồm các thành phần nào?', o: ['Kiến trúc và chính sách', 'Hoạt động và công nghệ', 'Phần cứng và phần mềm', 'Con người và quy trình'], a: 0 },
    { q: 'Chiến thuật bảo mật có tính chất?', o: ['Phản ứng (reactive) – hoạt động hàng ngày', 'Chủ động (proactive)', 'Dài hạn, kiến trúc', 'Không cần thiết'], a: 0 },
    { q: 'Nguyên tắc "No silver bullet" nghĩa là?', o: ['Không có giải pháp đơn lẻ nào đảm bảo an toàn tuyệt đối', 'Luôn dùng sản phẩm all-in-one', 'Không cần tường lửa', 'Tấn công luôn nhắm liên kết yếu nhất'], a: 0 },
  ]
});

LESSONS.push({
  id: 'atm3', subject: 'atm', chapter: 'a1',
  title: 'Phân tích rủi ro, mô hình phòng thủ và thực tế tốt nhất',
  summary: 'Đe dọa – lỗ hổng – rủi ro, threat vector, 4 phương pháp đánh giá rủi ro, công thức rủi ro, ALE = SLE × ARO, Lollipop vs Onion, 11 best practices, kế hoạch bảo mật 7 bước.',
  source: 'Slide ATM Chương 1, mục 1.3–1.4',
  html: `
<h2>1. Định nghĩa</h2>
<ul>
<li><b>Đe dọa (threat)</b>: điều có thể xảy ra sai sót, gây thiệt hại cho tài sản.</li>
<li><b>Lỗ hổng (vulnerability)</b>: điểm yếu cho phép kẻ tấn công khai thác gây tổn hại thuộc tính an toàn.</li>
<li><b>Rủi ro (risk)</b>: chi phí khắc phục khi đe dọa khai thác thành công lỗ hổng = sự kết hợp <b>đe dọa + khai thác lỗ hổng + chi phí khắc phục</b>.</li>
</ul>
<p>Các khía cạnh của đe dọa: <b>threat vectors</b>, nguồn và đích đe dọa, loại tấn công, mã di động độc hại, <b>APT</b>, tấn công thủ công. <b>Threat vector</b> mô tả đe dọa là gì và đến từ đâu (vd email hấp dẫn đính kèm trojan). Bộ ba ví dụ (nguồn – đe dọa – đích): <i>Cleaning Staff – Fraud – Document</i>. Mức độ phổ biến: <b>Malware > Phishing > Botnets > DoS</b>.</p>

<h2>2. Phân tích rủi ro</h2>
<p>Cần thực hiện: phân tích & phân loại tài sản; xác định rủi ro cần tránh; lựa chọn và xếp trật tự biện pháp bảo vệ; cung cấp phương tiện <b>đo lường hiệu quả</b> kiến trúc bảo mật tổng thể.</p>
<p><b>4 phương pháp đánh giá rủi ro:</b> đường cơ sở (Baseline), không chính thức (Informal), phân tích chi tiết (Detailed risk analysis), <b>kết hợp (Combined)</b>.</p>
<div class="key"><b>Rủi ro = Xác suất xuất hiện (Đe dọa + Khai thác lỗ hổng) × Chi phí khắc phục tài sản hư hại</b><br>
<b>ALE = SLE × ARO</b> (Kỳ vọng tổn thất hàng năm = Kỳ vọng tổn thất đơn × Tỷ lệ xảy ra hàng năm)</div>

<h2>3. Mô hình phòng thủ</h2>
<div class="grid">
<div class="card"><h3>Lollipop (kẹo mút)</h3><p>Dùng <b>rộng rãi nhất</b>, gọi là <b>an toàn ngoại vi (perimeter security)</b>: vỏ cứng (tường lửa) bao nhân mềm. Hạn chế: vượt qua ngoại vi là truy cập được tất cả; không có nhiều mức bảo mật; không chống đe dọa <b>bên trong</b>.</p></div>
<div class="card"><h3>Onion (củ hành)</h3><p><b>Phòng thủ nhiều lớp / theo chiều sâu (Defense in depth)</b>: lớp ngoại vi → các lớp trung gian → tài sản. Khắc phục vấn đề bảo vệ <b>dự phòng</b> khi lớp <b>ngoại vi</b> bị phá vỡ.</p></div>
</div>

<h2>4. Các thực tế tốt nhất về phòng thủ mạng (Best practices)</h2>
<ol>
<li><b>Bảo mật môi trường vật lý</b> – khâu quan trọng <b>đầu tiên</b> (phòng có khóa, camera, mật khẩu khởi động/CMOS, cấm boot từ USB/CD).</li>
<li>Tăng cường an toàn hệ điều hành (tắt dịch vụ thừa giảm bề mặt tấn công, cấu hình an toàn, phân vùng mạng, hạn chế số quản trị viên).</li>
<li>Cập nhật bản vá (tự động, vá ngay lỗ hổng nghiêm trọng).</li>
<li>Phần mềm chống virus (cập nhật CSDL mẫu).</li>
<li>Phần mềm tường lửa (máy chủ/mạng nên dùng tường lửa cứng).</li>
<li>Quyền truy cập thư mục chia sẻ an toàn (hạn chế Everyone, truy cập không mật khẩu, full control).</li>
<li>Sử dụng mã hóa: SSH/RDP thay Telnet, FTPS thay FTP, HTTPS thay HTTP, VPN (IPSec, SSL/TLS), hệ thống file mã hóa.</li>
<li>Bảo mật ứng dụng.</li>
<li>Sao lưu hệ thống.</li>
<li>Phòng chống <b>đầu độc ARP</b>: bảng ARP tĩnh, giới hạn tốc độ cổng, <b>DHCP snooping + kiểm tra ARP động</b>.</li>
<li>Xây dựng <b>kế hoạch</b> bảo mật hệ thống (một phần của <b>chiến lược</b> bảo mật).</li>
</ol>
<h3>7 bước xây dựng kế hoạch bảo mật hệ thống</h3>
<ol>
<li>Kiểm kê tài sản cần bảo vệ.</li>
<li>Xác định giá trị từng tài sản và khả năng bị khai thác để tính mức rủi ro.</li>
<li>Lập kế hoạch tăng cường an toàn (rủi ro cao nhất được bảo vệ tốt nhất; mọi tài sản đạt mức cơ sở – baseline).</li>
<li>Phát triển công cụ, phương pháp bảo mật cơ sở (mẫu bảo mật cho máy trạm).</li>
<li>Dùng công cụ rà quét lỗ hổng kiểm tra cấu hình.</li>
<li>Kiểm tra định kỳ.</li>
<li>Thay đổi, cập nhật kế hoạch khi xuất hiện <b>sự cố và rủi ro mới</b>.</li>
</ol>
`,
  quiz: [
    { q: 'Sự kết hợp của đe dọa, khai thác lỗ hổng và chi phí khắc phục hậu quả được gọi là?', o: ['Rủi ro', 'Lỗ hổng', 'Sự cố', 'Threat vector'], a: 0 },
    { q: 'Công thức chung tính rủi ro là?', o: ['Rủi ro = Xác suất xuất hiện (Đe dọa + Khai thác lỗ hổng) × Chi phí khắc phục', 'Rủi ro = Đe dọa + Lỗ hổng', 'Rủi ro = (Xác suất Đe dọa + Lỗ hổng) × Chi phí', 'Rủi ro = Tài sản × Lỗ hổng'], a: 0 },
    { q: 'ALE được tính bằng?', o: ['SLE × ARO', 'SLE + ARO', 'ARO / SLE', 'Giá trị tài sản × Lỗ hổng'], a: 0 },
    { q: 'Đâu không phải phương pháp tiếp cận đánh giá rủi ro?', o: ['Phương pháp tích hợp', 'Phương pháp đường cơ sở', 'Phương pháp không chính thức', 'Phương pháp kết hợp'], a: 0 },
    { q: 'Mô hình Lollipop còn được biết như?', o: ['An toàn ngoại vi (perimeter security)', 'Phòng thủ theo chiều sâu', 'An toàn bên trong', 'Zero trust'], a: 0 },
    { q: 'Thiết bị điển hình trong mô hình kẹo mút là?', o: ['Tường lửa', 'IDS/IPS', 'Switch', 'Router'], a: 0 },
    { q: 'Mô hình phòng thủ nhiều lớp còn gọi là?', o: ['Mô hình củ hành (Defense in depth)', 'Mô hình kẹo mút', 'Mô hình 3D', 'Mô hình ngoại vi'], a: 0 },
    { q: 'Hạn chế lớn nhất của mô hình Lollipop là?', o: ['Không chống được đe dọa bên trong và không bảo vệ khi ngoại vi bị xuyên thủng', 'Quá đắt', 'Không dùng tường lửa', 'Quá nhiều lớp bảo vệ'], a: 0 },
    { q: 'Khâu quan trọng đầu tiên trong bảo mật hệ thống mạng (theo slide) là?', o: ['Bảo mật môi trường vật lý', 'Sử dụng tường lửa', 'Cập nhật bản vá', 'Sử dụng mã hóa'], a: 0 },
    { q: 'Biện pháp phòng chống đầu độc ARP là?', o: ['Bảng ARP tĩnh, giới hạn tốc độ cổng, DHCP snooping + kiểm tra ARP động', 'Dùng HTTPS', 'Tắt DNS', 'Tăng backlog TCP'], a: 0 },
    { q: 'Mức độ phổ biến của các đe dọa từ cao đến thấp là?', o: ['Malware, Phishing, Botnets, DoS', 'Phishing, Malware, DoS, Botnets', 'DoS, Malware, Phishing, Botnets', 'Malware, Botnets, Phishing, DoS'], a: 0 },
    { q: 'Tại sao cần thay đổi, cập nhật kế hoạch bảo mật hệ thống?', o: ['Do xuất hiện các sự cố bảo mật và rủi ro mới', 'Do hết năm tài chính', 'Do thay đổi nhân sự', 'Không cần cập nhật'], a: 0 },
    { q: 'Thay Telnet bằng giao thức nào để làm việc từ xa an toàn?', o: ['SSH hoặc Remote desktop', 'FTP', 'HTTP', 'SNMP'], a: 0 },
  ]
});

LESSONS.push({
  id: 'atm4', subject: 'atm', chapter: 'a1',
  title: 'Tổ chức, quản lý bảo mật',
  summary: 'Vị trí công việc bảo mật, đội phản ứng sự cố, phân tách nhiệm vụ, quản lý vận hành, quy trình & vòng đời bảo mật, nhận thức, bắt buộc thực thi, phân loại thông tin, tài liệu, kiểm toán.',
  source: 'Slide ATM Chương 1, mục 1.5',
  html: `
<h2>1. Các vấn đề của tổ chức, quản lý bảo mật</h2>
<p>Vai trò & trách nhiệm · Phân tách nhiệm vụ · Quản lý vận hành bảo mật · Quản lý vòng đời bảo mật · Nhận thức bảo mật · Bắt buộc thực thi · Phân loại thông tin · Xây dựng tài liệu · Kiểm toán bảo mật.</p>

<h2>2. Vị trí công việc bảo mật</h2>
<table>
<tr><th>Vị trí</th><th>Nhiệm vụ</th></tr>
<tr><td>Nhân viên bảo mật (Security officer)</td><td>Giao tiếp nhóm điều hành, quản lý chung đơn vị, nhân sự, ngân sách</td></tr>
<tr><td>Trưởng phòng bảo mật (Chief security officer)</td><td>Như trên, là thành viên nhóm điều hành</td></tr>
<tr><td>Giám đốc bảo mật (Security manager)</td><td>Điều phối nhân viên kỹ thuật; ra quyết định khi có tấn công</td></tr>
<tr><td>Kiến trúc sư bảo mật (Security architect)</td><td>Lập kế hoạch hạ tầng an ninh, chính sách, tiêu chuẩn</td></tr>
<tr><td>Nhân viên bảo mật cơ sở (Facility security officer)</td><td>Chịu trách nhiệm khu vực, phản hồi đầu tiên khi có sự cố</td></tr>
<tr><td>Quản trị viên bảo mật (Security administrator)</td><td>Quản lý tường lửa, ACL router, chống virus, lọc thư rác</td></tr>
</table>
<h3>Đội phản ứng sự cố ATTT (Security Incident Response Team)</h3>
<p>Tên gọi khác: <b>SRT</b> (Security Response Team), <b>CIRT</b> (Computer Incident Response Team), <b>IRT</b> (Incident Response Team). Xử lý: xâm nhập thù địch, phần mềm gây hại, điều tra nhân sự vi phạm, virus/mã độc, lỗi phần mềm/mất mạng, hợp tác điều tra quốc tế, thu thập bằng chứng theo lệnh tòa, hoạt động bất hợp pháp như vi phạm bản quyền phần mềm.</p>

<h2>3. Phân tách nhiệm vụ và quản lý vận hành</h2>
<ul>
<li>Phân tách vai trò CNTT để tránh 1 người quyết định tất cả (người nhập ≠ người kiểm tra dữ liệu; người viết mã ≠ người test).</li>
<li>Trong quản trị hệ thống: tránh tình trạng <b>"siêu quản trị viên"</b>.</li>
<li>Quản lý vận hành: phân công rõ (ma trận trách nhiệm: Owner, Admin, O/S, Application, Level 1–3), bảo mật trong từng giai đoạn dự án, <b>ủy ban bảo mật</b>.</li>
</ul>

<h2>4. Quy trình và vòng đời bảo mật</h2>
<div class="grid">
<div class="card"><h3>Quy trình bảo mật (4 giai đoạn)</h3><p><b>Initiation → Design → Implementation → Testing</b></p></div>
<div class="card"><h3>Vòng đời bảo mật (4 giai đoạn)</h3><p><b>Assessment</b> (kiểm kê, đánh giá rủi ro) → <b>Policies</b> (chính sách, kế hoạch) → <b>Hardening</b> (triển khai biện pháp) → <b>Audit</b> (kiểm tra kết quả)</p></div>
</div>

<h2>5. Các vấn đề khác</h2>
<ul>
<li><b>Nhận thức bảo mật</b>: giảm tấn công khai thác yếu tố <b>người dùng</b>; mức cơ bản (nhân viên, quản lý) và chuyên sâu (nhân viên bảo mật).</li>
<li><b>Bắt buộc thực thi (Enforcement)</b>: cho nhà cung cấp, cho nhân viên, dựa trên phần mềm (vd bắt đổi mật khẩu định kỳ).</li>
<li><b>Phân loại thông tin</b>: Personal, Public, Confidential, Proprietary, Secret.</li>
<li><b>Tài liệu bảo mật</b>: phạm vi, người đọc, yêu cầu nghiệp vụ, mục đích, giả thiết, chi tiết hệ thống.</li>
<li><b>Kiểm toán bảo mật</b>: kiểm tra tuân thủ chính sách; kiểm tra tính dư thừa, phòng thủ nhiều lớp (tường lửa + IDS/IPS), bảo mật vật lý, truy cập từ xa (VPN), chính sách của tổ chức.</li>
</ul>
`,
  quiz: [
    { q: 'Phân tách nhiệm vụ trong quản trị hệ thống để tránh tình trạng?', o: ['"Siêu quản trị viên"', 'Mất kiểm soát', 'Thiếu trách nhiệm', 'Siêu quyền lực'], a: 0 },
    { q: 'Đâu không phải tên viết tắt đúng của Đội phản ứng sự cố trong slide?', o: ['SIRT', 'SRT', 'CIRT', 'IRT'], a: 0 },
    { q: 'Thứ tự đúng của vòng đời bảo mật là?', o: ['Assessment, Policies, Hardening, Audit', 'Policies, Assessment, Hardening, Audit', 'Assessment, Hardening, Policies, Audit', 'Hardening, Audit, Assessment, Policies'], a: 0 },
    { q: 'Thứ tự các giai đoạn của quy trình bảo mật là?', o: ['Initiation, Design, Implementation, Testing', 'Design, Initiation, Testing, Implementation', 'Assessment, Design, Implementation, Audit', 'Initiation, Testing, Design, Implementation'], a: 0 },
    { q: 'Vị trí quản lý tường lửa, ACL router, hệ thống chống virus là?', o: ['Quản trị viên bảo mật', 'Kiến trúc sư bảo mật', 'Trưởng phòng bảo mật', 'Nhân viên bảo mật cơ sở'], a: 0 },
    { q: 'Vị trí lập kế hoạch hạ tầng an ninh, chính sách, tiêu chuẩn là?', o: ['Kiến trúc sư bảo mật', 'Quản trị viên bảo mật', 'Nhân viên bảo mật cơ sở', 'Level 1 support'], a: 0 },
    { q: 'Nâng cao nhận thức bảo mật giúp giảm thiểu dạng tấn công khai thác yếu tố?', o: ['Người dùng', 'Phần cứng', 'Hệ điều hành', 'Mạng'], a: 0 },
    { q: 'Bắt buộc đổi mật khẩu định kỳ là dạng bắt buộc thực thi nào?', o: ['Dựa trên phần mềm', 'Cho nhà cung cấp', 'Cho nhân viên', 'Không phải bắt buộc thực thi'], a: 0 },
    { q: 'Kiểm toán bảo mật là?', o: ['Kiểm tra việc tuân thủ chính sách, quy định bảo mật trong tổ chức', 'Mua thiết bị bảo mật', 'Tấn công thử hệ thống', 'Viết mã an toàn'], a: 0 },
    { q: 'Các vấn đề liên quan tổ chức, quản lý bảo mật bao gồm?', o: ['Quản lý vận hành bảo mật, quản lý vòng đời bảo mật, bắt buộc thực thi', 'Mã hóa, băm, chữ ký số', 'Định tuyến, chuyển mạch, NAT', 'SYN scan, FIN scan, XMAS scan'], a: 0 },
  ]
});

/* ================= CHƯƠNG 2 ================= */
LESSONS.push({
  id: 'atm5', subject: 'atm', chapter: 'a2',
  title: 'Lỗ hổng giao thức HTTP, FTP, SMTP',
  summary: 'OWASP Top 10, rò rỉ dữ liệu HTTP, tấn công HTTP Host header, HTTP request smuggling; hạn chế của FTP và FTPS/SFTP; nguy cơ SMTP, SPF/DKIM/Sender-ID.',
  source: 'Slide ATM Chương 2, mục 2.1',
  html: `
<h2>1. HTTP/HTTPS</h2>
<ul>
<li>HTTP: giao thức tầng ứng dụng truyền siêu văn bản, cổng <b>80</b>, kiểu <b>request–response</b> trong mô hình client–server. Phương thức phổ biến: <b>GET, POST, HEAD</b>.</li>
<li>HTTPS = HTTP over SSL/TLS, cổng <b>443</b>.</li>
<li><b>OWASP Top 10 2021</b>: A01 Broken Access Control, A02 <b>Cryptographic Failures</b>, A03 <b>Injection</b>, A04 <b>Insecure Design</b>, A05 <b>Security Misconfiguration</b>, A06 Vulnerable & Outdated Components, A07 Identification & Authentication Failures, A08 Software & Data Integrity Failures, A09 Logging & Monitoring Failures, A10 SSRF.</li>
</ul>
<h3>Lỗ hổng HTTP gây rò rỉ dữ liệu</h3>
<p>HTTP truyền <b>dạng rõ</b> → nghe lén. Ngoài ra: rò rỉ do <b>không loại bỏ nội dung nội bộ khỏi nội dung công cộng</b>; cấu hình không an toàn; lỗi thiết kế; thông báo lỗi/gỡ rối.<br>
<b>Phòng chống:</b> dùng HTTPS; hạn chế thông báo lỗi chi tiết; loại bỏ thông tin nhạy cảm nhúng trong code; loại bỏ file backup lưu tự động khi triển khai.</p>
<h3>Tấn công HTTP Host header</h3>
<p>Host header bắt buộc trong HTTP/1.1, giúp nhận dạng thành phần trên <b>máy chủ</b> mà <b>máy khách</b> giao tiếp. Các dạng khai thác: <b>Password reset poisoning, Web cache poisoning</b>, bỏ qua xác thực, <b>Virtual host brute-forcing</b>, <b>Routing-based SSRF</b>, tấn công trạng thái kết nối, SQLi…<br>
<b>Phòng chống:</b> dùng URL tuyệt đối trong file cấu hình; xác minh Host header bằng <b>danh sách trắng</b>; không hỗ trợ ghi đè (X-Forwarded-Host); whitelist tên miền; không host trang nội bộ cùng máy chủ (cùng IP) với trang công cộng.</p>
<h3>HTTP request smuggling (chuyển lậu yêu cầu)</h3>
<p>Can thiệp chuỗi request do HTTP có 2 cách kết thúc body: <b>Content-Length</b> và <b>Transfer-Encoding: chunked</b>. Xảy ra khi <b>máy chủ front-end và back-end</b> xử lý khác nhau. Phòng: dùng nhất quán HTTP/2; front-end chuẩn hóa request mơ hồ; back-end từ chối request mơ hồ.</p>

<h2>2. FTP</h2>
<ul>
<li>Chạy trên TCP: cổng <b>21 – luồng điều khiển</b>, cổng <b>20 – luồng dữ liệu</b>.</li>
<li>Hạn chế: truyền <b>dạng rõ</b>; <b>không đảm bảo toàn vẹn file</b>; dùng nhiều kết nối → cấu hình tường lửa phức tạp.</li>
<li>Thay thế an toàn: <b>FTPS</b> (FTP over SSL/TLS), FTP over HTTPS, <b>SFTP (SSH File Transfer Protocol)</b>. Phần mềm: FileZilla, WinSCP, OpenSSH/Bitvise, Core FTP, CuteFTP, CrossFTP.</li>
</ul>

<h2>3. SMTP và dịch vụ email</h2>
<ul>
<li>SMTP: gửi/nhận email, cổng <b>25</b> (không bảo mật), <b>587/465</b> (bảo mật). ESMTP mở rộng (MIME, xác thực). Máy chủ email cần bản ghi <b>MX</b>.</li>
<li>Gửi từ A sang B dùng <b>SMTP</b>, người nhận tải về dùng <b>POP3</b>/IMAP.</li>
<li>Nguy cơ: truy cập trái phép & rò rỉ; <b>thư rác và phishing</b> (lạm dụng tính năng <b>Relay</b>); <b>mã độc lây qua email</b>; DoS.</li>
<li>Tăng cường: SMTPS (SMTP over SSL/TLS), S/MIME; xác thực tài khoản, cấm relay từ ngoài; <b>xác thực tên miền gửi: Sender-ID, SPF, DKIM</b>; giới hạn IP truy cập.</li>
</ul>
`,
  quiz: [
    { q: 'Thứ tự đúng A02–A05 của OWASP Top 10 2021 là?', o: ['Cryptographic Failures, Injection, Insecure Design, Security Misconfiguration', 'Injection, Cryptographic Failures, Insecure Design, Security Misconfiguration', 'Injection, Insecure Design, Cryptographic Failures, Security Misconfiguration', 'Insecure Design, Injection, Security Misconfiguration, Cryptographic Failures'], a: 0 },
    { q: 'Các phương thức HTTP phổ biến nhất là?', o: ['GET, POST, HEAD', 'GET, PUT, DELETE', 'POST, PATCH, TRACE', 'CONNECT, OPTIONS, GET'], a: 0 },
    { q: 'Một dạng lỗ hổng HTTP gây rò rỉ dữ liệu là?', o: ['Không loại bỏ các nội dung nội bộ khỏi nội dung công cộng', 'Dùng HTTPS', 'Cấu hình theo hướng dẫn', 'Loại bỏ file backup'], a: 0 },
    { q: 'HTTP Host header giúp nhận dạng thành phần trên … mà … giao tiếp?', o: ['máy chủ / máy khách', 'proxy / máy khách', 'máy khách / máy chủ', 'proxy / máy chủ'], a: 0 },
    { q: 'Đâu là các dạng khai thác HTTP Host header?', o: ['Password reset poisoning, web cache poisoning, virtual host brute-forcing', 'SYN flood, land attack, smurf', 'ARP spoofing, MAC flooding', 'DNS tunneling, NXDOMAIN'], a: 0 },
    { q: 'Biện pháp nào KHÔNG phải phòng chống khai thác Host header (theo slide)?', o: ['Sử dụng blacklist các tên miền không được phép', 'Xác minh Host header bằng danh sách trắng', 'Không hỗ trợ X-Forwarded-Host', 'Không host trang nội bộ cùng IP với trang công cộng'], a: 0 },
    { q: 'HTTP request smuggling thường xảy ra khi?', o: ['Máy chủ front-end và back-end xử lý request HTTP khác nhau', 'Máy khách dùng HTTPS', 'DNS bị giả mạo', 'Cổng 80 bị đóng'], a: 0 },
    { q: 'Hai cách kết thúc request bị lợi dụng trong request smuggling là?', o: ['Content-Length và Transfer-Encoding: chunked', 'Cookie và Session', 'GET và POST', 'Host và Referer'], a: 0 },
    { q: 'Một hạn chế của FTP là?', o: ['Không hỗ trợ cơ chế đảm bảo toàn vẹn file', 'Chỉ dùng 1 kết nối nên chậm', 'Không truyền được file lớn', 'Luôn mã hóa nên chậm'], a: 0 },
    { q: 'SFTP là viết tắt của?', o: ['SSH File Transfer Protocol', 'Secure FTP over SSL', 'Simple File Transfer Protocol', 'Safe File Transfer Protocol'], a: 0 },
    { q: 'Các cổng chuẩn của SMTP gồm?', o: ['25, 465 và 587', '21, 22, 23', '110, 143, 993', '80, 443, 8080'], a: 0 },
    { q: 'Tin tặc thường lợi dụng tính năng nào của máy chủ SMTP để gửi thư rác?', o: ['Relay', 'MX', 'STARTTLS', 'DKIM'], a: 0 },
    { q: 'Các biện pháp xác thực tên miền gửi email là?', o: ['Sender-ID, SPF, DKIM', 'DNSSEC, TLS, SSH', 'WEP, WPA, WPA2', 'IPSec, L2TP, PPTP'], a: 0 },
    { q: 'Người dùng ở máy chủ A gửi email đến hộp thư máy chủ B, người nhận tải thư về máy. Các giao thức dùng là?', o: ['SMTP, POP3', 'POP3, SMTP', 'HTTP, FTP', 'IMAP, DNS'], a: 0 },
  ]
});

LESSONS.push({
  id: 'atm6', subject: 'atm', chapter: 'a2',
  title: 'Giao thức DNS: lỗ hổng, tấn công và DNSSEC',
  summary: 'Mô hình cây, loại máy chủ tên miền, bản ghi (A, AAAA, NS, MX, PTR…), DNS tunneling, amplification/reflection, flood, spoofing/cache poisoning, NXDOMAIN, DNSSEC.',
  source: 'Slide ATM Chương 2, mục 2.1',
  html: `
<h2>1. Tổng quan DNS</h2>
<ul>
<li>Chuyển tên miền dễ nhớ ↔ địa chỉ IP; cổng chuẩn <b>UDP 53</b>; quản lý theo <b>mô hình cây</b> (root → các mức).</li>
<li>Trong <code>www.google.com</code>: <b>google</b> là domain-name, com là TLD.</li>
<li>Máy chủ tên miền: <b>có thẩm quyền (Authoritative)</b> – trả lời từ dữ liệu gốc của Zone; <b>Primary/Secondary</b> – Primary lưu và cho cập nhật Zone gốc, Secondary nhận cập nhật đảm bảo sẵn dùng; <b>Recursive/Caching</b> – trung gian truy vấn, lưu kết quả gần đây.</li>
</ul>
<table>
<tr><th>Bản ghi</th><th>Ý nghĩa</th></tr>
<tr><td>A / AAAA</td><td>Tên miền → IPv4 / IPv6</td></tr>
<tr><td><b>NS</b></td><td>Máy chủ tên miền có thẩm quyền</td></tr>
<tr><td><b>MX</b></td><td>Máy chủ email (vd <code>ptit.edu.vn MX preference=1, mail exchanger=...</code>)</td></tr>
<tr><td><b>PTR</b></td><td>IP → tên miền (tra cứu ngược)</td></tr>
<tr><td>CNAME, SOA, SRV, TXT</td><td>Bí danh, thông tin vùng, dịch vụ, văn bản (SPF…)</td></tr>
</table>
<p>Truy vấn máy chủ email: <code>ptit.edu.vn, type=MX, class=IN</code>; máy chủ có thẩm quyền: <code>type=NS</code>.</p>

<h2>2. Các tấn công vào DNS</h2>
<table>
<tr><th>Tấn công</th><th>Mô tả</th><th>Phòng chống</th></tr>
<tr><td><b>DNS Tunneling</b></td><td>Mã hóa thông tin giao thức/ứng dụng khác trong truy vấn và trả lời DNS → đường hầm giữa máy bị nhiễm và máy chủ tin tặc, vượt tường lửa. Mục đích: <b>đánh cắp dữ liệu, kênh C2 cho botnet, IP-over-DNS</b> phát tán mã độc.</td><td>Phát hiện bất thường, phân tích payload, giới hạn tần suất truy vấn mỗi host, IDS, công cụ giám sát DNS (<b>không phải</b> tường lửa)</td></tr>
<tr><td><b>DNS Amplification</b> (DNS Reflection)</td><td><b>DDoS</b>: gửi truy vấn đến DNS mở với IP nguồn giả là nạn nhân; trả lời lớn hơn nhiều lần → ngập nạn nhân</td><td>Giám sát bất thường; DNS cục bộ chỉ nhận truy vấn từ mạng nội bộ; dịch vụ chống DDoS bên thứ ba</td></tr>
<tr><td><b>DNS Flood</b></td><td>Gửi lượng truy vấn rất lớn gây đình trệ hệ thống DNS (thường botnet)</td><td></td></tr>
<tr><td><b>DNS Spoofing / Cache poisoning</b></td><td>Sửa bản ghi DNS để <b>tái định hướng</b> người dùng đến trang giả mạo; bằng cách chiếm máy chủ tên miền hoặc MITM chèn trả lời giả vào cache</td><td><b>DNSSEC</b>; chỉ nhận truy vấn nội bộ; điều chỉnh TTL</td></tr>
<tr><td><b>NXDOMAIN</b></td><td>Gửi rất nhiều truy vấn tên miền <b>không tồn tại</b> → quá tải DNS</td><td></td></tr>
</table>
<div class="key"><b>DNSSEC</b> (DNS Security Extensions): dùng <b>chữ ký số</b> đảm bảo tính hợp lệ/toàn vẹn của dữ liệu DNS, ký số tại tất cả các bước truy vấn.</div>
`,
  quiz: [
    { q: 'Bản ghi ánh xạ địa chỉ IP sang tên miền là?', o: ['PTR', 'A', 'AAAA', 'SRV'], a: 0 },
    { q: 'Bản ghi máy chủ tên miền có thẩm quyền và bản ghi máy chủ email lần lượt là?', o: ['NS / MX', 'MX / NS', 'A / MX', 'SRV / NS'], a: 0 },
    { q: 'Truy vấn tìm máy chủ email của ptit.edu.vn là?', o: ['ptit.edu.vn, type=MX, class=IN', 'ptit.edu.vn, type=NS, class=IN', 'ptit.edu.vn, type=A, class=IN', 'ptit.edu.vn, type=PTR, class=IN'], a: 0 },
    { q: 'Trong www.google.com, thành phần domain-name là?', o: ['google', 'www', 'com', 'www.google'], a: 0 },
    { q: 'Kỹ thuật mã hóa thông tin của giao thức khác trong truy vấn/trả lời DNS là?', o: ['DNS Tunneling', 'DNS Amplification', 'NXDOMAIN', 'DNS Flood'], a: 0 },
    { q: 'Đâu không phải mục đích của DNS tunneling?', o: ['Gây ngập lụt máy chủ DNS', 'Đánh cắp dữ liệu', 'Thiết lập kênh C2 cho botnet', 'IP-over-DNS phát tán mã độc'], a: 0 },
    { q: 'Đâu không phải biện pháp phòng chống DNS tunneling?', o: ['Sử dụng tường lửa', 'Phát hiện bất thường', 'Phân tích payload', 'Sử dụng IDS'], a: 0 },
    { q: 'Tấn công khuếch đại DNS là dạng tấn công?', o: ['DDoS', 'MITM', 'Spoofing', 'Phishing'], a: 0 },
    { q: 'Một dạng của tấn công khuếch đại DNS là?', o: ['DNS Reflection', 'DNS Tunneling', 'Zone transfer', 'Cache snooping'], a: 0 },
    { q: 'Gửi rất nhiều truy vấn tên miền không tồn tại là tấn công?', o: ['NXDOMAIN', 'DNS Spoofing', 'DNS Tunneling', 'Smurf'], a: 0 },
    { q: 'Sửa bản ghi DNS để tái định hướng người dùng đến trang giả mạo là?', o: ['DNS Spoofing / cache poisoning', 'DNS Flood', 'NXDOMAIN', 'DNS Amplification'], a: 0 },
    { q: 'DNSSEC bảo vệ DNS bằng cách?', o: ['Dùng chữ ký số đảm bảo tính hợp lệ, toàn vẹn dữ liệu DNS', 'Mã hóa toàn bộ lưu lượng bằng AES', 'Chặn cổng 53', 'Dùng tường lửa'], a: 0 },
  ]
});

LESSONS.push({
  id: 'atm7', subject: 'atm', chapter: 'a2',
  title: 'Tấn công TCP/UDP, DHCP, ICMP, ARP',
  summary: 'SYN flood và phòng chống, land attack, port scanning, sequence prediction; UDP flood/amplification; DHCP starvation/spoofing; ping of death, smurf; ARP spoofing.',
  source: 'Slide ATM Chương 2, mục 2.1',
  html: `
<h2>1. Tấn công giao thức TCP</h2>
<ul>
<li><b>TCP SYN flood</b>: gây ngập gói mở kết nối, khai thác <b>bắt tay 3 bước</b>. Kẻ tấn công gửi nhiều SYN (thường IP giả), nạn nhân trả SYN-ACK và giữ chỗ trong <b>bảng kết nối</b> chờ ACK không bao giờ đến → cạn <b>bộ nhớ bảng kết nối</b>, từ chối người dùng hợp pháp.<br>
Phòng chống: <b>lọc</b> (chống giả mạo địa chỉ), <b>tăng Backlog</b>, <b>giảm SYN-RECEIVED timer</b>, <b>SYN cache</b>, <b>tường lửa và proxy</b>.</li>
<li><b>TCP land attack</b>: gói giả có địa chỉ <b>nguồn và đích đều là nạn nhân</b>, cùng cổng → HĐH lỗi (WinXP, 2003) có thể treo.</li>
<li><b>TCP port scanning</b>: tìm thông tin hệ thống, dịch vụ đang hoạt động.</li>
<li><b>TCP sequence number prediction/generation</b>: dự đoán số thứ tự gói để làm giả gói, chiếm phiên.</li>
</ul>
<h2>2. UDP</h2>
<p><b>UDP flood</b> và <b>UDP-based amplification</b> (lợi dụng dịch vụ UDP trả lời lớn hơn yêu cầu, IP nguồn giả).</p>
<h2>3. DHCP</h2>
<p>Cấp phát IP tự động cùng subnet mask, gateway; mục đích quan trọng nhất: tránh 2 máy trùng IP. Tấn công: <b>DHCP Starvation</b> (xin hết địa chỉ trong pool bằng MAC giả) và <b>DHCP Spoofing</b> (máy chủ DHCP giả cấp gateway/DNS độc hại). Phòng: <b>DHCP snooping</b>, port security.</p>
<h2>4. ICMP</h2>
<p>Router dùng gửi thông báo lỗi, kiểm tra kết nối (ping). Tấn công: <b>Ping of death</b> (gói ICMP quá kích thước) và <b>Smurf</b> (ping broadcast với IP nguồn giả là nạn nhân).</p>
<h2>5. ARP</h2>
<p>Chuyển địa chỉ tầng mạng sang tầng liên kết (IP → MAC); IPv6 dùng <b>NDP</b>. <b>ARP spoofing / cache poisoning / poison routing</b>: gửi ARP giả để gắn MAC kẻ tấn công với IP khác (vd gateway) → chặn, sửa, dừng lưu lượng; thường mở đầu cho <b>MITM</b>, DoS, chiếm phiên. Chỉ thực hiện được khi kẻ tấn công ở cùng phân đoạn LAN.</p>
`,
  quiz: [
    { q: 'Kỹ thuật gây ngập gói mở kết nối TCP khai thác bắt tay 3 bước là?', o: ['TCP SYN flood', 'TCP land attack', 'Smurf', 'Ping of death'], a: 0 },
    { q: 'Tài nguyên bị cạn kiệt trong SYN flood là?', o: ['Bộ nhớ bảng kết nối', 'Ổ cứng', 'CPU của router', 'Băng thông DNS'], a: 0 },
    { q: 'Biện pháp phòng chống SYN flood là?', o: ['Tăng Backlog, giảm SYN-RECEIVED timer, SYN cache, tường lửa/proxy', 'Dùng DNSSEC', 'Bảng ARP tĩnh', 'Dùng SPF'], a: 0 },
    { q: 'Tấn công gửi gói có địa chỉ nguồn và đích đều là nạn nhân là?', o: ['TCP land attack', 'SYN flood', 'Smurf', 'DHCP starvation'], a: 0 },
    { q: 'Tấn công dự đoán số thứ tự gói trong kết nối TCP là?', o: ['TCP sequence number prediction', 'TCP sequence generation', 'TCP SYN flood', 'TCP port scanning'], a: 0 },
    { q: 'Đâu không phải dạng tấn công TCP trong slide?', o: ['TCP sequence attack', 'TCP port scanning', 'TCP SYN flood', 'TCP land attack'], a: 0 },
    { q: 'Giao thức cấp phát IP tự động kèm subnet mask, gateway là?', o: ['DHCP', 'ARP', 'DNS', 'ICMP'], a: 0 },
    { q: 'Hai dạng tấn công DHCP được nêu là?', o: ['Starvation và Spoofing', 'Flooding và Caching', 'Poisoning và Tunneling', 'Smurf và Land'], a: 0 },
    { q: 'Các dạng tấn công vào ICMP là?', o: ['Ping of death, Smurf', 'SYN flood, Land', 'Starvation, Spoofing', 'Tunneling, NXDOMAIN'], a: 0 },
    { q: 'ARP chuyển địa chỉ … sang địa chỉ …?', o: ['IP / MAC', 'MAC / IP', 'Tên miền / IP', 'IP / cổng'], a: 0 },
    { q: 'Tấn công giả mạo ARP thường được dùng để thực hiện?', o: ['Tấn công người đứng giữa (MITM)', 'DNS tunneling', 'SQL injection', 'Brute-force mật khẩu'], a: 0 },
    { q: 'Với IPv6, chức năng của ARP do giao thức nào đảm nhiệm?', o: ['NDP', 'ICMP', 'DHCPv6', 'IGMP'], a: 0 },
  ]
});

LESSONS.push({
  id: 'atm8', subject: 'atm', chapter: 'a2',
  title: 'Giao thức định tuyến và lỗ hổng thiết bị mạng',
  summary: 'Phân loại giao thức định tuyến, RIP (15 hop), OSPF (link-state, Dijkstra), tấn công DoS/PMA/RTP/HAR/PA; tấn công switch (MAC flooding, MAC spoofing) và wifi router.',
  source: 'Slide ATM Chương 2, mục 2.1–2.2',
  html: `
<h2>1. Giao thức định tuyến</h2>
<p>Quy định cách router trao đổi thông tin để chọn tuyến. Loại: <b>Distance vector, Link state, Hybrid, Path vector</b>. Nội miền: RIP, OSPF, IGRP, EIGRP…; ngoài miền: <b>BGP, EGP</b>.</p>
<div class="grid">
<div class="card"><h3>RIP</h3><p><b>Distance-vector</b>, thước đo là <b>số hop</b>; tối đa <b>15 hop</b> (16 = không tới được). Cập nhật định kỳ toàn bộ bảng, tin router lân cận ("định tuyến theo tin đồn"). Phiên bản RIPv1, RIPv2, RIPng. Ưu: đơn giản, dễ triển khai. Nhược: mở rộng hạn chế, vòng lặp, <b>bảo mật yếu</b> (dễ giả mạo).</p></div>
<div class="card"><h3>OSPF</h3><p><b>Link-state</b>, thuật toán <b>Dijkstra</b> (đường ngắn nhất). Thuật ngữ: Router ID, priority, DR/BDR, LSA, LSR, LSU, DBD. Trạng thái: Down → Init → 2-Way → Exstart → Exchange → Loading → <b>Full</b>.</p></div>
</div>
<h3>Tấn công lên giao thức định tuyến</h3>
<ul>
<li><b>DoS/DDoS</b>: tràn ngập yêu cầu (vd ICMP) làm router/mạng tê liệt.</li>
<li><b>PMA</b> (Packet Mistreating Attacks): gói xử lý sai, chèn mã độc, tạo vòng lặp.</li>
<li><b>RTP</b> (Routing Table Poisoning): đầu độc bảng định tuyến bằng thông tin sai.</li>
<li><b>HAR</b> (Hit and Run): tấn công thử nghiệm, chèn dữ liệu độc rồi rút.</li>
<li><b>PA</b> (Persistent Attacks): tiêm liên tục cho đến khi đạt mục tiêu.</li>
</ul>
<h2>2. Switch</h2>
<p>Hoạt động tầng <b>Data Link</b>, chuyển tiếp theo MAC, full duplex, hỗ trợ VLAN. Tấn công phổ biến: <b>ARP Spoofing, DHCP Server Spoofing, MAC flooding/CAM table overflow, MAC Spoofing</b>.</p>
<ul>
<li><b>MAC flooding</b>: gửi rất nhiều MAC nguồn giả làm đầy bảng CAM → switch phát mọi khung ra tất cả cổng như hub → kẻ tấn công nghe lén được.</li>
<li><b>MAC spoofing</b>: dùng MAC của thiết bị hợp pháp → chuyển hướng lưu lượng về kẻ tấn công.</li>
</ul>
<h2>3. Wifi router</h2>
<p>Nghe lén; router giả mạo; <b>Wi-Fi phishing & evil twins</b> (SSID trùng router hợp pháp); <b>spoofing</b> (MAC address spoofing, frame spoofing, IP spoofing, data replay, authentication replay); <b>encryption cracking</b> (WEP, WPA yếu → nên dùng WPA2, WPA3).</p>
`,
  quiz: [
    { q: 'Số hop tối đa của RIP là?', o: ['15', '16', '10', '255'], a: 0 },
    { q: 'OSPF là giao thức định tuyến dạng?', o: ['Link state, dùng thuật toán Dijkstra', 'Distance vector', 'Path vector', 'Hybrid'], a: 0 },
    { q: 'Tên đúng các loại giao thức định tuyến là?', o: ['Distance vector, Link state, Hybrid, Path vector', 'Route vector, Link state, Hybrid, Path vector', 'Distance vector, Link station, Integrated, Path vector', 'Static, Dynamic, Hybrid, Default'], a: 0 },
    { q: 'Nhược điểm bảo mật của RIP là?', o: ['Không có tính năng bảo mật gốc, dễ bị giả mạo', 'Mã hóa quá mạnh', 'Hội tụ quá chậm', 'Không hỗ trợ IPv4'], a: 0 },
    { q: 'Trạng thái OSPF mà sau đó định tuyến mới bắt đầu là?', o: ['Full', 'Exchange', 'Loading', '2-Way'], a: 0 },
    { q: 'Tấn công đầu độc bảng định tuyến của router là?', o: ['Routing Table Poisoning (RTP)', 'Hit and Run', 'Persistent Attack', 'Packet Mistreating'], a: 0 },
    { q: 'Tấn công chèn dữ liệu độc liên tục vào router cho đến khi đạt mục tiêu là?', o: ['Persistent Attacks', 'Hit and Run', 'PMA', 'RTP'], a: 0 },
    { q: 'Làm đầy bảng CAM của switch bằng MAC giả là tấn công?', o: ['MAC flooding / CAM table overflow', 'MAC spoofing', 'ARP spoofing', 'VLAN hopping'], a: 0 },
    { q: 'Đâu không phải tấn công phổ biến vào switch trong slide?', o: ['MAC cache spoofing', 'MAC flooding', 'ARP Spoofing', 'DHCP Server Spoofing'], a: 0 },
    { q: 'Router giả có SSID trùng router hợp pháp để lừa người dùng gọi là?', o: ['Evil twin', 'Hit and Run', 'Smurf', 'NXDOMAIN'], a: 0 },
    { q: 'Đâu không phải dạng wifi spoofing trong slide?', o: ['Packet replay', 'Data replay', 'Authentication replay', 'Frame spoofing'], a: 0 },
    { q: 'Giao thức bảo mật wifi nên dùng thay WEP/WPA là?', o: ['WPA2, WPA3', 'WEP2', 'TKIP', 'Telnet'], a: 0 },
  ]
});
