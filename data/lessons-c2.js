/* CHƯƠNG 2 - PHÂN TÍCH TĨNH */
window.LESSONS = window.LESSONS || [];

/* ================= BÀI 6 ================= */
LESSONS.push({
  id: 'b6', chapter: 'c2',
  title: 'Tổng quan về phân tích tĩnh',
  summary: 'Khái niệm sample/malware/benign, vai trò, ưu – nhược điểm, phân tích tĩnh cơ bản vs nâng cao.',
  source: 'Bài giảng mục 2.1, 2.2; Slide chương 2 (mục 1)',
  html: `
<h2>1. Khái niệm</h2>
<div class="key"><b>Phân tích tĩnh</b>là phương pháp phân tích một tệp nghi ngờ (gọi là <b>sample – mẫu</b>) <b>mà không cần thực thi nó</b>. Mục tiêu: xác định tệp là <b>malware</b> (mã độc) hay <b>benign</b> (an toàn).</div>
<p>Theo slide: đây là phương pháp phân tích <b>ban đầu</b>, trích xuất thông tin hữu ích từ tệp nhị phân để đưa ra quyết định có căn cứ về cách phân loại và chỉ ra hướng phân tích tiếp theo.</p>

<h2>2. Vai trò và tầm quan trọng</h2>
<ul>
<li><b>Thu thập thông tin ban đầu an toàn</b> – không kích hoạt mã độc.</li>
<li><b>Phát hiện hành vi tiềm ẩn</b> – qua chuỗi, API được gọi, mã nhúng: kết nối IP lạ, truy cập registry, tạo/sửa tệp…</li>
<li><b>Hiểu cách thức hoạt động</b> – luồng điều khiển, cấu trúc, hàm, kỹ thuật mã hóa/ẩn mã.</li>
<li><b>Hỗ trợ phân tích động</b> – xác định điều kiện kích hoạt nhánh nguy hiểm, thiết lập đúng môi trường.</li>
<li><b>Phân loại tệp nhanh</b> (benign / nguy cơ thấp / đáng ngờ) dựa trên chữ ký, chuỗi đặc biệt, cấu trúc PE.</li>
</ul>
<p>Vai trò trong đảm bảo ATTT: tìm lỗ hổng phần mềm; phát hiện dấu hiệu mã độc; <b>xây dựng chữ ký/mô hình nhận diện</b> cho hệ thống phòng thủ.</p>

<h2>3. Ưu điểm</h2>
<table>
<tr><th>Nhóm</th><th>Chi tiết</th></tr>
<tr><td><b>An toàn cho hệ thống</b></td><td>Giảm rủi ro tấn công trực tiếp (không thực thi); không gián đoạn hệ thống đang chạy; ngăn lây lan.</td></tr>
<tr><td><b>Dễ triển khai, tiếp cận</b></td><td>Quy trình đơn giản; công cụ thân thiện; hỗ trợ tự động hóa cao; không yêu cầu kiến thức quá sâu cho phân tích sơ bộ.</td></tr>
</table>
<h2>4. Nhược điểm</h2>
<ul>
<li><b>Hạn chế quan sát hành vi thực tế</b>: không thấy kết nối mạng, tạo tiến trình, ghi tệp, đổi registry khi chạy.</li>
<li><b>Khó phát hiện biến thể</b>: dễ bị vô hiệu hóa bởi <b>obfuscation</b>, <b>packer</b>, mã hóa, thay đổi chữ ký.</li>
<li><b>Không phát hiện mã độc chưa được nhận diện</b>: phụ thuộc CSDL chữ ký (signature-based) → bỏ sót <b>zero-day</b>; không xử lý được mã độc <b>"ngủ đông"</b> chờ điều kiện (chờ mạng, chờ lệnh C&C).</li>
<li><b>Khó phát hiện tác động ẩn/dài hạn</b>: gửi dữ liệu ngầm, tạo backdoor, mở cổng.</li>
<li><b>Khó xử lý mã độc ẩn sâu / tấn công từ xa</b>: chèn vào tiến trình tin cậy (<b>DLL injection</b>, rootkit); hoạt động mức thấp (BIOS, driver, firmware).</li>
</ul>

<h2>5. Phân loại phân tích tĩnh</h2>
<table>
<tr><th>Phân tích tĩnh cơ bản</th><th>Phân tích tĩnh nâng cao</th></tr>
<tr><td>
<ul>
<li><b>Giải mã mã nhị phân</b>: chuyển mã nhị phân thành mã nguồn/hợp ngữ.</li>
<li><b>Phân tích chuỗi</b>: tìm strings, hằng số (URL, IP, từ khóa).</li>
<li><b>Phân tích cấu trúc</b>: gói (package), lớp (class), hàm (function).</li>
</ul>
Bước đầu tiên; không đòi hỏi kiến thức chuyên sâu, chủ yếu dựa vào công cụ và kiểm tra trực quan.
</td><td>
<ul>
<li><b>Phân tích luồng điều khiển</b> (Control Flow Analysis): nhánh, vòng lặp, điều kiện.</li>
<li><b>Phân tích dòng dữ liệu</b> (Data Flow Analysis): dữ liệu đi từ đầu vào tới đầu ra.</li>
<li><b>Phân tích hàm</b> (Function Analysis): chức năng, tham số, giá trị trả về.</li>
</ul>
Yêu cầu kiến thức chuyên sâu về lập trình, hệ thống; dịch ngược (disassemble).
</td></tr>
</table>
`,
  quiz: [
    { q: 'Trong phân tích tĩnh, tệp được đưa vào phân tích thường được gọi là gì?', o: ['Sample (mẫu)', 'Payload', 'Dropper', 'Artifact'], a: 0 },
    { q: 'Mục tiêu của phân tích tĩnh một mẫu là xác định tệp là…', o: ['Malware hay benign', 'Packed hay unpacked', '32-bit hay 64-bit', 'Có chữ ký số hay không'], a: 0 },
    { q: 'Đặc điểm cốt lõi của phân tích tĩnh là gì?', o: ['Phân tích mà không thực thi tệp', 'Chạy tệp trong sandbox', 'Gắn debugger vào tiến trình', 'Theo dõi lưu lượng mạng'], a: 0 },
    { q: 'Nhược điểm nào thuộc về phân tích tĩnh?', o: ['Không xử lý được mã độc "ngủ đông" chờ điều kiện kích hoạt', 'Có nguy cơ lây nhiễm khi chạy mẫu', 'Cần mạng ảo INetSim', 'Tiêu tốn thời gian chờ mã độc thực thi'], a: 0 },
    { q: 'Vì sao phân tích tĩnh khó phát hiện mã độc chèn vào tiến trình tin cậy?', o: ['Vì nếu chỉ nhìn từng tệp riêng lẻ sẽ không thấy kỹ thuật DLL injection/rootkit', 'Vì tiến trình tin cậy luôn bị mã hóa', 'Vì không thể tính hash của tiến trình', 'Vì Windows cấm đọc tệp hệ thống'], a: 0 },
    { q: 'Kỹ thuật nào thuộc phân tích tĩnh NÂNG CAO?', o: ['Phân tích luồng điều khiển, dòng dữ liệu và phân tích hàm', 'Tính mã hash', 'Trích xuất strings', 'Xem kích thước tệp'], a: 0 },
    { q: 'Kỹ thuật nào thuộc phân tích tĩnh CƠ BẢN?', o: ['Phân tích chuỗi, giải mã nhị phân, phân tích cấu trúc', 'Đặt breakpoint', 'Theo dõi Procmon', 'Memory forensics'], a: 0 },
    { q: 'Phân tích tĩnh hỗ trợ phân tích động bằng cách nào?', o: ['Cung cấp thông tin để xác định điều kiện thực thi nhánh nguy hiểm và thiết lập đúng môi trường', 'Thay thế hoàn toàn phân tích động', 'Tự động chạy mẫu', 'Chặn kết nối mạng'], a: 0 },
    { q: 'Lý do phân tích tĩnh được xem là an toàn hơn các phương pháp khác?', o: ['Không thực thi mã độc nên tránh kích hoạt hành vi nguy hiểm và lây lan', 'Vì luôn thực hiện trên máy chủ đám mây', 'Vì mã độc không thể đọc được khi tĩnh', 'Vì antivirus tự động bảo vệ'], a: 0 },
    { q: 'Phân tích tĩnh dựa trên chữ ký thường thất bại trước loại mã độc nào?', o: ['Mã độc mới/zero-day hoặc đã bị pack, mã hóa, thay đổi chữ ký', 'Mã độc đã có trong CSDL', 'Mã độc không đóng gói', 'Tệp văn bản thuần'], a: 0 },
    { q: 'Một vai trò của phân tích tĩnh trong đảm bảo ATTT là?', o: ['Xây dựng chữ ký hoặc mô hình nhận diện mã độc cho hệ thống phòng thủ', 'Khôi phục dữ liệu bị ransomware mã hóa', 'Tăng băng thông mạng', 'Thay thế tường lửa'], a: 0 }
  ]
});

