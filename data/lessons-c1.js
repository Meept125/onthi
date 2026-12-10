/* CHƯƠNG 1 - TỔNG QUAN VỀ MÃ ĐỘC VÀ PHÂN TÍCH MÃ ĐỘC */
window.LESSONS = window.LESSONS || [];

/* ================= BÀI 1 ================= */
LESSONS.push({
  id: 'b1', chapter: 'c1',
  title: 'Khái niệm, đặc điểm và lịch sử mã độc',
  summary: 'Định nghĩa malware, 5 đặc điểm nguy hiểm, mục tiêu của kẻ tấn công, các cột mốc từ von Neumann đến RaaS.',
  source: 'Bài giảng mục 1.1.1, 1.1.2; Slide chương 1 (mục 1.1)',
  html: `
<h2>1. Mã độc là gì?</h2>
<div class="key"><b>Định nghĩa (bài giảng)</b>Mã độc (<i>malware = malicious software</i>) là một loại phần mềm được tạo ra và chèn vào hệ thống <b>một cách bí mật</b> với mục đích thâm nhập, phá hoại, lấy cắp thông tin, làm gián đoạn hoặc tổn hại tới <b>tính bí mật, tính toàn vẹn và tính sẵn sàng (CIA)</b> của hệ thống hay máy tính cá nhân.</div>
<p>Mã độc có thể ở dạng <b>tệp thực thi, script, mã nguồn</b> hoặc bất kỳ phần mềm nào khác; thường xâm nhập trái phép và lây lan qua <b>email, web, ổ USB</b>…</p>

<h3>Mục tiêu chính của mã độc (slide)</h3>
<ul>
<li>Gây gián đoạn hoạt động của hệ thống máy chủ.</li>
<li>Đánh cắp thông tin quan trọng (cá nhân, tài chính).</li>
<li>Truy cập trái phép vào hệ thống hoặc tài khoản.</li>
<li>Gián điệp; gửi thư rác.</li>
<li>Dùng máy nạn nhân để tấn công DDoS.</li>
<li>Khóa/mã hóa tệp và đòi tiền chuộc.</li>
</ul>

<h3>5 đặc điểm khiến mã độc nguy hiểm</h3>
<table>
<tr><th>#</th><th>Đặc điểm</th><th>Giải thích</th></tr>
<tr><td>1</td><td><b>Luôn có chủ đích gây hại</b></td><td>Được lập trình với mục tiêu rõ ràng: đánh cắp dữ liệu, phá hoại kinh doanh, thậm chí tấn công hạ tầng quốc gia.</td></tr>
<tr><td>2</td><td><b>Hoạt động ngầm, lén lút</b></td><td>Ẩn sâu trong hệ thống, giả dạng tiến trình hợp pháp, thay đổi mã để né AV, tắt chương trình bảo mật, ghi đè log.</td></tr>
<tr><td>3</td><td><b>Nhiều hình thức tấn công</b></td><td>Spyware, ransomware, backdoor, chiếm quyền để DDoS…</td></tr>
<tr><td>4</td><td><b>Tốc độ & phạm vi phát tán lớn</b></td><td>Lây qua email, USB, web, mạng xã hội; có thể lan toàn cầu trong vài giờ; hàng triệu mẫu mới mỗi ngày.</td></tr>
<tr><td>5</td><td><b>Ngày càng tinh vi, khó phát hiện</b></td><td>Mã hóa, nén, thay đổi hành vi, khai thác lỗ hổng, thậm chí dùng AI để né giám sát.</td></tr>
</table>

<h2>2. Lịch sử mã độc – các mốc cần nhớ</h2>
<table>
<tr><th>Năm</th><th>Sự kiện</th><th>Ý nghĩa</th></tr>
<tr><td>1966</td><td>John von Neumann – <i>Theory of Self-Reproducing Automata</i></td><td>Nền móng lý thuyết cho virus (chương trình tự sao chép).</td></tr>
<tr><td>1971</td><td><b>Creeper</b> (Bob Thomas)</td><td>Chương trình đầu tiên tự di chuyển giữa các máy qua <b>ARPANET</b>; không gây hại.</td></tr>
<tr><td>1971+</td><td><b>Reaper</b> (Ray Tomlinson – người phát minh email)</td><td>Công cụ tìm và xóa Creeper → được xem là <b>trình diệt virus đầu tiên</b>.</td></tr>
<tr><td>1974</td><td><b>Wabbit (Rabbit)</b></td><td>Tự nhân bản vô hạn → cạn tài nguyên, sập máy; ví dụ đầu tiên của <b>DoS nội bộ</b>.</td></tr>
<tr><td>1975</td><td><b>ANIMAL</b></td><td><b>Trojan đầu tiên</b>, ngụy trang trò chơi đố vui; mở đầu khái niệm social engineering.</td></tr>
<tr><td>1982</td><td><b>Elk Cloner</b> (Rich Skrenta, 15 tuổi)</td><td>Virus đầu tiên lây <b>ngoài phòng thí nghiệm</b>, qua đĩa mềm Apple II.</td></tr>
<tr><td>1986</td><td><b>Brain</b> (anh em Amjad & Basit Alvi, Pakistan)</td><td>Virus đầu tiên cho máy <b>IBM PC</b>, lây qua đĩa mềm; mục đích ban đầu chống sao chép phần mềm y tế.</td></tr>
<tr><td>1988</td><td><b>Morris Worm</b> (Robert Morris, MIT)</td><td>Sâu lây trên Internet đầu tiên; làm tê liệt ~<b>10%</b> Internet; Morris là người đầu tiên bị truy tố tội phạm mạng ở Mỹ.</td></tr>
<tr><td>—</td><td><b>Cascade</b> (slide)</td><td>Mã độc đầu tiên dùng <b>mã hóa</b> để che giấu bản thân.</td></tr>
<tr><td>1999</td><td><b>Melissa</b></td><td>Lây qua email kèm tài liệu Word (macro); gián đoạn &gt;300 tổ chức.</td></tr>
<tr><td>2000</td><td><b>ILOVEYOU</b> (Philippines)</td><td>Email tiêu đề "I LOVE YOU"; đánh cắp mật khẩu, xóa file, thiệt hại hàng tỷ USD – điển hình social engineering.</td></tr>
<tr><td>2004</td><td><b>Mydoom</b></td><td>Thiệt hại lớn nhất lịch sử (~<b>35 tỷ USD</b>), chiếm 25% lưu lượng email, tạo botnet DDoS.</td></tr>
<tr><td>2007</td><td><b>Zeus Trojan</b></td><td>Đánh cắp thông tin ngân hàng; mã nguồn rò rỉ, thành nền tảng cho nhiều mã độc khác.</td></tr>
<tr><td>2013</td><td><b>CryptoLocker</b></td><td>Ransomware hiện đại đầu tiên dùng <b>mã hóa bất đối xứng</b>, đòi tiền chuộc bằng Bitcoin.</td></tr>
<tr><td>—</td><td><b>Emotet</b></td><td>Ví dụ điển hình của mã độc <b>đa hình (polymorphic)</b>.</td></tr>
<tr><td>2016</td><td><b>Mirai</b></td><td>Botnet khai thác thiết bị <b>IoT</b> bảo mật yếu, DDoS quy mô lớn.</td></tr>
<tr><td>2017</td><td><b>NotPetya</b>, <b>WannaCry</b></td><td>Malware thành vũ khí địa chính trị; cả hai dùng lỗ hổng <b>EternalBlue</b> (NSA, bị rò rỉ). NotPetya giả ransomware nhưng thực chất là wiper.</td></tr>
<tr><td>2019</td><td><b>RaaS</b> – Ransomware-as-a-Service</td><td>Dịch vụ hóa: bán/thuê ransomware trên dark web, ai cũng tấn công được.</td></tr>
<tr><td>2021</td><td>Colonial Pipeline</td><td>Ransomware vào hệ thống nhiên liệu bờ Đông Mỹ → ban bố tình trạng khẩn cấp.</td></tr>
<tr><td>2022</td><td>Costa Rica</td><td>Quốc gia đầu tiên tuyên bố tình trạng khẩn cấp quốc gia vì tấn công mạng (ransomware).</td></tr>
</table>
<div class="warn">Mẹo nhớ thứ tự "đầu tiên": <b>Creeper</b> (tự lan qua mạng) → <b>Reaper</b> (diệt virus) → <b>Wabbit</b> (DoS) → <b>ANIMAL</b> (Trojan) → <b>Elk Cloner</b> (ra ngoài lab) → <b>Brain</b> (IBM PC) → <b>Morris</b> (sâu Internet).</div>
`,
  quiz: [
    { q: 'Theo bài giảng, mã độc gây tổn hại tới những thuộc tính nào của hệ thống?', o: ['Tính bí mật, tính toàn vẹn và tính sẵn sàng', 'Tính xác thực, tính chống chối bỏ và tính riêng tư', 'Hiệu năng, độ tin cậy và khả năng mở rộng', 'Tính tương thích, tính di động và tính ổn định'], a: 0, e: 'Định nghĩa nhấn mạnh tam giác CIA: Confidentiality, Integrity, Availability.' },
    { q: 'Chương trình đầu tiên có khả năng tự di chuyển giữa các máy tính qua ARPANET là gì?', o: ['Creeper', 'Reaper', 'Elk Cloner', 'Brain'], a: 0, e: 'Creeper (1971, Bob Thomas) – không gây hại nhưng thể hiện khái niệm tự lan truyền.' },
    { q: 'Reaper được xem là gì trong lịch sử mã độc?', o: ['Trình diệt virus đầu tiên', 'Trojan đầu tiên', 'Ransomware đầu tiên', 'Sâu Internet đầu tiên'], a: 0, e: 'Reaper do Ray Tomlinson viết để tìm và xóa Creeper.' },
    { q: 'Mã độc Wabbit (Rabbit, 1974) là ví dụ đầu tiên của loại tấn công nào?', o: ['Từ chối dịch vụ nội bộ (DoS) do tự nhân bản vô hạn', 'Đánh cắp mật khẩu qua email', 'Mã hóa dữ liệu đòi tiền chuộc', 'Khai thác lỗ hổng SMB'], a: 0 },
    { q: 'Trojan horse đầu tiên (1975) có tên là gì?', o: ['ANIMAL', 'Zeus', 'Melissa', 'Cascade'], a: 0, e: 'ANIMAL ngụy trang thành trò chơi đố vui và sao chép vào mọi thư mục người dùng có quyền.' },
    { q: 'Virus đầu tiên lây lan ra ngoài phòng thí nghiệm là?', o: ['Elk Cloner (Apple II, đĩa mềm)', 'Brain (IBM PC)', 'Morris Worm', 'ILOVEYOU'], a: 0 },
    { q: 'Sự kiện nào làm tê liệt khoảng 10% Internet năm 1988 và tác giả là người đầu tiên bị truy tố tội phạm mạng ở Mỹ?', o: ['Morris Worm', 'Mydoom', 'Melissa', 'Mirai'], a: 0 },
    { q: 'Mã độc nào được ghi nhận gây thiệt hại lớn nhất lịch sử (~35 tỷ USD) và chiếm 25% lưu lượng email toàn cầu?', o: ['Mydoom (2004)', 'WannaCry (2017)', 'ILOVEYOU (2000)', 'NotPetya (2017)'], a: 0 },
    { q: 'CryptoLocker (2013) có điểm gì nổi bật?', o: ['Ransomware hiện đại đầu tiên dùng mã hóa bất đối xứng, đòi Bitcoin', 'Botnet IoT đầu tiên', 'Rootkit đầu tiên tấn công hệ thống công nghiệp', 'Virus macro đầu tiên'], a: 0 },
    { q: 'WannaCry và NotPetya cùng tận dụng lỗ hổng/công cụ nào?', o: ['EternalBlue (do NSA phát hiện, bị rò rỉ)', 'Heartbleed', 'Log4Shell', 'CVE-2017-11882'], a: 0 },
    { q: 'Mô hình RaaS (từ khoảng 2019) có nghĩa là gì?', o: ['Ransomware-as-a-Service: thuê/bán ransomware trên dark web', 'Remote Access as a Service: dịch vụ điều khiển từ xa hợp pháp', 'Rootkit-as-a-Service cho hệ thống nhúng', 'Dịch vụ diệt ransomware trên đám mây'], a: 0 },
    { q: 'Theo slide, mã độc đầu tiên sử dụng mã hóa để che giấu bản thân là?', o: ['Cascade', 'Creeper', 'Wabbit', 'Elk Cloner'], a: 0 },
    { q: 'Mirai Botnet khai thác chủ yếu đối tượng nào?', o: ['Thiết bị IoT có bảo mật yếu', 'Máy chủ ngân hàng', 'Hệ thống SCADA', 'Điện thoại iOS'], a: 0 },
    { q: 'Đặc điểm nào KHÔNG thuộc 5 đặc điểm của mã độc trong bài giảng?', o: ['Luôn được ký số hợp lệ bởi nhà phát triển', 'Hoạt động ngầm và lén lút', 'Tốc độ và phạm vi phát tán lớn', 'Ngày càng tinh vi và khó phát hiện'], a: 0 }
  ]
});

