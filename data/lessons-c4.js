/* CHƯƠNG 4 - ỨNG DỤNG & PHỤ LỤC CÔNG CỤ */
window.LESSONS = window.LESSONS || [];

/* ================= BÀI 15 ================= */
LESSONS.push({
  id: 'b15', chapter: 'c4',
  title: 'Phát hiện mã độc dựa trên dấu hiệu và hành vi',
  summary: 'Signature (hash, fuzzy hash, YARA, đặc trưng PE) vs behavior (API khả nghi, sandbox, EDR), bảng ưu/nhược, phòng thủ đa tầng.',
  source: 'Bài giảng mục 4.1',
  html: `
<h2>1. Khái niệm</h2>
<p><b>Phát hiện mã độc (malware detection)</b> là bước đầu tiên và quan trọng nhất trong phòng thủ, điều tra và ứng phó sự cố: xác định một tập tin, tiến trình hay hành vi có phải mã độc không để ngăn chặn trước khi gây hại. Hai hướng chủ đạo:</p>
<div class="grid">
<div class="card"><h3>Dựa trên dấu hiệu (Signature-based)</h3><p>Trích xuất đặc trưng cố định (signature) bằng <b>phân tích tĩnh</b>, lưu vào CSDL; khi quét, nếu khớp → cảnh báo. Hiệu quả với <b>mẫu đã biết</b>.</p></div>
<div class="card"><h3>Dựa trên hành vi (Behavior-based)</h3><p>Theo dõi hành vi <b>thực tế</b> khi chạy (sandbox hoặc hệ thống thật): tự sao chép vào thư mục hệ thống, sửa registry, ghi đè tiến trình hợp pháp, kết nối C2… → phát hiện cả <b>zero-day</b>.</p></div>
</div>

<h2>2. Phát hiện bằng dấu hiệu</h2>
<p>Phương pháp cổ điển, quét <b>nhanh</b>, <b>chính xác cao</b> với mẫu đã biết. Các loại dấu hiệu:</p>
<ul>
<li><b>Hash</b> (MD5, SHA-1, SHA-256): đơn giản nhưng chỉ cần đổi vài byte là hash khác hoàn toàn.</li>
<li><b>Fuzzy hash</b> (<b>SSDEEP</b>, <b>TLSH</b>): đánh giá <b>mức độ tương đồng</b> giữa các mẫu → bắt được biến thể.</li>
<li><b>Mẫu chuỗi (string pattern)</b>: chuỗi đặc trưng, API hay bị lạm dụng. <b>YARA</b> cho phép viết quy tắc kết hợp chuỗi + điều kiện logic.</li>
<li><b>Đặc trưng PE</b>: entropy cao, tên section bất thường (<code>.vmp0</code>, <code>.aspack</code>, UPX0…), bảng import, kích thước section.</li>
</ul>
<table>
<tr><th>Ưu điểm (Bảng 4.1)</th><th>Nhược điểm</th></tr>
<tr><td>Tốc độ phát hiện nhanh</td><td>Không phát hiện được mã độc mới (zero-day)</td></tr>
<tr><td>False positive thấp nếu mẫu chuẩn</td><td>Dễ bị vô hiệu bởi packing/obfuscation</td></tr>
<tr><td>Dễ cập nhật và triển khai</td><td>Phải duy trì CSDL mẫu liên tục</td></tr>
</table>
<div class="key">Phân tích mã độc trích xuất đặc trưng mã, API import hoặc chuỗi C2 để <b>xây dựng signature riêng</b> cho tổ chức (vd quy tắc YARA).</div>

<h2>3. Phát hiện bằng hành vi</h2>
<p>Quan sát cách chương trình hoạt động <b>thời gian thực</b> thay vì cấu trúc tĩnh: dù mã độc đổi hình dạng, mã hóa hay nén, <b>mục tiêu và hành động</b> vẫn tương tự (đánh cắp dữ liệu, mã hóa file, kết nối ra ngoài, duy trì quyền).</p>
<p>Nhóm hành vi giám sát: thao tác tiến trình, thay đổi hệ thống (file/registry), hoạt động mạng, hành vi bộ nhớ. API khả nghi:</p>
<table>
<tr><th>API</th><th>Ý nghĩa</th></tr>
<tr><td><code>CreateRemoteThread</code></td><td>Tạo luồng từ xa trong tiến trình hợp pháp (injection)</td></tr>
<tr><td><code>WriteProcessMemory</code>, <code>VirtualAllocEx</code></td><td>Cấp phát / ghi dữ liệu vào bộ nhớ tiến trình khác</td></tr>
<tr><td><code>SetWindowsHookEx</code></td><td>Đặt hook bàn phím → <b>keylogging</b></td></tr>
<tr><td><code>URLDownloadToFile</code>, <code>WinExec</code></td><td>Tải và thực thi file độc hại (downloader/dropper)</td></tr>
</table>
<p><b>Công cụ:</b></p>
<ul>
<li><b>Sandbox</b>: <b>Cuckoo Sandbox</b>, <b>Any.run</b>, <b>Hybrid Analysis</b> – chạy mẫu, ghi nhận file, registry, mạng, tương tác theo thời gian thực.</li>
<li><b>Behavior monitoring / EDR</b>: <b>Sysmon</b> (log nâng cao về tiến trình, file, network), <b>Procmon</b> (file & registry realtime), <b>Windows Event Log + Wazuh</b> (tự sinh cảnh báo).</li>
</ul>
<p><b>Ví dụ:</b> "unknown.exe" không khớp signature nào nhưng tự copy vào AppData, tạo khóa Run, kết nối IP lạ, tiến trình cha là explorer.exe mà không có thao tác người dùng → kết luận là mã độc; kết quả chuyển thành <b>IOC</b> cập nhật cho EDR/SIEM.</p>
<p>Kỹ thuật hỗ trợ: luật/heuristic, phát hiện bất thường (anomaly), <b>học máy / học sâu</b> trên chuỗi API call, <b>tương quan sự kiện</b> (hiệu quả với <b>APT</b>: từng hành vi lẻ trông bình thường nhưng ghép lại thành chuỗi độc hại).</p>
<table>
<tr><th>Ưu điểm (Bảng 4.2)</th><th>Nhược điểm</th></tr>
<tr><td>Phát hiện được mã độc mới, chưa có mẫu</td><td>Tốn tài nguyên, cần môi trường chạy thật hoặc giả lập</td></tr>
<tr><td>Bền vững trước mã hóa, packer</td><td>Dễ bị né nếu mã độc phát hiện đang bị sandbox giám sát</td></tr>
<tr><td>Cung cấp thông tin chuyên sâu cho điều tra</td><td>False positive cao hơn nếu cấu hình chưa tối ưu</td></tr>
</table>

<h2>4. Ứng dụng thực tế: phòng thủ đa tầng (Defense in depth)</h2>
<ul>
<li><b>Antivirus engine</b>: tầng đầu, quét dựa trên signature/heuristic.</li>
<li><b>IDS/IPS</b> (<b>Snort</b>, <b>Suricata</b>): tầng mạng, so khớp luật/dấu hiệu trên gói tin → chặn payload độc, liên lạc C2.</li>
<li><b>EDR</b>: tầng endpoint, giám sát toàn bộ file, process, registry, network; đối chiếu IOC/mô hình hành vi; có thể <b>tự cô lập máy, chặn tiến trình</b>, đẩy cảnh báo lên SOC.</li>
<li><b>SIEM</b> (Wazuh, Splunk…): tập trung & <b>tương quan log</b> từ endpoint, firewall, IDS/IPS, EDR.</li>
<li><b>Threat Intelligence</b>: IOC (hash, IP, domain, URL) từ <b>VirusTotal, MISP, AbuseIPDB</b>; IOC nội bộ được đẩy ngược lại feed → vòng phản hồi.</li>
</ul>
<div class="key"><b>Nhận xét:</b> dấu hiệu = nền tảng (nhanh, chính xác với mối đe dọa đã biết); hành vi = chủ động (phát hiện mối đe dọa mới). Xu hướng: <b>kết hợp cả hai</b> + học máy + phân tích tự động.</div>
<div class="warn"><b>Antivirus vs EDR:</b> AV chủ yếu chặn file dựa trên signature tại thời điểm quét; EDR ghi nhận liên tục hành vi trên endpoint, cho phép điều tra, truy vết và phản ứng (cô lập, kill process).</div>
`,
  quiz: [
    { q: 'Phương pháp phát hiện nào hiệu quả nhất với mã độc zero-day?', o: ['Phát hiện dựa trên hành vi', 'Phát hiện dựa trên hash MD5', 'Phát hiện dựa trên tên file', 'So khớp chữ ký tĩnh'], a: 0 },
    { q: 'Nhược điểm lớn nhất của phát hiện bằng dấu hiệu là?', o: ['Không phát hiện được mã độc mới và dễ bị packing/obfuscation vô hiệu', 'Tốc độ quét rất chậm', 'False positive rất cao', 'Không thể cập nhật'], a: 0 },
    { q: 'Khi nào nên dùng fuzzy hash (SSDEEP, TLSH) thay vì hash thông thường?', o: ['Khi cần đánh giá mức độ tương đồng giữa các biến thể mã độc', 'Khi cần kiểm tra toàn vẹn tuyệt đối của file', 'Khi file quá nhỏ', 'Khi muốn mã hóa mẫu'], a: 0, e: 'Hash thường thay đổi hoàn toàn chỉ khi đổi 1 byte; fuzzy hash cho điểm tương đồng.' },
    { q: 'YARA phát hiện mã độc bằng cách nào?', o: ['Quy tắc kết hợp các chuỗi/mẫu byte với điều kiện logic', 'Chạy mẫu trong sandbox', 'Giám sát lưu lượng mạng', 'Dịch ngược ra mã nguồn C'], a: 0 },
    { q: 'Tên section nào sau đây là dấu hiệu file bị đóng gói/bảo vệ?', o: ['.vmp0 hoặc .aspack', '.text', '.rdata', '.rsrc'], a: 0 },
    { q: 'API nào thường bị lạm dụng cho keylogging?', o: ['SetWindowsHookEx', 'CreateRemoteThread', 'URLDownloadToFile', 'VirtualAllocEx'], a: 0 },
    { q: 'Bộ API thường gặp trong kỹ thuật tiêm mã (code injection) là?', o: ['VirtualAllocEx, WriteProcessMemory, CreateRemoteThread', 'URLDownloadToFile, WinExec', 'RegOpenKey, RegCloseKey', 'CreateFile, ReadFile'], a: 0 },
    { q: 'URLDownloadToFile kết hợp WinExec gợi ý hành vi gì?', o: ['Tải và thực thi file độc hại (downloader)', 'Ghi log bàn phím', 'Mã hóa ổ đĩa', 'Phát hiện máy ảo'], a: 0 },
    { q: 'Công cụ nào sau đây là sandbox phân tích hành vi tự động?', o: ['Cuckoo Sandbox', 'HxD', 'PeStudio', 'HashMyFiles'], a: 0 },
    { q: 'Sysmon được dùng chủ yếu để làm gì?', o: ['Thu thập log nâng cao về tiến trình, file và mạng', 'Giải nén UPX', 'Dịch ngược mã máy', 'Giả lập dịch vụ Internet'], a: 0 },
    { q: 'Nhược điểm của phát hiện dựa trên hành vi là?', o: ['Tốn tài nguyên và có thể bị né nếu mã độc phát hiện sandbox', 'Không phát hiện được mã độc mới', 'Dễ bị vô hiệu bởi packer', 'Không cho thông tin điều tra'], a: 0 },
    { q: 'IDS/IPS như Snort, Suricata phát hiện mã độc chủ yếu dựa trên?', o: ['So khớp luật/dấu hiệu trên lưu lượng mạng', 'Phân tích bộ nhớ RAM', 'Kiểm tra chữ ký số của file', 'Quét registry'], a: 0 },
    { q: 'Khác biệt chính giữa EDR và antivirus truyền thống là?', o: ['EDR giám sát liên tục hành vi endpoint và có thể phản ứng (cô lập máy, chặn tiến trình)', 'EDR chỉ quét file theo hash', 'Antivirus mạnh hơn EDR trong điều tra', 'EDR chỉ hoạt động ở tầng mạng'], a: 0 },
    { q: 'Vai trò của SIEM trong phòng thủ đa tầng là?', o: ['Tập trung và tương quan log từ nhiều nguồn (endpoint, firewall, IDS/IPS, EDR)', 'Giải mã ransomware', 'Đóng gói mã độc', 'Thay thế hoàn toàn antivirus'], a: 0 },
    { q: 'Nguồn Threat Intelligence nào được bài giảng nêu?', o: ['VirusTotal, MISP, AbuseIPDB', 'Ghidra, IDA, OllyDbg', 'Regshot, Procmon', 'FTK Imager, dd'], a: 0 },
    { q: 'Tương quan sự kiện (event correlation) đặc biệt hiệu quả với loại tấn công nào?', o: ['APT – nơi từng hành vi lẻ trông bình thường nhưng ghép lại thành chuỗi độc hại', 'Virus boot sector cổ điển', 'Adware đơn giản', 'Spam email'], a: 0 },
    { q: '"Defense in depth" nghĩa là?', o: ['Phòng thủ nhiều lớp, các cơ chế bổ trợ lẫn nhau', 'Chỉ dùng một antivirus mạnh nhất', 'Tắt mạng toàn bộ hệ thống', 'Phân tích sâu một mẫu duy nhất'], a: 0 },
  ]
});