/* ================= BÀI 7 ================= */
LESSONS.push({
  id: 'b7', chapter: 'c2',
  title: 'Quy trình phân tích tĩnh (hash, strings, thuộc tính, 12 bước)',
  summary: 'Xác định loại tệp & magic bytes, phân tích hash, đa AV, strings, thuộc tính; quy trình 12 bước với tệp thực thi; tệp văn bản và hình ảnh.',
  source: 'Bài giảng mục 2.3; Slide chương 2 (mục 3.1 – 3.4)',
  html: `
<h2>1. Tổng quan: 3 nhánh chính</h2>
<div class="flow"><span>Phân tích mã hash</span><span>Phân tích thuộc tính</span><span>Phân tích string</span></div>
<ul>
<li><b>Hash</b>: kiểm tra toàn vẹn & nhận diện file – thay đổi dù nhỏ nhất cũng cho hash khác.</li>
<li><b>Thuộc tính</b>: <b>loại tệp, kích thước, các mốc thời gian</b> (tạo, sửa, truy cập).</li>
<li><b>String</b>: tìm mật khẩu, địa chỉ, dòng lệnh đáng ngờ; dùng <code>grep</code>, regex.</li>
</ul>
<p><b>Quy trình theo slide:</b> Start → Feature analysis (tên, kích thước, timestamp, loại tệp) → Hash analysis (fingerprint) → Existing analysis (so với CSDL) → String analysis (cảnh báo, IP, link, script) → Obfuscation & packer check → (Packed? → Unpack) → Inspecting PE (hàm, metadata) → Classifying (họ mã độc) → End.</p>

<h2>2. Xác định loại tệp (slide 3.1)</h2>
<ul>
<li>Cho biết <b>OS mục tiêu</b> (.exe → Windows) và <b>kiến trúc 32/64-bit</b>.</li>
<li><b>Phần mở rộng (extension)</b> có thể bị đổi để lừa người dùng → không đáng tin.</li>
<li><b>Chữ ký tệp (file signature / magic bytes)</b>: chuỗi byte duy nhất ở đầu tệp. Tệp PE (.exe, .dll, .com, .drv, .sys) bắt đầu bằng <code>MZ</code> = <code>4D 5A</code>. Magic bytes còn giúp phát hiện tệp nhúng trong dữ liệu khác (vd trong gói tin).</li>
<li>Công cụ: thủ công bằng <b>hex editor (HxD)</b>; Linux: lệnh <code>file</code>; Windows: <b>CFF Explorer</b> (Explorer Suite); Python: thư viện <code>python-magic</code>.</li>
</ul>

<h2>3. Phân tích mã hash</h2>
<p>Mã hash (MD5, SHA-1, SHA-256) là "<b>dấu vân tay</b>" (fingerprinting) của file.</p>
<ul>
<li><b>Định danh duy nhất</b> mẫu (tên tệp có thể thay đổi, hash thì không nếu nội dung giữ nguyên).</li>
<li>Xác định mẫu tự sao chép/thả ra trong phân tích động có <b>giống mẫu gốc</b> không.</li>
<li>Chia sẻ cho nhà nghiên cứu khác; tra cứu nhanh xem đã được phát hiện chưa.</li>
</ul>
<p>Hai loại: <b>phân tích nội bộ</b> (so CSDL nội bộ) và <b>phân tích trực tuyến</b> (VirusTotal, VirusBay, Malpedia) khi không có trong CSDL nội bộ.</p>
<p>Công cụ: Linux <code>md5sum</code>, <code>sha1sum</code>, <code>sha256sum</code>; Windows <b>HashMyFiles</b>, FsumFrontEnd, Jacksum.</p>
<h3>Quét đa antivirus (slide 3.3)</h3>
<p><b>VirusTotal</b> (quét file/URL/domain/IP bằng nhiều engine, VirusTotal Graph trực quan quan hệ IOC), Jotti, MetaDefender, VirScan → so khớp với CSDL nhiều AV, làm giàu thông tin.</p>

<h2>4. Phân tích string</h2>
<p><b>String</b> = chuỗi ký tự liền nhau đọc được (ASCII / Unicode) trong dữ liệu nhị phân. Chứa tham chiếu tên tệp, URL, domain, IP, lệnh, registry → gợi ý chức năng và IOC.</p>
<ul>
<li><b>String tĩnh</b>: trích xuất không thực thi; <b>string động</b>: trích xuất khi đang chạy (runtime).</li>
<li>Mục đích: phát hiện mã độc, phân tích hành vi ứng dụng, giám sát an ninh (rò rỉ mật khẩu, API key), phân loại file.</li>
<li>Linux: <code>strings</code> mặc định lấy chuỗi ASCII ≥ <b>4 ký tự</b>; <code>-a</code> quét toàn tệp; <code>-el</code> lấy chuỗi <b>Unicode</b> (2 byte/ký tự): <code>strings -a -el multi.exe</code>.</li>
<li>Windows: PEstudio, PPEE, Strings (Sysinternals), <b>BinText</b>. Chuỗi bị làm rối → <b>FLOSS</b>.</li>
</ul>

<h2>5. Phân tích thuộc tính file</h2>
<p>Thuộc tính: tên, loại, kích thước, thời gian tạo/sửa/truy cập, quyền, metadata. Phân loại: <b>loại file</b>, <b>mốc thời gian</b>, <b>kích thước</b> (vd quá nhỏ với một ứng dụng hoặc quá lớn với văn bản đơn giản → nghi ngờ). Mục đích: phát hiện mã độc, phân loại, đảm bảo toàn vẹn (thời gian bất thường → xâm nhập), xác minh nguồn gốc.</p>

<h2>6. Quy trình 12 bước phân tích tĩnh tệp thực thi (Hình 2.4)</h2>
<table>
<tr><th>Bước</th><th>Nội dung</th></tr>
<tr><td>1. Lấy thông tin cơ bản</td><td>Hash, <b>entropy</b> (độ ngẫu nhiên → bị mã hóa/đóng gói?), kích thước, loại file (PEiD, File Analyzer), hệ thống sử dụng. Công cụ: hash generator, PE viewer, entropy analyzer.</td></tr>
<tr><td>2. Kiểm tra trong CSDL</td><td>So với VirusTotal, Cuckoo, CSDL nội bộ. <b>Có</b> → đã nhận diện, ghi báo cáo, chuyển phân tích động. <b>Không</b> → có thể mới/biến thể → phân tích tĩnh sâu hơn.</td></tr>
<tr><td>3. So sánh bộ nhớ ảo vs vật lý / đếm DLL</td><td><b>Chênh lệch lớn</b> giữa kích thước ảo (khi nạp) và kích thước thực → có thể chứa mã nén/ẩn (packed). Chênh lệch ít → nguyên bản. Kiểm tra số lượng DLL được dùng.</td></tr>
<tr><td>4. Phân tích thư viện DLL</td><td>Tìm DLL đáng ngờ, tự tạo; Dependency Walker, PE Explorer xác định API → thao tác bộ nhớ, mạng, mã hóa.</td></tr>
<tr><td>5. Mẫu có bị đóng gói?</td><td>Entropy cao → mã hóa/đóng gói → <b>unpack</b> (UPX, Exeinfo PE) để tiếp cận mã gốc.</td></tr>
<tr><td>6. Phân tích chuỗi</td><td>IP, URL, lệnh hệ thống, thông tin đăng nhập (Strings – Sysinternals, BinText).</td></tr>
<tr><td>7. Có chuỗi đáng ngờ?</td><td>Có → kiểm tra mã có rối/mã hóa; dùng x64dbg/OllyDbg. Không → phân tích hàm.</td></tr>
<tr><td>8. Mã có rối không?</td><td>Kỹ thuật rối: tên biến/hàm vô nghĩa, sắp xếp lại logic, <b>junk code</b>, mã hóa chuỗi. Gỡ rối: giải Base64, Hex, <b>XOR</b> (tìm khóa/brute-force), tái tạo thuật toán tùy chỉnh; công cụ IDA Pro, Ghidra, UnPHP, JSBeautifier.</td></tr>
<tr><td>9. Phân tích hàm</td><td>Hàm bộ nhớ (malloc, free), hàm hệ thống (kết nối mạng, tạo process).</td></tr>
<tr><td>10. Phân tích dòng dữ liệu</td><td>Theo dõi biến, hành vi trên dữ liệu (mã hóa, nén, gửi mạng), dữ liệu nhạy cảm (mật khẩu, khóa). Quan tâm đầu vào/đầu ra của hàm.</td></tr>
<tr><td>11. Phân tích luồng điều khiển</td><td>Điều kiện (if, switch), vòng lặp; xây <b>CFG</b> (entry, exit, nhánh); phát hiện kỹ thuật né tránh (chỉ chạy trong môi trường cụ thể). Tập trung logic, không quan tâm giá trị dữ liệu.</td></tr>
<tr><td>12. Lưu mẫu & báo cáo</td><td>a) Tạo <b>IoCs</b> (IP, tên file, chuỗi hành vi) · b) Biện pháp phòng chống (firewall, quy tắc IDS/IPS, chính sách) · c) Đề xuất vá lỗi (patching) · d) Báo cáo tổng kết (tổng quan mẫu, kết quả tĩnh/động, IoCs, giải pháp).</td></tr>
</table>
<div class="key"><b>Phân biệt Data Flow vs Control Flow</b>Data flow: dữ liệu (giá trị biến) đi đâu, bị biến đổi thế nào. Control flow: chương trình quyết định <i>đường đi thực thi</i> thế nào, không quan tâm giá trị cụ thể.</div>

<h2>7. Phân tích tĩnh tệp văn bản (.txt, .docx, .pdf, .rtf)</h2>
<ul>
<li>Cơ chế chứa mã độc: <b>macro/script</b> tự chạy khi mở; mã khai thác lỗ hổng trình đọc (Word, Adobe Reader); <b>URL</b> dẫn tới phishing/máy chủ tải mã độc; payload mã hóa chờ kích hoạt.</li>
<li>Kỹ thuật: dò <b>metadata & chuỗi</b> (strings, <b>exiftool</b>, trình phân tích tài liệu); kiểm tra toàn vẹn & tra cứu hash (VirusTotal, Hybrid Analysis).</li>
</ul>
<h2>8. Phân tích tĩnh tệp hình ảnh/video (.jpg, .png, .mp4, .avi)</h2>
<ul>
<li>Mã độc giấu trong <b>header</b> hoặc tài nguyên phụ; khai thác lỗ hổng phần mềm xem/sửa ảnh, video; <b>metadata</b> chứa mã hoặc chỉ dẫn.</li>
<li>Quan trọng vì: khó thấy bằng mắt; được chia sẻ rộng rãi; người dùng mở mà không suy nghĩ.</li>
</ul>
`,
  quiz: [
    { q: 'Ba nhánh chính của sơ đồ tổng quan phân tích tĩnh (Hình 2.1) là?', o: ['Phân tích mã hash, phân tích thuộc tính, phân tích string', 'Phân tích tiến trình, registry, mạng', 'Disassembly, debugging, tracing', 'Sandbox, VM, bare-metal'], a: 0 },
    { q: 'Hai byte đầu tiên (magic bytes) của tệp PE Windows là gì?', o: ['MZ (4D 5A)', 'PK (50 4B)', '%PDF (25 50 44 46)', 'ELF (7F 45 4C 46)'], a: 0 },
    { q: 'Vì sao không nên dựa vào phần mở rộng tệp để xác định loại tệp?', o: ['Phần mở rộng có thể bị thay đổi để lừa người dùng thực thi', 'Phần mở rộng luôn bị mã hóa', 'Windows không hiển thị phần mở rộng', 'Phần mở rộng chứa mã độc'], a: 0 },
    { q: 'Trên Linux, công cụ nào xác định loại tệp dựa trên chữ ký?', o: ['file', 'strings', 'md5sum', 'yara'], a: 0 },
    { q: 'Lợi ích nào KHÔNG phải của việc dùng hash trong phân tích mã độc?', o: ['Xác định được hành vi mạng của mã độc', 'Định danh duy nhất mẫu', 'Kiểm tra mẫu được thả ra có giống mẫu gốc', 'Tra cứu nhanh trên VirusTotal'], a: 0 },
    { q: 'Lệnh nào trích xuất chuỗi Unicode từ toàn bộ tệp multi.exe trên Linux?', o: ['strings -a -el multi.exe', 'strings -u multi.exe', 'file -a multi.exe', 'md5sum -el multi.exe'], a: 0, e: '-a: quét toàn tệp; -el: little-endian 16-bit (Unicode).' },
    { q: 'Lệnh strings mặc định trích xuất chuỗi ASCII có độ dài tối thiểu bao nhiêu ký tự?', o: ['4', '2', '8', '16'], a: 0 },
    { q: 'Ở bước 3 quy trình 12 bước, chênh lệch LỚN giữa kích thước bộ nhớ ảo và kích thước thực của tệp gợi ý điều gì?', o: ['Tệp có thể bị nén/đóng gói hoặc chứa mã ẩn', 'Tệp nguyên bản, không đóng gói', 'Tệp là văn bản thuần', 'Tệp bị hỏng không chạy được'], a: 0 },
    { q: 'Chỉ số entropy cao của một tệp thường cho thấy?', o: ['Dữ liệu bị mã hóa hoặc đóng gói', 'Tệp chứa nhiều chuỗi đọc được', 'Tệp có kích thước nhỏ', 'Tệp chắc chắn an toàn'], a: 0 },
    { q: 'Nếu hash của mẫu KHÔNG có trong CSDL (bước 2), điều đó có nghĩa gì?', o: ['Có thể là mã độc mới hoặc biến thể → cần phân tích tĩnh sâu hơn', 'Chắc chắn là tệp an toàn', 'Phải xóa ngay mà không phân tích', 'CSDL bị lỗi'], a: 0 },
    { q: 'Mục tiêu của phân tích luồng điều khiển (bước 11) là?', o: ['Xác định cách điều kiện, vòng lặp, lời gọi hàm quyết định thứ tự thực thi; xây CFG', 'Theo dõi giá trị biến được mã hóa hay gửi đi', 'Tính entropy của section', 'Liệt kê DLL được nạp'], a: 0 },
    { q: 'Chuỗi bị mã hóa XOR trong mã độc thường được gỡ bằng cách nào?', o: ['Xác định khóa XOR hoặc thử brute-force', 'Giải nén bằng WinRAR', 'Đổi phần mở rộng tệp', 'Tính MD5'], a: 0 },
    { q: 'Trong phân tích tĩnh tệp văn bản, công cụ nào giúp trích xuất metadata?', o: ['exiftool', 'Wireshark', 'Regshot', 'ApateDNS'], a: 0 },
    { q: 'Kết quả của bước 12 (báo cáo) gồm những gì?', o: ['IoCs, biện pháp phòng chống (firewall, IDS/IPS), đề xuất vá lỗi và báo cáo tổng kết', 'Chỉ mã hash của mẫu', 'Bản mã độc đã sửa đổi', 'Danh sách người dùng bị nhiễm'], a: 0 },
    { q: 'Phân tích hash trực tuyến thường dùng dịch vụ nào khi không có trong CSDL nội bộ?', o: ['VirusTotal, VirusBay, Malpedia', 'Wireshark, Zeek', 'IDA Pro, Ghidra', 'Procmon, Regshot'], a: 0 }
  ]
});