/* ================= BÀI 2 ================= */
LESSONS.push({
  id: 'b2', chapter: 'c1',
  title: 'Phân loại mã độc (NIST SP 800-83) và các họ mã độc tiêu biểu',
  summary: '5 nhóm theo NIST; virus, worm, trojan, backdoor, rootkit, botnet, RAT, spyware, ransomware, downloader… và ví dụ thực tế.',
  source: 'Bài giảng mục 1.1.3; Slide chương 1 (mục 1.2); báo cáo thực hành "10 loại mã độc"',
  html: `
<h2>1. Phân loại theo NIST SP 800-83 Rev.1 (5 nhóm)</h2>
<p>Bài giảng dựa trên tài liệu của <b>NIST SP 800-83 Revision 1</b>, phân loại theo <b>hành vi, mục đích và cơ chế hoạt động</b>:</p>
<table>
<tr><th>Nhóm</th><th>Thành viên</th><th>Mục đích</th></tr>
<tr><td><b>1. Tự lây lan</b> (Self-Replicating)</td><td>Virus, Worm</td><td>Tự lan truyền qua hệ thống/mạng.</td></tr>
<tr><td><b>2. Ẩn mình & kiểm soát</b> (Stealth and Control)</td><td>Rootkit, Backdoor, Botnet, RAT, Trojan</td><td>Duy trì kiểm soát bí mật, lâu dài trên máy nạn nhân.</td></tr>
<tr><td><b>3. Thu thập thông tin & gián điệp</b> (Information-Stealing)</td><td>Keylogger, Spyware, Banking trojan (Zeus)</td><td>Đánh cắp thông tin nhạy cảm, dữ liệu định danh.</td></tr>
<tr><td><b>4. Phá hoại / gây gián đoạn</b> (Destructive/Disruptive)</td><td>Wiper (NotPetya), Ransomware, Adware, Cryptominer, DoS nội bộ</td><td>Phá hoại dữ liệu, gián đoạn tổ chức.</td></tr>
<tr><td><b>5. Khai thác & tải xuống</b> (Exploit and Downloader)</td><td>Exploit malware, Downloader</td><td>Khai thác lỗ hổng và tải payload bổ sung từ C2.</td></tr>
</table>

<h2>2. Chi tiết từng loại</h2>
<h3>Virus</h3>
<p>Loại mã độc đầu tiên có khả năng tự nhân bản; <b>đính kèm/lây nhiễm vào tệp hoặc chương trình hợp lệ</b>. Khi người dùng chạy tệp bị nhiễm, virus kích hoạt, chạy ngầm và tự sao chép sang tệp khác; chương trình bị nhiễm vẫn chạy bình thường. Các dạng: <i>file infector, macro virus, boot sector virus, polymorphic, metamorphic, resident virus</i>. Lây qua email, thiết bị lưu trữ ngoài, phần mềm tải từ nguồn không tin cậy.</p>
<h3>Sâu máy tính (Worm)</h3>
<p>Tự nhân bản và lây lan <b>không cần sự can thiệp của con người</b> và <b>không cần đính kèm vào tệp chủ</b>. Lây qua mạng, khai thác lỗ hổng, email, thiết bị ngoài. Có thể dùng máy bị nhiễm làm "bàn đạp" rà quét máy khác.</p>
<ul><li><b>Internet worms</b>: khai thác lỗ hổng giao thức/phần mềm (vd WannaCry dùng EternalBlue).</li><li><b>Email worms</b>: tự gửi email tới danh bạ nạn nhân.</li><li><b>File-sharing worms</b>: lây qua mạng P2P.</li><li><b>Instant Messaging worms</b>: qua Skype, Messenger…</li></ul>
<div class="key"><b>Virus vs Worm</b>Virus <u>cần chương trình chủ</u> và cần người dùng thực thi tệp nhiễm; Worm <u>độc lập</u>, tự lan qua mạng/lỗ hổng.</div>
<h3>Backdoor (cửa hậu)</h3><p>Điểm truy cập trái phép cho phép kẻ tấn công vào hệ thống từ xa <b>không cần xác thực</b> (vd mở cổng với quyền shell). Thường kết hợp với mã độc khác để duy trì truy cập. (Slide: backdoor ban đầu do lập trình viên tạo để gỡ rối/test, bỏ qua thủ tục an ninh → trở thành mối đe dọa.)</p>
<h3>Botnet / Zombie / Bot</h3><p>Mạng các thiết bị nhiễm mã độc ("bot") chịu sự điều khiển của kẻ tấn công qua máy chủ trung tâm (C2) để DDoS, gửi spam, phát tán mã độc. Ví dụ: <b>Mirai</b>.</p>
<h3>RAT – Remote Administration (Access) Tool/Trojan</h3><p>Công cụ điều khiển từ xa toàn bộ hệ thống nạn nhân, giống phần mềm hỗ trợ từ xa hợp pháp nhưng trái phép. Ví dụ: <b>DarkComet</b>, AsyncRAT, <b>Remcos RAT</b>.</p>
<h3>Rootkit</h3><p>Che giấu sự hiện diện của chính nó hoặc mã độc khác bằng cách <b>sửa đổi chức năng hệ thống</b>, ẩn tệp và tiến trình; cho kẻ tấn công quyền cao nhất mà không bị phát hiện. Ví dụ: <b>Stuxnet</b> (kết hợp rootkit phá hoại hệ thống công nghiệp), TDSS/TDL-4 (bootkit nhiễm MBR).</p>
<h3>Trojan horse</h3><p>Giả danh phần mềm hợp pháp để lừa người dùng cài đặt; <b>thường không tự lây lan</b> mà cần người dùng chủ động tải/cài. Sau đó đánh cắp dữ liệu, tải mã độc khác, mở truy cập từ xa. Ví dụ: <b>Emotet</b> (phishing + macro Office).</p>
<h3>Spyware & Keylogger</h3><p>Theo dõi, thu thập thông tin nhạy cảm (tài khoản, mật khẩu, ảnh, tài liệu). Keylogger ghi lại phím bấm. Ví dụ: <b>Pegasus</b> (spyware gián điệp cao cấp, tấn công zero-click), <b>Zeus</b> (keylogger tài chính), Agent Tesla (infostealer).</p>
<h3>Adware</h3><p>Hiển thị quảng cáo không mong muốn, thường cài kèm phần mềm miễn phí; có thể đổi công cụ tìm kiếm, theo dõi hoạt động. Ví dụ: <b>Fireball</b>.</p>
<h3>Ransomware</h3><p>Mã hóa dữ liệu nạn nhân và đòi tiền chuộc để giải mã; dữ liệu thường không thể phục hồi nếu không có khóa. Ví dụ: <b>WannaCry, Locky</b>, LockBit.</p>
<h3>Cryptominer</h3><p>Không đánh cắp dữ liệu mà <b>dùng tài nguyên máy nạn nhân để đào tiền mã hóa</b>, làm giảm hiệu năng. Ví dụ: <b>Coinhive</b>.</p>
<h3>Bom logic (Logic bomb) – slide</h3><p>Được "nhúng" vào chương trình bình thường, hẹn giờ/điều kiện để "phát nổ": xóa dữ liệu, tắt hệ thống…</p>
<h3>Downloader / Dropper</h3>
<p><b>Downloader</b> tải phần mềm độc hại khác từ máy chủ điều khiển; <b>Dropper</b> chứa sẵn/giải nén payload để cài vào hệ thống. Downloader là <b>mắt xích trung gian</b> giữa giai đoạn xâm nhập ban đầu (phishing, exploit) và triển khai payload chính (ransomware, backdoor, info-stealer).</p>
<ul>
<li>Đặc điểm: nhỏ gọn, dễ ẩn mình (packing, obfuscation), tương thích nhiều OS, tải payload linh hoạt (HTTP/S, DNS, cloud).</li>
<li>Vòng đời: phân phối (spear-phishing, Office macro, file nén, web bị chiếm) → lừa bật macro/khai thác → khởi chạy downloader → kết nối C2 tải payload → triển khai, kiểm soát → dọn dấu vết/persistence.</li>
<li>Kỹ thuật: macro VBA gọi PowerShell; tài liệu crafted khai thác lỗ hổng; link rút gọn/cloud; <b>DNS tunneling</b>; lạm dụng binary hợp pháp (<b>mshta, certutil, bitsadmin</b> – LOLBins).</li>
<li>Tính năng: tải qua TLS/HTTPS, <b>kiểm tra sandbox/VM</b>, mã hóa URL/payload, thực thi <b>fileless</b> (trong bộ nhớ), <b>self-delete</b>.</li>
</ul>

<h2>3. Phân loại theo nhu cầu chương trình chủ (slide)</h2>
<table><tr><th>Cần chương trình chủ</th><th>Không cần chương trình chủ</th></tr>
<tr><td>Backdoor, Logic bomb, Trojan horse, <b>Virus</b></td><td><b>Worm</b>, Zombie/Bot, Rootkit, Ransomware, Adware, Spyware</td></tr></table>
<p>Nhóm <b>có khả năng tự nhân bản</b>: Virus, Worm, Zombie/Bot.</p>

<h2>4. Các họ mã độc tiêu biểu (tài liệu thực hành)</h2>
<table>
<tr><th>Loại</th><th>Mẫu</th><th>Cơ chế đáng nhớ</th></tr>
<tr><td>Virus</td><td>Sality (2003)</td><td>Virus lây file đa hình, kỹ thuật <i>entry-point obscuring</i>, tắt AV, sửa file hosts, botnet P2P.</td></tr>
<tr><td>Worm</td><td>Conficker (2008)</td><td>Khai thác MS08-067, dò mật khẩu admin yếu, lây USB; C2 dùng <b>DGA</b> (sinh tên miền).</td></tr>
<tr><td>Trojan</td><td>Zeus/Zbot (2007)</td><td>Man-in-the-browser, form grabbing, web inject; GameOver Zeus dùng P2P.</td></tr>
<tr><td>Downloader</td><td>Emotet (2014)</td><td>Email trả lời giả + macro; tiêm vào explorer.exe; tải TrickBot, Qbot, Cobalt Strike; Malware-as-a-Service.</td></tr>
<tr><td>Info stealer</td><td>Agent Tesla (2014)</td><td>Phishing; lấy mật khẩu &gt;50 ứng dụng, keylog, chụp màn hình, clipboard; exfil qua HTTP/SMTP/FTP/Telegram.</td></tr>
<tr><td>Spyware</td><td>Pegasus (2016)</td><td>Zero-click, đọc tin nhắn mã hóa, bật mic/camera.</td></tr>
<tr><td>Ransomware</td><td>WannaCry (2017)</td><td>SMBv1 CVE-2017-0144 (EternalBlue) + DoublePulsar, cổng 445; AES-128 + RSA; <b>kill-switch domain</b>.</td></tr>
<tr><td>Rootkit</td><td>TDSS/TDL-4</td><td>Bootkit nhiễm MBR, chạy trước OS; P2P Kad.</td></tr>
<tr><td>Botnet</td><td>Mirai (2016)</td><td>Quét IPv4, đăng nhập Telnet bằng mật khẩu mặc định IoT; tấn công DNS Dyn.</td></tr>
<tr><td>Backdoor/RAT</td><td>AsyncRAT (2019)</td><td>C2 mã hóa; persistence qua Run key/Scheduled Task; kiến trúc plugin.</td></tr>
</table>
<div class="warn">Một mẫu hiện đại thường thuộc <b>nhiều nhóm</b> cùng lúc (vd Emotet: banking trojan → downloader + tự lan; WannaCry: ransomware + worm).</div>
`,
  quiz: [
    { q: 'Bài giảng phân loại mã độc dựa trên tài liệu nào?', o: ['NIST SP 800-83 Revision 1', 'ISO/IEC 27035', 'MITRE ATT&CK', 'NIST SP 800-61r2'], a: 0, e: 'NIST SP 800-83 là hướng dẫn phòng chống & xử lý sự cố mã độc. (800-61r2 là quy trình ứng phó sự cố.)' },
    { q: 'NIST đề xuất phân loại mã độc thành mấy nhóm chính?', o: ['5', '3', '4', '8'], a: 0 },
    { q: 'Rootkit, backdoor và botnet thuộc nhóm nào theo NIST?', o: ['Mã độc ẩn mình và kiểm soát', 'Mã độc tự lây lan', 'Mã độc khai thác và tải xuống', 'Mã độc phá hoại'], a: 0 },
    { q: 'Điểm khác biệt cơ bản giữa virus và worm là gì?', o: ['Worm tự lây lan không cần tệp chủ và không cần người dùng can thiệp; virus phải đính vào tệp/chương trình hợp lệ', 'Virus chỉ lây qua mạng, worm chỉ lây qua USB', 'Worm luôn mã hóa dữ liệu, virus thì không', 'Không có khác biệt'], a: 0 },
    { q: 'Loại mã độc nào thường KHÔNG tự lây lan mà cần người dùng chủ động tải và cài đặt?', o: ['Trojan horse', 'Worm', 'Botnet', 'Internet worm'], a: 0 },
    { q: 'Mã độc dùng tài nguyên máy nạn nhân để "đào" tiền mã hóa gọi là gì? Ví dụ?', o: ['Cryptominer – Coinhive', 'Ransomware – Locky', 'Adware – Fireball', 'Spyware – Pegasus'], a: 0 },
    { q: 'Stuxnet được nêu trong bài giảng như ví dụ của loại nào?', o: ['Rootkit (kết hợp phá hoại hệ thống công nghiệp)', 'Adware', 'Cryptominer', 'Email worm'], a: 0 },
    { q: 'Downloader đóng vai trò gì trong chuỗi tấn công hiện đại?', o: ['Mắt xích trung gian giữa xâm nhập ban đầu và triển khai payload chính', 'Giai đoạn cuối cùng mã hóa dữ liệu', 'Công cụ để quản trị viên cập nhật phần mềm', 'Chỉ dùng để hiển thị quảng cáo'], a: 0 },
    { q: 'Các binary hợp pháp như mshta, certutil, bitsadmin bị downloader lạm dụng nhằm mục đích gì?', o: ['Tận dụng tính hợp pháp của công cụ hệ thống để khó bị phát hiện', 'Tăng tốc độ mã hóa', 'Tạo giao diện quảng cáo', 'Vá lỗ hổng hệ thống'], a: 0 },
    { q: 'Thực thi "fileless" của downloader nghĩa là gì?', o: ['Tải và chạy payload trực tiếp trong bộ nhớ, không ghi file ra đĩa', 'Xóa toàn bộ file của nạn nhân', 'Chỉ chạy khi không có file nào mở', 'Không cần kết nối mạng'], a: 0 },
    { q: 'Theo slide, loại nào sau đây CẦN chương trình chủ?', o: ['Logic bomb', 'Worm', 'Zombie/Bot', 'Ransomware'], a: 0 },
    { q: 'Bom logic (logic bomb) có đặc điểm gì?', o: ['Nhúng vào chương trình bình thường và "phát nổ" khi thỏa điều kiện/thời điểm', 'Tự lan qua email đến danh bạ', 'Hiển thị quảng cáo liên tục', 'Đào tiền mã hóa'], a: 0 },
    { q: 'Mạng lưới thiết bị nhiễm mã độc chịu sự điều khiển của kẻ tấn công qua máy chủ trung tâm là?', o: ['Botnet', 'Rootkit', 'Adware', 'Logic bomb'], a: 0 },
    { q: 'Conficker dùng kỹ thuật gì để liên lạc C2 khiến việc ngăn chặn rất khó?', o: ['DGA – thuật toán sinh hàng nghìn tên miền ngẫu nhiên mỗi ngày', 'Kill-switch domain', 'Gửi SMS', 'Bluetooth'], a: 0 },
    { q: 'Nếu phát hiện tiến trình thay đổi nội dung clipboard (clipboard hijacking) để đánh cắp/sửa dữ liệu, mẫu nên xếp vào nhóm nào?', o: ['Mã độc thu thập thông tin/gián điệp (spyware/infostealer)', 'Adware', 'Worm', 'Cryptominer'], a: 0, e: 'Clipboard hijacking là hành vi theo dõi/đánh cắp thông tin người dùng (câu ôn tập 14 chương 1).' }
  ]
});

