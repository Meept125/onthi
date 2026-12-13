/* MÔN AN TOÀN MẠNG - CHƯƠNG 3, 4 */
window.LESSONS = window.LESSONS || [];

LESSONS.push({
  id: 'atm9', subject: 'atm', chapter: 'a3',
  title: 'Ethical hacking và kỹ thuật do thám',
  summary: 'Ethical hacking, ưu/nhược của hacking, công cụ, 6 giai đoạn; do thám 7 bước, chủ động/thụ động, do thám DNS, whois, Google dorking, Shodan.',
  source: 'Slide ATM Chương 3, mục 3.1–3.2',
  html: `
<h2>1. Giới thiệu</h2>
<p>Sử dụng kỹ thuật tấn công/hacking <b>hợp pháp</b> để tìm điểm yếu, lỗ hổng = <b>Ethical hacking</b>. Các dạng: website, network, email, ethical, password, computer hacking.</p>
<ul>
<li><b>Ưu điểm</b>: khôi phục thông tin (mất mật khẩu), kiểm thử xâm nhập, áp dụng biện pháp phòng ngừa, có hệ thống ngăn hacker truy cập.</li>
<li><b>Nhược điểm</b> (khi dùng ý xấu): vi phạm an ninh quy mô lớn, truy cập trái phép thông tin cá nhân, vi phạm quyền riêng tư, cản trở hệ thống, <b>tấn công từ chối dịch vụ</b>, tấn công độc hại.</li>
<li>Công cụ: Nmap, Metasploit, Burp Suite, Angry IP Scanner, Cain & Abel, Ettercap, EtherPeek, SuperScan, LC4/L0phtCrack/John the Ripper.</li>
</ul>
<h3>Các giai đoạn của Ethical Hacking</h3>
<div class="flow"><span>Reconnaissance</span><i>→</i><span>Scanning</span><i>→</i><span>Gaining Access</span><i>→</i><span>Maintaining Access</span><i>→</i><span>Clearing Tracks</span><i>→</i><span>Reporting</span></div>
<ul>
<li><b>Reconnaissance</b>: thu thập thông tin chủ động/thụ động (NMAP, Hping, Maltego, Google Dorks).</li>
<li><b>Scanning</b>: <b>chủ động kiểm tra</b> máy/mạng đích tìm lỗ hổng (Nessus, Nexpose, NMAP).</li>
<li><b>Gaining Access</b> và <b>Maintaining Access</b> (cài backdoor): <b>Metasploit</b>.</li>
<li><b>Clearing Tracks</b>: xóa log – thường khi xâm nhập <b>độc hại</b> (không thuộc ethical hacking).</li>
<li><b>Reporting</b>: kết thúc ethical hacking (black-hat không làm bước này).</li>
</ul>

<h2>2. Do thám (Reconnaissance)</h2>
<p>Tập kỹ thuật và quá trình bí mật khám phá, thu thập thông tin hệ thống mục tiêu – <b>bước đầu tiên</b>. Gồm <b>Footprinting, Scanning, Enumeration</b>. <b>7 bước</b>: thu thập thông tin ban đầu → xác định dải mạng → nhận dạng máy hoạt động → khám phá cổng mở & điểm truy cập → fingerprint HĐH → khám phá dịch vụ trên cổng → lập bản đồ mạng.</p>
<div class="grid">
<div class="card"><h3>Chủ động</h3><p>Tương tác trực tiếp → thông tin chính xác nhưng <b>có thể bị phát hiện</b>, có thể bị xử lý nếu trái phép.</p></div>
<div class="card"><h3>Thụ động</h3><p>Không tương tác trực tiếp → chất lượng có thể kém hơn nhưng <b>khó bị phát hiện</b>, an toàn hơn.</p></div>
</div>
<h3>Do thám DNS</h3>
<p>Thu thập thông tin về <b>bản ghi và máy chủ</b> đích. Công cụ: <b>Nslookup, Dig, DNSRecon</b> (Python; NS zone transfer, MX/SOA/NS/A/AAAA/SPF/TXT, SRV), <b>Nmap, Maltego, DNSEnum, Fierce</b>. Kỹ thuật: <b>DNS zone transfer, DNS brute force, Reverse lookup, Zone walking, Cache snooping, tra cứu bằng Google</b>.</p>
<p>Thông tin tên miền và IP: <b>whois domain</b> (lookup.icann.org, vnnic.vn), <b>whois IP</b>.</p>
<h3>Do thám bằng máy tìm kiếm</h3>
<ul>
<li>Toán tử Google: <code>site:</code>, <code>inurl:</code>, <code>allinurl:</code>, <code>intitle:</code>, <code>allintitle:</code>, <code>intext:</code>/<code>inbody:</code>, <code>allintext:</code>, <code>filetype:</code>, <code>related:</code>, <code>+</code>, <code>-</code>, <code>|</code>, <code>*</code>.</li>
<li><b>Google Hacking/Dorking</b>: dùng cú pháp đặc biệt tìm lỗ hổng trong <b>cấu hình hoặc mã</b> (máy chủ web lỗi, FTP mở, camera, file SQL dump, trang admin…). Exploit Database (exploit-db.com).</li>
<li><b>Shodan</b>: <b>tự động quét</b> thiết bị kết nối Internet bằng IP ngẫu nhiên, xây CSDL rồi cho phép tìm kiếm. Bộ lọc: <code>city: country: geo: hostname: product: os: port: ip: net: isp: before/after:</code>.</li>
</ul>
`,
  quiz: [
    { q: 'Sử dụng kỹ thuật hacking hợp pháp để tìm lỗ hổng gọi là?', o: ['Ethical hacking', 'Black-hat hacking', 'Social engineering', 'Phishing'], a: 0 },
    { q: 'Đâu không phải bước của ethical hacking?', o: ['Clearing Tracks', 'Reconnaissance', 'Scanning', 'Reporting'], a: 0 },
    { q: 'Đâu không phải bước thường thực hiện trong blackhat hacking?', o: ['Reporting', 'Gaining Access', 'Maintaining Access', 'Clearing Tracks'], a: 0 },
    { q: 'Giai đoạn chủ động kiểm tra máy/mạng đích để tìm lỗ hổng là?', o: ['Scanning', 'Reconnaissance', 'Gaining Access', 'Reporting'], a: 0 },
    { q: 'Công cụ chính dùng trong giai đoạn Gaining/Maintaining Access là?', o: ['Metasploit', 'Maltego', 'Nessus', 'Shodan'], a: 0 },
    { q: 'Các kỹ thuật trong khâu do thám gồm?', o: ['Footprinting, Scanning, Enumeration', 'Fingerprint, Scanning, Numeration', 'Exploit, Payload, Backdoor', 'Hashing, Cracking, Spoofing'], a: 0 },
    { q: 'Số bước thường thực hiện trong quá trình do thám là?', o: ['7', '5', '6', '8'], a: 0 },
    { q: 'Ưu điểm của do thám thụ động là?', o: ['Khó bị phát hiện, an toàn hơn cho người thực hiện', 'Thông tin luôn chính xác nhất', 'Nhanh hơn chủ động', 'Hợp pháp trong mọi trường hợp'], a: 0 },
    { q: 'Các công cụ dùng trong do thám DNS là?', o: ['Nslookup, Dig, DNSRecon, Maltego, Fierce', 'Nessus, Nexpose, ZAP', 'aircrack-ng, airmon-ng', 'John the Ripper, LC4'], a: 0 },
    { q: 'Đâu không phải kỹ thuật do thám DNS?', o: ['Forward lookup', 'Zone transfer', 'Reverse lookup', 'Cache snooping'], a: 0 },
    { q: 'Phát biểu đúng về Shodan là?', o: ['Tự động dò quét thiết bị kết nối Internet rồi cho phép tìm kiếm', 'Cho phép tương tác trực tiếp với thiết bị', 'Chỉ tìm trang web', 'Là công cụ crack mật khẩu'], a: 0 },
    { q: 'Các bộ lọc của Shodan gồm?', o: ['city:, country:, geo:, hostname:, ip:', 'site:, inurl:, intitle:', 'type=MX, class=IN', '-sS, -sU, -sX'], a: 0 },
    { q: 'Google Dorking tìm lỗ hổng trong?', o: ['Cấu hình hoặc mã của website', 'Phần cứng máy chủ', 'Giao thức ARP', 'Bảng định tuyến'], a: 0 },
    { q: 'Đâu không phải nhược điểm/hậu quả của hacking ác ý theo slide?', o: ['Tấn công từ chối dịch vụ phân tán', 'Vi phạm quyền riêng tư', 'Truy cập trái phép thông tin cá nhân', 'Cản trở hoạt động hệ thống'], a: 0, e: 'Slide ghi "Tấn công từ chối dịch vụ" chứ không ghi DDoS (câu bẫy theo đề).' },
  ]
});