/* ================= BÀI 16 ================= */
LESSONS.push({
  id: 'b16', chapter: 'c4',
  title: 'Ứng dụng phân tích mã độc trong ứng phó sự cố (IR)',
  summary: 'NIST SP 800-61r2 (6 bước), bảng 4.3, bằng chứng (log, disk image, memory dump, pcap), IoC, MITRE ATT&CK, Playbook, SOAR, SOC, Threat Hunting.',
  source: 'Bài giảng mục 4.2',
  html: `
<h2>1. Khái niệm</h2>
<p><b>Ứng phó sự cố (Incident Response – IR)</b>: quy trình tổ chức và điều phối hoạt động nhằm <b>phát hiện, phân tích, cô lập, xử lý, phục hồi và rút kinh nghiệm</b> sau sự cố an ninh mạng. Mục tiêu: <b>giảm thiểu thiệt hại</b>, khôi phục nhanh, <b>ngăn tái diễn</b>.</p>
<p>Phân tích mã độc giúp xác định: loại mã độc, vector lây nhiễm, cơ chế duy trì, kỹ thuật leo thang đặc quyền, <b>IoCs</b>, mức độ ảnh hưởng → IR chuyển từ <b>bị động sang chủ động</b>.</p>

<h2>2. Quy trình 6 bước theo NIST SP 800-61r2</h2>
<div class="flow"><span>1. Preparation</span><i>→</i><span>2. Identification</span><i>→</i><span>3. Containment</span><i>→</i><span>4. Eradication</span><i>→</i><span>5. Recovery</span><i>→</i><span>6. Lessons Learned</span></div>
<ol>
<li><b>Chuẩn bị (Preparation)</b> – giai đoạn <b>quan trọng nhất</b>: chính sách ATTT & quy định IR, thành lập đội IR (CSIRT), công cụ (SIEM, EDR, sandbox, forensic kit), playbook, đào tạo/diễn tập, sao lưu.</li>
<li><b>Xác định (Identification)</b>: nguồn phát hiện – cảnh báo SIEM (Wazuh, Splunk), bất thường trên EDR/firewall, báo cáo người dùng/SOC/TI feed. Trả lời: ở đâu, lúc nào, hệ thống nào? bản chất (mã độc, truy cập trái phép, DDoS, rò rỉ)? mức độ & phạm vi? → <b>Phân tích mã độc xác minh bản chất tấn công</b>, xác định loại và TTPs.</li>
<li><b>Cô lập (Containment)</b> – 3 mức:
<ul><li><b>Ngắn hạn</b>: ngắt mạng, vô hiệu hóa user tạm thời.</li>
<li><b>Trung hạn</b>: chuyển hướng lưu lượng, tạo VLAN riêng để giám sát.</li>
<li><b>Dài hạn</b>: cập nhật chính sách, thay đổi cấu trúc mạng, vá lỗi.</li></ul>
Ví dụ: mã độc tự lây qua <b>SMB/RDP</b> → cô lập cả <b>subnet</b>; chỉ hoạt động khi có internet → chỉ cần <b>chặn outbound</b>.</li>
<li><b>Loại bỏ (Eradication)</b>: xóa file độc, khóa registry, dịch vụ, tác vụ; phát hiện <b>persistence</b>; khắc phục <b>tận gốc</b> (vá lỗ hổng, đổi mật khẩu), không chỉ "dọn rác".</li>
<li><b>Phục hồi (Recovery)</b>: khôi phục từ <b>bản sao lưu sạch</b>, đưa lại vào mạng, <b>giám sát ít nhất 24–48h</b> để chắc không tái nhiễm, kiểm tra logs.</li>
<li><b>Rút kinh nghiệm (Lessons Learned)</b>: họp tổng kết, báo cáo, cập nhật playbook, signature, quy tắc YARA/SIEM, huấn luyện lại đội ngũ.</li>
</ol>
<table>
<tr><th>Giai đoạn IR (Bảng 4.3)</th><th>Vai trò của phân tích mã độc</th></tr>
<tr><td>Xác định</td><td>Phân tích mẫu nghi ngờ để xác nhận là mã độc, xác định loại tấn công và TTPs</td></tr>
<tr><td>Cô lập</td><td>Dựa trên hành vi (network C2, process injection) để xác định phạm vi cần cô lập</td></tr>
<tr><td>Loại bỏ</td><td>Từ kết quả phân tích persistence và file dropper để loại trừ hoàn toàn</td></tr>
<tr><td>Phục hồi</td><td>Đảm bảo không còn backdoor hoặc cronjob tái nhiễm</td></tr>
<tr><td>Rút kinh nghiệm</td><td>Cập nhật signature, IoC, quy tắc phát hiện</td></tr>
</table>

<h2>3. Thu thập và phân tích bằng chứng</h2>
<p>Bằng chứng phải thu thập <b>khoa học, có kiểm soát</b> và bảo toàn tính toàn vẹn – <b>chuỗi giám sát (chain of custody)</b>.</p>
<table>
<tr><th>Loại bằng chứng</th><th>Mục đích</th><th>Công cụ</th></tr>
<tr><td><b>Log hệ thống</b></td><td>Dòng sự kiện: đăng nhập, tiến trình, kết nối</td><td>Event Viewer, Sysmon, SIEM</td></tr>
<tr><td><b>Disk image</b></td><td>Bản sao nguyên trạng ổ đĩa, tìm file đã xóa, dấu vết</td><td>FTK Imager, Autopsy, EnCase</td></tr>
<tr><td><b>Memory dump</b></td><td>Trạng thái RAM: tiến trình, kết nối, mã chỉ tồn tại trong RAM (<b>fileless</b>)</td><td><b>Volatility</b>, Rekall</td></tr>
<tr><td><b>Network capture (pcap)</b></td><td>Lưu lượng: C2, tải mã độc, đánh cắp dữ liệu</td><td>Wireshark, Zeek</td></tr>
</table>
<p><b>Phân tích nguồn lây nhiễm</b> (initial access vector): email phishing/tệp đính kèm, tải xuống độc hại, USB, khai thác lỗ hổng, RDP lộ… Dựa trên file người dùng mở, timestamp, log truy cập → xác định điểm khởi phát.</p>
<p><b>IoC</b>: hash, IP, domain, URL, registry key, mutex, tên file/tiến trình… được chia sẻ qua <b>MISP</b>, <b>OpenCTI</b> và nạp vào SIEM/EDR.</p>
<h3>MITRE ATT&amp;CK</h3>
<p>Cơ sở tri thức về <b>chiến thuật (tactics)</b> và <b>kỹ thuật (techniques)</b> của kẻ tấn công. Ánh xạ hành vi quan sát được vào ATT&amp;CK giúp xác định giai đoạn tấn công (Initial Access, Execution, Persistence, Privilege Escalation, Defense Evasion, C2, Exfiltration…), chuẩn hóa báo cáo và chia sẻ. Ví dụ: lợi dụng <code>regsvr32</code> để thực thi mã → <b>T1218.010</b> (System Binary Proxy Execution: Regsvr32).</p>

<h2>4. Ứng dụng trong tổ chức</h2>
<ul>
<li><b>IR Playbook</b>: hướng dẫn chi tiết theo từng loại sự cố. Ví dụ ransomware: ngắt thiết bị khỏi mạng → sao lưu log, tạo memory dump → xác định chủng → chặn IoC → khôi phục từ backup. Tự động hóa bằng <b>SOAR</b>: <b>Cortex XSOAR, Splunk Phantom, Wazuh Active Response</b>.</li>
<li><b>SOC workflow</b>: SOC giám sát <b>24/7</b>, thu log (endpoint, firewall, IDS/IPS, EDR) vào SIEM; mẫu nghi ngờ → sandbox/phân tích → IoC cập nhật lại → vòng phản hồi: <b>Phát hiện → Phân tích → Cập nhật → Phát hiện nâng cao</b>.</li>
<li><b>Threat Hunting</b>: <b>chủ động</b> tìm mối đe dọa đã lọt qua, ngay cả khi <b>chưa có cảnh báo</b>. Dữ liệu: kết quả phân tích mã độc trước, TI feed, mô hình hành vi EDR. Ví dụ AgentTesla liên lạc domain dạng <code>mail.*.xyz</code> → truy vấn toàn hệ thống.</li>
</ul>
<h3>Case study gợi ý</h3>
<ol>
<li>Mô phỏng ransomware: người dùng mở "invoice.docm" → xác định thời điểm lây nhiễm, trích IoC (hash, domain, process tree), quyết định cô lập & phục hồi.</li>
<li>Trích xuất IoC từ log Wazuh/Sysmon, mapping MITRE ATT&amp;CK.</li>
<li>Báo cáo <b>Incident Timeline</b>: bảng thời gian sự kiện.</li>
<li>Đề xuất biện pháp: kỹ thuật, tổ chức (chính sách, huấn luyện), phòng ngừa (cập nhật chữ ký, YARA).</li>
</ol>
`,
  quiz: [
    { q: 'Quy trình IR theo NIST SP 800-61r2 trong bài giảng có thứ tự đúng là?', o: ['Preparation → Identification → Containment → Eradication → Recovery → Lessons Learned', 'Identification → Preparation → Eradication → Containment → Recovery → Lessons Learned', 'Containment → Identification → Recovery → Eradication → Preparation → Lessons Learned', 'Preparation → Containment → Identification → Recovery → Eradication → Lessons Learned'], a: 0 },
    { q: 'Giai đoạn nào được xem là quan trọng nhất, quyết định hiệu quả toàn bộ IR?', o: ['Chuẩn bị (Preparation)', 'Phục hồi (Recovery)', 'Loại bỏ (Eradication)', 'Rút kinh nghiệm'], a: 0 },
    { q: 'Vai trò của phân tích mã độc trong giai đoạn Identification là?', o: ['Xác nhận mẫu nghi ngờ là mã độc, xác định loại tấn công và TTPs', 'Khôi phục dữ liệu từ backup', 'Họp tổng kết', 'Mua thêm thiết bị'], a: 0 },
    { q: 'Ngắt kết nối mạng hoặc vô hiệu hóa user tạm thời thuộc mức cô lập nào?', o: ['Ngắn hạn', 'Trung hạn', 'Dài hạn', 'Không thuộc cô lập'], a: 0 },
    { q: 'Tạo VLAN riêng, chuyển hướng lưu lượng để giám sát là cô lập mức?', o: ['Trung hạn', 'Ngắn hạn', 'Dài hạn', 'Phục hồi'], a: 0 },
    { q: 'Nếu mã độc có khả năng tự lây lan qua SMB/RDP, quyết định cô lập hợp lý là?', o: ['Cô lập toàn bộ subnet', 'Chỉ chặn outbound', 'Không cần cô lập', 'Chỉ đổi mật khẩu người dùng'], a: 0 },
    { q: 'Sau khi đưa hệ thống trở lại mạng ở bước Recovery, cần theo dõi ít nhất bao lâu?', o: ['24–48 giờ', '1 giờ', '7 ngày', 'Không cần theo dõi'], a: 0 },
    { q: 'Phân tích persistence và file dropper hỗ trợ trực tiếp giai đoạn nào?', o: ['Loại bỏ (Eradication)', 'Chuẩn bị', 'Xác định', 'Rút kinh nghiệm'], a: 0 },
    { q: '"Chain of custody" trong thu thập bằng chứng nhằm?', o: ['Bảo toàn tính toàn vẹn và truy vết ai đã xử lý bằng chứng', 'Mã hóa bằng chứng', 'Xóa bằng chứng sau điều tra', 'Tăng tốc phân tích'], a: 0 },
    { q: 'Vì sao cần thu thập memory dump khi điều tra sự cố?', o: ['Để phát hiện mã độc chỉ tồn tại trong RAM (fileless), tiến trình và kết nối đang chạy', 'Vì RAM lưu được nhiều dữ liệu hơn ổ đĩa', 'Để khôi phục hệ điều hành', 'Để giảm dung lượng bằng chứng'], a: 0 },
    { q: 'Công cụ phân tích memory dump được nêu trong bài là?', o: ['Volatility, Rekall', 'Wireshark, Zeek', 'FTK Imager, EnCase', 'UPX, PEiD'], a: 0 },
    { q: 'Network capture (pcap) phân tích bằng công cụ nào?', o: ['Wireshark hoặc Zeek', 'Volatility', 'Autopsy', 'Regshot'], a: 0 },
    { q: 'Nền tảng chia sẻ IoC được nêu là?', o: ['MISP, OpenCTI', 'Ghidra, IDA', 'Cuckoo, Any.run', 'HxD, CFF Explorer'], a: 0 },
    { q: 'Lợi dụng regsvr32 để thực thi mã độc ánh xạ tới kỹ thuật ATT&CK nào?', o: ['T1218.010', 'T1059.001', 'T1003.001', 'T1566.001'], a: 0 },
    { q: 'MITRE ATT&CK hỗ trợ điều tra như thế nào?', o: ['Ánh xạ hành vi vào tactics/techniques giúp xác định giai đoạn tấn công và chuẩn hóa báo cáo', 'Tự động gỡ mã độc', 'Cung cấp chữ ký antivirus', 'Thay thế SIEM'], a: 0 },
    { q: 'Cortex XSOAR, Splunk Phantom, Wazuh Active Response thuộc nhóm?', o: ['SOAR – tự động hóa playbook ứng phó', 'Disassembler', 'Packer', 'Công cụ chụp ảnh ổ đĩa'], a: 0 },
    { q: 'Vòng phản hồi (feedback loop) của SOC là?', o: ['Phát hiện → Phân tích → Cập nhật → Phát hiện nâng cao', 'Chuẩn bị → Phục hồi → Kết thúc', 'Quét → Xóa → Quên', 'Mua → Cài → Bỏ'], a: 0 },
    { q: 'Threat Hunting khác điều tra sự cố ở điểm nào?', o: ['Chủ động tìm mối đe dọa ngay cả khi chưa có cảnh báo', 'Chỉ thực hiện sau khi SIEM cảnh báo', 'Chỉ dùng antivirus', 'Không dùng dữ liệu phân tích mã độc'], a: 0 },
    { q: 'Disk image thường được tạo/phân tích bằng công cụ nào?', o: ['FTK Imager, Autopsy, EnCase', 'Procmon', 'ApateDNS', 'Noriben'], a: 0 },
  ]
});

