/* Ôn thi Phân tích mã độc - ứng dụng tĩnh, chạy trực tiếp bằng file:// */
(function () {
  'use strict';
  var LESSONS = window.LESSONS || [];
  var ESSAY = window.ESSAY || [];
  var CHAPTERS = [
    { id: 'c1', title: 'Chương 1. Tổng quan về mã độc và phân tích mã độc' },
    { id: 'c2', title: 'Chương 2. Phân tích tĩnh' },
    { id: 'c3', title: 'Chương 3. Phân tích động' },
    { id: 'c4', title: 'Chương 4. Ứng dụng & công cụ' }
  ];
  var KEY = 'ptmd_progress_v1';
  var WKEY = 'ptmd_wrong_v1';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var main = $('#main'), sidebar = $('#sidebar');

  function load(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var progress = load(KEY, {});
  var wrong = load(WKEY, {});

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function lessonById(id) { for (var i = 0; i < LESSONS.length; i++) if (LESSONS[i].id === id) return LESSONS[i]; return null; }
  function lessonNo(l) { return LESSONS.indexOf(l) + 1; }
  function totalQ() { return LESSONS.reduce(function (s, l) { return s + (l.quiz || []).length; }, 0); }
  function cls(p) { return p >= 0.8 ? 'good' : (p >= 0.5 ? 'mid' : 'bad'); }

  /* ---------- theme & menu ---------- */
  if (load('ptmd_theme', 'light') === 'dark') document.body.classList.add('dark');
  $('#themeBtn').onclick = function () { document.body.classList.toggle('dark'); save('ptmd_theme', document.body.classList.contains('dark') ? 'dark' : 'light'); };
  function closeMenu() { sidebar.classList.remove('open'); $('#overlay').classList.remove('show'); }
  $('#menuBtn').onclick = function () { sidebar.classList.toggle('open'); $('#overlay').classList.toggle('show'); };
  $('#overlay').onclick = closeMenu;

  /* ---------- sidebar ---------- */
  function renderSidebar(active) {
    var h = '<a class="item' + (active === 'home' ? ' active' : '') + '" href="#/">🏠 <span>Trang chủ & tiến độ</span></a>';
    CHAPTERS.forEach(function (c) {
      h += '<h4>' + esc(c.title) + '</h4>';
      LESSONS.filter(function (l) { return l.chapter === c.id; }).forEach(function (l) {
        var p = progress[l.id], b = '';
        if (p && p.total) { var r = p.best / p.total; b = '<span class="badge ' + cls(r) + '">' + p.best + '/' + p.total + '</span>'; }
        else if (p && p.read) b = '<span class="badge">đã đọc</span>';
        h += '<a class="item' + (active === l.id ? ' active' : '') + '" href="#/bai/' + l.id + '"><span class="num">' + lessonNo(l) + '.</span><span>' + esc(l.title) + '</span>' + b + '</a>';
      });
    });
    h += '<h4>Luyện tập</h4>';
    h += '<a class="item' + (active === 'exam' ? ' active' : '') + '" href="#/thi-thu">📝 <span>Thi thử tổng hợp</span></a>';
    h += '<a class="item' + (active === 'wrong' ? ' active' : '') + '" href="#/cau-sai">🔁 <span>Ôn lại câu làm sai</span><span class="badge">' + Object.keys(wrong).length + '</span></a>';
    h += '<a class="item' + (active === 'essay' ? ' active' : '') + '" href="#/tu-luan">✍️ <span>Câu hỏi ôn tập tự luận</span></a>';
    sidebar.innerHTML = h;
  }

  /* ---------- home ---------- */
  function renderHome() {
    var done = 0, read = 0;
    LESSONS.forEach(function (l) { var p = progress[l.id]; if (p && p.total) done++; if (p && (p.read || p.total)) read++; });
    var h = '<h1>Ôn thi Phân tích mã độc</h1><p class="sub">Học phần INT14164 · Tổng hợp từ bài giảng PTIT 2025 (Đỗ Xuân Chợ, Đinh Trường Duy), bộ slide chương 1–3, phụ lục công cụ và tài liệu thực hành trong thư mục.</p>';
    h += '<div class="card"><b>Tiến độ:</b> đã học ' + read + '/' + LESSONS.length + ' bài · đã làm trắc nghiệm ' + done + '/' + LESSONS.length + ' bài · ngân hàng ' + totalQ() + ' câu hỏi.<div class="progressbar"><div style="width:' + Math.round(done / Math.max(1, LESSONS.length) * 100) + '%"></div></div>' +
      '<div class="row"><a class="btn" href="#/bai/' + (LESSONS[0] ? LESSONS[0].id : '') + '">Bắt đầu học</a><a class="btn ghost" href="#/thi-thu">Thi thử</a><a class="btn ghost" href="#/tu-luan">Câu hỏi tự luận</a><button class="btn ghost" id="resetBtn">Xóa tiến độ</button></div></div>';
    h += '<div class="key"><b>Cách dùng</b>Mỗi bài gồm phần lý thuyết và bài trắc nghiệm ở cuối. Bấm "Nộp bài" để xem đáp án và giải thích; điểm cao nhất được lưu trên trình duyệt này. Câu làm sai được gom vào mục "Ôn lại câu làm sai".</div>';
    CHAPTERS.forEach(function (c) {
      h += '<h2>' + esc(c.title) + '</h2><div class="grid">';
      LESSONS.filter(function (l) { return l.chapter === c.id; }).forEach(function (l) {
        var p = progress[l.id], s = p && p.total ? ' · điểm cao nhất ' + p.best + '/' + p.total : '';
        h += '<a class="card" href="#/bai/' + l.id + '" style="color:inherit;text-decoration:none"><h3>Bài ' + lessonNo(l) + '. ' + esc(l.title) + '</h3><p>' + esc(l.summary || '') + '</p><p style="margin-top:6px"><span class="tag">' + (l.quiz || []).length + ' câu</span>' + s + '</p></a>';
      });
      h += '</div>';
    });
    main.innerHTML = h;
    $('#resetBtn').onclick = function () { if (confirm('Xóa toàn bộ điểm và tiến độ đã lưu?')) { progress = {}; wrong = {}; save(KEY, progress); save(WKEY, wrong); route(); } };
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
    var i = LESSONS.indexOf(l), prev = LESSONS[i - 1], next = LESSONS[i + 1];
    var ch = CHAPTERS.filter(function (c) { return c.id === l.chapter; })[0];
    var h = '<p class="sub">' + esc(ch ? ch.title : '') + '</p><h1>Bài ' + (i + 1) + '. ' + esc(l.title) + '</h1>';
    if (l.source) h += '<p class="sub">📚 Nguồn: ' + esc(l.source) + '</p>';
    h += '<div class="lesson-body">' + l.html + '</div>';
    h += '<h2 id="quiz">📝 Trắc nghiệm Bài ' + (i + 1) + ' (' + (l.quiz || []).length + ' câu)</h2><div id="quizBox"></div>';
    h += '<div class="pager">' + (prev ? '<a class="btn ghost" href="#/bai/' + prev.id + '">← Bài ' + i + '</a>' : '<span></span>') + (next ? '<a class="btn" href="#/bai/' + next.id + '">Bài ' + (i + 2) + ' →</a>' : '<a class="btn" href="#/thi-thu">Thi thử tổng hợp →</a>') + '</div>';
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
    var h = '<h1>Thi thử tổng hợp</h1><p class="sub">Câu hỏi được rút ngẫu nhiên từ ngân hàng ' + totalQ() + ' câu của tất cả các bài, đáp án được đảo thứ tự.</p>';
    h += '<div class="card"><div class="row"><label>Số câu: <select id="exN"><option>20</option><option selected>40</option><option>60</option><option value="999">Tất cả</option></select></label>' +
      '<label>Phạm vi: <select id="exC"><option value="all">Tất cả chương</option>' + CHAPTERS.map(function (c) { return '<option value="' + c.id + '">' + esc(c.title) + '</option>'; }).join('') + '</select></label>' +
      '<label>Thời gian: <select id="exT"><option value="0">Không giới hạn</option><option value="1">1 phút/câu</option><option value="0.75">45 giây/câu</option></select></label>' +
      '<button class="btn" id="exGo">Bắt đầu</button></div></div><div id="exInfo"></div><div id="exBox"></div>';
    main.innerHTML = h;
    $('#exGo').onclick = function () {
      var n = +$('#exN').value, c = $('#exC').value, t = +$('#exT').value;
      var pool = [];
      LESSONS.forEach(function (l) { if (c === 'all' || l.chapter === c) (l.quiz || []).forEach(function (q, idx) { pool.push({ lesson: l.id, idx: idx, q: q }); }); });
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
    Object.keys(wrong).forEach(function (k) { var p = k.split('#'), l = lessonById(p[0]); if (l && l.quiz[+p[1]]) items.push({ lesson: l.id, idx: +p[1], q: l.quiz[+p[1]] }); });
    var h = '<h1>Ôn lại câu làm sai</h1><p class="sub">Các câu bạn trả lời sai ở bất kỳ bài/đợt thi thử nào. Trả lời đúng thì câu đó tự rời khỏi danh sách.</p>';
    if (!items.length) { main.innerHTML = h + '<div class="card">🎉 Hiện không có câu sai nào. Hãy làm trắc nghiệm các bài hoặc thi thử.</div>'; return; }
    main.innerHTML = h + '<div id="wBox"></div>';
    renderQuiz($('#wBox'), shuffle(items), { uid: 'wrong', active: 'wrong', showSource: true, reshuffle: true });
  }

  function renderEssay() {
    var h = '<h1>Câu hỏi ôn tập tự luận</h1><p class="sub">Toàn bộ câu hỏi ôn tập cuối mỗi chương trong bài giảng, kèm gợi ý trả lời ngắn gọn. Hãy tự trả lời trước rồi mới mở gợi ý.</p><div class="essay">';
    ESSAY.forEach(function (g) {
      h += '<h2>' + esc(g.title) + '</h2>';
      g.items.forEach(function (it, i) {
        var l = it.lesson ? lessonById(it.lesson) : null;
        h += '<details><summary>' + (i + 1) + '. ' + it.q + '</summary><div class="hint">' + it.h + (l ? '<p><a href="#/bai/' + l.id + '">→ Xem Bài ' + lessonNo(l) + ': ' + esc(l.title) + '</a></p>' : '') + '</div></details>';
      });
    });
    main.innerHTML = h + '</div>';
  }

  /* ---------- search ---------- */
  function stripTags(s) { return s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '); }
  function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd'); }
  var searchIdx = null;
  function renderSearch(qs) {
    if (!searchIdx) searchIdx = LESSONS.map(function (l) { var t = stripTags(l.html); return { l: l, t: t, n: norm(t) }; });
    var q = norm(qs.trim()), h = '<h1>Kết quả tìm kiếm: "' + esc(qs) + '"</h1><div class="search-res">', c = 0;
    if (q.length < 2) { main.innerHTML = h + '<p>Nhập ít nhất 2 ký tự.</p></div>'; return; }
    searchIdx.forEach(function (s) {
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
  function route() {
    if (timerHandle && !/thi-thu/.test(location.hash)) { clearInterval(timerHandle); timerHandle = null; }
    var hsh = location.hash.replace(/^#\/?/, ''), parts = hsh.split('/');
    closeMenu();
    if (parts[0] === 'bai') { renderSidebar(parts[1]); renderLesson(parts[1]); }
    else if (parts[0] === 'thi-thu') { renderSidebar('exam'); renderExam(); }
    else if (parts[0] === 'cau-sai') { renderSidebar('wrong'); renderWrong(); }
    else if (parts[0] === 'tu-luan') { renderSidebar('essay'); renderEssay(); }
    else if (parts[0] === 'tim') { renderSidebar(''); renderSearch(decodeURIComponent(parts.slice(1).join('/'))); }
    else { renderSidebar('home'); renderHome(); }
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  route();
})();