LESSONS.push({
  id: 'atm10', subject: 'atm', chapter: 'a3',
  title: 'Kỹ thuật rà quét và xâm nhập',
  summary: 'Port/Network/Vulnerability scanning, SYN/XMAS/FIN/ACK/UDP scan và lệnh nmap, Nessus/Nexpose/ZAP, CSDL lỗ hổng; xâm nhập bằng Metasploit, John the Ripper, aircrack-ng, Ettercap.',
  source: 'Slide ATM Chương 3, mục 3.3–3.4',
  html: `
<h2>1. Các dạng rà quét</h2>
<ul>
<li><b>Port Scanning</b>: phát hiện <b>cổng mở</b> và <b>dịch vụ</b> đang hoạt động (nmap, zenmap, amap).</li>
<li><b>Network Scanning</b>: phát hiện host hoạt động, IP, HĐH, mô hình mạng.</li>
<li><b>Vulnerability Scanning</b>: <b>chủ động, tự động</b> tìm lỗ hổng đã biết để xác định hệ thống có thể bị khai thác.</li>
</ul>
<h3>Kỹ thuật quét cổng</h3>
<table>
<tr><th>Kiểu</th><th>Gửi</th><th>Kết quả</th><th>nmap</th></tr>
<tr><td><b>SYN scan</b></td><td>SYN, không hoàn tất kết nối</td><td>SYN/ACK → mở; RST → đóng. Ưu: IDS ít ghi log</td><td><code>-sS</code></td></tr>
<tr><td><b>XMAS scan</b></td><td>URG + FIN + PSH</td><td>Mở: không phản hồi; đóng: RST/ACK</td><td><code>-sX</code></td></tr>
<tr><td><b>FIN scan</b></td><td>FIN</td><td>Mở: không phản hồi; đóng: RST/ACK</td><td><code>-sF</code></td></tr>
<tr><td>Quét cờ TCP ngược</td><td>FIN/URG/PSH hoặc không cờ</td><td>Mở: không phản hồi; đóng: RST</td><td><code>-sN</code></td></tr>
<tr><td>ACK scan</td><td>ACK</td><td>Không xác định mở/đóng; tìm <b>luật tường lửa</b>, cổng bị lọc</td><td><code>-sA</code></td></tr>
<tr><td><b>UDP scan</b></td><td>UDP</td><td></td><td><code>-sU</code></td></tr>
</table>
<p>Lệnh khác: <code>nmap -sC</code> – rà quét điểm yếu bằng <b>script ngầm định</b>; <code>nmap --script=vulscan/vulscan.nse -sV -p21</code> – quét lỗ hổng dịch vụ trên cổng 21 bằng CSDL của vulscan; <code>-O</code> HĐH, <code>-sV</code> phiên bản dịch vụ.</p>
<h3>Quét lỗ hổng</h3>
<ul>
<li>Hệ thống: <b>nmap scripts</b> (<b>vulscan</b>, nmap-vulners), <b>Nessus</b> (Tenable), <b>Nexpose</b> (Rapid7). Web: Acunetix, <b>OWASP ZAP</b>, Burp Suite.</li>
<li>CSDL vulscan: cve, openvas, scipvuldb, securitytracker, exploitdb, osvdb, securityfocus, xforce.</li>
<li>CSDL lỗ hổng: NVD (nvd.nist.gov), CVE (cve.mitre.org), VulnDB, OVAL.</li>
</ul>

<h2>2. Kỹ thuật xâm nhập</h2>
<p>Gồm: xâm nhập host, crack mật khẩu, xâm nhập wifi, MITM bằng Ettercap, xâm nhập website. (Rà quét <b>không</b> phải kỹ thuật xâm nhập.)</p>
<ul>
<li><b>Metasploit</b>: quét lỗ hổng rồi khai thác bằng module tương ứng (vd PostgreSQL CVE-2007-3280, cổng 5432).</li>
<li>Crack mật khẩu: <b>John the Ripper</b>, LC4/L0phtCrack, Cain & Abel (VeraCrypt là phần mềm mã hóa, không phải công cụ crack).</li>
<li>Wifi (Kali Wireless Attacks): <b>airmon-ng</b> (giám sát), <b>airodump-ng</b> (bắt gói), <b>aireplay-ng</b> (phát lại frame, chèn dữ liệu, hủy xác thực), <b>aircrack-ng</b> (phá mật khẩu WEP/WPA/WPA2), Fern Wifi Cracker (GUI), Kismet (phát hiện, IDS không dây).</li>
<li><b>Ettercap</b>: phân tích lưu lượng, thực hiện <b>MITM</b> qua ARP poisoning và DNS spoofing.</li>
</ul>
`,
  quiz: [
    { q: 'Các dạng rà quét gồm?', o: ['Port Scanning, Network Scanning, Vulnerability Scanning', 'Host, Web, Wifi Scanning', 'SYN, ACK, FIN', 'Active, Passive, Hybrid'], a: 0 },
    { q: 'Quét cổng dùng để phát hiện?', o: ['Các cổng mở và dịch vụ đang hoạt động', 'Mật khẩu người dùng', 'Bản ghi DNS', 'Lỗ hổng web'], a: 0 },
    { q: 'Lệnh "nmap -sU" thực hiện kiểu quét?', o: ['UDP scan', 'SYN scan', 'XMAS scan', 'FIN scan'], a: 0 },
    { q: 'Lệnh "nmap -sX" thực hiện kiểu quét?', o: ['XMAS scan', 'FIN scan', 'SYN scan', 'ACK scan'], a: 0 },
    { q: 'Lệnh "nmap -sS -p21" thực hiện kiểu quét?', o: ['SYN scan', 'UDP scan', 'FIN scan', 'Ping scan'], a: 0 },
    { q: 'XMAS scan gửi gói chứa các cờ?', o: ['URG, FIN, PSH', 'SYN, ACK', 'RST, FIN', 'Không có cờ'], a: 0 },
    { q: 'Trong SYN scan, nhận được SYN/ACK nghĩa là?', o: ['Cổng đang mở', 'Cổng đóng', 'Cổng bị lọc', 'Máy không tồn tại'], a: 0 },
    { q: 'Quét thăm dò cờ ACK dùng để?', o: ['Tìm luật tường lửa, cổng nào bị lọc', 'Xác định cổng mở', 'Crack mật khẩu', 'Tìm bản ghi MX'], a: 0 },
    { q: 'Lệnh "nmap -sC -v" làm gì?', o: ['Rà quét điểm yếu, lỗ hổng bằng script ngầm định của nmap', 'Quét HĐH', 'Quét UDP', 'Crack mật khẩu'], a: 0 },
    { q: 'Công cụ quét lỗ hổng của Tenable là?', o: ['Nessus', 'Nexpose', 'Acunetix', 'ZAP'], a: 0 },
    { q: 'Công cụ quét lỗ hổng của Rapid7 là?', o: ['Nexpose', 'Nessus', 'OpenVAS', 'Burp Suite'], a: 0 },
    { q: 'Công cụ rà quét lỗ hổng website của OWASP là?', o: ['ZAP', 'AppScan', 'WebScan', 'WAP'], a: 0 },
    { q: 'Công cụ không dùng để crack mật khẩu là?', o: ['VeraCrypt', 'John the Ripper', 'L0phtCrack', 'Cain & Abel'], a: 0 },
    { q: 'Công cụ bắt gói lưu lượng wifi trong Kali là?', o: ['airodump-ng', 'airmon-ng', 'aireplay-ng', 'aircrack-ng'], a: 0 },
    { q: 'Công cụ phá mật khẩu wifi là?', o: ['aircrack-ng', 'airodump-ng', 'airmon-ng', 'Kismet'], a: 0 },
    { q: 'Ettercap thường dùng để thực hiện?', o: ['Tấn công người đứng giữa (MITM)', 'Quét lỗ hổng web', 'Crack mật khẩu wifi', 'Tấn công DDoS'], a: 0 },
  ]
});