/* ================= BÀI 8 ================= */
LESSONS.push({
  id: 'b8', chapter: 'c2',
  title: 'Định dạng PE, obfuscation, packer và phân loại mẫu (fuzzy hash, imphash, YARA)',
  summary: 'Cấu trúc PE, sections, imports/exports, DLL quan trọng; XOR/Base64/ROT13, FLOSS; packer vs cryptor; ssdeep, imphash, YARA.',
  source: 'Slide chương 2 (mục 3.5 – 3.8); Bài giảng 4.1.2, 4.4.1',
  html: `
<h2>1. Obfuscation (làm rối)</h2>
<p>Quá trình biến đổi tệp nhị phân/văn bản để <b>không đọc được hoặc khó hiểu/khó phát hiện/khó phân tích</b>, nhằm che giấu khỏi AV.</p>
<h3>Obfuscated strings</h3>
<p>Kỹ thuật: <b>XOR encryption</b>, <b>Base64 encoding</b>, Unicode escaping, string concatenation, dynamic string decryption, <b>ROT13</b>.</p>
<ul>
<li><b>XOR</b>: khi brute-force tìm khóa, chuỗi nên tìm là <code>http</code> và <code>This program</code> (ví dụ XOR với 0x55).</li>
<li><b>Base64</b>: biểu diễn dữ liệu nhị phân bằng ASCII; mỗi <b>3 byte (24 bit) → 4 đoạn 6 bit</b> → ánh xạ sang 64 ký tự.</li>
<li><b>ROT13</b>: thay mỗi ký tự bằng ký tự cách nó 13 vị trí.</li>
<li>Công cụ tự động: <b>FLOSS</b> (FireEye/FLARE Obfuscated String Solver) – trích cả chuỗi thường lẫn chuỗi bị làm rối, mô phỏng một phần thực thi để khôi phục chuỗi tạo lúc runtime.</li>
</ul>

<h2>2. Packer và Cryptor</h2>
<table>
<tr><th></th><th>Packer</th><th>Cryptor</th></tr>
<tr><td>Cơ chế</td><td><b>Nén</b> nội dung chương trình thực thi</td><td><b>Mã hóa</b> nội dung chương trình thực thi</td></tr>
<tr><td>Khi chạy</td><td>Wrapper/stub nhỏ giải nén chương trình gốc vào bộ nhớ rồi chuyển quyền thực thi</td><td>Stub giải mã chương trình gốc vào bộ nhớ rồi thực thi</td></tr>
</table>
<p>Khi phân tích tĩnh chương trình đã pack, ta chỉ thấy <b>wrapper</b>. Ví dụ slide: spybot.exe chưa pack có nhiều chuỗi (tên exe, IP); sau khi pack bằng <b>UPX</b> → gần như không còn chuỗi.</p>
<div class="key"><b>Dấu hiệu tệp bị pack/obfuscate</b>
<ul style="margin:0">
<li>Chứa <b>rất ít chuỗi</b>.</li>
<li><b>Rất ít import</b>, thường chỉ có <code>LoadLibrary</code> và <code>GetProcAddress</code> (hoặc LdrGetProcAddress, LdrLoadDll) để nạp hàm động.</li>
<li><b>Virtual Size lớn hơn rất nhiều Size of Raw Data</b> trong section header.</li>
<li><b>Entropy cao (&gt; 6)</b>.</li>
<li>Tên section lạ như <code>.vmp0</code>, <code>.aspack</code>, <code>UPX0</code>.</li>
</ul></div>
<p>Công cụ nhận diện packer: <b>ExeinfoPE</b>, <b>Detect It Easy (DIE)</b>, RDG Packer Detector, <b>PEiD</b> (cũ). Giải nén UPX: <code>upx -d</code> (biến thể UPX sửa đổi có thể không gỡ được → cần debugger/dump).</p>

<h2>3. Định dạng PE (Portable Executable)</h2>
<p>Tệp thực thi Windows (<b>.exe, .dll, .sys, .ocx, .drv</b>) theo định dạng PE. <b>PE header</b> cho trình nạp OS biết: nơi nạp vào bộ nhớ, <b>địa chỉ bắt đầu thực thi (entry point)</b>, danh sách thư viện/hàm phụ thuộc, tài nguyên sử dụng.</p>
<h3>Các header (PEview)</h3>
<ul>
<li><code>IMAGE_DOS_HEADER</code>, MS-DOS Stub, Signature → thường có thể bỏ qua.</li>
<li><code>IMAGE_FILE_HEADER</code> → thông tin cơ bản về tệp (vd thời gian biên dịch).</li>
<li><code>IMAGE_OPTIONAL_HEADER</code> → thông số tùy chọn (entry point, image base…).</li>
<li><code>IMAGE_SECTION_HEADER</code> → <b>Virtual Size</b> (không gian cấp phát khi nạp) và <b>Size of Raw Data</b> (kích thước thực trên đĩa).</li>
</ul>
<h3>Các section</h3>
<table>
<tr><th>Section</th><th>Nội dung</th></tr>
<tr><td><code>.text</code> / CODE</td><td>Mã thực thi</td></tr>
<tr><td><code>.data</code> / DATA</td><td>Dữ liệu đọc/ghi, biến toàn cục</td></tr>
<tr><td><code>.rdata</code></td><td>Dữ liệu chỉ đọc; đôi khi chứa thông tin import/export</td></tr>
<tr><td><code>.idata</code></td><td>Bảng import (nếu không có thì nằm trong .rdata)</td></tr>
<tr><td><code>.edata</code></td><td>Thông tin export</td></tr>
<tr><td><code>.rsrc</code></td><td>Tài nguyên: icon, dialog, menu, chuỗi…</td></tr>
<tr><td><code>.debug</code> / <code>.bss</code></td><td>Thông tin gỡ lỗi / dữ liệu chưa khởi tạo</td></tr>
</table>
<h3>Imports & Exports</h3>
<ul>
<li>Mã độc cần dùng <b>API</b> của OS, cung cấp trong <b>DLL</b>. Hàm mà tệp nhập từ DLL gọi là <b>imports</b>. Vd tạo file cần <code>CreateFile()</code> trong <b>kernel32.dll</b>.</li>
<li>Kiểm tra imports → dự đoán chức năng (vd <code>connect, socket, listen, send</code> từ <b>wsock32.dll</b> → hoạt động mạng) và xác định có bị pack (rất ít import).</li>
<li><b>Exports</b>: đánh giá chức năng của DLL; kẻ tấn công tạo DLL chứa chức năng độc (vd Ramnit).</li>
</ul>
<h3>DLL thường gặp</h3>
<table>
<tr><th>DLL</th><th>Chức năng</th></tr>
<tr><td>KERNEL32.DLL</td><td>Hàm hệ thống cơ bản: bộ nhớ, tệp, tiến trình, thời gian</td></tr>
<tr><td>USER32.DLL</td><td>Giao diện người dùng: cửa sổ, nút, thanh cuộn (và hook bàn phím SetWindowsHookEx)</td></tr>
<tr><td>GDI32.DLL</td><td>Đồ họa 2D</td></tr>
<tr><td>ADVAPI32.DLL</td><td>Chức năng bảo mật, registry, dịch vụ</td></tr>
<tr><td>WS2_32.DLL / WSOCK32.DLL</td><td>Mạng TCP/IP</td></tr>
<tr><td>SHELL32.DLL</td><td>Vỏ Windows Explorer</td></tr>
<tr><td>OLE32.DLL</td><td>Đối tượng OLE/COM</td></tr>
<tr><td>RPCRT4.DLL</td><td>Giao tiếp từ xa Microsoft RPC</td></tr>
<tr><td>MSVCRT.DLL</td><td>Wrapper hàm chuẩn C</td></tr>
<tr><td>ODBC32.DLL / MSCTF.DLL</td><td>Truy cập CSDL ODBC / xử lý chữ</td></tr>
</table>
<p>Công cụ xem PE: CFF Explorer, PE Internals, PPEE (puppy), PEview, PeStudio.</p>

<h2>4. Phân loại mã độc (xác định họ – family)</h2>
<h3>Fuzzy hashing – ssdeep</h3>
<p>Hash thường chỉ khớp khi tệp giống hệt; <b>fuzzy hash</b> (SSDEEP, TLSH) đo <b>% tương đồng</b> giữa các tệp → xác định mẫu cùng họ hoặc cùng nhóm tác nhân, kể cả khi MD5 khác nhau.</p>
<h3>Import hash (imphash)</h3>
<p>Hash tính dựa trên <b>tên hàm import và thứ tự</b> của chúng. Tệp biên dịch từ cùng nguồn theo cùng cách → cùng imphash → có khả năng liên quan. <b>Section hash</b> tương tự.</p>
<h3>YARA</h3>
<p>Công cụ nhận diện, phân loại mã độc bằng quy tắc gồm <b>chuỗi + biểu thức logic</b>. Cấu trúc:</p>
<ul>
<li><b>Rule identifier</b>: tên quy tắc (chữ, số, gạch dưới; không bắt đầu bằng số; phân biệt hoa thường; ≤ 128 ký tự).</li>
<li><b>Strings</b>: định nghĩa chuỗi, mỗi chuỗi có định danh bắt đầu bằng <code>$</code> (có thể bỏ nếu không cần chuỗi).</li>
<li><b>Condition</b>: biểu thức Boolean (bắt buộc).</li>
</ul>
<pre><code>rule suspicious_strings {
  strings:
    $a = "Synflooding"
    $b = "Portscanner"
    $c = "Keylogger"
  condition:
    ($a or $b or $c)
}
$ yara -r suspicious.yara samples/</code></pre>
<pre><code>rule WannaCry_Ransomware {
  strings:
    $a1 = "WannaDecryptor" wide ascii
    $a2 = "tasksche.exe" wide ascii
    $a3 = "mssecsvc2.0" ascii
  condition:
    any of ($a*)
}</code></pre>
<p>Có thể tích hợp qua <code>yara-python</code>.</p>
`,
  quiz: [
    { q: 'Điểm khác nhau giữa packer và cryptor là?', o: ['Packer dùng nén, cryptor dùng mã hóa để làm mờ nội dung chương trình', 'Packer dùng mã hóa, cryptor dùng nén', 'Packer chỉ dùng cho tệp văn bản', 'Cryptor không cần giải mã khi chạy'], a: 0 },
    { q: 'Khi phân tích tĩnh một chương trình đã bị pack, người phân tích thường chỉ thấy rõ phần nào?', o: ['Chương trình wrapper/stub giải nén', 'Toàn bộ mã gốc', 'Dữ liệu người dùng', 'Bảng export đầy đủ'], a: 0 },
    { q: 'Dấu hiệu nào KHÔNG gợi ý tệp bị pack?', o: ['Có rất nhiều chuỗi đọc được và bảng import đầy đủ', 'Entropy > 6', 'Chỉ import LoadLibrary và GetProcAddress', 'Virtual Size lớn hơn nhiều Size of Raw Data'], a: 0 },
    { q: 'Hai hàm thường thấy ở mã đã pack để nạp các hàm bổ sung lúc chạy là?', o: ['LoadLibrary và GetProcAddress', 'CreateFile và WriteFile', 'socket và connect', 'RegSetValue và RegOpenKey'], a: 0 },
    { q: 'Section nào trong tệp PE chứa mã thực thi?', o: ['.text', '.rsrc', '.data', '.idata'], a: 0 },
    { q: 'Section .rsrc chứa gì?', o: ['Tài nguyên: icon, dialog, menu, chuỗi', 'Bảng import', 'Mã thực thi', 'Thông tin gỡ lỗi'], a: 0 },
    { q: 'Trong IMAGE_SECTION_HEADER, "Size of Raw Data" là gì?', o: ['Kích thước thực tế của section trên đĩa', 'Không gian cấp phát khi nạp vào bộ nhớ', 'Kích thước toàn bộ tệp', 'Số lượng import'], a: 0 },
    { q: 'Mã độc import connect, socket, listen, send từ wsock32.dll cho thấy điều gì?', o: ['Mã độc có hoạt động mạng', 'Mã độc mã hóa tệp', 'Mã độc hiển thị quảng cáo', 'Mã độc bị pack'], a: 0 },
    { q: 'Hàm CreateFile() được cung cấp bởi DLL nào?', o: ['kernel32.dll', 'user32.dll', 'gdi32.dll', 'ws2_32.dll'], a: 0 },
    { q: 'Base64 mã hóa mỗi 3 byte dữ liệu thành bao nhiêu ký tự?', o: ['4 ký tự (4 đoạn 6 bit)', '3 ký tự', '6 ký tự', '8 ký tự'], a: 0 },
    { q: 'FLOSS dùng để làm gì?', o: ['Tự động trích xuất và giải mã các chuỗi bị làm rối trong mã độc', 'Nén tệp thực thi', 'Bắt gói tin mạng', 'So sánh registry'], a: 0 },
    { q: 'Fuzzy hashing (ssdeep) khác hash thường ở chỗ?', o: ['Cho biết mức độ tương đồng (%) giữa các tệp, phát hiện biến thể cùng họ', 'Nhanh hơn MD5', 'Không bị va chạm', 'Chỉ dùng cho tệp văn bản'], a: 0 },
    { q: 'Imphash được tính dựa trên?', o: ['Tên các hàm import và thứ tự của chúng trong tệp', 'Toàn bộ nội dung tệp', 'Tên tệp và kích thước', 'Chuỗi Unicode'], a: 0 },
    { q: 'Phần bắt buộc phải có trong một quy tắc YARA là?', o: ['Condition (biểu thức Boolean)', 'Strings', 'Meta', 'Import'], a: 0 },
    { q: 'Định danh chuỗi trong YARA bắt đầu bằng ký tự nào?', o: ['$', '#', '@', '%'], a: 0 },
    { q: 'Công cụ nào dùng để nhận diện packer/compiler?', o: ['Detect It Easy (DIE) / ExeinfoPE', 'Wireshark', 'Regshot', 'INetSim'], a: 0 }
  ]
});