/* ================= BÀI 17 ================= */
LESSONS.push({
  id: 'b17', chapter: 'c4',
  title: 'Điều tra số và phát triển mã độc (có đạo đức)',
  summary: 'Chứng cứ số, 4 giai đoạn điều tra số, memory forensics, network forensics, so sánh phân tích mã độc vs điều tra số, phát triển mã độc cho ethical hacker.',
  source: 'Bài giảng mục 4.3, 4.4',
  html: `
<h2>1. Chứng cứ số và điều tra số</h2>
<p><b>Chứng cứ số (Digital Evidence)</b>: mọi dữ liệu điện tử có thể chứng minh hành vi, sự kiện, trạng thái liên quan vụ việc. Với mã độc: file tạm, registry key, tiến trình lạ, nhật ký mạng kết nối C2… Nơi tìm: Windows Event Log/Syslog, lịch sử trình duyệt, email, <b>RAM</b>, vùng <b>slack/unallocated space</b>, registry, log tường lửa, dữ liệu mạng/ảo hóa.</p>
<p><b>Điều tra số (Digital Forensics)</b>: áp dụng phương pháp khoa học và công cụ kỹ thuật để <b>bảo quản, trích xuất, phân tích và trình bày</b> chứng cứ số một cách hợp pháp.</p>

<h2>2. Mục đích và nguyên tắc</h2>
<ul>
<li>Mục tiêu: xác định nguyên nhân & cơ chế nhiễm; <b>phục hồi dữ liệu</b> bị xóa/mã hóa; <b>tái dựng chuỗi sự kiện</b>; thu thập chứng cứ pháp lý.</li>
<li>Nguyên tắc then chốt: <b>Không thay đổi dữ liệu gốc</b>, bảo toàn hiện trạng, đảm bảo <b>khả năng kiểm chứng</b> → làm việc trên <b>bản sao</b>, dùng write-blocker, <b>tính hash</b> trước/sau để chứng minh toàn vẹn, ghi chép chain of custody.</li>
</ul>

<h2>3. Quy trình điều tra số – 4 giai đoạn</h2>
<div class="flow"><span>Preparation</span><i>→</i><span>Acquisition</span><i>→</i><span>Analysis</span><i>→</i><span>Reporting</span></div>
<ol>
<li><b>Chuẩn bị</b>: xác định phạm vi, mô tả hệ thống (OS, ứng dụng, người dùng). Vd: server bị xâm nhập, tài khoản admin nghi lộ.</li>
<li><b>Tiếp nhận dữ liệu (Acquisition)</b>: tạo bản sao ổ đĩa, bộ nhớ, log mạng bằng <b>FTK Imager, dd, DumpIt, Redline</b>.</li>
<li><b>Phân tích</b>: phân tích file hệ thống, registry, log, RAM, mạng; tìm IoC, dựng timeline.</li>
<li><b>Lập báo cáo</b>: tổng hợp kết quả, mô tả công cụ, bằng chứng rõ ràng (ảnh chụp, hash, chuỗi IOC).</li>
</ol>

<h2>4. Memory Forensics</h2>
<p>Trích xuất và nghiên cứu nội dung RAM để phát hiện tiến trình mã độc, <b>khóa mã hóa</b>, kết nối ẩn, dữ liệu tạm không có trên đĩa. Đặc biệt quan trọng với <b>fileless malware</b> (dấu vết mất khi khởi động lại).</p>
<ul>
<li><b>Thu thập</b>: DumpIt, Redline, Memoryze, Win32dd; phần cứng: Tribble card.</li>
<li><b>Phân tích</b>: <b>Volatility</b>, Rekall – liệt kê tiến trình, DLL, socket/kết nối; phát hiện <b>process hollowing</b>, code injection, rootkit, shellcode.</li>
<li>Ví dụ: <code>notepad.exe</code> có kết nối mạng ra ngoài và vùng nhớ RWX chứa shellcode → bị tiêm payload <b>Meterpreter</b>.</li>
</ul>
<div class="key">Lợi ích: phát hiện tấn công "in-memory"; <b>khôi phục khóa mã hóa</b> trong vụ ransomware; cung cấp chuỗi hành vi thực tế hoàn thiện báo cáo.</div>

<h2>5. Network Forensics</h2>
<p>Thu thập, phân tích và tái tạo luồng lưu lượng để phát hiện giao tiếp của mã độc / kênh <b>C2</b>.</p>
<ol>
<li><b>Thu thập</b>: Wireshark, tcpdump, <b>Zeek (Bro IDS)</b>, Snort.</li>
<li><b>Phân tích</b>: lọc giao thức HTTP/DNS/TLS, tìm <b>beaconing</b> (kết nối định kỳ), <b>DNS tunneling</b>, truy vấn domain lạ, truyền dữ liệu bất thường.</li>
<li><b>Tái tạo</b>: trích file tải xuống, dựng lại phiên, xác định IoC mạng.</li>
</ol>
<p>Ví dụ: máy gửi <b>HTTP POST</b> định kỳ tới IP lạ, body <b>Base64</b> chứa thông tin hệ thống → beaconing đặc trưng botnet <b>Emotet</b>. Trong APT, network forensics giúp xác định máy chủ C2, kênh exfiltration, phạm vi lây lan ngang.</p>

<h2>6. Phân tích mã độc vs Điều tra số</h2>
<table>
<tr><th>Khía cạnh</th><th>Phân tích mã độc</th><th>Điều tra số</th></tr>
<tr><td>Mục tiêu</td><td>Hiểu cách mã độc hoạt động</td><td>Tái dựng sự kiện, thu thập chứng cứ</td></tr>
<tr><td>Dữ liệu đầu vào</td><td>Mẫu mã độc, file thực thi</td><td>Ổ đĩa, bộ nhớ, log mạng</td></tr>
<tr><td>Kết quả</td><td>Hành vi, IOC, cơ chế lây nhiễm</td><td>Chuỗi tấn công, tác nhân, phạm vi ảnh hưởng</td></tr>
<tr><td>Mối liên hệ</td><td>IOC dùng để truy tìm chứng cứ trong hệ thống</td><td>Dữ liệu thu được (mẫu trích từ đĩa/RAM) phục vụ phân tích mã độc</td></tr>
</table>

<h2>7. Phát triển mã độc (Malware Development for Ethical Hackers)</h2>
<p>Mục tiêu học thuật: <b>hiểu sâu cơ chế</b> mối đe dọa để tăng năng lực phòng vệ, phát hiện, ứng phó – không phải tạo công cụ tấn công.</p>
<ul>
<li><b>Kiến thức nền</b>: ngôn ngữ <b>C/C++</b> (thao tác mức thấp), Windows internals (bộ nhớ, tiến trình, thread, API gỡ lỗi/tạo tiến trình).</li>
<li><b>Kỹ thuật cốt lõi</b>: tạo payload; <b>code injection</b> (VirtualAllocEx, WriteProcessMemory, CreateRemoteThread); <b>persistence</b>; <b>privilege escalation</b>; <b>evasion</b>; mã hóa/băm; giao tiếp C2.</li>
<li><b>Định dạng PE</b>: DOS header, PE header, section .text/.rdata/.rsrc, bảng import/export, cách loader nạp PE.</li>
<li><b>Ứng dụng</b>: phát triển công cụ phòng thủ, nghiên cứu & phân tích, kiểm thử xâm nhập (mô phỏng tấn công).</li>
</ul>
<div class="warn"><b>3 nguyên tắc đạo đức:</b> (1) chỉ thử nghiệm khi <b>có sự cho phép</b> rõ ràng, trong môi trường kiểm soát; (2) luôn <b>tuân thủ pháp luật</b>; (3) duy trì <b>đạo đức nghề nghiệp</b>. Mọi hành vi trái phép đều vi phạm pháp luật.</div>
`,
  quiz: [
    { q: 'Nguyên tắc then chốt khi truy tìm chứng cứ số là?', o: ['Không thay đổi dữ liệu gốc, bảo toàn hiện trạng, đảm bảo khả năng kiểm chứng', 'Phân tích trực tiếp trên ổ đĩa gốc cho nhanh', 'Xóa dữ liệu không liên quan', 'Khởi động lại máy trước khi thu thập'], a: 0 },
    { q: 'Thứ tự 4 giai đoạn điều tra số là?', o: ['Preparation → Acquisition → Analysis → Reporting', 'Acquisition → Preparation → Reporting → Analysis', 'Analysis → Acquisition → Preparation → Reporting', 'Preparation → Analysis → Acquisition → Reporting'], a: 0 },
    { q: 'Công cụ nào dùng trong giai đoạn Acquisition?', o: ['FTK Imager, dd, DumpIt, Redline', 'IDA Pro, Ghidra', 'UPX, ASPack', 'Snort, Suricata'], a: 0 },
    { q: 'Cách chứng minh bản sao bằng chứng không bị thay đổi là?', o: ['So sánh giá trị hash của bản gốc và bản sao', 'So sánh tên file', 'So sánh ngày tạo thư mục', 'Hỏi người dùng'], a: 0 },
    { q: 'Memory Forensics hiệu quả nhất với loại mã độc nào?', o: ['Fileless malware / mã độc chỉ tồn tại trong RAM', 'Virus boot sector', 'Macro virus trong .docx', 'Adware cài sẵn'], a: 0 },
    { q: 'Công cụ nào dùng để thu thập (dump) bộ nhớ RAM?', o: ['DumpIt, Win32dd, Memoryze', 'Wireshark', 'Autopsy', 'PeStudio'], a: 0 },
    { q: 'Lợi ích đặc biệt của memory forensics trong vụ ransomware là?', o: ['Có thể khôi phục khóa mã hóa còn trong RAM', 'Tự động trả tiền chuộc', 'Ngăn ransomware lây qua mạng', 'Thay thế backup'], a: 0 },
    { q: 'notepad.exe có kết nối ra ngoài và vùng nhớ chứa shellcode gợi ý điều gì?', o: ['Tiến trình hợp pháp bị tiêm mã (vd Meterpreter)', 'Notepad đang cập nhật', 'Lỗi hệ điều hành bình thường', 'Người dùng đang lưu file'], a: 0 },
    { q: 'Beaconing trong network forensics là?', o: ['Kết nối định kỳ đều đặn từ máy nhiễm tới máy chủ C2', 'Quét cổng toàn mạng', 'Tải bản cập nhật Windows', 'Gửi email hàng loạt'], a: 0 },
    { q: 'HTTP POST định kỳ tới IP lạ với dữ liệu Base64 chứa thông tin hệ thống là đặc trưng của?', o: ['Beaconing của botnet Emotet', 'DNS hợp lệ', 'Sao lưu đám mây', 'Đồng bộ thời gian NTP'], a: 0 },
    { q: 'Zeek (Bro IDS) được dùng trong?', o: ['Network forensics – phân tích lưu lượng mạng', 'Memory forensics', 'Giải nén file PE', 'Dịch ngược'], a: 0 },
    { q: 'Theo bảng so sánh, đầu vào của điều tra số là?', o: ['Ổ đĩa, bộ nhớ, log mạng', 'Chỉ mẫu mã độc', 'Mã nguồn mã độc', 'Chữ ký antivirus'], a: 0 },
    { q: 'Mục tiêu của phân tích mã độc (so với điều tra số) là?', o: ['Hiểu cách mã độc hoạt động', 'Tái dựng sự kiện và thu thập chứng cứ pháp lý', 'Xác định tác nhân con người', 'Khởi tố tội phạm'], a: 0 },
    { q: 'Ngôn ngữ thường dùng trong phát triển mã độc vì khả năng thao tác mức thấp?', o: ['C/C++', 'HTML', 'SQL', 'Markdown'], a: 0 },
    { q: 'Mục tiêu nghiên cứu phát triển mã độc trong đào tạo ATTT là?', o: ['Hiểu cơ chế mối đe dọa để tăng năng lực phòng thủ, phát hiện, ứng phó', 'Tạo công cụ tấn công bán ra', 'Thử nghiệm trên hệ thống người khác', 'Vượt qua kỳ thi'], a: 0 },
    { q: 'Nguyên tắc đạo đức nào KHÔNG thuộc 3 nguyên tắc khi thực hành phát triển mã độc?', o: ['Được thử trên máy người khác nếu không gây hại', 'Chỉ thử nghiệm khi có sự cho phép', 'Luôn tuân thủ pháp luật', 'Duy trì đạo đức nghề nghiệp'], a: 0 },
    { q: 'Vùng nào sau đây có thể chứa chứng cứ số của dữ liệu đã xóa?', o: ['Slack/unallocated space', 'Thanh taskbar', 'Màn hình khóa', 'Bộ nhớ cache CPU L1'], a: 0 },
  ]
});