LESSONS.push({
  id: 'atm11', subject: 'atm', chapter: 'a4',
  title: 'Xây dựng kế hoạch an toàn',
  summary: 'Định nghĩa, tầm quan trọng, mục tiêu, lợi ích, 8 thành phần, 8 bước xây dựng kế hoạch an toàn và các điều cần tránh.',
  source: 'Slide ATM Chương 4, mục 4.1',
  html: `
<h2>1. Khái niệm</h2>
<p><b>Kế hoạch an toàn</b>: tài liệu bằng văn bản về chính sách, thủ tục, kế hoạch khắc phục, nhằm đảm bảo <b>tính toàn vẹn của hoạt động</b> và <b>tính bí mật của tài sản quan trọng</b>. Mục tiêu: đảm bảo <b>môi trường an toàn và không có rủi ro</b> cho dữ liệu, mạng, thiết bị.</p>
<p><b>Vì sao quan trọng:</b> tấn công xảy ra với cả doanh nghiệp vừa và nhỏ; giúp <b>phản ứng nhanh</b> trước mối đe dọa, bảo vệ thông tin nhân viên, khách hàng; chứa biện pháp ngăn chặn tấn công (an toàn không bắt đầu sau khi bị tấn công).</p>
<p><b>Lợi ích:</b> hiểu rõ hơn về rủi ro · kích hoạt tính năng <b>bảo vệ chủ động</b> · phản ứng kịp thời · tuân thủ yêu cầu · ngăn chặn đe dọa nội bộ.</p>

<h2>2. Thành phần của kế hoạch an toàn hiệu quả</h2>
<ul>
<li>Làm việc trong một <b>Framework</b></li>
<li>Nhận thức về thông tin mối đe dọa (Threat Intelligence)</li>
<li>Các thành phần cơ bản (tường lửa, IDS/IPS, SIEM, lọc spam, chống phishing, mật khẩu mạnh, MFA, mã hóa)</li>
<li>Hợp tác với các bên liên quan nội bộ</li>
<li>Đánh giá rủi ro toàn diện</li>
<li>Lập kế hoạch ứng phó sự cố</li>
<li><b>Hỗ trợ và vận hành dữ liệu</b></li>
<li>Vai trò và trách nhiệm</li>
</ul>

<h2>3. 8 bước xây dựng kế hoạch an toàn</h2>
<ol>
<li><b>Đánh giá rủi ro bảo mật</b>: nhận dạng tài sản, nhận dạng mối đe dọa, phân loại dữ liệu, nhận dạng & xếp hạng rủi ro.</li>
<li><b>Đặt mục tiêu an toàn</b>: đảm bảo C-I-A.</li>
<li><b>Đánh giá công nghệ</b>: hiểu công nghệ, hệ thống để <b>giảm thiểu rủi ro</b> (HĐH, phân loại thiết bị, loại bỏ dịch vụ trùng lặp).</li>
<li><b>Chọn khung bảo mật</b>: framework cung cấp các <b>mô hình chuẩn</b> được đánh giá toàn diện (ISO 27001, PCI DSS, NIST CSF).</li>
<li><b>Đánh giá chính sách bảo mật</b>: lưu tập trung, xem xét hàng năm, truyền đạt thay đổi, bảng phiên bản.</li>
<li><b>Xây dựng kế hoạch quản lý rủi ro</b>: xác định tài sản giá trị nhất, kiểm toán dữ liệu & sở hữu trí tuệ, đánh giá rủi ro mạng, phân tích mức an toàn & đe dọa, tạo kế hoạch ứng phó sự cố.</li>
<li><b>Thực hiện kế hoạch</b> – nhiệm vụ quan trọng nhất, tiếp cận nhiều lớp.</li>
<li><b>Đánh giá kế hoạch</b>: theo dõi, kiểm tra thường xuyên, đánh giá rủi ro định kỳ, nhận phản hồi.</li>
</ol>
<h2>4. Các điều cần tránh</h2>
<p>Bỏ qua các mối đe dọa mạng phổ biến · bỏ qua cập nhật phần mềm thường xuyên · sụp đổ trước các mối đe dọa mạng phổ biến · không đào tạo nhân viên · không dùng mật khẩu mạnh · không có chính sách an toàn mạng · không bảo vệ dữ liệu doanh nghiệp.</p>
<div class="warn">Đề thi hay bẫy bằng cách đổi một chữ (vd "kế hoạch" ↔ "chiến lược", "phòng vệ" ↔ "bảo vệ chủ động", bỏ chữ "phổ biến"). Học thuộc đúng nguyên văn tên các thành phần.</div>
`,
  quiz: [
    { q: 'Kế hoạch an toàn là tài liệu văn bản nhằm đảm bảo tính … của hoạt động và tính … của tài sản quan trọng?', o: ['toàn vẹn / bí mật', 'sẵn dùng / bí mật', 'toàn vẹn / bảo mật', 'sẵn dùng / toàn vẹn'], a: 0 },
    { q: 'Có bao nhiêu bước trong xây dựng kế hoạch an toàn hiệu quả?', o: ['8', '7', '5', '6'], a: 0 },
    { q: 'Các khung bảo mật cung cấp các … được đánh giá toàn diện làm định hướng triển khai?', o: ['mô hình chuẩn', 'công cụ chuẩn', 'hệ thống mẫu', 'mô hình mẫu'], a: 0 },
    { q: 'Mục đích của bước "Đánh giá công nghệ" là?', o: ['Giảm thiểu rủi ro', 'Mua công nghệ mới', 'Đào tạo nhân viên', 'Chọn framework'], a: 0 },
    { q: 'Đâu không phải bước trong xây dựng kế hoạch an toàn?', o: ['Đánh giá công cụ bảo mật', 'Đánh giá công nghệ', 'Đánh giá chính sách bảo mật', 'Thực hiện kế hoạch an toàn'], a: 0 },
    { q: 'Nhiệm vụ quan trọng nhất trong toàn bộ chiến lược là?', o: ['Thực hiện kế hoạch an toàn', 'Đặt mục tiêu', 'Chọn framework', 'Đánh giá chính sách'], a: 0 },
    { q: 'Một lợi ích của kế hoạch an toàn là?', o: ['Kích hoạt tính năng bảo vệ chủ động', 'Loại bỏ hoàn toàn rủi ro', 'Không cần đào tạo nhân viên', 'Không cần tường lửa'], a: 0 },
    { q: 'Ví dụ framework/chuẩn bảo mật được nêu là?', o: ['ISO 27001, PCI DSS, NIST CSF', 'TCP, UDP, IP', 'OWASP ZAP, Nessus', 'RIP, OSPF, BGP'], a: 0 },
    { q: 'Mục tiêu của lập kế hoạch an toàn là đảm bảo?', o: ['Một môi trường an toàn và không có rủi ro', 'Hệ thống chạy nhanh hơn', 'Giảm số nhân viên', 'Tăng doanh thu'], a: 0 },
    { q: 'Điều nào là "điều cần tránh" khi thực hiện kế hoạch an toàn?', o: ['Không đào tạo nhân viên', 'Đánh giá rủi ro định kỳ', 'Dùng mật khẩu mạnh', 'Cập nhật phần mềm'], a: 0 },
  ]
});

