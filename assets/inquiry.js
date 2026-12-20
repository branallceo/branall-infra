/* 상담 신청 폼 (2026-12-20)
 * - 소개서 뷰어(왼쪽 메뉴 · 모바일 맨 위 줄)에 "상담 신청" 버튼을 넣고, 누르면 문의 폼이 뜬다.
 * - 접수는 홈페이지(www.branall.co.kr) 문의 폼과 같은 곳으로 간다: POST https://ops.branall.co.kr/api/inquiries
 *   (업무 플랫폼 인바운드에 "인프라 소개서"로 표시되고, 보고 있던 소개서 이름이 같이 남는다)
 * - viewer.js 맨 아래에서 불러온다. 문구 · 항목을 바꾸려면 이 파일만 고치면 된다.
 */
(function () {
  var API = 'https://ops.branall.co.kr/api/inquiries';
  var PRIVACY = 'https://www.branall.co.kr/privacy.html';
  var slug = document.body.getAttribute('data-doc') || 'main';
  var D = (window.DOCS || {})[slug] || {};
  var product = slug === 'main' ? '매체 인프라 전체 소개서' : String(D.title || slug).replace(/\s*상품소개서\s*$/, '');
  var side = document.querySelector('.side .dl-side');
  var mtop = document.querySelector('.mtop');
  if (!side && !mtop) return;

  var css =
    '.iq-side{display:flex;align-items:center;justify-content:center;gap:6px;margin:-6px 6px 0;height:36px;border-radius:9px;background:var(--accent);color:#fff;font-size:13px;font-weight:700;border:0;cursor:pointer;font-family:inherit}' +
    '.iq-side:hover{filter:brightness(1.06)}.iq-side svg{width:16px;height:16px}' +
    '.mtop .iq-m{display:none}' +
    '@media (max-width:820px){.side .iq-side{display:none}.mtop .iq-m{display:flex;align-items:center;width:auto;height:34px;padding:0 10px;border-radius:8px;background:var(--accent);border:0;color:#fff;font-size:12.5px;font-weight:700;flex:none;font-family:inherit}}' +
    '.iq-ov{position:fixed;inset:0;z-index:70;background:rgba(10,14,30,.55);display:none;align-items:center;justify-content:center;padding:16px}' +
    '.iq-ov.on{display:flex}' +
    '.iq-box{width:100%;max-width:460px;max-height:100%;overflow-y:auto;background:#fff;border-radius:16px;padding:22px 22px 20px;color:var(--ink);box-shadow:0 20px 60px rgba(10,14,30,.3)}' +
    '.iq-hd{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:4px}' +
    '.iq-hd h2{font-size:19px;font-weight:800;letter-spacing:-.01em}' +
    '.iq-x{width:34px;height:34px;flex:none;border:0;background:#f3f4f8;border-radius:8px;font-size:18px;line-height:1;color:#3b4160;cursor:pointer}' +
    '.iq-sub{font-size:13px;color:var(--muted);margin-bottom:14px;line-height:1.5;word-break:keep-all}' +
    '.iq-sub b{color:var(--navy);font-weight:700}' +
    '.iq-f label{display:block;font-size:13px;font-weight:600;color:#3b4160;margin-bottom:10px}' +
    '.iq-f input[type=text],.iq-f input[type=email],.iq-f input[type=tel],.iq-f textarea{display:block;width:100%;margin-top:5px;border:1px solid var(--line);border-radius:9px;padding:11px 12px;font:inherit;font-size:16px;font-weight:400;color:var(--ink);background:#fff}' +
    '.iq-f textarea{min-height:96px;resize:vertical}' +
    '.iq-f input:focus,.iq-f textarea:focus{outline:2px solid var(--navy-2);outline-offset:0;border-color:transparent}' +
    '.iq-f .bad input,.iq-f .bad textarea{border-color:#e5484d}' +
    '.iq-f em{display:block;font-style:normal;font-size:12px;font-weight:500;color:#e5484d;margin-top:3px;min-height:0}' +
    '.iq-row{display:grid;grid-template-columns:1fr 1fr;gap:10px}' +
    '@media (max-width:480px){.iq-row{grid-template-columns:1fr;gap:0}.iq-box{padding:18px 16px 16px}}' +
    '.iq-hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}' +
    '.iq-ag{display:flex;align-items:flex-start;gap:8px;font-size:13px;color:#3b4160;margin:4px 0 2px}' +
    '.iq-ag input{width:18px;height:18px;margin-top:1px;flex:none;accent-color:var(--navy)}' +
    '.iq-ag label{margin:0;font-weight:500}.iq-ag a{color:var(--navy);text-decoration:underline}' +
    '.iq-err{font-size:13px;color:#e5484d;margin-top:8px}' +
    '.iq-go{display:block;width:100%;height:48px;margin-top:12px;border:0;border-radius:10px;background:var(--navy);color:#fff;font:inherit;font-size:15px;font-weight:700;cursor:pointer}' +
    '.iq-go:hover{background:var(--navy-2)}.iq-go:disabled{opacity:.6;cursor:default}' +
    '.iq-done{text-align:center;padding:18px 4px 6px}.iq-done h3{font-size:18px;font-weight:800;margin-bottom:8px}.iq-done p{font-size:14px;color:#3b4160;line-height:1.6;word-break:keep-all}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>';
  if (side) {
    var b1 = document.createElement('button'); b1.type = 'button'; b1.className = 'iq-side'; b1.innerHTML = ICON + '상담 신청';
    side.parentNode.insertBefore(b1, side.nextSibling); b1.addEventListener('click', open);
  }
  if (mtop) {
    var b2 = document.createElement('button'); b2.type = 'button'; b2.className = 'iq-m'; b2.textContent = '상담'; b2.setAttribute('aria-label', '상담 신청');
    var mdl = mtop.querySelector('.mdl'); mtop.insertBefore(b2, mdl || null); b2.addEventListener('click', open);
  }

  var ov = null, f = null, busy = false;
  function build() {
    ov = document.createElement('div'); ov.className = 'iq-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', '상담 신청');
    ov.innerHTML =
      '<div class="iq-box">' +
        '<div class="iq-hd"><h2>상담 신청</h2><button type="button" class="iq-x" aria-label="닫기">×</button></div>' +
        '<p class="iq-sub">보고 계신 소개서: <b class="iq-prod"></b><br>남겨 주시면 담당자가 확인한 뒤 연락드립니다.</p>' +
        '<form class="iq-f" novalidate>' +
          '<div class="iq-row"><label>성함<input type="text" name="name" maxlength="50" autocomplete="name" placeholder="홍길동"><em data-f="name"></em></label>' +
          '<label>회사 / 직책<input type="text" name="company" maxlength="100" autocomplete="organization" placeholder="브랜드 / 마케팅 팀장"><em data-f="company"></em></label></div>' +
          '<div class="iq-row"><label>이메일<input type="email" name="email" maxlength="120" autocomplete="email" placeholder="example@company.com"><em data-f="email"></em></label>' +
          '<label>연락처<input type="tel" name="phone" maxlength="30" autocomplete="tel" placeholder="010-1234-5678"><em data-f="phone"></em></label></div>' +
          '<label>문의 내용<textarea name="message" maxlength="3000" placeholder="제품, 목표, 예산 범위, 희망 일정 등을 적어 주세요."></textarea><em data-f="message"></em></label>' +
          '<div class="iq-hp" aria-hidden="true"><label>웹사이트<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>' +
          '<div class="iq-ag"><input type="checkbox" id="iq-c" name="consent"><label for="iq-c">개인정보 수집 및 이용에 동의합니다. <a href="' + PRIVACY + '" target="_blank" rel="noopener">내용 보기</a></label></div><em data-f="consent"></em>' +
          '<p class="iq-err" role="alert" hidden></p>' +
          '<button class="iq-go" type="submit">상담 신청하기</button>' +
        '</form>' +
        '<div class="iq-done" hidden tabindex="-1"><h3>문의가 접수되었습니다</h3><p>담당자가 확인한 뒤 남겨 주신 연락처로 연락드리겠습니다.<br>급하신 경우 070-4108-2296으로 전화 주세요.</p><button type="button" class="iq-go iq-ok">닫기</button></div>' +
      '</div>';
    document.body.appendChild(ov);
    ov.querySelector('.iq-prod').textContent = product;
    f = ov.querySelector('form');
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    ov.querySelector('.iq-x').addEventListener('click', close);
    ov.querySelector('.iq-ok').addEventListener('click', close);
    // 뷰어의 키보드 넘기기(방향키 · 스페이스)가 입력을 가로채지 않게 막는다
    ov.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); e.stopPropagation(); });
    ov.addEventListener('wheel', function (e) { e.stopPropagation(); }, { passive: true });
    f.addEventListener('submit', submit);
  }
  function open() { if (!ov) build(); ov.classList.add('on'); document.body.classList.remove('drawer'); var i = f.hidden ? null : f.elements.name; if (i) setTimeout(function () { i.focus(); }, 30); }
  function close() { if (ov) ov.classList.remove('on'); }
  function val(n) { return (f.elements[n].value || '').trim(); }
  function show(map, msg) {
    Array.prototype.forEach.call(f.querySelectorAll('em[data-f]'), function (e) {
      var t = map[e.getAttribute('data-f')] || ''; e.textContent = t;
      var box = e.closest('label'); if (box) box.classList.toggle('bad', !!t);
    });
    var gen = f.querySelector('.iq-err'); if (msg) { gen.textContent = msg; gen.hidden = false; } else gen.hidden = true;
  }
  function submit(ev) {
    ev.preventDefault(); if (busy) return;
    var d = { name: val('name'), company: val('company'), email: val('email'), phone: val('phone'), message: val('message') }, er = {};
    if (!d.name) er.name = '성함을 입력해 주세요.';
    if (!d.company) er.company = '회사와 직책을 입력해 주세요.';
    if (!d.email) er.email = '이메일을 입력해 주세요.'; else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) er.email = '이메일 형식을 확인해 주세요.';
    if (!d.phone) er.phone = '연락처를 입력해 주세요.'; else if (!/^[0-9+\-\s()]+$/.test(d.phone) || d.phone.replace(/\D/g, '').length < 8) er.phone = '연락처를 숫자와 하이픈으로 입력해 주세요.';
    if (!d.message) er.message = '문의 내용을 입력해 주세요.';
    if (!f.elements.consent.checked) er.consent = '개인정보 수집 및 이용에 동의해 주세요.';
    var keys = Object.keys(er);
    if (keys.length) { show(er, '입력하지 않은 항목이 있습니다. 표시된 항목을 확인해 주세요.'); var first = f.querySelector('[name="' + keys[0] + '"]'); if (first) first.focus(); return; }
    show({}, '');
    d.consent = true; d.product = product; d.page = 'infra'; d.page_url = location.href; if (document.referrer) d.referrer = document.referrer; d.website = f.elements.website.value;
    var sp = new URLSearchParams(location.search), utm = {};
    ['source', 'medium', 'campaign', 'term', 'content'].forEach(function (k) { var v = sp.get('utm_' + k); if (v) utm[k] = v; });
    ['fbclid', 'gclid'].forEach(function (k) { var v = sp.get(k); if (v) utm[k] = v; });
    if (Object.keys(utm).length) d.utm = utm;
    var btn = f.querySelector('.iq-go'), label = btn.textContent;
    busy = true; btn.disabled = true; btn.textContent = '보내는 중…';
    fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) })
      .then(function (r) { return r.json().catch(function () { return null; }).then(function (j) { return { r: r, j: j }; }); })
      .then(function (o) {
        if (o.r.ok && o.j && o.j.ok) { f.hidden = true; var done = ov.querySelector('.iq-done'); done.hidden = false; done.focus(); }
        else show((o.j && o.j.fields) || {}, (o.j && o.j.message) || '전송에 실패했습니다. 잠시 뒤 다시 시도해 주세요.');
      })
      .catch(function () { show({}, '전송에 실패했습니다. 잠시 뒤 다시 시도하시거나 070-4108-2296으로 연락 주세요.'); })
      .then(function () { busy = false; btn.disabled = false; btn.textContent = label; });
  }
})();