/* ================= BÀI 18 ================= */
LESSONS.push({
  id: 'b18', chapter: 'c4',
  title: 'Phụ lục: Bộ công cụ phân tích mã độc',
  summary: 'Công cụ phân tích tĩnh (PeStudio, HxD, CFF Explorer, VirusTotal, FLOSS, UPX, DIE, IDA, Ghidra…) và động (Any.run, Cuckoo, Procmon, Process Hacker, Regshot, INetSim…).',
  source: 'Bài giảng Phụ lục A',
  html: `
<h2>1. Công cụ phân tích tĩnh</h2>
<table>
<tr><th>Công cụ</th><th>Chức năng chính</th></tr>
<tr><td><b>PeStudio</b></td><td>Xem nhanh thuộc tính PE: hash, import, strings, section, chỉ báo (indicators), đối chiếu VirusTotal – không thực thi file</td></tr>
<tr><td><b>HxD</b></td><td>Hex editor: xem/sửa byte thô, kiểm tra magic number (MZ, %PDF…)</td></tr>
<tr><td><b>CFF Explorer</b></td><td>Xem/sửa cấu trúc PE (header, section, import/export, resource)</td></tr>
<tr><td><b>HashMyFiles</b></td><td>Tính hash MD5/SHA-1/SHA-256 cho nhiều file</td></tr>
<tr><td><b>VirusTotal</b></td><td>Tra hash/URL/file trên nhiều engine AV (cẩn trọng: upload file là công khai mẫu)</td></tr>
<tr><td><b>strings</b> (Sysinternals), <b>BinText</b></td><td>Trích chuỗi ASCII/Unicode</td></tr>
<tr><td><b>FLOSS</b> (FireEye)</td><td>Trích cả chuỗi bị <b>obfuscate</b>/giải mã khi chạy (stack strings, decoded strings)</td></tr>
<tr><td><b>UPX</b></td><td>Packer phổ biến; giải nén bằng <code>upx -d</code></td></tr>
<tr><td><b>ExeinfoPE</b>, <b>DIE (Detect It Easy)</b></td><td>Nhận diện packer, compiler, entropy</td></tr>
<tr><td><b>IDA Pro</b></td><td>Disassembler/decompiler thương mại hàng đầu, phân tích tĩnh nâng cao</td></tr>
<tr><td><b>Ghidra</b></td><td>Bộ dịch ngược mã nguồn mở của <b>NSA</b>, có decompiler</td></tr>
</table>

<h2>2. Công cụ phân tích động</h2>
<table>
<tr><th>Công cụ</th><th>Chức năng chính</th></tr>
<tr><td><b>Any.run</b></td><td>Sandbox trực tuyến <b>tương tác</b> theo thời gian thực</td></tr>
<tr><td><b>Hybrid Analysis</b></td><td>Sandbox trực tuyến (của <b>CrowdStrike</b>), báo cáo hành vi chi tiết</td></tr>
<tr><td><b>Cuckoo Sandbox</b></td><td>Sandbox mã nguồn mở tự triển khai, tự động phân tích</td></tr>
<tr><td><b>Process Hacker</b>, <b>Process Explorer</b></td><td>Xem tiến trình, cây cha-con, handle, DLL, bộ nhớ, kết nối</td></tr>
<tr><td><b>Process Monitor (Procmon)</b></td><td>Ghi nhận realtime hoạt động file, registry, process/thread</td></tr>
<tr><td><b>Noriben</b></td><td>Script Python bọc Procmon, lọc nhiễu và tóm tắt hành vi</td></tr>
<tr><td><b>Dependency Walker</b></td><td>Xem DLL và hàm phụ thuộc (import/export)</td></tr>
<tr><td><b>Regshot</b></td><td>Chụp registry/file <b>trước và sau</b> khi chạy mẫu rồi so sánh</td></tr>
<tr><td><b>ApateDNS</b></td><td>Giả DNS: trả về IP chỉ định để bắt truy vấn domain của mã độc</td></tr>
<tr><td><b>INetSim</b></td><td>Giả lập dịch vụ Internet (HTTP, DNS, SMTP, FTP…) trong lab cách ly</td></tr>
<tr><td><b>NetCat</b></td><td>Lắng nghe/kết nối TCP/UDP, giả máy chủ nhận dữ liệu</td></tr>
<tr><td><b>Wireshark</b></td><td>Bắt và phân tích gói tin</td></tr>
</table>
<div class="key">Quy trình hay dùng: <b>Regshot (shot 1)</b> → bật <b>Procmon</b>, <b>Process Explorer</b>, <b>Wireshark</b>, <b>ApateDNS/INetSim</b> → chạy mẫu → dừng Procmon → <b>Regshot (shot 2, compare)</b> → tổng hợp IoC.</div>
`,
  quiz: [
    { q: 'Lệnh giải nén file bị đóng gói bằng UPX là?', o: ['upx -d', 'upx -x', 'upx --pack', 'unzip -upx'], a: 0 },
    { q: 'Ghidra được phát triển bởi tổ chức nào?', o: ['NSA', 'CrowdStrike', 'Microsoft', 'FireEye'], a: 0 },
    { q: 'Hybrid Analysis là dịch vụ sandbox của?', o: ['CrowdStrike', 'NSA', 'Google', 'Sysinternals'], a: 0 },
    { q: 'Công cụ trích được cả chuỗi bị obfuscate/giải mã khi chạy là?', o: ['FLOSS', 'HxD', 'Regshot', 'NetCat'], a: 0 },
    { q: 'Công cụ chụp registry trước và sau khi chạy mẫu để so sánh là?', o: ['Regshot', 'Procmon', 'PeStudio', 'IDA Pro'], a: 0 },
    { q: 'Công cụ giả lập các dịch vụ Internet (HTTP, DNS, SMTP…) trong lab là?', o: ['INetSim', 'Ghidra', 'CFF Explorer', 'HashMyFiles'], a: 0 },
    { q: 'ApateDNS dùng để?', o: ['Giả DNS, trả IP chỉ định để bắt truy vấn domain của mã độc', 'Giải nén UPX', 'Xem cấu trúc PE', 'Tính hash'], a: 0 },
    { q: 'Detect It Easy (DIE) và ExeinfoPE dùng chủ yếu để?', o: ['Nhận diện packer/compiler của file', 'Bắt gói tin', 'Giám sát registry', 'Tạo memory dump'], a: 0 },
    { q: 'Noriben là gì?', o: ['Script Python bọc Procmon để lọc và tóm tắt hành vi', 'Một disassembler', 'Một packer', 'Một sandbox trực tuyến'], a: 0 },
    { q: 'Công cụ hex editor để xem byte thô và magic number là?', o: ['HxD', 'Wireshark', 'Any.run', 'Dependency Walker'], a: 0 },
    { q: 'Công cụ nào là sandbox trực tuyến cho phép tương tác thời gian thực?', o: ['Any.run', 'Cuckoo (offline)', 'BinText', 'UPX'], a: 0 },
    { q: 'Dependency Walker hiển thị thông tin gì?', o: ['DLL và hàm mà chương trình phụ thuộc', 'Lưu lượng mạng', 'Thay đổi registry', 'Chuỗi Unicode'], a: 0 },
    { q: 'Công cụ nào thuộc nhóm phân tích TĨNH?', o: ['PeStudio', 'Procmon', 'Regshot', 'INetSim'], a: 0 },
    { q: 'Rủi ro khi upload mẫu lên VirusTotal là?', o: ['Mẫu trở nên công khai, có thể lộ thông tin nội bộ / cảnh báo kẻ tấn công', 'VirusTotal sẽ xóa máy', 'Không có rủi ro nào', 'File bị mã hóa'], a: 0 },
  ]
});
