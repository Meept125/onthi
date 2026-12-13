/* Ôn thi ATTT (nhiều môn) - ứng dụng tĩnh, chạy trực tiếp bằng file:// */
(function () {
  'use strict';
  var LESSONS = window.LESSONS || [];
  var ESSAY = window.ESSAY || [];
  var SUBJECTS = [
    { id: 'ptmd', icon: '🦠', name: 'Phân tích mã độc', code: 'INT14164',
      desc: 'Bài giảng PTIT 2025 (Đỗ Xuân Chợ, Đinh Trường Duy), bộ slide chương 1–3, phụ lục công cụ và tài liệu thực hành.',
      chapters: [
        { id: 'c1', title: 'Chương 1. Tổng quan về mã độc và phân tích mã độc' },
        { id: 'c2', title: 'Chương 2. Phân tích tĩnh' },
        { id: 'c3', title: 'Chương 3. Phân tích động' },
        { id: 'c4', title: 'Chương 4. Ứng dụng & công cụ' }] },
    { id: 'atm', icon: '🌐', name: 'An toàn mạng', code: 'ATM',
      desc: 'Slide PTIT (PGS.TS. Hoàng Xuân Dậu) chương 1–4 và ngân hàng 191 câu đề cuối kỳ (Wayground) có đáp án.',
      chapters: [
        { id: 'a1', title: 'Chương 1. Giới thiệu an toàn mạng' },
        { id: 'a2', title: 'Chương 2. Các nguy cơ và lỗ hổng trong bảo mật mạng' },
        { id: 'a3', title: 'Chương 3. Các kỹ thuật tấn công mạng' },
        { id: 'a4', title: 'Chương 4. Các giải pháp phòng ngừa, ngăn chặn' },
        { id: 'a9', title: 'Ngân hàng đề cuối kỳ' }] },
    { id: 'web', icon: '🗄️', name: 'An toàn ứng dụng web và CSDL', code: 'Web & CSDL',
      desc: 'Slide PTIT chương 1–7 (Hoàng Xuân Dậu) và bài giảng An toàn ứng dụng web và CSDL 2021.',
      chapters: [
        { id: 'w1', title: 'Chương 1. Tổng quan về bảo mật ứng dụng web' },
        { id: 'w2', title: 'Chương 2. Các dạng tấn công lên ứng dụng web' },
        { id: 'w3', title: 'Chương 3. Bảo mật máy chủ, ứng dụng và trình duyệt web' },
        { id: 'w4', title: 'Chương 4. Bảo mật trong phát triển và triển khai ứng dụng web' },
        { id: 'w5', title: 'Chương 5. Tổng quan về bảo mật CSDL' },
        { id: 'w6', title: 'Chương 6. Các cơ chế bảo mật CSDL' },
        { id: 'w7', title: 'Chương 7. Sao lưu, khôi phục dự phòng, kiểm toán CSDL' }] },
    { id: 'pttk', icon: '📐', name: 'Phân tích và thiết kế HTTT', code: 'INT1342',
      desc: 'Slide PTIT (TS. Vũ Trọng Sinh) chương 1–8 và bài mẫu thi thực hành GaraMan có đáp án.',
      chapters: [
        { id: 'p1', title: 'Chương 1. Tổng quan về hệ thống thông tin' },
        { id: 'p2', title: 'Chương 2. Tiến trình phần mềm' },
        { id: 'p3', title: 'Chương 3. Mô hình vòng đời phát triển phần mềm' },
        { id: 'p4', title: 'Chương 4. UML' },
        { id: 'p5', title: 'Chương 5. Lấy yêu cầu' },
        { id: 'p6', title: 'Chương 6. Phân tích' },
        { id: 'p7', title: 'Chương 7. Thiết kế phần mềm' },
        { id: 'p8', title: 'Chương 8. Cài đặt và kiểm thử' },
        { id: 'p9', title: 'Ôn thi cuối kỳ (bài mẫu GaraMan)' }] }
  ];
  var KEY = 'ptmd_progress_v1';
  var WKEY = 'ptmd_wrong_v1';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var main = $('#main'), sidebar = $('#sidebar');

  function load(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var progress = load(KEY, {});
  var wrong = load(WKEY, {});

  LESSONS.forEach(function (l) { l.subject = l.subject || 'ptmd'; });
  /* chỉ hiện các môn có dữ liệu được nạp trong index.html */
  SUBJECTS = SUBJECTS.filter(function (s) { return LESSONS.some(function (l) { return l.subject === s.id; }); });
  ESSAY.forEach(function (g) { g.subject = g.subject || 'ptmd'; });
  function subjById(id) { for (var i = 0; i < SUBJECTS.length; i++) if (SUBJECTS[i].id === id) return SUBJECTS[i]; return null; }
  var cur = subjById(load('ptmd_subject', 'ptmd')) || SUBJECTS[0];
  function setSubject(s) { if (s && s !== cur) { cur = s; save('ptmd_subject', s.id); } updateBrand(); }
  function subjLessons(s) { s = s || cur; return LESSONS.filter(function (l) { return l.subject === s.id; }); }
  function base(s) { return '#/m/' + (s || cur).id; }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function lessonById(id) { for (var i = 0; i < LESSONS.length; i++) if (LESSONS[i].id === id) return LESSONS[i]; return null; }
  function lessonNo(l) { return subjLessons(subjById(l.subject)).indexOf(l) + 1; }
  function totalQ(s) { return subjLessons(s).reduce(function (n, l) { return n + (l.quiz || []).length; }, 0); }
  function cls(p) { return p >= 0.8 ? 'good' : (p >= 0.5 ? 'mid' : 'bad'); }
  function wrongKeys(s) { return Object.keys(wrong).filter(function (k) { var l = lessonById(k.split('#')[0]); return l && l.subject === (s || cur).id; }); }
  function updateBrand() { $('#brandName').textContent = cur.name; document.title = 'Ôn thi ' + cur.name; $('#search').placeholder = 'Tìm trong môn ' + cur.name + '…'; }

  /* ---------- theme & menu ---------- */
  if (load('ptmd_theme', 'light') === 'dark') document.body.classList.add('dark');
  $('#themeBtn').onclick = function () { document.body.classList.toggle('dark'); save('ptmd_theme', document.body.classList.contains('dark') ? 'dark' : 'light'); };
  function closeMenu() { sidebar.classList.remove('open'); $('#overlay').classList.remove('show'); }
  $('#menuBtn').onclick = function () { sidebar.classList.toggle('open'); $('#overlay').classList.toggle('show'); };
  $('#overlay').onclick = closeMenu;

  /* ---------- sidebar ---------- */
  function renderSidebar(active) {
    var h = '<div class="subj-pick"><select id="subjSel">' + SUBJECTS.map(function (s) { return '<option value="' + s.id + '"' + (s === cur ? ' selected' : '') + '>' + s.icon + ' ' + esc(s.name) + '</option>'; }).join('') + '</select></div>';
    h += '<a class="item' + (active === 'all' ? ' active' : '') + '" href="#/">📚 <span>Tất cả các môn</span></a>';
    h += '<a class="item' + (active === 'home' ? ' active' : '') + '" href="' + base() + '">🏠 <span>Trang môn & tiến độ</span></a>';
    cur.chapters.forEach(function (c) {
      var ls = subjLessons().filter(function (l) { return l.chapter === c.id; });
      if (!ls.length) return;
      h += '<h4>' + esc(c.title) + '</h4>';
      ls.forEach(function (l) {
        var p = progress[l.id], b = '';
        if (p && p.total) { var r = p.best / p.total; b = '<span class="badge ' + cls(r) + '">' + p.best + '/' + p.total + '</span>'; }
        else if (p && p.read) b = '<span class="badge">đã đọc</span>';
        h += '<a class="item' + (active === l.id ? ' active' : '') + '" href="#/bai/' + l.id + '"><span class="num">' + lessonNo(l) + '.</span><span>' + esc(l.title) + '</span>' + b + '</a>';
      });
    });
    h += '<h4>Luyện tập</h4>';
    h += '<a class="item' + (active === 'exam' ? ' active' : '') + '" href="' + base() + '/thi-thu">📝 <span>Thi thử tổng hợp</span></a>';
    h += '<a class="item' + (active === 'wrong' ? ' active' : '') + '" href="' + base() + '/cau-sai">🔁 <span>Ôn lại câu làm sai</span><span class="badge">' + wrongKeys().length + '</span></a>';
    if (subjExams().length)
      h += '<a class="item' + (active === 'bank' ? ' active' : '') + '" href="' + base() + '/de">📚 <span>Ngân hàng đề (' + subjExams().length + ' đề, có lời giải)</span></a>';
    if (ESSAY.some(function (g) { return g.subject === cur.id; }))
      h += '<a class="item' + (active === 'essay' ? ' active' : '') + '" href="' + base() + '/tu-luan">✍️ <span>Câu hỏi ôn tập tự luận</span></a>';
    sidebar.innerHTML = h;
    $('#subjSel').onchange = function () { location.hash = '#/m/' + this.value; };
  }

  /* ---------- all subjects ---------- */
  function renderAll() {
    var h = '<h1>Ôn thi các môn ATTT</h1><p class="sub">Chọn môn để học lý thuyết, làm trắc nghiệm sau mỗi bài, thi thử và ôn câu sai. Tiến độ được lưu riêng cho từng môn trên trình duyệt này.</p><div class="grid">';
    SUBJECTS.forEach(function (s) {
      var ls = subjLessons(s), done = ls.filter(function (l) { var p = progress[l.id]; return p && p.total; }).length;
      h += '<a class="card subj-card" href="#/m/' + s.id + '" style="color:inherit;text-decoration:none"><div class="subj-ic">' + s.icon + '</div><h3>' + esc(s.name) + '</h3><p>' + esc(s.desc) + '</p>' +
        '<p style="margin-top:6px"><span class="tag">' + ls.length + ' bài</span><span class="tag">' + totalQ(s) + ' câu</span></p>' +
        '<div class="progressbar"><div style="width:' + Math.round(done / Math.max(1, ls.length) * 100) + '%"></div></div><p style="font-size:13px;color:var(--muted)">Đã làm trắc nghiệm ' + done + '/' + ls.length + ' bài</p></a>';
    });
    main.innerHTML = h + '</div>';
  }

  /* ---------- subject home ---------- */
  function renderHome() {
    var ls = subjLessons(), done = 0, read = 0;
    ls.forEach(function (l) { var p = progress[l.id]; if (p && p.total) done++; if (p && (p.read || p.total)) read++; });
    var h = '<h1>' + cur.icon + ' Ôn thi ' + esc(cur.name) + '</h1><p class="sub">' + esc(cur.code) + ' · ' + esc(cur.desc) + '</p>';
    h += '<div class="card"><b>Tiến độ:</b> đã học ' + read + '/' + ls.length + ' bài · đã làm trắc nghiệm ' + done + '/' + ls.length + ' bài · ngân hàng ' + totalQ() + ' câu hỏi.<div class="progressbar"><div style="width:' + Math.round(done / Math.max(1, ls.length) * 100) + '%"></div></div>' +
      '<div class="row"><a class="btn" href="#/bai/' + (ls[0] ? ls[0].id : '') + '">Bắt đầu học</a><a class="btn ghost" href="' + base() + '/thi-thu">Thi thử</a>' +
      (ESSAY.some(function (g) { return g.subject === cur.id; }) ? '<a class="btn ghost" href="' + base() + '/tu-luan">Câu hỏi tự luận</a>' : '') +
      '<button class="btn ghost" id="resetBtn">Xóa tiến độ môn này</button></div></div>';
    h += '<div class="key"><b>Cách dùng</b>Mỗi bài gồm phần lý thuyết và bài trắc nghiệm ở cuối. Bấm "Nộp bài" để xem đáp án và giải thích; điểm cao nhất được lưu trên trình duyệt này. Câu làm sai được gom vào mục "Ôn lại câu làm sai". Đổi môn ở ô chọn đầu thanh bên trái.</div>';
    cur.chapters.forEach(function (c) {
      var cl = ls.filter(function (l) { return l.chapter === c.id; });
      if (!cl.length) return;
      h += '<h2>' + esc(c.title) + '</h2><div class="grid">';
      cl.forEach(function (l) {
        var p = progress[l.id], s = p && p.total ? ' · điểm cao nhất ' + p.best + '/' + p.total : '';
        h += '<a class="card" href="#/bai/' + l.id + '" style="color:inherit;text-decoration:none"><h3>Bài ' + lessonNo(l) + '. ' + esc(l.title) + '</h3><p>' + esc(l.summary || '') + '</p><p style="margin-top:6px"><span class="tag">' + (l.quiz || []).length + ' câu</span>' + s + '</p></a>';
      });
      h += '</div>';
    });
    main.innerHTML = h;
    $('#resetBtn').onclick = function () {
      if (!confirm('Xóa toàn bộ điểm và tiến độ của môn ' + cur.name + '?')) return;
      ls.forEach(function (l) { delete progress[l.id]; }); wrongKeys().forEach(function (k) { delete wrong[k]; });
      save(KEY, progress); save(WKEY, wrong); route();
    };
  }

  /* ---------- quiz engine ---------- */
  // items: [{lesson, idx, q}] ; container element ; onDone(score,total)
  function renderQuiz(container, items, opts) {
    opts = opts || {};
    var state = items.map(function (it) { return { it: it, order: shuffle(it.q.o.map(function (_, i) { return i; })) }; });
    var h = '';
    state.forEach(function (s, n) {
      var q = s.it.q;
      h += '<div class="q" data-n="' + n + '">';
      if (opts.showSource) { var l = lessonById(s.it.lesson); h += '<div class="src">Bài ' + lessonNo(l) + ' · ' + esc(l.title) + '</div>'; }
      h += '<div class="qt">Câu ' + (n + 1) + '. ' + q.q + '</div>';
      s.order.forEach(function (oi) {
        h += '<label data-oi="' + oi + '"><input type="radio" name="q' + n + '_' + opts.uid + '" value="' + oi + '"><span>' + q.o[oi] + '</span></label>';
      });
      h += '<div class="exp"></div></div>';
    });
    h += '<div class="row"><button class="btn submitQ">Nộp bài</button><button class="btn ghost retryQ" style="display:none">Làm lại (đảo đáp án)</button><span class="answered" style="color:var(--muted);font-size:14px"></span></div><div class="result"></div>';
    container.innerHTML = h;
    var submit = container.querySelector('.submitQ'), retry = container.querySelector('.retryQ');
    function countAnswered() { var c = container.querySelectorAll('input:checked').length; container.querySelector('.answered').textContent = 'Đã chọn ' + c + '/' + state.length; }
    container.addEventListener('change', countAnswered); countAnswered();
    function grade() {
      var score = 0;
      state.forEach(function (s, n) {
        var box = container.querySelector('.q[data-n="' + n + '"]'), q = s.it.q;
        var sel = box.querySelector('input:checked'), v = sel ? +sel.value : -1;
        box.classList.add('done');
        box.querySelectorAll('input').forEach(function (i) { i.disabled = true; });
        box.querySelectorAll('label').forEach(function (lb) {
          var oi = +lb.getAttribute('data-oi');
          if (oi === q.a) lb.classList.add('correct');
          else if (oi === v) lb.classList.add('wrong');
        });
        var key = s.it.lesson + '#' + s.it.idx;
        if (v === q.a) { score++; delete wrong[key]; } else { wrong[key] = 1; }
        box.querySelector('.exp').innerHTML = (v === q.a ? '✅ Đúng. ' : (v < 0 ? '⚠️ Chưa chọn. ' : '❌ Sai. ')) + 'Đáp án: <b>' + q.o[q.a] + '</b>' + (q.e ? '<br>' + q.e : '');
      });
      save(WKEY, wrong);
      var r = score / state.length;
      container.querySelector('.result').innerHTML = '<div class="score ' + cls(r) + '">Kết quả: ' + score + '/' + state.length + ' câu đúng (' + Math.round(r * 100) + '%)</div>';
      submit.style.display = 'none'; retry.style.display = '';
      if (opts.onDone) opts.onDone(score, state.length);
      renderSidebar(opts.active);
      container.querySelector('.result').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    submit.onclick = function () {
      var unanswered = state.length - container.querySelectorAll('input:checked').length;
      if (unanswered > 0 && !confirm('Còn ' + unanswered + ' câu chưa chọn. Vẫn nộp bài?')) return;
      grade();
    };
    retry.onclick = function () { renderQuiz(container, opts.reshuffle ? shuffle(items) : items, opts); container.scrollIntoView({ behavior: 'smooth' }); };
    return { grade: grade };
  }

  /* ---------- lesson ---------- */
  function renderLesson(id) {
    var l = lessonById(id);
    if (!l) { renderHome(); return; }
    var ls = subjLessons(), i = ls.indexOf(l), prev = ls[i - 1], next = ls[i + 1];
    var ch = cur.chapters.filter(function (c) { return c.id === l.chapter; })[0];
    var h = '<p class="sub">' + esc(cur.name) + ' · ' + esc(ch ? ch.title : '') + '</p><h1>Bài ' + (i + 1) + '. ' + esc(l.title) + '</h1>';
    if (l.source) h += '<p class="sub">📚 Nguồn: ' + esc(l.source) + '</p>';
    h += '<div class="lesson-body">' + l.html + '</div>';
    h += '<h2 id="quiz">📝 Trắc nghiệm Bài ' + (i + 1) + ' (' + (l.quiz || []).length + ' câu)</h2><div id="quizBox"></div>';
    h += '<div class="pager">' + (prev ? '<a class="btn ghost" href="#/bai/' + prev.id + '">← Bài ' + i + '</a>' : '<span></span>') + (next ? '<a class="btn" href="#/bai/' + next.id + '">Bài ' + (i + 2) + ' →</a>' : '<a class="btn" href="' + base() + '/thi-thu">Thi thử tổng hợp →</a>') + '</div>';
    main.innerHTML = h;
    progress[l.id] = progress[l.id] || {}; progress[l.id].read = true; save(KEY, progress);
    var items = (l.quiz || []).map(function (q, idx) { return { lesson: l.id, idx: idx, q: q }; });
    renderQuiz($('#quizBox'), items, {
      uid: l.id, active: l.id, onDone: function (s, t) {
        var p = progress[l.id] || {}; p.read = true; p.total = t; p.best = Math.max(p.best || 0, s); progress[l.id] = p; save(KEY, progress);
      }
    });
  }

  /* ---------- exam ---------- */
  var timerHandle = null;
  function renderExam() {
    var h = '<h1>Thi thử tổng hợp · ' + esc(cur.name) + '</h1><p class="sub">Câu hỏi được rút ngẫu nhiên từ ngân hàng ' + totalQ() + ' câu của môn này, đáp án được đảo thứ tự.</p>';
    h += '<div class="card"><div class="row"><label>Số câu: <select id="exN"><option>20</option><option selected>40</option><option>60</option><option>100</option><option value="9999">Tất cả</option></select></label>' +
      '<label>Phạm vi: <select id="exC"><option value="all">Tất cả chương</option>' + cur.chapters.filter(function (c) { return subjLessons().some(function (l) { return l.chapter === c.id; }); }).map(function (c) { return '<option value="' + c.id + '">' + esc(c.title) + '</option>'; }).join('') + '</select></label>' +
      '<label>Thời gian: <select id="exT"><option value="0">Không giới hạn</option><option value="1">1 phút/câu</option><option value="0.75">45 giây/câu</option></select></label>' +
      '<button class="btn" id="exGo">Bắt đầu</button></div></div><div id="exInfo"></div><div id="exBox"></div>';
    main.innerHTML = h;
    $('#exGo').onclick = function () {
      var n = +$('#exN').value, c = $('#exC').value, t = +$('#exT').value;
      var pool = [];
      subjLessons().forEach(function (l) { if (c === 'all' || l.chapter === c) (l.quiz || []).forEach(function (q, idx) { pool.push({ lesson: l.id, idx: idx, q: q }); }); });
      var items = shuffle(pool).slice(0, Math.min(n, pool.length));
      if (timerHandle) clearInterval(timerHandle);
      var api = renderQuiz($('#exBox'), items, { uid: 'exam', active: 'exam', showSource: true, reshuffle: true, onDone: function () { if (timerHandle) clearInterval(timerHandle); $('#exInfo').innerHTML = ''; } });
      if (t > 0) {
        var left = Math.round(items.length * 60 * t);
        var tick = function () {
          var m = Math.floor(left / 60), s = left % 60;
          $('#exInfo').innerHTML = '<div class="card">⏱️ Thời gian còn lại: <span class="timer">' + m + ':' + (s < 10 ? '0' : '') + s + '</span></div>';
          if (left <= 0) { clearInterval(timerHandle); alert('Hết giờ! Bài được nộp tự động.'); api.grade(); }
          left--;
        };
        tick(); timerHandle = setInterval(tick, 1000);
      } else $('#exInfo').innerHTML = '';
    };
  }

  function renderWrong() {
    var items = [];
    wrongKeys().forEach(function (k) { var p = k.split('#'), l = lessonById(p[0]); if (l && l.quiz[+p[1]]) items.push({ lesson: l.id, idx: +p[1], q: l.quiz[+p[1]] }); });
    var h = '<h1>Ôn lại câu làm sai · ' + esc(cur.name) + '</h1><p class="sub">Các câu bạn trả lời sai ở bất kỳ bài/đợt thi thử nào của môn này. Trả lời đúng thì câu đó tự rời khỏi danh sách.</p>';
    if (!items.length) { main.innerHTML = h + '<div class="card">🎉 Hiện không có câu sai nào. Hãy làm trắc nghiệm các bài hoặc thi thử.</div>'; return; }
    main.innerHTML = h + '<div id="wBox"></div>';
    renderQuiz($('#wBox'), shuffle(items), { uid: 'wrong', active: 'wrong', showSource: true, reshuffle: true });
  }

  function renderEssay() {
    var h = '<h1>Câu hỏi ôn tập tự luận · ' + esc(cur.name) + '</h1><p class="sub">Câu hỏi ôn tập theo từng chương, kèm gợi ý trả lời ngắn gọn. Hãy tự trả lời trước rồi mới mở gợi ý.</p><div class="essay">';
    ESSAY.filter(function (g) { return g.subject === cur.id; }).forEach(function (g) {
      h += '<h2>' + esc(g.title) + '</h2>';
      g.items.forEach(function (it, i) {
        var l = it.lesson ? lessonById(it.lesson) : null;
        h += '<details><summary>' + (i + 1) + '. ' + it.q + '</summary><div class="hint">' + it.h + (l ? '<p><a href="#/bai/' + l.id + '">→ Xem Bài ' + lessonNo(l) + ': ' + esc(l.title) + '</a></p>' : '') + '</div></details>';
      });
    });
    main.innerHTML = h + '</div>';
  }

  /* ---------- ngân hàng đề ---------- */
  function subjExams(s) { return (window.EXAMS || []).filter(function (e) { return e.subject === (s || cur).id; }); }
  function examByNo(sid, n) { var r = null; (window.EXAMS || []).forEach(function (e) { if (e.subject === sid && e.no === n) r = e; }); return r; }
  function renderBank() {
    var ex = subjExams(), h = '<h1>Ngân hàng đề · ' + esc(cur.name) + '</h1><p class="sub">' + ex.length + ' đề thi tự luận (thi thực hành phòng máy, 90 phút, 5 câu × 2 điểm) trong ngân hàng câu hỏi của bộ môn. Mỗi đề một trang: đề bài ở trên, lời giải tham khảo đầy đủ 10 ý ở dưới.</p>';
    var groups = {};
    ex.forEach(function (e) { (groups[e.sys] = groups[e.sys] || []).push(e); });
    Object.keys(groups).forEach(function (g) {
      h += '<h2>' + esc(g) + ' – ' + esc(groups[g][0].sysName) + '</h2><div class="grid">';
      groups[g].forEach(function (e) {
        h += '<a class="card" href="#/de/' + e.subject + '/' + e.no + '" style="color:inherit;text-decoration:none"><h3>Đề số ' + e.no + '</h3><p>' + esc(e.title) + '</p></a>';
      });
      h += '</div>';
    });
    main.innerHTML = h;
  }
  function renderBankExam(e) {
    var all = subjExams(), i = all.indexOf(e), prev = all[i - 1], next = all[i + 1];
    var nav = '<div class="pager">' + (prev ? '<a class="btn ghost" href="#/de/' + prev.subject + '/' + prev.no + '">← Đề ' + prev.no + '</a>' : '<span></span>') +
      '<a class="btn ghost" href="' + base() + '/de">Danh sách đề</a>' + (next ? '<a class="btn ghost" href="#/de/' + next.subject + '/' + next.no + '">Đề ' + next.no + ' →</a>' : '<span></span>') + '</div>';
    var h = '<div class="crumb">' + esc(cur.name) + ' · Ngân hàng đề · ' + esc(e.sys) + '</div><h1>Đề số ' + e.no + ' – ' + esc(e.sysName) + '</h1>' +
      '<div class="lesson-body bank"><h2>Đề bài</h2>' + e.de +
      '<div class="bank-sol-head"><h2>Lời giải tham khảo</h2><button class="btn ghost" id="solToggle">Mở tất cả</button></div>' +
      '<p class="sub">Tự làm trước rồi mới mở từng câu để đối chiếu. Lời giải theo cùng phong cách với đáp án mẫu GaraMan của thầy (lớp biên GD…, lớp điều khiển …DAO, lớp thực thể); bấm vào hình để xem cỡ lớn.</p>';
    var parts = e.sol.split(/(?=<h2>)/);
    parts.forEach(function (p) {
      var m = p.match(/^<h2>(.*?)<\/h2>/); if (!m) return;
      h += '<details class="sol"><summary>' + m[1] + '</summary>' + p.slice(m[0].length) + '</details>';
    });
    h += '</div>' + nav;
    main.innerHTML = h;
    $('#solToggle').onclick = function () {
      var ds = main.querySelectorAll('details.sol'), open = this.textContent === 'Mở tất cả';
      ds.forEach(function (d) { d.open = open; }); this.textContent = open ? 'Đóng tất cả' : 'Mở tất cả';
    };
  }

  /* ---------- search (trong môn đang chọn) ---------- */
  function stripTags(s) { return s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '); }
  function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd'); }
  var searchIdx = {};
  function renderSearch(qs) {
    if (!searchIdx[cur.id]) searchIdx[cur.id] = subjLessons().map(function (l) { var t = stripTags(l.html); return { l: l, t: t, n: norm(t) }; });
    var q = norm(qs.trim()), h = '<h1>Kết quả tìm kiếm: "' + esc(qs) + '"</h1><p class="sub">Trong môn ' + esc(cur.name) + '</p><div class="search-res">', c = 0;
    if (q.length < 2) { main.innerHTML = h + '<p>Nhập ít nhất 2 ký tự.</p></div>'; return; }
    searchIdx[cur.id].forEach(function (s) {
      var pos = s.n.indexOf(q); if (pos < 0 && norm(s.l.title).indexOf(q) < 0) return;
      c++; var start = Math.max(0, pos - 90), snip = pos >= 0 ? s.t.substr(start, 260) : s.t.substr(0, 200);
      var sn = norm(snip), p2 = sn.indexOf(q);
      if (p2 >= 0) snip = esc(snip.substr(0, p2)) + '<mark>' + esc(snip.substr(p2, q.length)) + '</mark>' + esc(snip.substr(p2 + q.length)); else snip = esc(snip);
      h += '<a class="card" style="display:block;color:inherit" href="#/bai/' + s.l.id + '"><b>Bài ' + lessonNo(s.l) + '. ' + esc(s.l.title) + '</b><p style="margin:6px 0 0;font-size:14px;color:var(--muted)">…' + snip + '…</p></a>';
    });
    main.innerHTML = h + (c ? '' : '<p>Không tìm thấy.</p>') + '</div>';
  }
  var st;
  $('#search').addEventListener('input', function (e) { clearTimeout(st); var v = e.target.value; st = setTimeout(function () { if (v.trim()) { location.hash = '#/tim/' + encodeURIComponent(v); } }, 300); });

  /* ---------- router ---------- */
  var OLD = { 'thi-thu': 1, 'cau-sai': 1, 'tu-luan': 1 };
  function route() {
    if (timerHandle && !/thi-thu/.test(location.hash)) { clearInterval(timerHandle); timerHandle = null; }
    var hsh = location.hash.replace(/^#\/?/, ''), parts = hsh.split('/');
    closeMenu();
    if (OLD[parts[0]]) parts = ['m', cur.id, parts[0]];
    if (parts[0] === 'bai') {
      var l = lessonById(parts[1]); if (l) setSubject(subjById(l.subject));
      renderSidebar(parts[1]); renderLesson(parts[1]);
    } else if (parts[0] === 'm' && subjById(parts[1])) {
      setSubject(subjById(parts[1]));
      var v = parts[2] || '';
      if (v === 'thi-thu') { renderSidebar('exam'); renderExam(); }
      else if (v === 'cau-sai') { renderSidebar('wrong'); renderWrong(); }
      else if (v === 'tu-luan') { renderSidebar('essay'); renderEssay(); }
      else if (v === 'de') { renderSidebar('bank'); renderBank(); }
      else { renderSidebar('home'); renderHome(); }
    }
    else if (parts[0] === 'de' && subjById(parts[1]) && examByNo(parts[1], +parts[2])) {
      setSubject(subjById(parts[1])); renderSidebar('bank'); renderBankExam(examByNo(parts[1], +parts[2]));
    }
    else if (parts[0] === 'tim') { updateBrand(); renderSidebar(''); renderSearch(decodeURIComponent(parts.slice(1).join('/'))); }
    else { updateBrand(); renderSidebar('all'); renderAll(); }
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  route();
})();