LESSONS.push({
  id: 'atm12', subject: 'atm', chapter: 'a4',
  title: 'Giải pháp phòng ngừa, ngăn chặn tấn công',
  summary: 'An toàn vật lý, HĐH (DAC/MAC/RBAC, Bell-LaPadula…), dịch vụ email/web/DNS/proxy, ứng dụng (SDL), thiết bị di động, quản lý bản vá 6 bước, an toàn người dùng.',
  source: 'Slide ATM Chương 4, mục 4.2',
  html: `
<h2>1. An toàn môi trường vật lý</h2>
<p>6 khâu: <b>Phân loại tài sản</b> · <b>Đánh giá lỗ hổng vật lý</b> (tòa nhà, thiết bị tính toán & ngoại vi, tài liệu, hồ sơ & thiết bị) · <b>Lựa chọn vị trí an toàn</b> (tiếp cận, chiếu sáng 24x7, gần tòa nhà khác, gần cơ quan pháp luật, sóng radio, độ tin cậy tiện ích, xây dựng/phá dỡ) · <b>Bảo vệ tài sản: khóa và kiểm soát ra vào</b> (thẻ truy cập cho nhân viên & khách, sinh trắc, bảo vệ, bẫy) · <b>Phát hiện xâm nhập vật lý</b> (CCTV, chuông còi) · <b>Tuân thủ chuẩn</b> (ISO/IEC 27002, COBIT của ISACA).</p>

<h2>2. An toàn HĐH, dịch vụ và ứng dụng</h2>
<ul>
<li><b>HĐH</b>: DAC (ACM, ACL), MAC, RBAC, Rule-based AC; mô hình <b>cổ điển</b>: <b>Bell-LaPadula, Biba, Clark-Wilson</b>, TCSEC; reference monitor, TPM, bảo mật hệ thống file, tường lửa.</li>
<li><b>Email</b>: SMTPS, S/MIME, xác thực tài khoản, Sender-ID/SPF/DKIM, giới hạn IP.</li>
<li><b>Web</b>: nguy cơ – lỗi máy chủ (tràn bộ đệm, cấu hình, phiên), <b>SQLi, CMDi, XSS, CSRF, SSRF</b>, duyệt đường dẫn, HTTP DoS. Biện pháp – quyền tối thiểu, cập nhật, cấu hình an toàn, HTTPS, lọc đầu vào, MFA.</li>
<li><b>DNS</b>: cấu hình đúng chuẩn, cập nhật, DNSSEC.</li>
<li><b>Proxy</b>: che giấu cấu hình mạng và IP, cân bằng tải. Loại: <b>Forward, Reverse, Anonymous</b> proxy.</li>
<li><b>Ứng dụng</b>: Secure Development Lifecycle – security training, hạ tầng phát triển an toàn, yêu cầu an toàn, thiết kế an toàn, <b>threat modeling</b>, secure coding, code review (phân tích tĩnh), security testing (pentest), tài liệu, quản lý phiên bản, giám sát bản vá phụ thuộc, phản hồi sự cố sản phẩm.</li>
</ul>

<h2>3. Thiết bị di động</h2>
<p>Rủi ro thiết bị: truy cập bộ nhớ qua USB, mật khẩu yếu (PIN, hình vẽ), chiếm Wi-Fi, dùng như router mở, xâm nhập băng tần cơ sở. Rủi ro ứng dụng: trojan, URL độc hại ẩn, phishing, <b>smishing</b>.<br>
Biện pháp: <b>tách biệt không gian làm việc của các ứng dụng</b>, hạn chế người dùng cài lại HĐH/sửa sâu tham số, xác thực ứng dụng trước khi chạy, mật khẩu an toàn/sinh trắc, mã hóa dữ liệu.</p>

<h2>4. Quản lý bản vá</h2>
<p>Phân phối và áp dụng bản cập nhật cho HĐH, ứng dụng, hệ thống nhúng. Tầm quan trọng: <b>bảo mật</b> (khắc phục lỗ hổng phần mềm), thời gian hoạt động, tuân thủ, <b>cải tiến tính năng</b>. HĐH là thành phần cần vá thường xuyên nhất.</p>
<div class="flow"><span>Notification</span><i>→</i><span>Assessment</span><i>→</i><span>Acquisition</span><i>→</i><span>Testing</span><i>→</i><span>Deployment</span><i>→</i><span>Validation</span></div>
<p><b>Testing</b>: thử nghiệm trên hệ thống mẫu/phạm vi hẹp; <b>Validation</b>: kiểm tra sau triển khai đảm bảo lỗi được khắc phục, hệ thống ổn định.</p>

<h2>5. An toàn cho người dùng</h2>
<p>Đe dọa: mã độc, <b>phishing</b>/social engineering, MITM, spam, mất dữ liệu, bắt nạt mạng. Biện pháp: <b>đào tạo ý thức</b> (hiệu quả nhất), mật khẩu mạnh + MFA, cập nhật phần mềm, sao lưu, tường lửa & kiểm soát truy cập.</p>
`,
  quiz: [
    { q: 'Đâu là một giải pháp phòng ngừa, ngăn chặn tấn công trong chương 4?', o: ['Đảm bảo an toàn môi trường vật lý', 'Tấn công rà quét hệ thống', 'Tắt toàn bộ log', 'Dùng mật khẩu ngầm định'], a: 0 },
    { q: 'Các dạng lỗ hổng bảo mật vật lý có thể tồn tại trong?', o: ['Tòa nhà, tài liệu, hồ sơ, thiết bị', 'Mã nguồn, CSDL, mạng', 'Router, switch, firewall', 'HTTP, FTP, SMTP'], a: 0 },
    { q: 'Bell-LaPadula, Biba, Clark-Wilson là các mô hình an toàn … cho HĐH?', o: ['Cổ điển', 'Hiện đại', 'Toàn diện', 'Một phần'], a: 0 },
    { q: 'Đâu không phải loại máy chủ proxy?', o: ['Backward proxy', 'Forward proxy', 'Reverse proxy', 'Anonymous proxy'], a: 0 },
    { q: 'Các tấn công thường gặp lên website/ứng dụng web gồm?', o: ['SQLi, CMDi, XSS, CSRF, SSRF', 'SYN flood, Smurf, Land', 'ARP spoofing, MAC flooding', 'DNS tunneling, NXDOMAIN'], a: 0 },
    { q: 'Một biện pháp bảo mật cho thiết bị di động là?', o: ['Tách biệt không gian làm việc của các ứng dụng', 'Cho người dùng tự cài lại HĐH', 'Cho phép chỉnh sâu tham số hệ thống', 'Dùng PIN 4 số'], a: 0 },
    { q: 'Một rủi ro đối với ứng dụng trên thiết bị di động là?', o: ['Smishing', 'Ping of death', 'Land attack', 'RIP poisoning'], a: 0 },
    { q: 'Ngoài sửa lỗi, quản lý bản vá còn dùng để?', o: ['Cải tiến tính năng', 'Cải thiện truy cập mạng', 'Giảm tấn công mạng', 'Cải tiến triển khai'], a: 0 },
    { q: 'Thứ tự vòng đời quản lý bản vá là?', o: ['Notification, Assessment, Acquisition, Testing, Deployment, Validation', 'Assessment, Notification, Testing, Acquisition, Deployment, Validation', 'Notification, Acquisition, Assessment, Deployment, Testing, Validation', 'Testing, Notification, Assessment, Acquisition, Deployment, Validation'], a: 0 },
    { q: '"Bản vá nên thử nghiệm ở hệ thống mẫu trước khi triển khai" thuộc giai đoạn?', o: ['Testing', 'Validation', 'Assessment', 'Acquisition'], a: 0 },
    { q: '"Bản vá sau triển khai cần kiểm tra để đảm bảo lỗi được khắc phục" thuộc giai đoạn?', o: ['Validation', 'Testing', 'Deployment', 'Notification'], a: 0 },
    { q: 'Thành phần cần cập nhật bản vá thường xuyên nhất là?', o: ['Hệ điều hành', 'Bàn phím', 'Màn hình', 'Cáp mạng'], a: 0 },
    { q: 'Biện pháp hiệu quả nhất đảm bảo an toàn cho người dùng mạng là?', o: ['Đào tạo nâng cao ý thức', 'Mua thêm máy chủ', 'Tắt Internet', 'Dùng router mới'], a: 0 },
    { q: 'Mối đe dọa thường gặp nhất với người dùng là?', o: ['Phishing', 'Botnet', 'Routing table poisoning', 'NXDOMAIN'], a: 0 },
  ]
});