/* ================= BÀI 3 ================= */
LESSONS.push({
  id: 'b3', chapter: 'c1',
  title: 'Kill Chain, định dạng tệp nhiễm, dấu hiệu và phòng chống',
  summary: '5 bước hoạt động của mã độc, kỹ thuật ẩn mình, tệp dễ nhiễm, dấu hiệu nhận biết, biện pháp & công cụ rà quét.',
  source: 'Bài giảng mục 1.1.4 – 1.1.7; Slide chương 1 (mục 1.3 – 1.6)',
  html: `
<h2>1. Chuỗi tiến trình tấn công (Malware Kill Chain)</h2>
<div class="flow"><span>1. Xâm nhập</span><i>→</i><span>2. Điều khiển & kiểm soát</span><i>→</i><span>3. Mở cửa hậu</span><i>→</i><span>4. Thực hiện hoạt động độc hại</span><i>→</i><span>5. Che giấu hoạt động</span></div>
<h3>B1. Xâm nhập vào hệ thống</h3>
<p>Khai thác lỗ hổng (lỗi lập trình, thiếu bản vá, cấu hình sai) của OS, phần mềm, trình duyệt; hoặc <b>phishing</b> (email đính kèm Word có macro, web giả). Hình thức khác: USB/thiết bị di động; lây qua mạng nội bộ; <b>drive-by download</b> (chỉ truy cập trang độc là bị tải ngầm).</p>
<p><i>Hình thức phát tán (slide):</i> email, USB, lỗ hổng, điểm yếu hệ thống, file nguồn không an toàn (crack, keygen, free, social).</p>
<h3>B2. Điều khiển và kiểm soát hệ thống</h3>
<p>Tìm cách <b>leo thang đặc quyền</b> (admin/root). Sau đó: tắt phần mềm bảo mật/tường lửa; tạo tài khoản giả; cài thêm thành phần độc; ghi phím, chụp màn hình… Nhiều mã độc kết nối máy chủ <b>C2 (Command and Control)</b> để nhận lệnh, cập nhật.</p>
<h3>B3. Mở cửa sau (Backdoor)</h3>
<p>Đảm bảo duy trì truy cập kể cả khi lỗ hổng ban đầu đã vá hay máy khởi động lại: dịch vụ ẩn chạy ngầm; tài khoản giả quyền cao; script tự động trong khởi động; kết nối định kỳ về máy chủ hacker. → không cần tấn công lại, giảm nguy cơ bị phát hiện.</p>
<h3>B4. Thực hiện hoạt động độc hại</h3>
<p>Mã hóa đòi tiền chuộc; đánh cắp thông tin; tạo file giả/đổi cấu hình; tắt chức năng an toàn; cài thêm spyware/adware/botnet; <b>lateral movement</b> (tấn công máy khác trong mạng, biến máy nạn nhân thành bàn đạp); DDoS mục tiêu bên ngoài.</p>
<h3>B5. Che giấu hoạt động</h3>
<ul><li>Ẩn tiến trình bằng <b>rootkit</b>.</li><li>Mã hóa mã, <b>polymorphic</b>, <b>packer</b>.</li><li>Mã hóa kết nối C2 (HTTPS / mã hóa tùy chỉnh).</li><li>Sửa registry, file hệ thống, cấu hình khởi động để tự chạy (persistence).</li><li>Xóa log hệ thống.</li><li>Chỉ hoạt động khi người dùng không tương tác hoặc ban đêm.</li></ul>

<h2>2. Thành phần & kỹ thuật ẩn mình của mã độc (slide)</h2>
<p>Thành phần: <b>Windows</b> – Files, Registry keys, Processes/memory, Folders; <b>Linux</b> – Files, Processes/memory, Folders.</p>
<table>
<tr><th>Kỹ thuật</th><th>Mô tả</th></tr>
<tr><td>Che giấu</td><td>Mã hóa, ẩn file; file thuộc tính <i>hidden/system</i> (Windows mặc định không hiển thị).</td></tr>
<tr><td>Rootkit</td><td>Ẩn đi các thành phần của chính nó.</td></tr>
<tr><td>Chèn mã / system call</td><td>Thực thi qua lời gọi hệ thống hoặc chèn mã vào tiến trình có sẵn (injection).</td></tr>
<tr><td>Khai thác lỗ hổng</td><td>Dùng kỹ thuật và lỗ hổng mới.</td></tr>
<tr><td>Giả mạo icon / shortcut / file</td><td>Giả icon thư mục, file nén, phần mềm chuẩn; giả shortcut; giả phần mềm.</td></tr>
<tr><td>DLL side-loading / hijacking</td><td>Lợi dụng cơ chế nạp DLL của OS/phần mềm.</td></tr>
<tr><td>Fileless</td><td>Không tồn tại dạng file trên hệ thống.</td></tr>
<tr><td>Pre-OS boot</td><td>Ghi đè <b>MBR</b> để chạy trước hệ điều hành.</td></tr>
<tr><td>Chỉ chạy khi đủ điều kiện môi trường</td><td>Kiểm tra môi trường trước khi kích hoạt.</td></tr>
<tr><td>Lợi dụng tiến trình/service hệ thống</td><td>Ẩn dưới svchost, inject…</td></tr>
<tr><td>Virus lây file</td><td>Lây nhiễm vào chương trình, tệp thực thi.</td></tr>
</table>

<h2>3. Các định dạng dữ liệu dễ nhiễm mã độc</h2>
<table>
<tr><th>Định dạng</th><th>Cách lợi dụng</th><th>Ví dụ trong bài giảng</th></tr>
<tr><td>Office: .doc/.docx/.xls/.xlsx/.ppt/.pptx</td><td>Macro độc hại, khai thác lỗ hổng Office</td><td>Emotet (Word macro), QakBot (Excel macro)</td></tr>
<tr><td>.pdf</td><td>Lỗ hổng trình đọc PDF (Adobe Reader) hoặc mã nhúng</td><td>CVE-2017-11882; FacturasXPagadasXalXVencimiento.pdf</td></tr>
<tr><td>Ảnh .jpg/.png/.gif</td><td>Lỗ hổng phần mềm đọc ảnh, giấu mã trong header/metadata</td><td>macma_logo.jpg</td></tr>
<tr><td>.exe/.dll/.sys</td><td>Tệp thực thi chạy trực tiếp mã độc</td><td>f7bfb…1870.exe</td></tr>
<tr><td>Web .html/.js</td><td>JavaScript độc nhúng</td><td>CVE-2024-38213; Invoice1001PDF.html</td></tr>
<tr><td>Shortcut .lnk</td><td>Gọi cmd.exe/powershell.exe để thực thi code</td><td>Project_Workshop_7th_Minutes.txt.lnk</td></tr>
</table>

<h2>4. Dấu hiệu nhận biết máy bị nhiễm</h2>
<ul>
<li>Máy chạy chậm bất thường, mạng chậm.</li>
<li>Bị treo / không phản hồi; <b>không cho chạy công cụ hệ thống</b> (cmd, regedit, task manager, gpedit, run).</li>
<li>Tự khởi động lại hoặc crash.</li>
<li>Chạy chương trình báo lỗi; file *.exe, *.com bị thay thế.</li>
<li>Ẩn file/thư mục, xuất hiện thư mục/biểu tượng lạ, icon cũ tự mất.</li>
<li>Pop-up, thông báo lạ; hiển thị/in ấn bị biến dạng.</li>
<li><b>Cặp đôi phần mở rộng</b> (vd <code>vbs.txt</code>).</li>
<li>Phần mềm diệt virus không chạy hoặc không cài được.</li>
<li>Tệp bị lỗi, tự tạo/thay đổi/xóa/mã hóa; cài đặt hệ thống bị đổi hay bị điều khiển từ xa.</li>
</ul>

<h2>5. Biện pháp phòng chống</h2>
<ul>
<li>Dùng phần mềm diệt mã độc và cập nhật thường xuyên; quét định kỳ; luôn quét USB/ổ ngoài; quét file tải từ Internet.</li>
<li>Duyệt web an toàn, không click link quảng cáo/bất thường; không mở link/tệp đính kèm email chưa chắc chắn.</li>
<li>Tải phần mềm từ website tin cậy; dùng <b>sandbox, máy ảo, trang kiểm tra trực tuyến</b> khi nghi ngờ.</li>
<li>Kinh nghiệm: phát hiện hoạt động khác thường, kiểm soát ứng dụng đang chạy, tắt tính năng OS dễ bị lợi dụng, cập nhật bản vá.</li>
<li>Bảo vệ dữ liệu: <b>sao lưu theo chu kỳ</b>, tạo dữ liệu phục hồi hệ thống.</li>
</ul>

<h2>6. Công cụ rà quét mã độc</h2>
<table>
<tr><th>Đối tượng</th><th>Công cụ (slide)</th></tr>
<tr><td>File</td><td>File Explorer, cmd…</td></tr>
<tr><td>Process</td><td>Task Manager, Process Explorer, Process Hacker</td></tr>
<tr><td>Network</td><td>TCPView, Wireshark</td></tr>
<tr><td>Startup</td><td>Regedit, <b>Autoruns</b></td></tr>
<tr><td>Rootkit</td><td>PC Hunter, Rootkit Remover, <b>GMER</b></td></tr>
<tr><td>Logs</td><td>Event Viewer, Process Monitor</td></tr>
<tr><td>Scanner</td><td>KVRT, TDSSKiller, Norton Power Eraser, ClamAV</td></tr>
</table>
<p>Bài giảng nêu thêm: <b>Windows Defender</b> (tích hợp sẵn), antivirus (Kaspersky, Avast, ESET), <b>VirusTotal</b> (kiểm tra file/URL trực tuyến miễn phí), <b>Sysinternals</b> (Process Monitor, Autoruns – chương trình khởi động cùng hệ thống, TCPView – kết nối mạng), <b>Wireshark</b> (bắt gói tin), <b>GMER</b> (chuyên phát hiện rootkit).</p>
<div class="key"><b>Lưu ý khi rà soát (slide)</b>Phát hiện dựa vào: thành phần khởi động · thông tin file · thông tin tiến trình · thông tin kết nối mạng · nguồn tham khảo (VirusTotal, sandbox).</div>
`,
  quiz: [
    { q: 'Thứ tự đúng của chuỗi hoạt động mã độc (Kill Chain) trong bài giảng là?', o: ['Xâm nhập → Điều khiển & kiểm soát → Mở cửa hậu → Thực hiện hoạt động độc hại → Che giấu', 'Che giấu → Xâm nhập → Mở cửa hậu → Kiểm soát → Phá hoại', 'Xâm nhập → Che giấu → Phá hoại → Mở cửa hậu → Kiểm soát', 'Trinh sát → Vũ khí hóa → Phát tán → Khai thác → Cài đặt'], a: 0 },
    { q: '"Drive-by download" là gì?', o: ['Người dùng chỉ cần truy cập trang web độc hại là mã độc được tải ngầm về máy', 'Tải mã độc qua USB khi lái xe', 'Tải bản vá tự động từ Windows Update', 'Mã độc tự xóa sau khi tải'], a: 0 },
    { q: 'Mục đích chính của việc thiết lập backdoor là gì?', o: ['Duy trì quyền truy cập ngay cả khi lỗ hổng ban đầu đã được vá hoặc máy khởi động lại', 'Tăng tốc độ máy nạn nhân', 'Gửi quảng cáo', 'Mã hóa toàn bộ ổ đĩa'], a: 0 },
    { q: 'Leo thang đặc quyền (privilege escalation) thuộc giai đoạn nào?', o: ['Điều khiển và kiểm soát hệ thống', 'Xâm nhập', 'Che giấu hoạt động', 'Mở cửa hậu'], a: 0 },
    { q: '"Lateral movement" nghĩa là gì?', o: ['Tấn công các hệ thống khác trong mạng, dùng máy nạn nhân làm bàn đạp', 'Di chuyển file sang ổ đĩa khác', 'Chuyển dữ liệu lên cloud', 'Thay đổi giao diện người dùng'], a: 0 },
    { q: 'Mã độc ghi đè MBR để chạy trước hệ điều hành thuộc kỹ thuật ẩn mình nào?', o: ['Pre-OS boot', 'Fileless', 'Giả mạo icon', 'DLL side-loading'], a: 0 },
    { q: 'Tệp shortcut .lnk thường bị lợi dụng như thế nào?', o: ['Gọi cmd.exe hoặc powershell.exe để thực thi mã', 'Chứa macro VBA', 'Khai thác lỗ hổng trình đọc ảnh', 'Mã hóa ổ cứng trực tiếp'], a: 0 },
    { q: 'Emotet và QakBot thường được phát tán qua loại tệp nào?', o: ['Tệp Office chứa macro độc hại (Word/Excel)', 'Tệp ảnh .png', 'Tệp .sys driver', 'Tệp nhạc .mp3'], a: 0 },
    { q: 'Dấu hiệu nào sau đây gợi ý máy bị nhiễm mã độc?', o: ['Xuất hiện cặp đôi phần mở rộng như "vbs.txt" và không mở được regedit/task manager', 'Windows Update báo có bản cập nhật mới', 'Ổ cứng còn trống nhiều', 'Màn hình khóa sau 5 phút không dùng'], a: 0 },
    { q: 'Công cụ nào chuyên dùng để phát hiện rootkit?', o: ['GMER', 'Wireshark', 'TCPView', 'Autoruns'], a: 0 },
    { q: 'Autoruns (Sysinternals) dùng để làm gì?', o: ['Kiểm tra các chương trình khởi động cùng hệ thống', 'Bắt gói tin mạng', 'Tính mã băm', 'Dịch ngược mã máy'], a: 0 },
    { q: 'Để kiểm tra các kết nối mạng đang hoạt động trên máy Windows, công cụ phù hợp (Sysinternals) là?', o: ['TCPView', 'GMER', 'HashMyFiles', 'UPX'], a: 0 },
    { q: 'Biện pháp nào giúp giảm thiệt hại khi bị ransomware?', o: ['Sao lưu dữ liệu theo chu kỳ và tạo dữ liệu phục hồi hệ thống', 'Tắt tường lửa', 'Tắt cập nhật hệ điều hành', 'Chia sẻ thư mục cho mọi người'], a: 0 },
    { q: 'Theo slide, các thành phần của mã độc trên Windows gồm?', o: ['Files, Registry keys, Processes/memory, Folders', 'Chỉ Files', 'Files và BIOS', 'Registry và GPU'], a: 0 }
  ]
});