/* ================= BÀI 9 ================= */
LESSONS.push({
  id: 'b9', chapter: 'c2',
  title: 'Khó khăn trong phân tích tĩnh: mã hóa, anti-debugging, anti-disassembly và giải pháp',
  summary: 'Mục đích mã hóa của mã độc, 6 phương pháp chống gỡ rối, disassembly tĩnh/động, 6 kỹ thuật anti-disassembly, cách vượt qua (FindCrypt, CFG, PEB flags).',
  source: 'Bài giảng mục 2.4',
  html: `
<h2>1. Mã hóa dữ liệu</h2>
<p>Mã độc sửa đổi nội dung nhằm che giấu ý định; chọn từ mật mã đơn giản (dễ, đủ bảo vệ) đến phức tạp (khó dịch ngược). Mục đích phổ biến nhất: <b>mã hóa giao tiếp mạng</b>. Ngoài ra:</p>
<ul>
<li>Ẩn <b>thông tin cấu hình</b> (tên miền C&C).</li>
<li>Lưu thông tin vào <b>tệp tạm</b> trước khi đánh cắp.</li>
<li>Lưu chuỗi và chỉ <b>giải mã ngay trước khi dùng</b>.</li>
<li>Ngụy trang mã độc thành công cụ hợp pháp, ẩn chuỗi dùng cho hoạt động độc hại.</li>
</ul>
<p>Người phân tích cần: xác định hàm mã hóa → dùng kiến thức đó để giải mã. Thuật toán hay gặp: <b>Caesar, XOR, Base64</b>…</p>

<h2>2. Debugging và Anti-Debugging</h2>
<p><b>Debugging</b>: theo dõi từng bước thực thi, tạm dừng/tiếp tục, xem lệnh assembly, xem/sửa biến theo thời gian thực. Khi không có mã nguồn (mã độc) → dùng debugger mức assembly: <b>OllyDbg, x64dbg, WinDbg</b>. Phân tích tĩnh lập cơ sở ban đầu (luồng điều khiển, dữ liệu), debugging xác thực chi tiết trong thời gian thực.</p>
<p><b>Anti-debugging</b>: mã độc phát hiện đang bị gỡ lỗi → thay đổi luồng, gây nhiễu, tạo lỗi, làm tăng thời gian/chi phí phân tích.</p>
<table>
<tr><th>#</th><th>Phương pháp chống gỡ rối</th><th>Ví dụ</th></tr>
<tr><td>1</td><td>Dựa trên <b>hàm thư viện liên kết động (API)</b></td><td><code>FindWindow</code> (user32.dll) tìm cửa sổ debugger; <code>IsDebuggerPresent</code></td></tr>
<tr><td>2</td><td>Dựa trên <b>tiến trình và luồng</b></td><td>Kiểm tra cấu trúc tiến trình, <b>Debugger Flags</b></td></tr>
<tr><td>3</td><td>Dựa trên <b>phần cứng và thanh ghi</b></td><td>Kiểm tra thanh ghi debug <b>DR0–DR7</b> (hardware breakpoint)</td></tr>
<tr><td>4</td><td>Dựa trên <b>độ trễ thời gian</b></td><td><code>GetTickCount</code>, <code>QueryPerformanceCounter</code>, RDTSC</td></tr>
<tr><td>5</td><td><b>Phát hiện mã bị sửa đổi</b></td><td>So mã đang chạy với mã gốc (vd phát hiện INT3 0xCC chèn vào)</td></tr>
<tr><td>6</td><td>Dựa trên <b>ngoại lệ (exceptions)</b></td><td>Cố tình tạo ngoại lệ, xem có bị debugger can thiệp</td></tr>
</table>

<h2>3. Disassembly và Anti-Disassembly</h2>
<p><b>Disassembly</b>: dịch ngược mã nhị phân thành assembly.</p>
<table>
<tr><th></th><th>Disassembly tĩnh</th><th>Disassembly động</th></tr>
<tr><td>Cách làm</td><td>Không thực thi; IDA Pro, Ghidra đọc toàn bộ mã</td><td>Thực thi một phần/toàn bộ, theo dõi qua debugger (OllyDbg, WinDbg, x64dbg)</td></tr>
<tr><td>Ưu</td><td>Xem toàn bộ mã một lần, nhanh (tỷ lệ với kích thước), ít phụ thuộc môi trường</td><td>Thấy lệnh thực sự chạy, phát hiện luồng ẩn, xử lý được mã đã mã hóa/làm rối</td></tr>
<tr><td>Nhược</td><td>Khó với mã mã hóa, nén, obfuscation</td><td>Chậm hơn (phụ thuộc số lệnh chạy); cần môi trường cách ly</td></tr>
</table>
<p><b>Anti-disassembly</b>: chèn cấu trúc/dữ liệu đặc biệt đánh lừa disassembler; thường kết hợp anti-debugging tạo nhiều lớp phòng vệ.</p>
<ol>
<li><b>Làm rối mã nguồn</b> (code obfuscation).</li>
<li><b>Nhiều lệnh nhảy tới cùng một mục tiêu</b> → disassembler xác định sai luồng.</li>
<li><b>Byte dư thừa ("rogue byte")</b> chèn vào mã.</li>
<li><b>Lệnh nhảy luôn đúng</b> (nhảy có điều kiện thực chất vô điều kiện).</li>
<li><b>Làm rối luồng xử lý</b> bằng điều kiện phức tạp.</li>
<li><b>Cản trở phân tích hàng đợi lệnh</b> (instruction queue).</li>
</ol>

<h2>4. Giải pháp</h2>
<h3>4.1 Phát hiện & giải mã data-encoding</h3>
<ul>
<li>Nhận ra <b>chuỗi và thư viện</b> mã hóa (vd chuỗi của OpenSSL được biên dịch vào).</li>
<li>Xem <b>import</b> tham chiếu hàm mã hóa (hash, tạo khóa, mã hóa – IDA Pro).</li>
<li>Tìm <b>hằng số mã hóa</b> bằng plugin <b>FindCrypt2</b> (IDA Pro) và <b>Krypto ANALyzer (KANAL)</b> của PEiD.</li>
</ul>
<h3>4.2 Anti anti-disassembly</h3>
<ul>
<li><b>Nhận dạng hàm</b>: chia chương trình thành hàm nhỏ; tìm chuỗi byte của <b>prologue</b> (đẩy con trỏ vào stack, giảm con trỏ stack để tạo stack frame). Hiệu quả vì obfuscator thường không che giấu hàm.</li>
<li><b>Tái tạo biểu đồ luồng điều khiển (CFG)</b>: đồ thị có hướng G=(V,E); đỉnh là <b>khối cơ bản (basic block)</b> – chuỗi lệnh không có lệnh nhảy/đích nhảy ở giữa; cạnh là lệnh chuyển hướng (jump có/không điều kiện, call).</li>
<li>Phương pháp cải tiến 2 giai đoạn: xác định CFG ban đầu → giải quyết xung đột/khoảng trống.</li>
</ul>
<h3>4.3 Anti anti-debugging</h3>
<p>Xác định byte rác vs khoảng trống hợp lệ; mỗi kỹ thuật có cách vượt riêng: che giấu kết quả trả về API, sửa cấu trúc dữ liệu nhân OS, nhảy byte với ngắt mềm.</p>
<table>
<tr><th>Kiểm tra</th><th>Cách mã độc làm</th><th>Cách vượt qua</th></tr>
<tr><td><b>BeingDebugged</b></td><td>Địa chỉ PEB đưa vào EAX, offset <b>+2</b> → cờ BeingDebugged</td><td>Sửa lệnh nhảy hoặc đặt cờ BeingDebugged = 0</td></tr>
<tr><td><b>ProcessHeap</b></td><td>Kiểm tra vị trí <b>0x10</b> (ForceFlags trong header heap, Windows XP); khác 0 → có debugger</td><td>Đổi giá trị cờ ProcessHeap</td></tr>
<tr><td><b>NTGlobalFlag</b></td><td>Kiểm tra cờ NtGlobalFlag trong PEB</td><td>Xử lý tương tự ProcessHeap (đặt lại giá trị)</td></tr>
</table>
`,
  quiz: [
    { q: 'Mục đích phổ biến NHẤT của việc mã độc sử dụng mã hóa là gì?', o: ['Mã hóa giao tiếp dựa trên mạng', 'Tăng tốc độ thực thi', 'Giảm kích thước tệp', 'Hiển thị giao diện'], a: 0 },
    { q: 'Hàm IsDebuggerPresent thuộc phương pháp chống gỡ rối nào?', o: ['Dựa trên hàm thư viện liên kết động (API)', 'Dựa trên phần cứng và thanh ghi', 'Dựa trên ngoại lệ', 'Phát hiện mã sửa đổi'], a: 0 },
    { q: 'Mã độc kiểm tra các thanh ghi DR0–DR7 nhằm phát hiện điều gì?', o: ['Breakpoint phần cứng do debugger đặt', 'Tốc độ CPU', 'Số lõi CPU', 'Máy ảo VMware'], a: 0 },
    { q: 'GetTickCount và QueryPerformanceCounter được dùng trong kỹ thuật anti-debug nào?', o: ['Phát hiện dựa trên độ trễ thời gian', 'Phát hiện dựa trên tiến trình', 'Phát hiện mã sửa đổi', 'Phát hiện dựa trên cửa sổ'], a: 0 },
    { q: 'FindWindow (user32.dll) được mã độc dùng để?', o: ['Tìm cửa sổ của trình gỡ lỗi', 'Mở cửa sổ quảng cáo', 'Tạo cửa sổ ransom note', 'Ẩn cửa sổ explorer'], a: 0 },
    { q: 'Ưu điểm của disassembly tĩnh so với disassembly động là?', o: ['Xem toàn bộ mã một lần, tốc độ nhanh, ít phụ thuộc môi trường', 'Xử lý tốt mã đã mã hóa và làm rối', 'Thấy được lệnh thực sự được thực thi', 'Không cần công cụ'], a: 0 },
    { q: 'Kỹ thuật chèn byte không hợp lệ để đánh lừa disassembler gọi là?', o: ['Rogue byte (byte dư thừa)', 'Junk DNS', 'Heap spraying', 'Code signing'], a: 0 },
    { q: 'Plugin nào của IDA Pro tìm các hằng số mã hóa thường dùng?', o: ['FindCrypt2', 'ScyllaHide', 'IDAPython', 'Noriben'], a: 0 },
    { q: 'Krypto ANALyzer (KANAL) là plugin của công cụ nào?', o: ['PEiD', 'Wireshark', 'Process Hacker', 'Regshot'], a: 0 },
    { q: 'Trong CFG, "khối cơ bản" (basic block) là gì?', o: ['Chuỗi câu lệnh không có lệnh nhảy hay đích nhảy ở giữa', 'Một hàm hoàn chỉnh', 'Một section của tệp PE', 'Một DLL'], a: 0 },
    { q: 'Vì sao kỹ thuật nhận dạng hàm qua prologue vẫn hiệu quả với chương trình bị làm rối?', o: ['Công cụ làm rối thường không cố che giấu các hàm', 'Vì prologue luôn được mã hóa', 'Vì hàm không có stack frame', 'Vì disassembler bỏ qua obfuscation'], a: 0 },
    { q: 'Cờ BeingDebugged nằm ở đâu và offset bao nhiêu?', o: ['Trong PEB, offset +2', 'Trong TEB, offset +0x30', 'Trong PE header, offset +0x3C', 'Trong registry HKLM'], a: 0 },
    { q: 'Cách vượt qua kiểm tra BeingDebugged là gì?', o: ['Đặt cờ BeingDebugged về 0 hoặc sửa lệnh nhảy', 'Tắt máy ảo', 'Đổi tên debugger', 'Tăng RAM'], a: 0 },
    { q: 'Kiểm tra ForceFlags ở vị trí 0x10 trong header heap tương ứng với cờ nào?', o: ['ProcessHeap', 'NtGlobalFlag', 'BeingDebugged', 'DebugPort'], a: 0 },
    { q: 'Mã độc cố tình tạo ngoại lệ và quan sát cách xử lý thuộc phương pháp?', o: ['Phát hiện dựa trên ngoại lệ (exceptions)', 'Phát hiện dựa trên thời gian', 'Phát hiện dựa trên cửa sổ', 'Phát hiện dựa trên registry'], a: 0 }
  ]
});