LESSONS.push({
  id: 'atm13', subject: 'atm', chapter: 'a4',
  title: 'Ứng phó sự cố, phục hồi và tiếp tục hoạt động',
  summary: 'Kế hoạch ứng phó sự cố, chu kỳ Preparation → Detection → Containment → Eradication → Recovery → Post-incident, 7 gợi ý, DRP/BCP, BIA, 4 dạng sao lưu.',
  source: 'Slide ATM Chương 4, mục 4.3–4.4',
  html: `
<h2>1. Ứng phó sự cố (Incident Response)</h2>
<p>Mục tiêu cuối cùng: <b>ngăn chặn, phục hồi và tiếp tục hoạt động bình thường</b> nhanh chóng. Cần <b>kế hoạch ứng phó sự cố</b> (Incident Response/Management Plan) trả lời "ai chịu trách nhiệm?" → <b>Nhóm ứng phó sự cố</b>.</p>
<p>Chu kỳ 3 giai đoạn lớn: <b>Prepare</b> (trước tấn công) – <b>Detect</b> (trong khi) – <b>Respond</b> (sau). Chi tiết:</p>
<ol>
<li><b>Preparation</b>: xem xét chính sách, đánh giá rủi ro tài sản quan trọng, kế hoạch liên lạc, phân công vai trò, xây dựng nhóm ứng phó.</li>
<li><b>Detection</b>: <b>giám sát, phân tích, phát hiện</b> vi phạm; tìm thêm bằng chứng; ghi lại mọi hành động ("ai, khi nào, ở đâu, tại sao, như thế nào").</li>
<li><b>Containment</b>: ngăn chặn ngắn hạn (cô lập mạng) và dài hạn (áp dụng bản sửa tạm để đảm bảo liên tục).</li>
<li><b>Eradication</b>: xác định nguyên nhân cốt lõi, khắc phục (vd xác thực yếu → tăng cường ngay).</li>
<li><b>Recovery</b>: khôi phục hệ thống, tiếp tục hoạt động có giám sát; quyết định thời điểm, phương pháp khôi phục.</li>
<li><b>Post-incident follow-up</b>: hoàn thành trong <b>2 tuần</b>; vá lỗ hổng còn lại, đánh giá toàn diện.</li>
</ol>
<h3>7 gợi ý xây dựng kế hoạch ứng phó sự cố</h3>
<p><b>Thành lập nhóm IR</b> (quan trọng nhất) · phân tích mối đe dọa · phác thảo định hướng phản ứng nhanh · quy trình liên lạc bên ngoài · đào tạo nhân viên · kiểm tra kế hoạch · rút kinh nghiệm.</p>

<h2>2. Phục hồi sau sự cố và tiếp tục hoạt động</h2>
<ul>
<li><b>Disaster recovery</b>: khôi phục hệ thống kỹ thuật (máy tính, phần mềm, mạng, dữ liệu).</li>
<li><b>Business continuity planning</b>: khôi phục hoạt động bình thường của tổ chức. <b>DRP là một phần của BCP</b>.</li>
<li>Các bước DRP: <b>Risk Assessment → Business Impact Analysis (BIA) → Plan Development → Plan Testing → Plan Maintenance</b>. BIA xác định mục tiêu thời gian (RTO) và điểm phục hồi (RPO). Kế hoạch cần cập nhật để duy trì tính <b>phù hợp và thiết thực</b>.</li>
<li>Mục cần thiết trong DRP: thông tin liên hệ khẩn cấp, <b>dữ liệu và chức năng quan trọng</b>, quy trình sao lưu, quy trình khôi phục, kế hoạch liên lạc, kiểm tra & bảo trì, yêu cầu nguồn lực, đào tạo, đánh giá rủi ro.</li>
<li>BCP gồm: khởi động kế hoạch, phân tích tác động/đánh giá rủi ro kinh doanh, phát triển chiến lược phục hồi, diễn tập.</li>
</ul>

<h2>3. Sao lưu dữ liệu</h2>
<p>Chủ động sao chép dữ liệu sang phương tiện khác để chủ động đối phó mất mát; cần <b>định kỳ, tự động</b> và kiểm tra chất lượng bản sao.</p>
<table>
<tr><th>Dạng</th><th>Mô tả</th><th>Tốc độ</th></tr>
<tr><td>Full</td><td>Toàn bộ dữ liệu</td><td>Sao lưu chậm, khôi phục nhanh</td></tr>
<tr><td>Copy</td><td>Sao chép trực tiếp đĩa sang đĩa</td><td></td></tr>
<tr><td><b>Incremental</b></td><td>Phần thay đổi so với lần sao lưu gần nhất</td><td><b>Sao lưu nhanh, khôi phục chậm</b> (phải khôi phục lần lượt)</td></tr>
<tr><td><b>Differential</b></td><td>Phần thay đổi so với lần full gần nhất</td><td>Sao lưu chậm hơn incremental, khôi phục nhanh hơn (full + lần cuối)</td></tr>
</table>
`,
  quiz: [
    { q: 'Một trong các phần việc quan trọng nhất khi xây dựng kế hoạch ứng phó sự cố là?', o: ['Thành lập nhóm ứng phó sự cố', 'Mua phần mềm diệt virus', 'Thuê luật sư', 'Tắt hệ thống'], a: 0 },
    { q: 'Bước giám sát, phân tích và phát hiện vi phạm của chu kỳ ứng phó sự cố là?', o: ['Detection', 'Preparation', 'Containment', 'Recovery'], a: 0 },
    { q: 'Xác định nguyên nhân cốt lõi và khắc phục thuộc bước?', o: ['Eradication', 'Containment', 'Detection', 'Preparation'], a: 0 },
    { q: 'Giai đoạn Post-incident follow-up cần hoàn thành trong vòng?', o: ['2 tuần', '24 giờ', '1 tháng', '6 tháng'], a: 0 },
    { q: 'Quan hệ giữa DRP và BCP là?', o: ['DRP là một phần của BCP', 'BCP là một phần của DRP', 'Hai kế hoạch độc lập', 'DRP thay thế BCP'], a: 0 },
    { q: 'Đâu không phải bước của kế hoạch phục hồi sau sự cố?', o: ['Business Analysis', 'Risk Assessment', 'Business Impact Analysis', 'Plan Testing'], a: 0 },
    { q: 'Kế hoạch phục hồi sau sự cố cần cập nhật thường xuyên để duy trì tính?', o: ['Phù hợp và thiết thực', 'Bí mật và toàn vẹn', 'Nhanh và rẻ', 'Đơn giản'], a: 0 },
    { q: 'Dạng sao lưu nhanh nhưng khôi phục chậm là?', o: ['Incremental', 'Full', 'Differential', 'Copy'], a: 0 },
    { q: 'Differential backup khi khôi phục cần?', o: ['Bản full và bản differential cuối cùng', 'Tất cả các bản incremental', 'Chỉ bản cuối', 'Không cần bản full'], a: 0 },
    { q: 'Sao lưu là phương pháp … để chống mất dữ liệu và cần thực hiện …?', o: ['chủ động / định kỳ, tự động', 'bị động / khi cần', 'tạm thời / thủ công', 'chủ động / một lần'], a: 0 },
    { q: 'Ngăn chặn ngắn hạn trong Containment có thể là?', o: ['Cô lập mạng nơi xảy ra tấn công', 'Viết lại toàn bộ phần mềm', 'Đào tạo nhân viên', 'Thay đổi chính sách công ty'], a: 0 },
  ]
});