/* ================= BÀI 4 ================= */
LESSONS.push({
  id: 'b4', chapter: 'c1',
  title: 'Khái quát về phân tích mã độc và môi trường phân tích',
  summary: 'Định nghĩa, mục tiêu, phân loại kỹ thuật (tĩnh/động/nâng cao/lai), yêu cầu môi trường an toàn, xu hướng hiện đại.',
  source: 'Bài giảng mục 1.2; Slide chương 1 (mục 2)',
  html: `
<h2>1. Phân tích mã độc là gì?</h2>
<div class="key"><b>Định nghĩa</b>Phân tích mã độc là quá trình nghiên cứu, tìm hiểu và áp dụng các công nghệ, quy trình nhằm tìm ra <b>các dấu hiệu và hành vi</b> của mã độc; bao gồm việc phân tích các tệp nhị phân nghi ngờ <b>trong môi trường an toàn</b> để xác định đặc điểm và chức năng của mã độc.</div>
<p><b>Kỹ thuật phân tích mã độc</b> là tập hợp các quy trình, công nghệ, giải pháp nhằm khai phá, phân tích, đánh giá để tìm ra dấu hiệu và hành vi bất thường của mã độc. Mục tiêu: hiểu cách thức hoạt động, cách phát hiện và loại bỏ.</p>
<h3>Đóng góp / lý do thực hiện phân tích mã độc</h3>
<ol>
<li><b>Xác định bản chất và mục đích</b> của mã độc (info stealer, HTTP bot, spam bot, rootkit, keylogger, RAT…).</li>
<li><b>Hiểu cách hệ thống bị xâm nhập</b> và ảnh hưởng của nó.</li>
<li><b>Xác định chỉ số mạng (Network indicators)</b> → giám sát mạng để phát hiện mẫu tương tự.</li>
<li><b>Trích xuất chỉ số trên máy (Host-based indicators)</b>: tên tệp, khóa registry… → giám sát máy.</li>
<li><b>Xác định ý đồ, động cơ kẻ tấn công</b> (vd đánh cắp thông tin ngân hàng → động cơ tiền).</li>
<li><b>Cung cấp thông tin tình báo mối đe dọa (Threat Intelligence)</b>.</li>
</ol>

<h2>2. Phân loại kỹ thuật phân tích</h2>
<table>
<tr><th>Kỹ thuật</th><th>Bản chất</th><th>Ưu điểm</th><th>Nhược điểm</th></tr>
<tr><td><b>Phân tích tĩnh</b> (Static)</td><td>Trích xuất thông tin từ tệp nhị phân <b>không thực thi</b>: hash (MD5, SHA256), tên, kích thước, chữ ký số, strings (URL, IP, tên tệp)…</td><td>An toàn, dễ thực hiện, định hướng bước tiếp theo</td><td>Không tiết lộ đầy đủ chức năng ẩn; khó nắm hành vi thực tế</td></tr>
<tr><td><b>Phân tích động</b> (Dynamic / phân tích hành vi)</td><td><b>Thực thi</b> mẫu trong môi trường cô lập (sandbox, VM) và quan sát thời gian thực: tạo tệp, sửa registry, liên lạc mạng, giải mã payload; xác định network & host indicators</td><td>Hiểu hành vi và tác động thực</td><td>Cần môi trường cô lập, có thể nguy hiểm; không lộ toàn bộ chức năng nếu có anti-analysis</td></tr>
<tr><td><b>Phân tích nâng cao</b> (phân tích mã)</td><td>Phân tích mã lệnh: <b>mã tĩnh</b> dùng disassembler (xem mã không chạy) và <b>mã động</b> dùng debugger (theo dõi từng lệnh)</td><td>Chi tiết thuật toán mã hóa/giải mã, kỹ thuật evasion</td><td>Cần kiến thức sâu ngôn ngữ lập trình, OS, assembly</td></tr>
</table>
<p><b>Theo slide:</b> Tĩnh cơ bản (phân tích chính file, cấu trúc, chức năng sử dụng) – Tĩnh nâng cao (dịch ngược/disassemble) – Động cơ bản (chạy trong môi trường có công cụ giám sát) – Động nâng cao (dùng debugger để kiểm soát thực thi). Kết hợp tĩnh + động gọi là <b>phân tích lai (hybrid malware analysis)</b>.</p>

<h2>3. Môi trường phân tích an toàn</h2>
<h3>Yêu cầu môi trường</h3>
<ul>
<li>Máy vật lý (Windows/Linux/macOS) cài phần mềm ảo hóa <b>VirtualBox</b> hoặc <b>VMware</b>.</li>
<li>Dùng máy ảo để bảo vệ máy thật và <b>khôi phục trạng thái sạch (Clean State)</b> qua snapshot.</li>
<li>Cài sẵn công cụ phân tích tĩnh & động. (Slide: lab gồm phần mềm ảo hóa, công cụ phân tích + snapshot, mẫu mã độc, sandbox.)</li>
</ul>
<h3>Cấu hình để mã độc không thoát ra máy thật</h3>
<ol>
<li>Cập nhật OS máy thật lên bản mới nhất và cài antivirus.</li>
<li><b>Cập nhật phần mềm ảo hóa</b> (mã độc có thể khai thác lỗ hổng hypervisor để thoát ra máy thật).</li>
<li>Dùng bản OS sạch (<b>Clean VM</b>), không lưu thông tin quan trọng trong VM.</li>
<li>Mạng: nếu không cần mạng → đặt <b>Host-Only</b>; nếu cần → giới hạn lưu lượng bằng dịch vụ mô phỏng (INetSim, FakeNet) hoặc đường mạng riêng.</li>
<li><b>Không kết nối thiết bị di động</b> dùng chung với máy thật (ổ cứng, USB).</li>
<li>Nên dùng OS mà mã độc <b>không thực thi được</b> làm máy chủ (vd mã độc Windows → host Linux/macOS).</li>
</ol>
<h3>Nhóm công cụ (Phụ lục A)</h3>
<ul>
<li><b>Phân tích tĩnh</b>: PeStudio, CFF Explorer, Detect It Easy, ExeinfoPE, FLOSS, strings, HashMyFiles.</li>
<li><b>Phân tích ngược</b>: IDA Pro, Ghidra.</li>
<li><b>Động/sandbox</b>: any.run; nền tảng đối chiếu: VirusTotal, NICore.</li>
</ul>

<h2>4. Xu hướng hiện đại</h2>
<ul>
<li>Chữ ký tĩnh hạn chế trước mã độc <b>đa hình, biến hình, zero-day</b> → chuyển sang <b>phân tích hành vi + học máy/AI</b>.</li>
<li><b>Học sâu</b>: CNN, RNN, <b>Transformer</b> khai thác chuỗi API call, opcode, bytecode, đồ thị luồng điều khiển; tự học đặc trưng.</li>
<li><b>LLM</b>: diễn giải kết quả, hỗ trợ phân tích ngược, tự động sinh báo cáo.</li>
<li>Sandbox thế hệ mới dựa trên <b>hypervisor, gần bare-metal</b>, đám mây (vì sandbox truyền thống dễ bị phát hiện).</li>
<li>Mở rộng nền tảng: Linux server, IoT, container, cloud; Malware-as-a-Service, tấn công chuỗi cung ứng.</li>
<li>Tích hợp <b>threat intelligence</b> và ánh xạ <b>MITRE ATT&CK</b>.</li>
</ul>
`,
  quiz: [
    { q: 'Phân tích mã độc được thực hiện trên tệp nhị phân nghi ngờ trong điều kiện nào?', o: ['Trong môi trường an toàn, kiểm soát', 'Trực tiếp trên máy làm việc hằng ngày', 'Trên máy chủ sản xuất', 'Trên máy của nạn nhân khi đang kết nối Internet'], a: 0 },
    { q: 'Thu thập tên tệp, khóa registry do mã độc tạo ra giúp xây dựng loại chỉ số nào?', o: ['Host-based indicators', 'Network indicators', 'Threat actor profile', 'Fuzzy hash'], a: 0 },
    { q: 'Nhược điểm chính của phân tích tĩnh là?', o: ['Không tiết lộ đầy đủ chức năng ẩn / hành vi thực tế của mã độc', 'Rất nguy hiểm vì phải chạy mã độc', 'Bắt buộc phải có Internet', 'Không tính được hash'], a: 0 },
    { q: 'Phân tích động còn được gọi là gì?', o: ['Phân tích hành vi', 'Phân tích chữ ký', 'Dịch ngược tĩnh', 'Phân tích metadata'], a: 0 },
    { q: 'Phân tích mã tĩnh và phân tích mã động trong "phân tích nâng cao" lần lượt dùng công cụ gì?', o: ['Disassembler và Debugger', 'Debugger và Disassembler', 'Sandbox và Wireshark', 'VirusTotal và Regshot'], a: 0 },
    { q: 'Kết hợp phân tích tĩnh và động được gọi là?', o: ['Phân tích lai (hybrid malware analysis)', 'Phân tích bare-metal', 'Phân tích heuristic', 'Phân tích hộp đen'], a: 0 },
    { q: 'Khi phân tích không cần mạng, nên đặt chế độ mạng của máy ảo là?', o: ['Host-Only', 'Bridged', 'NAT ra Internet', 'Chia sẻ thư mục với máy thật'], a: 0 },
    { q: 'Vì sao phải cập nhật phần mềm ảo hóa (VMware/VirtualBox)?', o: ['Mã độc có thể khai thác lỗ hổng phần mềm ảo hóa để thoát ra máy vật lý', 'Để máy ảo chạy nhanh hơn trong game', 'Để có giao diện mới', 'Để được hỗ trợ bản quyền'], a: 0 },
    { q: 'Khuyến nghị về hệ điều hành máy chủ khi phân tích mã độc Windows là?', o: ['Dùng host Linux hoặc macOS (OS mà mã độc không thực thi được)', 'Dùng Windows cũ nhất có thể', 'Dùng Windows Server có quyền admin', 'Không quan trọng'], a: 0 },
    { q: 'Snapshot / Clean State trong máy ảo giúp gì?', o: ['Khôi phục máy ảo về trạng thái sạch ban đầu sau khi chạy mã độc', 'Tăng dung lượng ổ cứng', 'Mã hóa mẫu mã độc', 'Chặn kết nối mạng'], a: 0 },
    { q: 'Xu hướng hiện đại trong phân tích mã độc KHÔNG bao gồm điều nào?', o: ['Chỉ dựa hoàn toàn vào chữ ký tĩnh', 'Học sâu (CNN, RNN, Transformer)', 'Sandbox dựa trên hypervisor/gần bare-metal', 'Ánh xạ MITRE ATT&CK và threat intelligence'], a: 0 },
    { q: 'Nếu phân tích cho thấy mã độc đánh cắp thông tin ngân hàng, điều đó giúp xác định gì?', o: ['Ý đồ/động cơ của kẻ tấn công (tài chính)', 'Kiến trúc CPU của mẫu', 'Mã hash của mẫu', 'Phiên bản Windows của nạn nhân'], a: 0 },
    { q: 'IDA Pro và Ghidra thuộc nhóm công cụ nào?', o: ['Phân tích ngược (disassembler/decompiler)', 'Giám sát mạng', 'Tính hash', 'Sandbox trực tuyến'], a: 0 }
  ]
});

