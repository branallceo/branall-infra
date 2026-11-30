/* 인스타그램 유머페이지(돋보기 페이지) 상품소개서 - HTML 슬라이드 (1920x1080 기준, 화면 크기에 맞게 자동 축소)
 * - 단가: assets/prices.js 의 PRICES.explore (메인 소개서 4쪽 표와 같이 씀)
 * - 문구/레퍼런스: 아래 T 객체만 고치면 PC·모바일 화면에 같이 반영된다.
 * - 2026-12-01 이미지 7장 → HTML 6장 전환. '올인원 패키지' 쪽은 대표님 요청으로 임시 삭제(prices.js 주석에 원래 값 보관).
 */
(function () {
  var P = window.PRICES.explore;
  var VER = window.DOCS_VERSION ? '?v=' + window.DOCS_VERSION : '';
  var img = function (k) { return 'img/explore-' + k + '.jpg' + VER; };
  var N = 6;

  var T = {
    title: '인스타그램 유머페이지 상품소개서',
    contact: {
      form: 'https://www.branall.co.kr/contact.html',
      kakao: 'https://pf.kakao.com/_QLwxlX', kakaoName: '@브랜올',
      tel: '070-4108-2296', mail: 'contact@branall.co.kr'
    },
    chips: ['상위노출 최적화 계정 풀', '카드뉴스 · 릴스', '2주 ~ 최대 3개월 유지', '발행 7일 후 인사이트 보고'],
    features: [
      { title: '상위노출 최적화 계정 풀 보유', desc: '인스타그램 알고리즘상 탐색탭(돋보기) 영역에 상위 노출되도록 점수화 · 관리된 전용 계정으로 배포가 집행됩니다.' },
      { title: '큐레이션 포맷 기반 자발적 탐색 유도', desc: '\'올영 추천템\', \'카테고리별 필수템\' 등 실제 소비자가 즐겨 찾는 정보 큐레이션 속에 브랜드를 자연스럽게 녹여냅니다.' },
      { title: '오랜 지속력 (2주 ~ 최대 3개월 유지)', desc: '업로드된 돋보기 콘텐츠는 발행일 기준 최소 2주에서 최대 3개월간 유지되어 누적 트래픽과 지속 노출을 만듭니다.', dark: true }
    ],
    steps: [['컨셉안 조율', '타깃 · 소구점 정리'], ['제작 기획안 컨펌', '썸네일 문구 · 장면 구성'], ['콘텐츠 제작 및 컨펌', '카드뉴스 · 릴스 제작'], ['발행 및 게재보고', '게시 링크 전달'], ['인사이트 최종보고', '발행 7일 후 성과 데이터']],
    booking: [
      ['사전 부킹', '계정 부킹 희망 시 최소 2~3일 전 전달 필수 (제작 기간 별도)'],
      ['예산 규정', '돋보기 영역은 예산 파킹 진행이 불가합니다.'],
      ['인사이트 보고', '게시물 발행 7일 후 최종 성과 데이터 제공']
    ],
    policy: [
      ['소스 활용', '2차 활용 동의가 되지 않은 소스를 사용한 콘텐츠는 업로드 제한'],
      ['유지 기간', '발행일로부터 2주 ~ 최대 3개월간 유지 (계정별 상이)'],
      ['배너 제작', 'SNS 파워페이지 · 광고 배너 이미지 별도 제작 가능 (개별 문의 필수)']
    ],
    assign: '모든 계정은 상위노출 최적화 계정이며, 리스트 내 최적의 계정으로 배정됩니다. (계정 지정 희망 시 별도 협의)'
  };

  /* ---------- 공통 ---------- */
  var CSS = '' +
  '.ex{position:absolute;inset:0;background:#fff;color:#16121f;word-break:keep-all}' +
  '.ex *{box-sizing:border-box}' +
  '.ex-top{position:absolute;left:110px;right:110px;top:40px;height:34px;display:flex;align-items:center;gap:14px;font-size:17px;color:#777;z-index:3}' +
  '.ex-top .tg{background:linear-gradient(90deg,#7b2ff7,#d62a8f);color:#fff;font-weight:800;font-size:14px;padding:6px 11px;border-radius:6px;letter-spacing:.06em}' +
  '.ex-top b{color:#16121f;font-weight:800;letter-spacing:.06em}' +
  '.ex-top .pn{margin-left:auto;font-weight:600;color:#999}' +
  '.ex-top a.home:hover b{color:#8b2be2}' +
  '.ex.dark .ex-top{color:rgba(255,255,255,.75)} .ex.dark .ex-top b{color:#fff} .ex.dark .ex-top .pn{color:rgba(255,255,255,.6)}' +
  '.ex-foot{position:absolute;left:110px;right:110px;bottom:34px;display:flex;justify-content:space-between;font-size:15px;color:#999}' +
  '.ex.dark .ex-foot{color:rgba(255,255,255,.6)}' +
  '.ex-hd{position:absolute;left:110px;right:110px;top:118px}' +
  '.ex-hd .k{font-size:18px;font-weight:800;color:#8b2be2;letter-spacing:.14em}' +
  '.ex-hd h2{font-size:54px;font-weight:800;letter-spacing:-.03em;margin-top:12px;line-height:1.2}' +
  '.ex-hd p{font-size:23px;color:#5a5a66;margin-top:14px;line-height:1.5}' +
  '.ex.dark .ex-hd .k{color:#c9a2ff} .ex.dark .ex-hd p{color:rgba(255,255,255,.72)}' +
  '.ex-body{position:absolute;left:110px;right:110px;top:330px;bottom:96px}' +
  /* 표지 */
  '.ex-cv{background:radial-gradient(70% 90% at 100% 100%,#e0244f 0%,rgba(224,36,79,0) 60%),linear-gradient(125deg,#2a0a5e 0%,#5b16b0 38%,#9a1fc4 70%,#c4218f 100%);color:#fff}' +
  '.ex-cv .txt{position:absolute;left:110px;top:250px;width:860px}' +
  '.ex-cv .tag{display:inline-flex;align-items:center;gap:10px;font-size:21px;font-weight:700;padding:9px 18px;border:1.5px solid rgba(255,255,255,.5);border-radius:999px}' +
  '.ex-cv .tag i{font-style:normal;background:#ffe14d;color:#3b0a7a;font-size:16px;font-weight:800;padding:3px 9px;border-radius:999px}' +
  '.ex-cv h1{font-size:100px;font-weight:800;line-height:1.14;letter-spacing:-.04em;margin-top:34px}' +
  '.ex-cv h1 em{font-style:normal;color:#ffe14d}' +
  '.ex-cv .sub{font-size:27px;line-height:1.55;margin-top:30px;color:rgba(255,255,255,.9)}' +
  '.ex-cv .chips{display:flex;gap:12px;margin-top:44px;flex-wrap:wrap}' +
  '.ex-cv .chips span{font-size:19px;font-weight:600;background:rgba(255,255,255,.14);padding:11px 18px;border-radius:10px}' +
  '.ex-cv .pics{position:absolute;right:100px;top:112px;width:780px;height:860px}' +
  '.ex-cv .pic{position:absolute;width:360px;border-radius:22px;overflow:hidden;box-shadow:0 30px 60px rgba(20,0,40,.45);background:#000}' +
  '.ex-cv .pic img{display:block;width:100%;height:100%;object-fit:cover}' +
  '.ex-cv .pic.ins{background:#fff}' +
  '.ex-cv .pic .lb{position:absolute;left:12px;top:12px;background:rgba(22,18,31,.82);color:#fff;font-size:15px;font-weight:700;padding:6px 11px;border-radius:8px}' +
  /* 특징 */
  '.ex-why{display:grid;grid-template-columns:740px 1fr;gap:56px;align-items:start}' +
  '.ex-post{border-radius:26px;background:#f6f3fb;padding:26px;box-shadow:0 14px 36px rgba(60,20,120,.08)}' +
  '.ex-post img{display:block;width:100%;border-radius:16px}' +
  '.ex-post .cap{font-size:16px;color:#888;margin-top:12px;padding-left:4px}' +
  '.ex-ft{border-left:6px solid #8b2be2;background:#faf8fd;border-radius:0 20px 20px 0;padding:28px 34px}' +
  '.ex-ft + .ex-ft{margin-top:20px}' +
  '.ex-ft h3{font-size:29px;font-weight:800;letter-spacing:-.02em}' +
  '.ex-ft p{font-size:20px;color:#555;line-height:1.6;margin-top:10px}' +
  '.ex-ft.dark{border-left:0;border-radius:20px;background:linear-gradient(125deg,#2a0a5e,#6a18b8);color:#fff}' +
  '.ex-ft.dark p{color:rgba(255,255,255,.82)}' +
  '.ex-note{position:absolute;left:0;right:0;bottom:0;background:#f6f6f8;border-radius:14px;padding:18px 26px;font-size:18px;color:#555;font-weight:600}' +
  /* 레퍼런스 */
  '.ex-grid{display:grid;grid-template-columns:repeat(6,238px);gap:16px 26px;justify-content:space-between}' +
  '.ex-grid img{display:block;width:100%;aspect-ratio:277/348;object-fit:cover;border-radius:16px;box-shadow:0 6px 18px rgba(30,10,60,.10);background:#f3f3f3}' +
  '.ex-refnote{margin-top:22px;font-size:18px;color:#8b2be2;font-weight:700}' +
  '.ex-flow{display:flex;align-items:center;gap:14px;margin-bottom:22px}' +
  '.ex-flow span{font-size:20px;font-weight:700;background:#f4eefc;color:#5b16b0;padding:10px 18px;border-radius:10px}' +
  '.ex-flow i{font-style:normal;color:#c9a2ff;font-size:22px}' +
  /* 단가 */
  '.ex-price{display:grid;grid-template-columns:600px 1fr;gap:30px;align-items:stretch}' +
  '.ex-pub{border-radius:24px;border:2px solid #8b2be2;box-shadow:0 14px 36px rgba(139,43,226,.12);overflow:hidden;display:flex;flex-direction:column}' +
  '.ex-pub .h{padding:28px 34px 22px;background:#f7f1fe;border-bottom:1px solid #eadcfb}' +
  '.ex-pub .h .en,.ex-mk .h .en{font-size:15px;font-weight:800;letter-spacing:.1em;color:#8b2be2}' +
  '.ex-pub .h h3,.ex-mk .h h3{font-size:32px;font-weight:800;margin-top:6px}' +
  '.ex-pub .h p,.ex-mk .h p{font-size:19px;color:#555;margin-top:6px}' +
  '.ex-pub .pr{padding:26px 34px 8px;display:flex;align-items:baseline;gap:12px}' +
  '.ex-pub .pr b{font-size:64px;font-weight:800;letter-spacing:-.03em;color:#16121f}' +
  '.ex-pub .pr span{font-size:20px;color:#777}' +
  '.ex-pub dl{padding:10px 34px 0;display:grid;grid-template-columns:130px 1fr;row-gap:12px;font-size:20px}' +
  '.ex-pub dt{color:#888} .ex-pub dd{font-weight:600}' +
  '.ex-pub ul{list-style:none;margin:auto 34px 28px;padding-top:18px;border-top:1px solid #eee;display:grid;grid-template-columns:1fr 1fr;gap:8px 16px}' +
  '.ex-pub li{font-size:18px;color:#444;padding-left:26px;position:relative}' +
  '.ex-pub li:before{content:"";position:absolute;left:0;top:6px;width:15px;height:8px;border-left:3px solid #8b2be2;border-bottom:3px solid #8b2be2;transform:rotate(-45deg)}' +
  '.ex-mk{border-radius:24px;border:1.5px solid #ececf0;overflow:hidden;display:flex;flex-direction:column}' +
  '.ex-mk .h{padding:28px 34px 22px;background:#fafafa;border-bottom:1px solid #eee}' +
  '.ex-mk table{width:100%;border-collapse:collapse}' +
  '.ex-mk td{padding:22px 34px;border-bottom:1px solid #f0f0f2;font-size:22px}' +
  '.ex-mk td small{display:block;font-size:17px;color:#888;margin-top:4px}' +
  '.ex-mk td.v{text-align:right;font-size:36px;font-weight:800;color:#8b2be2;letter-spacing:-.02em;white-space:nowrap}' +
  '.ex-mk td b{font-weight:800}' +
  '.ex-mk .rv{margin:auto 34px 24px;padding:16px 22px;background:#f6f6f8;border-radius:14px;font-size:19px;color:#444}' +
  '.ex-mk .rv b{color:#16121f}' +
  '.ex-pnote{display:grid;grid-template-columns:600px 1fr;gap:30px;margin-top:24px}' +
  '.ex-pnote .promo{border-radius:18px;background:linear-gradient(125deg,#2a0a5e,#6a18b8);color:#fff;padding:20px 28px;display:flex;align-items:center;gap:18px}' +
  '.ex-pnote .promo b{font-size:15px;font-weight:800;letter-spacing:.08em;background:#ffe14d;color:#3b0a7a;padding:5px 10px;border-radius:7px;white-space:nowrap}' +
  '.ex-pnote .promo span{font-size:20px;font-weight:700;line-height:1.45}' +
  '.ex-pnote .nt{border-radius:18px;background:#fff8f0;padding:16px 28px}' +
  '.ex-pnote .nt li{list-style:none;font-size:17px;color:#4a3a28;line-height:1.6;padding-left:16px;position:relative}' +
  '.ex-pnote .nt li:before{content:"·";position:absolute;left:2px;font-weight:800;color:#b45309}' +
  /* 진행 + 문의 */
  '.ex-steps{display:grid;grid-template-columns:repeat(5,1fr);gap:0}' +
  '.ex-step{position:relative;background:#f4f1f9;padding:30px 26px 26px 54px;height:170px;clip-path:polygon(0 0,calc(100% - 30px) 0,100% 50%,calc(100% - 30px) 100%,0 100%,30px 50%)}' +
  '.ex-step:first-child{padding-left:32px;clip-path:polygon(0 0,calc(100% - 30px) 0,100% 50%,calc(100% - 30px) 100%,0 100%)}' +
  '.ex-step.on{background:linear-gradient(90deg,#6a18b8,#8b2be2);color:#fff}' +
  '.ex-step .s{font-size:15px;font-weight:800;letter-spacing:.1em;color:#8b2be2}' +
  '.ex-step.on .s{color:#e3ccff}' +
  '.ex-step h4{font-size:26px;font-weight:800;margin-top:8px}' +
  '.ex-step p{font-size:17px;margin-top:6px;color:#666}' +
  '.ex-step.on p{color:rgba(255,255,255,.85)}' +
  '.ex-end{display:grid;grid-template-columns:1fr 1fr 620px;gap:24px;margin-top:30px}' +
  '.ex-box{border-radius:22px;border:1px solid #ececf0;padding:28px 30px}' +
  '.ex-box h3{font-size:23px;font-weight:800;color:#5b16b0}' +
  '.ex-box dl{margin-top:14px}' +
  '.ex-box dt{font-size:19px;font-weight:800;margin-top:14px}' +
  '.ex-box dd{font-size:18px;color:#555;line-height:1.55;margin-top:4px}' +
  '.ex-cta{border-radius:24px;background:radial-gradient(80% 90% at 100% 0%,#c4218f 0%,rgba(196,33,143,0) 60%),linear-gradient(135deg,#2a0a5e,#5b16b0);color:#fff;padding:32px 36px;display:flex;flex-direction:column}' +
  '.ex-cta .k{font-size:15px;font-weight:800;letter-spacing:.12em;color:#e3ccff}' +
  '.ex-cta h3{font-size:34px;font-weight:800;line-height:1.3;margin-top:10px;letter-spacing:-.03em}' +
  '.ex-cta .btn{margin-top:20px;display:flex;align-items:center;justify-content:center;height:62px;border-radius:14px;background:#ffe14d;color:#2a0a5e;font-size:22px;font-weight:800;text-decoration:none}' +
  '.ex-cta .btn:hover{background:#fff07a}' +
  '.ex-cta ul{list-style:none;margin-top:auto;padding-top:14px}' +
  '.ex-cta li{display:flex;justify-content:space-between;font-size:19px;padding:11px 0;border-top:1px solid rgba(255,255,255,.15)}' +
  '.ex-cta li span{color:rgba(255,255,255,.6)}' +
  '.ex-cta a{color:#fff;text-decoration:none} .ex-cta li a:hover{text-decoration:underline}' +
  /* ===== 모바일 ===== */
  '.em{background:#fff;border-radius:16px;padding:22px 18px 20px;box-shadow:0 4px 14px rgba(20,26,60,.07);border:1px solid #eee;color:#16121f}' +
  '.em *{box-sizing:border-box}' +
  '.em .k{font-size:12px;font-weight:800;color:#8b2be2;letter-spacing:.1em}' +
  '.em h3{font-size:22px;font-weight:800;line-height:1.3;margin:6px 0 8px;letter-spacing:-.02em;word-break:keep-all}' +
  '.em .d{font-size:14px;line-height:1.6;color:#555;word-break:keep-all}' +
  '.em-cv{border-radius:16px;overflow:hidden;color:#fff;padding:26px 20px 22px;background:radial-gradient(70% 90% at 100% 100%,#e0244f 0%,rgba(224,36,79,0) 60%),linear-gradient(125deg,#2a0a5e 0%,#5b16b0 38%,#9a1fc4 70%,#c4218f 100%)}' +
  '.em-cv .tag{display:inline-block;font-size:12px;font-weight:700;padding:5px 10px;border:1px solid rgba(255,255,255,.5);border-radius:999px}' +
  '.em-cv h2{font-size:32px;font-weight:800;line-height:1.22;margin-top:18px;letter-spacing:-.03em}' +
  '.em-cv h2 em{font-style:normal;color:#ffe14d}' +
  '.em-cv p{font-size:14.5px;line-height:1.55;margin-top:12px;color:rgba(255,255,255,.88);word-break:keep-all}' +
  '.em-cv .pics{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:18px}' +
  '.em-cv .pics img{width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:10px;display:block;background:#fff}' +
  '.em-cv .chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:14px}' +
  '.em-cv .chips span{font-size:12px;font-weight:600;background:rgba(255,255,255,.14);padding:6px 9px;border-radius:7px}' +
  '.em-li{list-style:none;margin-top:12px}' +
  '.em-li li{padding:12px 0;border-top:1px solid #f0f0f0}' +
  '.em-li li b{display:block;font-size:15.5px;font-weight:800}' +
  '.em-li li span{display:block;font-size:13.5px;color:#555;line-height:1.55;margin-top:3px;word-break:keep-all}' +
  '.em-img{display:block;width:100%;border-radius:12px;margin-top:12px}' +
  '.em-ims{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:12px}' +
  '.em-ims img{width:100%;aspect-ratio:277/348;object-fit:cover;border-radius:8px;display:block}' +
  '.em-pc{border:1.5px solid #8b2be2;border-radius:14px;padding:16px;margin-top:12px}' +
  '.em-pc .en{font-size:11px;font-weight:800;color:#8b2be2;letter-spacing:.08em}' +
  '.em-pc h4{font-size:19px;font-weight:800;margin-top:2px}' +
  '.em-pc .pr{font-size:28px;font-weight:800;margin-top:8px;letter-spacing:-.02em}' +
  '.em-pc .pr span{font-size:13px;color:#777;font-weight:500;margin-left:6px}' +
  '.em-pc dl{display:grid;grid-template-columns:76px 1fr;row-gap:6px;font-size:13.5px;margin-top:10px}' +
  '.em-pc dt{color:#888} .em-pc dd{font-weight:600;word-break:keep-all}' +
  '.em-mk{width:100%;border-collapse:collapse;font-size:14px;margin-top:12px}' +
  '.em-mk td{padding:10px 2px;border-bottom:1px solid #eee}' +
  '.em-mk td.v{text-align:right;font-weight:800;color:#8b2be2;white-space:nowrap}' +
  '.em-box{border-radius:12px;padding:12px 14px;margin-top:12px;background:#f7f7f8;font-size:13px;line-height:1.6;word-break:keep-all}' +
  '.em-box b{display:block;margin-bottom:4px;font-size:13px}' +
  '.em-box.p{background:#f4eefc;color:#3b0a7a}' +
  '.em-box.n{background:#fff8f0;color:#4a3a28} .em-box.n b{color:#b45309}' +
  '.em-box ul{list-style:none} .em-box li:before{content:"· "}' +
  '.em-steps{list-style:none;margin-top:12px;counter-reset:s}' +
  '.em-steps li{counter-increment:s;position:relative;padding:10px 0 10px 40px;border-top:1px solid #f0f0f0}' +
  '.em-steps li:before{content:counter(s);position:absolute;left:0;top:11px;width:28px;height:28px;border-radius:50%;background:#8b2be2;color:#fff;font-size:13px;font-weight:800;display:flex;align-items:center;justify-content:center}' +
  '.em-steps b{display:block;font-size:15px;font-weight:800} .em-steps span{font-size:13px;color:#555}' +
  '.em-cta{border-radius:16px;padding:22px 18px;color:#fff;background:radial-gradient(80% 90% at 100% 0%,#c4218f 0%,rgba(196,33,143,0) 60%),linear-gradient(135deg,#2a0a5e,#5b16b0)}' +
  '.em-cta h3{font-size:22px;font-weight:800;line-height:1.3}' +
  '.em-cta .btn{display:flex;align-items:center;justify-content:center;height:48px;border-radius:12px;background:#ffe14d;color:#2a0a5e;font-size:16px;font-weight:800;margin-top:16px;text-decoration:none}' +
  '.em-cta ul{list-style:none;margin-top:14px}' +
  '.em-cta li{display:flex;justify-content:space-between;font-size:14px;padding:10px 0;border-top:1px solid rgba(255,255,255,.15)}' +
  '.em-cta li span{color:rgba(255,255,255,.6)}' +
  '.em-cta a{color:#fff;text-decoration:none}';
  (function () { var s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); })();

  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  function top(n) {
    return '<div class="ex-top"><span class="tg">HUMOR &amp; EXPLORE</span><a class="go home" data-go="1" href="#1"><b>BRANALL</b></a><span>· ' + T.title + '</span><span class="pn">' + pad(n) + ' / ' + pad(N) + '</span></div>';
  }
  function foot() { return '<div class="ex-foot"><span>www.branall.co.kr</span><span>© BRANALL Co., Ltd. · 비용은 부가세 별도</span></div>'; }
  function head(k, h, p) { return '<div class="ex-hd"><div class="k">' + k + '</div><h2>' + h + '</h2>' + (p ? '<p>' + p + '</p>' : '') + '</div>'; }
  function page(n, k, h, p, body, cls, bodyTop) {
    return '<div class="ex ' + (cls || '') + '">' + top(n) + head(k, h, p) + '<div class="ex-body"' + (bodyTop ? ' style="top:' + bodyTop + 'px"' : '') + '>' + body + '</div>' + foot() + '</div>';
  }
  var range = function (p, a, b) { var r = []; for (var i = a; i <= b; i++) r.push(p + i); return r; };
  var REF1 = range('r', 1, 12), REF2 = range('c', 1, 12);
  var INCL = ['리스트 전달', '게시물 발행', '모니터링', '결과 보고'];
  var C = T.contact;
  var contactList = '<ul><li><span>카카오톡</span><a href="' + C.kakao + '" target="_blank" rel="noopener">' + C.kakaoName + '</a></li><li><span>전화</span><a href="tel:' + C.tel + '">' + C.tel + '</a></li><li><span>메일</span><a href="mailto:' + C.mail + '">' + C.mail + '</a></li></ul>';

  /* ---------- PC 페이지 ---------- */
  var PAGES = [null,
    /* 1 표지 */
    function () {
      return '<div class="ex ex-cv dark">' + top(1) +
        '<div class="txt"><span class="tag"><i>돋보기</i>탐색탭 노출 · 초빠른 공감 바이럴</span>' +
        '<h1>확산을 이끄는<br><em>유머페이지</em></h1>' +
        '<p class="sub">인스타그램 돋보기(탐색탭) 노출에 최적화된 스낵 콘텐츠로<br>다양한 타깃에게 가장 빠르고 자연스러운<br>확산(Spread)을 만들어냅니다.</p>' +
        '<div class="chips">' + T.chips.map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div></div>' +
        '<div class="pics">' +
          '<div class="pic" style="left:0;top:60px;height:420px"><img src="' + img('cv1') + '" alt=""></div>' +
          '<div class="pic" style="left:400px;top:0;height:420px"><img src="' + img('cv3') + '" alt=""></div>' +
          '<div class="pic ins" style="left:0;top:500px;height:340px"><img src="' + img('cv2') + '" alt="실제 게시물 인사이트" style="object-position:50% 100%"></div>' +
          '<div class="pic" style="left:400px;top:440px;height:420px"><img src="' + img('cv4') + '" alt=""></div>' +
        '</div>' +
        foot() + '</div>';
    },
    /* 2 특징 */
    function () {
      var post = '<div class="ex-post"><img src="' + img('post') + '" alt="돋보기 노출 게시물 예시"><div class="cap">실제 돋보기 노출 게시물 예시</div></div>';
      var f = T.features.map(function (x) { return '<div class="ex-ft' + (x.dark ? ' dark' : '') + '"><h3>' + x.title + '</h3><p>' + x.desc + '</p></div>'; }).join('');
      return page(2, 'WHY EXPLORE PAGE', '돋보기에 뜨는 유머페이지', '탐색 알고리즘 상위 노출을 통해 팔로워 밖의 사람들에게까지 2차 바이럴이 퍼집니다.',
        '<div class="ex-why">' + post + '<div>' + f + '</div></div><div class="ex-note">※ ' + T.assign + '</div>', '', 300);
    },
    /* 3 레퍼런스 1 */
    function () {
      var g = '<div class="ex-grid">' + REF1.map(function (k) { return '<img src="' + img(k) + '" alt="">'; }).join('') + '</div>';
      return page(3, 'EXPLORE TAB REFERENCE', '실제 돋보기 영역 노출 레퍼런스', '돋보기 최적화 계정으로 발행되어 탐색탭에 노출된 실제 게시물입니다.',
        g + '<div class="ex-refnote">실제 게시물 링크와 인사이트는 상담 때 직접 보여드립니다.</div>', '', 300);
    },
    /* 4 레퍼런스 2 */
    function () {
      var fl = '<div class="ex-flow"><span>공감 썸네일로 멈추게 하고</span><i>→</i><span>고민 · 상황 공감</span><i>→</i><span>제품을 자연스럽게 소개</span></div>';
      var g = '<div class="ex-grid">' + REF2.map(function (k) { return '<img src="' + img(k) + '" alt="">'; }).join('') + '</div>';
      return page(4, 'CONTENT REFERENCE', '광고처럼 보이지 않는 콘텐츠 구성', '첫 장은 유머 · 공감 썸네일, 안쪽 장에서 브랜드와 제품을 정보처럼 녹여냅니다.', fl + g, '', 290);
    },
    /* 5 상품 · 단가 */
    function () {
      var p = P.publish;
      var pub = '<div class="ex-pub"><div class="h"><div class="en">1. ' + p.en.toUpperCase() + '</div><h3>콘텐츠 배포(발행)</h3><p>' + p.desc + '</p></div>' +
        '<div class="pr"><b>' + p.price + '</b><span>' + p.unit + '</span></div>' +
        '<dl><dt>최소 수량</dt><dd>' + p.min + '</dd><dt>추가 1건</dt><dd>' + p.add + '</dd><dt>게재 형식</dt><dd>카드뉴스 · 릴스</dd><dt>게재 지면</dt><dd>인스타그램 페이지 · 탐색탭</dd></dl>' +
        '<ul>' + INCL.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>';
      var mk = '<div class="ex-mk"><div class="h"><div class="en">2. CONTENT PRODUCTION</div><h3>돋보기 전용 소재 맞춤 제작</h3><p>소재가 없으면 브랜올이 직접 만들어 드립니다. (배포비와 별도)</p></div>' +
        '<table>' + P.make.map(function (x) { return '<tr><td><b>' + x.name + '</b><small>' + x.desc + '</small></td><td class="v">' + x.price + '</td></tr>'; }).join('') + '</table>' +
        '<div class="rv"><b>수정 범위</b> · ' + P.revise + '</div></div>';
      var nt = '<div class="ex-pnote"><div class="promo"><b>PROMOTION</b><span>' + P.promo + '</span></div><ul class="nt">' + P.notes.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>';
      return page(5, 'PRICING & PRODUCTION', '배포 및 제작 단가', '단건 배포부터 맞춤형 콘텐츠 제작까지 필요한 만큼 고를 수 있습니다. (비용 부가세 별도)',
        '<div class="ex-price">' + pub + mk + '</div>' + nt, '', 290);
    },
    /* 6 진행 · 참고 · 문의 */
    function () {
      var st = '<div class="ex-steps">' + T.steps.map(function (x, i) { return '<div class="ex-step' + (i === 0 ? ' on' : '') + '"><div class="s">STEP ' + pad(i + 1) + '</div><h4>' + x[0] + '</h4><p>' + x[1] + '</p></div>'; }).join('') + '</div>';
      var box = function (t, arr) { return '<div class="ex-box"><h3>' + t + '</h3><dl>' + arr.map(function (x) { return '<dt>' + x[0] + '</dt><dd>' + x[1] + '</dd>'; }).join('') + '</dl></div>'; };
      var cta = '<div class="ex-cta"><div class="k">CONTACT</div><h3>돋보기 최적화 배포,<br>지금 문의하세요</h3>' +
        '<a class="btn" href="' + C.form + '" target="_blank" rel="noopener">상담 신청하기 →</a>' + contactList + '</div>';
      return page(6, 'WORKFLOW & POLICIES', '진행 프로세스 및 참고사항', '성공적인 돋보기 캠페인을 위해 꼭 확인해 주세요.',
        st + '<div class="ex-end">' + box('일정 및 부킹 규정', T.booking) + box('저작권 및 게재 유의사항', T.policy) + cta + '</div>', '', 300);
    }
  ];

  /* ---------- 모바일 (같은 T, P 데이터를 세로 카드로) ---------- */
  function mcard(k, h, d, inner) { return '<div class="em"><div class="k">' + k + '</div><h3>' + h + '</h3>' + (d ? '<p class="d">' + d + '</p>' : '') + inner + '</div>'; }
  var MPAGES = [null,
    function () {
      return '<div class="em-cv"><span class="tag">탐색탭 노출 · 초빠른 공감 바이럴</span><h2>확산을 이끄는<br><em>유머페이지</em></h2>' +
        '<p>인스타그램 돋보기(탐색탭) 노출에 최적화된 스낵 콘텐츠로 다양한 타깃에게 가장 빠르고 자연스러운 확산을 만들어냅니다.</p>' +
        '<div class="pics"><img src="' + img('cv1') + '" alt=""><img src="' + img('cv3') + '" alt=""></div>' +
        '<div class="chips">' + T.chips.map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div></div>';
    },
    function () {
      return mcard('WHY EXPLORE PAGE', '돋보기에 뜨는 유머페이지', '탐색 알고리즘 상위 노출로 팔로워 밖까지 2차 바이럴이 퍼집니다.',
        '<img class="em-img" src="' + img('post') + '" alt="">' +
        '<ul class="em-li">' + T.features.map(function (x) { return '<li><b>' + x.title + '</b><span>' + x.desc + '</span></li>'; }).join('') + '</ul>' +
        '<div class="em-box">※ ' + T.assign + '</div>');
    },
    function () {
      return mcard('EXPLORE TAB REFERENCE', '실제 돋보기 영역 노출 레퍼런스', '돋보기 최적화 계정으로 발행되어 탐색탭에 노출된 실제 게시물입니다.',
        '<div class="em-ims">' + REF1.map(function (k) { return '<img src="' + img(k) + '" alt="">'; }).join('') + '</div>');
    },
    function () {
      return mcard('CONTENT REFERENCE', '광고처럼 보이지 않는 콘텐츠 구성', '첫 장은 유머 · 공감 썸네일, 안쪽 장에서 브랜드와 제품을 정보처럼 녹여냅니다.',
        '<div class="em-ims">' + REF2.map(function (k) { return '<img src="' + img(k) + '" alt="">'; }).join('') + '</div>');
    },
    function () {
      var p = P.publish;
      return mcard('PRICING & PRODUCTION', '배포 및 제작 단가', '비용은 부가세 별도입니다.',
        '<div class="em-pc"><div class="en">1. 콘텐츠 배포(발행)</div><h4>' + p.name + '</h4><div class="pr">' + p.price + '<span>' + p.unit + '</span></div>' +
        '<dl><dt>최소 수량</dt><dd>' + p.min + '</dd><dt>추가 1건</dt><dd>' + p.add + '</dd><dt>게재 형식</dt><dd>카드뉴스 · 릴스</dd><dt>포함</dt><dd>' + INCL.join(' · ') + '</dd></dl></div>' +
        '<div class="em-box" style="background:#fff;border:1px solid #eee"><b>2. 돋보기 전용 소재 맞춤 제작 (별도)</b><table class="em-mk">' + P.make.map(function (x) { return '<tr><td>' + x.name + '</td><td class="v">' + x.price + '</td></tr>'; }).join('') + '</table><div style="margin-top:8px;color:#555">수정 범위 · ' + P.revise + '</div></div>' +
        '<div class="em-box p"><b>PROMOTION</b>' + P.promo + '</div>' +
        '<div class="em-box n"><b>유의사항</b><ul>' + P.notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul></div>');
    },
    function () {
      return mcard('WORKFLOW & POLICIES', '진행 프로세스 및 참고사항', '',
        '<ol class="em-steps">' + T.steps.map(function (x) { return '<li><b>' + x[0] + '</b><span>' + x[1] + '</span></li>'; }).join('') + '</ol>' +
        '<div class="em-box"><b>일정 및 부킹 규정</b><ul>' + T.booking.map(function (x) { return '<li><b style="display:inline">' + x[0] + '</b> ' + x[1] + '</li>'; }).join('') + '</ul></div>' +
        '<div class="em-box"><b>저작권 및 게재 유의사항</b><ul>' + T.policy.map(function (x) { return '<li><b style="display:inline">' + x[0] + '</b> ' + x[1] + '</li>'; }).join('') + '</ul></div>') +
        '<div class="em-cta" style="margin-top:14px"><h3>돋보기 최적화 배포, 지금 문의하세요</h3>' +
        '<a class="btn" href="' + C.form + '" target="_blank" rel="noopener">상담 신청하기 →</a>' + contactList + '</div>';
    }
  ];

  window.DECK_HTML = window.DECK_HTML || {};
  window.DECK_HTML['instagram-explore'] = function (i) { return PAGES[i] ? PAGES[i]() : ''; };
  window.DECK_MOBILE = window.DECK_MOBILE || {};
  window.DECK_MOBILE['instagram-explore'] = function (i) { return MPAGES[i] ? MPAGES[i]() : ''; };
})();