/* ================= BÀI 5 ================= */
LESSONS.push({
  id: 'b5', chapter: 'c1',
  title: 'Đạo đức và trách nhiệm nghề nghiệp khi phân tích mã độc',
  summary: 'Khung pháp lý, 5 nguyên tắc đạo đức, trách nhiệm, đặc thù đạo đức của phân tích tĩnh và động, tình huống điển hình.',
  source: 'Bài giảng mục 1.3, 2.5, 3.6',
  html: `
<h2>1. Vì sao đạo đức quan trọng?</h2>
<p>Chuyên gia tiếp xúc trực tiếp với mẫu mã độc nguy hiểm, dữ liệu nhạy cảm, có thể tác động hệ thống thật. Đạo đức nghề nghiệp không chỉ là "không làm điều xấu" mà còn là <b>bảo vệ người dùng, chia sẻ tri thức có kiểm soát, tôn trọng pháp luật</b> và chuẩn mực quốc tế.</p>

<h2>2. Khung pháp lý & chuẩn mực quốc tế</h2>
<ol>
<li><b>Công ước Budapest</b> (Convention on Cybercrime) – văn kiện quốc tế đầu tiên về tội phạm mạng; xử lý/phân phối/khai thác phần mềm độc hại là phạm pháp nếu không phục vụ mục đích hợp pháp.</li>
<li><b>ISO/IEC 27001</b> (quản lý ATTT) và <b>27035</b> (quản lý sự cố).</li>
<li><b>Responsible Disclosure</b> – công bố có trách nhiệm: thông báo cho bên liên quan (nhà sản xuất, cơ quan quản lý) thay vì công khai exploit.</li>
<li><b>Luật An ninh mạng Việt Nam 2018</b>, <b>NĐ 53/2022</b>, <b>NĐ 13/2023</b> (bảo vệ dữ liệu cá nhân).</li>
</ol>

<h2>3. Năm nguyên tắc đạo đức cơ bản</h2>
<table>
<tr><th>Nguyên tắc</th><th>Nội dung chính</th></tr>
<tr><td>(1) <b>Tính hợp pháp</b></td><td>Chỉ trong môi trường kiểm soát, được phép, mục đích rõ; không tải mẫu từ nguồn trái phép; không chạy trên hệ thống thật/mạng công cộng; nghiên cứu học thuật cần chấp thuận của đơn vị quản lý.</td></tr>
<tr><td>(2) <b>Minh bạch & trung thực khoa học</b></td><td>Không làm sai lệch kết quả; trích dẫn nguồn mẫu/dữ liệu; báo cáo đúng mức độ nguy hiểm, không thổi phồng.</td></tr>
<tr><td>(3) <b>Tôn trọng quyền riêng tư</b></td><td>Ẩn danh/mã hóa thông tin cá nhân; không lưu lâu mẫu chứa dữ liệu thật; không chia sẻ ảnh/log/dump chứa dữ liệu riêng tư.</td></tr>
<tr><td>(4) <b>Bảo mật thông tin khi nghiên cứu</b></td><td>Lab (sandbox, VM, isolated network) cô lập hoàn toàn; không kết nối Internet trừ khi bắt buộc và có kiểm soát (proxy, firewall, VPN nội bộ); không phát tán mẫu/công cụ khi chưa kiểm duyệt.</td></tr>
<tr><td>(5) <b>Không tái sử dụng mã độc để tấn công</b></td><td>Tuyệt đối không dùng mã độc, exploit, payload trong tấn công thực tế; mục tiêu là "hiểu để phòng thủ".</td></tr>
</table>

<h2>4. Trách nhiệm nghề nghiệp</h2>
<ul>
<li><b>Với xã hội</b>: cảnh báo, khuyến nghị kỹ thuật; đóng góp CSDL chia sẻ (VirusTotal, MalwareBazaar, MISP) an toàn; hỗ trợ cơ quan điều tra.</li>
<li><b>Với tổ chức</b> (SOC, CERT, lab): giữ bí mật dữ liệu nội bộ, hạ tầng, công cụ; không chia sẻ báo cáo/log khi chưa được phép; báo cáo trung thực, kịp thời.</li>
<li><b>Trong giảng dạy</b>: phân định ranh giới học thuật/vi phạm; bài thực hành an toàn (mẫu vô hại, sandbox, mô phỏng); không khuyến khích tải/sửa/phát tán mã độc thật.</li>
<li><b>Chia sẻ tri thức</b>: Responsible Disclosure; không công bố PoC quá sớm; báo cáo chỉ mô tả nguyên lý.</li>
</ul>
<h3>Chuẩn mực nghề nghiệp tham khảo</h3>
<p><b>(ISC)² Code of Ethics</b> (bảo vệ xã hội, trung thực, công bằng) · <b>SANS Ethical Guidelines</b> (không tấn công/truy cập khi chưa được phép rõ ràng) · <b>ACM Code of Ethics</b> (đóng góp xã hội, tránh gây hại, riêng tư, sở hữu trí tuệ) · <b>OWASP Ethical Hacking Principles</b> (consent-based testing, công bố có trách nhiệm).</p>

<h2>5. Đặc thù đạo đức: phân tích tĩnh vs động</h2>
<table>
<tr><th>Khía cạnh</th><th>Phân tích tĩnh</th><th>Phân tích động</th></tr>
<tr><td>Cách tiếp cận</td><td>Dựa trên mã, không chạy file</td><td>Chạy mã trong môi trường ảo</td></tr>
<tr><td>Rủi ro kỹ thuật</td><td>Thấp hơn nhưng vẫn có thể lộ mẫu</td><td><b>Cao</b>, có thể lây nhiễm</td></tr>
<tr><td>Rủi ro đạo đức tập trung vào</td><td><b>Quyền sở hữu trí tuệ</b>, công bố mã, chia sẻ mẫu, tính hợp pháp của reverse engineering</td><td><b>Kiểm soát hành vi khi chạy mã</b></td></tr>
<tr><td>Nguy cơ vi phạm</td><td>Decompile/reverse code có bản quyền; phát tán file nhị phân</td><td>Phát tán/thực thi mã độc ngoài môi trường cách ly</td></tr>
</table>
<h3>Phân tích tĩnh – nguyên tắc riêng</h3>
<ul>
<li>Reverse engineering phải hợp pháp; không phân tích phần mềm thương mại/có bản quyền khi không được phép; không sao chép nguyên đoạn code bên thứ ba (vd không chia sẻ lại bản crack chứa trojan).</li>
<li>Bảo mật mẫu: không mở trên máy thật; không gửi qua email/cloud (Drive, Dropbox, OneDrive); chia sẻ nhóm thì <b>nén kèm mật khẩu, ghi "for research only"</b>, qua phê duyệt.</li>
<li>Trung thực: kết luận phải có bằng chứng; ghi rõ giới hạn ("phân tích tĩnh cho thấy khả năng X, chưa xác thực bằng phân tích động").</li>
<li>Che dữ liệu nhạy cảm trong báo cáo dạng <code>user@example[.]com</code>, <code>10[.]0[.]0[.]x</code>.</li>
<li>Không chỉnh sửa, "tối ưu", công bố mã độc (GitHub, Pastebin…).</li>
<li>Tóm gọn: <b>"An toàn – Trung thực – Trách nhiệm"</b>.</li>
</ul>
<h3>Phân tích động – nguyên tắc riêng</h3>
<ol>
<li>Tuân thủ pháp lý và chính sách an toàn hệ thống.</li>
<li>Giữ toàn vẹn, an toàn tuyệt đối cho môi trường thử nghiệm – <b>chỉ chạy trong môi trường cách ly tuyệt đối</b> (sandbox, VM, air-gap). Cần quan sát C2 thì dùng Internet giả lập: <b>FakeNet, INetSim, DNS sinkhole</b>.</li>
<li>Không gây ảnh hưởng ra ngoài phạm vi nghiên cứu (không lan truyền/phục hồi mã độc ra ngoài).</li>
<li>Ghi nhận và báo cáo trung thực, có kiểm chứng.</li>
<li>Không khai thác, chỉnh sửa hay tái sử dụng hành vi mã độc.</li>
</ol>
<div class="warn">Ví dụ thực tế: sinh viên chạy ransomware trong VM nhưng bật <b>shared folders</b> với máy thật → ransomware mã hóa cả máy chủ phòng lab.</div>

<h2>6. Tình huống đạo đức điển hình</h2>
<table>
<tr><th>Tình huống</th><th>Phản ứng đúng</th><th>Phản ứng sai</th></tr>
<tr><td>Tải được mẫu ransomware hoạt động thực</td><td>Phân tích trong VM cách ly, không bật mạng, chỉ trích xuất hành vi tĩnh</td><td>Chạy trên máy thật hoặc chia sẻ cho người khác "thử"</td></tr>
<tr><td>Phát hiện lỗ hổng zero-day</td><td>Báo nhà sản xuất/CERT, chờ vá rồi công bố</td><td>Đăng exploit lên diễn đàn "khoe kỹ năng"</td></tr>
<tr><td>Thu được dữ liệu người dùng thật</td><td>Mã hóa và xóa ngay sau xử lý, không công khai</td><td>Lưu làm "mẫu minh họa" cho bài báo/khóa luận</td></tr>
<tr><td>Yêu cầu trình diễn tấn công demo</td><td>Dùng mô hình giả lập/mẫu vô hại</td><td>Dùng công cụ khai thác thật trên mạng công cộng</td></tr>
<tr><td>Bên thứ ba lạ nhờ phân tích mẫu</td><td>Xác minh mục đích, yêu cầu hợp đồng/văn bản</td><td>Nhận và mở ngay</td></tr>
<tr><td>Mẫu kết nối ra IP thật (động)</td><td>Chặn firewall, log hành vi, không ping/truy cập IP đó</td><td>Mở trình duyệt "xem server là gì"</td></tr>
<tr><td>Mã độc tải payload 2</td><td>Lưu trong sandbox, không mở/chạy</td><td>Giải nén thử trên máy cá nhân</td></tr>
<tr><td>Phát hiện botnet đang hoạt động</td><td>Báo cơ quan quản lý/CERT</td><td>Kết nối vào botnet "thử điều khiển"</td></tr>
<tr><td>Đoạn mã trùng phần mềm hợp pháp (tĩnh)</td><td>Kiểm tra bản quyền, so hash, loại trừ false positive</td><td>Kết luận "là mã độc" khi chưa có bằng chứng</td></tr>
</table>
`,
  quiz: [
    { q: 'Văn kiện pháp lý quốc tế đầu tiên về tội phạm mạng được nêu trong bài giảng là?', o: ['Công ước Budapest', 'GDPR', 'ISO/IEC 27001', 'Luật An ninh mạng 2018'], a: 0 },
    { q: 'Responsible Disclosure (công bố có trách nhiệm) yêu cầu điều gì?', o: ['Thông báo cho bên liên quan để vá trước khi công bố, không công khai mã khai thác gây nguy cơ', 'Công khai ngay exploit lên GitHub', 'Bán lỗ hổng cho bên trả giá cao nhất', 'Giữ bí mật mãi mãi'], a: 0 },
    { q: 'Nghị định nào của Việt Nam về bảo vệ dữ liệu cá nhân được nêu trong bài giảng?', o: ['NĐ 13/2023', 'NĐ 15/2020', 'NĐ 72/2013', 'NĐ 85/2016'], a: 0 },
    { q: 'Nguyên tắc nào được xem là "quan trọng nhất" của phân tích động?', o: ['Chỉ thực hiện trong môi trường cách ly tuyệt đối', 'Báo cáo nhanh nhất có thể', 'Luôn dùng máy thật để kết quả chính xác', 'Chia sẻ mẫu lên mạng xã hội'], a: 0 },
    { q: 'Khi cần quan sát mã độc kết nối C2 trong phân tích động, nên làm gì?', o: ['Dùng Internet giả lập như FakeNet, INetSim, DNS sinkhole nội bộ', 'Cho máy ảo chạy Bridged ra Internet thật', 'Truy cập trực tiếp IP C2 bằng trình duyệt', 'Tắt toàn bộ công cụ giám sát'], a: 0 },
    { q: 'Rủi ro đạo đức đặc thù của phân tích tĩnh tập trung vào vấn đề gì?', o: ['Quyền sở hữu trí tuệ, tính hợp pháp của reverse engineering, công bố mã, chia sẻ mẫu', 'Lây nhiễm qua mạng khi chạy mẫu', 'Tiêu thụ điện năng', 'Tốc độ phân tích'], a: 0 },
    { q: 'Khi cần chia sẻ mẫu mã độc cho nhóm nghiên cứu, cách làm đúng là?', o: ['Nén kèm mật khẩu, ghi chú "for research only" và qua quy trình phê duyệt', 'Gửi qua email cá nhân không nén', 'Upload lên Google Drive công khai', 'Đăng lên diễn đàn để mọi người cùng xem'], a: 0 },
    { q: 'Cách trình bày IOC nhạy cảm trong báo cáo được khuyến nghị là?', o: ['Dạng rút gọn/ẩn danh như user@example[.]com, 10[.]0[.]0[.]x', 'Ghi nguyên văn mọi địa chỉ email và khóa API', 'Không ghi bất kỳ IOC nào', 'Chụp màn hình có đầy đủ mật khẩu'], a: 0 },
    { q: 'Khi phát hiện dữ liệu người dùng thật (mật khẩu, email) trong file dump, nên?', o: ['Mã hóa và xóa sau khi xử lý, không công khai', 'Giữ lại làm minh họa cho khóa luận', 'Đăng lên mạng để cảnh báo', 'Gửi cho bạn bè kiểm tra'], a: 0 },
    { q: 'Câu phát biểu đúng về báo cáo phân tích tĩnh là?', o: ['Phải ghi rõ giới hạn, vd "phân tích tĩnh cho thấy khả năng X, chưa xác thực bằng phân tích động"', 'Có thể thêm giả định để báo cáo hấp dẫn hơn', 'Kết luận dựa trên tên API là đủ chắc chắn', 'Không cần nêu phương pháp'], a: 0 },
    { q: 'Bộ quy tắc nào nhấn mạnh "consent-based testing" (chỉ đánh giá khi có sự đồng ý rõ ràng)?', o: ['OWASP Ethical Hacking Principles', 'ACM Code of Ethics', 'ISO/IEC 27035', 'Công ước Budapest'], a: 0 },
    { q: 'Nguyên tắc cốt lõi của phân tích tĩnh được tóm gọn trong ba chữ nào?', o: ['An toàn – Trung thực – Trách nhiệm', 'Nhanh – Gọn – Chính xác', 'Bí mật – Toàn vẹn – Sẵn sàng', 'Phát hiện – Ngăn chặn – Phục hồi'], a: 0 },
    { q: 'Sinh viên bật shared folders giữa VM và máy thật khi chạy ransomware dẫn tới hậu quả gì (ví dụ trong bài giảng)?', o: ['Ransomware mã hóa cả hệ thống máy chủ của phòng lab', 'Không có hậu quả vì đang dùng máy ảo', 'Máy ảo chạy nhanh hơn', 'Ransomware tự xóa'], a: 0 },
    { q: 'Phát hiện botnet đang hoạt động trong quá trình phân tích, phản ứng đúng là?', o: ['Báo cáo cho cơ quan quản lý hoặc CERT', 'Kết nối vào botnet để thử điều khiển', 'Công bố địa chỉ C2 lên mạng xã hội', 'Tấn công ngược lại máy chủ C2'], a: 0 }
  ]
});
