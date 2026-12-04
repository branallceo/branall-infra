/* 스레드 바이럴 상품소개서 - HTML 슬라이드 (1920x1080 기준, 화면 크기에 맞게 자동 축소)
 * - 틀: 샤오홍슈 · 일본 상품소개서와 같은 구조
 * - 단가: assets/threads-data.js 의 PRICES.threads
 * - 문구/수치: 아래 T 객체만 고치면 PC·모바일 화면에 같이 반영된다.
 * - 원가 · 실행사 이름은 넣지 않는다. 레퍼런스 화면은 계정명 · 프로필을 회색으로 가렸다.
 */
(function () {
  var P = window.PRICES.threads;
  var VER = window.DOCS_VERSION ? '?v=' + window.DOCS_VERSION : '';
  var IMGV = '?v=20261204a'; /* 스레드 이미지 교체 시 이 값만 바꾸면 됨 */
  var img = function (k) { return 'img/th-' + k + '.webp' + IMGV; };
  var N = 10;

  var T = {
    title: '스레드 바이럴 상품소개서',
    contact: {
      form: 'https://www.branall.co.kr/contact.html',
      kakao: 'https://pf.kakao.com/_QLwxlX', kakaoName: '@브랜올',
      tel: '070-4108-2296', mail: 'contact@branall.co.kr'
    },
    stats: [
      { num: '798', unit: '만 명', label: '국내 스레드 월 사용자<br>(2026년 7월)', src: '와이즈앱·리테일, 2026.09.10 발표' },
      { num: '29.6', unit: '%', label: '1년 사이 사용자 증가율<br>사용자 100만 명 넘는 SNS 앱 중 1위', src: '와이즈앱·리테일, 2026년 7월 기준(전년 동월 대비)' },
      { num: '61.7', unit: '%', label: '사용자 중 20 · 30대 비중<br>(20대 37.2% + 30대 24.5%)', src: '와이즈앱·리테일, 2025년 4월 기준(경향신문 2025.06.03 보도)' }
    ],
    flow: ['피드에서 발견', '내 얘기 같아 멈춤', '댓글로 묻고 추천', '검색 · 구매'],
    fits: [
      { icon: 'new', title: '신제품을 알릴 때', desc: '출시는 했는데 아직 모르는 사람이 많다면. 일상 이야기 속에서 제품 이름을 처음 보게 만듭니다.', rec: '일반 배포 · 인플 계정 배포' },
      { icon: 'chat', title: '강점이 잘 안 전해질 때', desc: '좋은 점은 많은데 설명이 닿지 않는다면. 기능 나열 대신 "언제 필요한지" 상황으로 풉니다.', rec: '일반 배포 · 대화 댓글' },
      { icon: 'test', title: '작게 먼저 해보고 싶을 때', desc: '큰 예산 전에 반응부터 보고 싶다면. 10건으로 유형을 나눠 올리고 반응 좋은 소재를 찾습니다.', rec: '일반 배포 10건부터' }
    ],
    cats: ['뷰티', '패션 · 주얼리', '육아 · 건강', '식품', '음식점 · 프랜차이즈', '생활 · 가전', '교육'],
    gains: [
      ['검색 전 첫인상', '광고가 아닌 "써본 사람 이야기"로 브랜드 이름이 먼저 기억됩니다.'],
      ['댓글 속 실제 반응', '사람들이 묻고 답하는 댓글에서 제품 이야기가 이어집니다.'],
      ['다음 소재 힌트', '반응 좋은 글의 유형 · 문장을 광고와 상세페이지 소재로 씁니다.']
    ],
    types: [
      { k: 'b2', name: '사용 후기형', q: '자!!! 다이소 광템 내가 딱 정리해줄게!!! 후기가 많으면 다 이유가 있더라', when: '써본 느낌 · 전후 사진이 있을 때', v: '13만' },
      { k: 'b1', name: '후기 + 구매처형', q: 'TO. 다이소 직원분들, 이거는 테이프로 묶어서 세트로 팔아주세요!!', when: '어디서 사는지까지 알려야 할 때', v: '27만' },
      { k: 'b3', name: '추천 요청형', q: '3040 여자분들의 인생추천템 질문. 성분 보석함 좀 공유해주세요…', when: '댓글로 추천이 쌓이게 하고 싶을 때', v: '9.8만' },
      { k: 'b4', name: '정보 공유형', q: '뷰티 유튜버들이 일본 가면 무조건 쟁여오라고 외치던 생존템…', when: '비교 · 순위 · 꿀팁으로 풀 때', v: '6.5만' },
      { k: 'f1', name: '질문형', q: '다들 필라테스 할 때 운동복 어디꺼 입어??', when: '카테고리 고민을 먼저 꺼낼 때', v: '4.2만' },
      { k: 'j1', name: '공감 · 고민형', q: '아 답답하다 답답해!!!!! 웨딩밴드가 뭐라고 나를 이렇게 힘들게 하냐', when: '구매 전 고민에 공감을 끌 때', v: '1.5만' }
    ],
    incl: ['원고 기획 · 작성 (내부 작성)', '게시 전 원고 컨펌', '게시 + 작성자 댓글 1개', '게시 일정 분산 배포', '게시 URL 전달', '결과 리포트 (조회 · 댓글 · 공유)'],
    design: [
      ['소재를 여러 갈래로', '한 제품도 후기 · 정보 · 질문 · 고민으로 나눠 씁니다. 같은 말을 반복하지 않습니다.'],
      ['하루 2~3건씩 나눠서', '한 번에 몰아 올리지 않고 날짜를 나눠, 자연스럽게 계속 보이게 합니다.'],
      ['일반 + 인플 계정 섞기', '일반 계정으로 대화를 넓히고, 인플 계정으로 신뢰를 더합니다.']
    ],
    steps: [
      ['상담 · 견적', '제품 · 목표 · 일정 확인', '수량 · 구성 제안'],
      ['가이드 접수', '가이드 시트 작성', '강조 포인트 정리'],
      ['원고 컨펌', '유형별 원고 작성', '수정 반영 후 확정'],
      ['게시 · 공유', '일정대로 분산 게시', '진행 상황 공유'],
      ['결과 리포트', '게시 URL · 조회 · 댓글', '다음 소재 제안']
    ],
    timeline: [
      ['D-10', '가이드 시트 접수'],
      ['D-7', '원고 컨펌'],
      ['D-day', '첫 게시'],
      ['D+7~14', '배포 완료 · 리포트']
    ],
    prepare: ['브랜드 · 제품명, 참고 URL', '유형별 건수 (예: 질문 5 · 후기 5)', '강조할 키워드 · 소구점', '차별점 · 이벤트 · 할인 내용'],
    caseJ: {
      title: 'C사 (주얼리) · 21건 배포 결과',
      period: '2026년 11월 5일 ~ 12일 게시',
      basis: '결과 리포트(2026.11.18) 기준 · 브랜드명(C사)과 계정은 가렸습니다. 1건의 사례이며 결과는 캠페인마다 다릅니다.',
      kpis: [['21', '건', '게시'], ['4.9', '만', '누적 조회'], ['129', '개', '댓글'], ['22', '회', '공유']],
      views: [439, 482, 290, 1700, 2700, 633, 967, 41, 677, 15000, 166, 218, 690, 63, 131, 14000, 2900, 894, 40, 7200, 47],
      why: ['21건 중 상위 3건이 전체 조회의 73%를 만들었습니다.', '조회 1 · 2위 글은 커플 반지 취향 고민, 디자인 의견 묻기 글이었습니다.', '그래서 한 번에 1~2건보다, 소재를 나눠 여러 건 올리는 구성을 권합니다.']
    },
    refs: [
      ['b1', '뷰티', '후기 + 구매처형', '27만'], ['b2', '뷰티', '사용 후기형', '13만'], ['b3', '뷰티', '추천 요청형', '9.8만'],
      ['b4', '뷰티', '정보 공유형', '6.5만'], ['f1', '패션', '질문형', '4.2만'], ['b5', '뷰티', '후기 + 정보형', '2.5만'],
      ['f2', '패션', '질문 + 댓글형', '2.0만'], ['b6', '육아 · 건강', '고민 공유형', '1.9만'], ['j1', '주얼리', '공감 · 고민형', '1.5만'],
      ['f3', '패션', '일상 후기형', '1.3만'], ['j2', '주얼리', '의견 묻기형', '1.3만'], ['f4', '패션', '브랜드 소개형', '9.3천'],
      /* 최근 진행 (브랜올 · 2026.11~12) — 다섯 번째 값 true = 조회수 대신 '최근 진행' 표시 */
      ['c14', 'A사 · 뷰티', '사진 후기형', '', true], ['c6', 'A사 · 뷰티', '인플 정보형', '', true],
      ['s8', 'B사 · 헬스케어', '공감 · 고민형', '', true], ['s7', 'B사 · 헬스케어', '질문 · 고민형', '', true]
    ],
    refsPC: ['b1', 'c14', 'b2', 'c6', 'f1', 's8', 'j1', 's7'],
    faq: [
      ['10건이면 계정도 10개인가요?', '건수는 게시물 수 기준입니다. 계정 수와 계정별 게시 수는 캠페인에 맞춰 정하고 견적 때 알려드립니다.'],
      ['원고를 미리 볼 수 있나요?', '네. 게시 전에 원고를 보내드리고, 수정 요청을 반영해 확정된 내용만 올립니다.'],
      ['조회수가 보장되나요?', '보장하지 않습니다. 대신 소재를 여러 갈래로 나눠 반응 좋은 유형을 찾고 다음 회차에 반영합니다.'],
      ['게시한 글이 삭제되면요?', '게시 후 5일 안에 삭제되면 1회 무료로 다시 올려 드립니다. 5일이 지난 뒤 삭제된 글은 재게시 대상이 아닙니다.'],
      ['운영 대행 · Meta 광고와 뭐가 다른가요?', '브랜드 계정을 키우는 운영 대행이나 광고비로 노출하는 광고가 아닙니다. 사용자들의 대화 속에서 브랜드를 소개하는 바이럴입니다.'],
      ['세금계산서 발행되나요?', '네. 견적서 확정 → 계산서 발행 → 결제 순으로 진행합니다. 신규 거래처는 첫 캠페인에 한해 선결제입니다.']
    ]
  };

  var A = '#6c47ff';
  var CSS = '' +
  '.td{position:absolute;inset:0;background:#fff;color:#111;word-break:keep-all}' +
  '.td *{box-sizing:border-box}' +
  '.td-top{position:absolute;left:110px;right:110px;top:40px;height:34px;display:flex;align-items:center;gap:14px;font-size:17px;color:#777;z-index:3}' +
  '.td-top .lg{display:flex;align-items:center;gap:8px;background:#111;color:#fff;font-weight:800;font-size:15px;padding:5px 11px;border-radius:6px;letter-spacing:.02em}' +
  '.td-top .lg svg{width:16px;height:16px}' +
  '.td-top b{color:#111;font-weight:700;letter-spacing:.04em}' +
  '.td-top .pn{margin-left:auto;font-weight:600;color:#999}' +
  '.td.dark .td-top{color:rgba(255,255,255,.7)} .td.dark .td-top b{color:#fff} .td.dark .td-top .pn{color:rgba(255,255,255,.55)} .td.dark .td-top .lg{background:#fff;color:#111}' +
  '.td-foot{position:absolute;left:110px;right:110px;bottom:34px;display:flex;justify-content:space-between;font-size:15px;color:#999}' +
  '.td.dark .td-foot{color:rgba(255,255,255,.5)}' +
  '.td-hd{position:absolute;left:110px;right:110px;top:120px}' +
  '.td-hd .k{font-size:18px;font-weight:800;color:' + A + ';letter-spacing:.12em}' +
  '.td-hd h2{font-size:54px;font-weight:800;letter-spacing:-.03em;margin-top:12px;line-height:1.2}' +
  '.td-hd p{font-size:23px;color:#5a5a5a;margin-top:14px;line-height:1.5}' +
  '.td-body{position:absolute;left:110px;right:110px;top:330px;bottom:96px}' +
  '.td-src{font-size:15px;color:#999;line-height:1.5}' +
  /* 표지 */
  '.td-cv{background:radial-gradient(70% 90% at 92% 10%,rgba(108,71,255,.55) 0%,rgba(108,71,255,0) 60%),radial-gradient(50% 60% at 70% 100%,rgba(255,80,160,.25) 0%,rgba(255,80,160,0) 70%),#0b0b0d;color:#fff}' +
  '.td-cv .txt{position:absolute;left:110px;top:230px;width:900px}' +
  '.td-cv .tag{display:inline-block;font-size:21px;font-weight:700;padding:9px 18px;border:1.5px solid rgba(255,255,255,.45);border-radius:999px}' +
  '.td-cv h1{font-size:92px;font-weight:800;line-height:1.15;letter-spacing:-.04em;margin-top:34px}' +
  '.td-cv h1 em{font-style:normal;background:linear-gradient(90deg,#a48bff,#ff7ac2);-webkit-background-clip:text;background-clip:text;color:transparent}' +
  '.td-cv .sub{font-size:27px;line-height:1.55;margin-top:30px;color:rgba(255,255,255,.85)}' +
  '.td-cv .chips{display:flex;gap:12px;margin-top:44px;flex-wrap:wrap}' +
  '.td-cv .chips span{font-size:19px;font-weight:600;background:rgba(255,255,255,.1);padding:11px 18px;border-radius:10px}' +
  '.td-cv .pics{position:absolute;right:100px;top:140px;width:780px;height:820px}' +
  '.td-cv .pic{position:absolute;width:400px;border-radius:22px;overflow:hidden;box-shadow:0 30px 60px rgba(0,0,0,.5);background:#fff;padding:10px 6px 6px}' +
  '.td-cv .pic img{display:block;width:100%}' +
  '.td-cv .pic .v{position:absolute;right:14px;top:14px;background:#111;color:#fff;border-radius:999px;padding:6px 13px;font-size:16px;font-weight:700}' +
  '.td-cv .pic .v b{color:#c4b5ff}' +
  '.td-cv .note{position:absolute;left:110px;bottom:84px;font-size:16px;color:rgba(255,255,255,.5)}' +
  /* 통계 */
  '.td-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:32px}' +
  '.td-stat{border:1px solid #eee;border-radius:24px;padding:40px 40px 32px;background:#fff;box-shadow:0 10px 30px rgba(0,0,0,.04);display:flex;flex-direction:column;height:400px}' +
  '.td-stat .n{font-size:110px;font-weight:800;color:' + A + ';letter-spacing:-.04em;line-height:1}' +
  '.td-stat .n small{font-size:44px;margin-left:6px}' +
  '.td-stat .l{font-size:24px;font-weight:600;line-height:1.5;margin-top:26px;color:#222}' +
  '.td-stat .td-src{margin-top:auto;padding-top:18px;border-top:1px solid #f0f0f0}' +
  '.td-flow{display:flex;align-items:center;gap:14px;margin-top:50px;background:#f3f0ff;border-radius:18px;padding:26px 36px}' +
  '.td-flow .t{font-size:20px;font-weight:800;color:' + A + ';margin-right:16px;white-space:nowrap}' +
  '.td-flow span{font-size:22px;font-weight:600}' +
  '.td-flow i{font-style:normal;color:#b3a3ff;font-size:24px}' +
  /* 이런 때 */
  '.td-fits{display:grid;grid-template-columns:repeat(3,1fr);gap:28px}' +
  '.td-fit{border-radius:24px;background:#f6f6f8;padding:38px 40px 32px;height:340px;display:flex;flex-direction:column}' +
  '.td-fit .ic{width:62px;height:62px;border-radius:16px;background:#111;display:flex;align-items:center;justify-content:center}' +
  '.td-fit .ic svg{width:32px;height:32px}' +
  '.td-fit h3{font-size:30px;font-weight:800;margin-top:22px;letter-spacing:-.02em}' +
  '.td-fit p{font-size:20px;line-height:1.6;color:#555;margin-top:12px}' +
  '.td-fit .rec{margin-top:auto;font-size:18px;font-weight:700;color:' + A + '}' +
  '.td-cats{display:flex;align-items:center;gap:12px;margin-top:28px;flex-wrap:wrap}' +
  '.td-cats .t{font-size:20px;font-weight:800;margin-right:8px}' +
  '.td-cats span{font-size:19px;font-weight:600;border:1.5px solid #e3e3e8;border-radius:999px;padding:9px 18px;color:#333}' +
  '.td-cats span.t{border:0;padding:0;color:#111;font-weight:800;font-size:20px}' +
  '.td-gains{display:grid;grid-template-columns:auto 1fr 1fr 1fr;gap:20px;margin-top:28px;align-items:stretch}' +
  '.td-gains .t{background:#111;color:#fff;border-radius:18px;padding:0 30px;display:flex;align-items:center;font-size:22px;font-weight:800}' +
  '.td-gains div.g{border:1px solid #eee;border-radius:18px;padding:24px 28px;min-height:120px}' +
  '.td-gains .g b{display:block;font-size:22px;font-weight:800}' +
  '.td-gains .g span{display:block;font-size:18px;color:#666;line-height:1.5;margin-top:6px}' +
  /* 원고 유형 */
  '.td-types{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}' +
  '.td-ty{border:1px solid #eaeaea;border-radius:22px;padding:26px 28px;height:270px;display:flex;flex-direction:column;position:relative;background:#fff}' +
  '.td-ty .nm{font-size:26px;font-weight:800;letter-spacing:-.02em}' +
  '.td-ty .v{position:absolute;right:24px;top:24px;font-size:16px;font-weight:700;color:' + A + ';background:#f3f0ff;border-radius:999px;padding:5px 12px}' +
  '.td-ty .q{margin-top:14px;font-size:19px;line-height:1.55;color:#222;background:#f6f6f8;border-radius:14px;padding:14px 18px;position:relative}' +
  '.td-ty .q:before{content:"";position:absolute;left:18px;top:-8px;border:8px solid transparent;border-bottom-color:#f6f6f8;border-top:0}' +
  '.td-ty .w{margin-top:auto;font-size:18px;color:#666}' +
  '.td-ty .w b{color:#111;font-weight:700}' +
  '.td-tynote{margin-top:22px;font-size:19px;color:#555}' +
  '.td-tynote b{color:' + A + '}' +
  /* 단가 */
  '.td-price{display:grid;grid-template-columns:repeat(3,1fr);gap:26px}' +
  '.td-pc{border-radius:24px;border:1.5px solid #ececec;overflow:hidden;display:flex;flex-direction:column;background:#fff}' +
  '.td-pc.hl{border-color:' + A + ';box-shadow:0 14px 36px rgba(108,71,255,.14)}' +
  '.td-pc .h{position:relative;padding:26px 32px 22px;background:#fafafa;border-bottom:1px solid #eee}' +
  '.td-pc.hl .h{background:#f5f2ff}' +
  '.td-pc .h .en{font-size:15px;font-weight:800;letter-spacing:.1em;color:' + A + '}' +
  '.td-pc .h h3{font-size:34px;font-weight:800;margin-top:6px}' +
  '.td-pc .h .tg{font-size:19px;color:#555;margin-top:6px}' +
  '.td-pc .h .best{position:absolute;right:24px;top:24px;background:' + A + ';color:#fff;font-size:15px;font-weight:800;padding:6px 12px;border-radius:8px}' +
  '.td-pc .pr{padding:22px 32px 6px;display:flex;align-items:baseline;gap:12px}' +
  '.td-pc .pr b{font-size:56px;font-weight:800;letter-spacing:-.03em}' +
  '.td-pc .pr span{font-size:19px;color:#777}' +
  '.td-pc dl{padding:6px 32px 24px;display:grid;grid-template-columns:110px 1fr;row-gap:12px;font-size:19px}' +
  '.td-pc dt{color:#888}' +
  '.td-pc dd{font-weight:600;color:#222;line-height:1.45}' +
  '.td-incl{display:grid;grid-template-columns:1.25fr 1fr;gap:26px;margin-top:24px}' +
  '.td-incl .bx{border-radius:20px;padding:22px 30px;background:#f6f6f8}' +
  '.td-incl .bx b{font-size:19px;font-weight:800;display:block;margin-bottom:10px}' +
  '.td-incl .bx ul{list-style:none;display:grid;grid-template-columns:1fr 1fr;gap:6px 20px}' +
  '.td-incl .bx.n ul{grid-template-columns:1fr}' +
  '.td-incl li{font-size:18px;color:#444;line-height:1.5;padding-left:26px;position:relative}' +
  '.td-incl .bx.y li:before{content:"";position:absolute;left:0;top:6px;width:16px;height:9px;border-left:3px solid ' + A + ';border-bottom:3px solid ' + A + ';transform:rotate(-45deg)}' +
  '.td-incl .bx.n{background:#fff8f0}' +
  '.td-incl .bx.n b{color:#b45309}' +
  '.td-incl .bx.n li:before{content:"·";position:absolute;left:8px;top:-2px;font-weight:800;color:#b45309}' +
  /* 운영 방식 */
  '.td-run{display:grid;grid-template-columns:640px 1fr;gap:50px;align-items:start}' +
  '.td-mock{border:1px solid #e6e6e6;border-radius:24px;padding:26px 28px;background:#fff;box-shadow:0 14px 34px rgba(0,0,0,.06)}' +
  '.td-mock .row{display:grid;grid-template-columns:46px 1fr;gap:14px;position:relative}' +
  '.td-mock .row + .row{margin-top:18px;padding-top:18px;border-top:1px solid #f0f0f0}' +
  '.td-mock .av{width:46px;height:46px;border-radius:50%;background:#e4e4e4}' +
  '.td-mock .row.me .av{background:#d9d1ff}' +
  '.td-mock .nm{display:flex;align-items:center;gap:8px}' +
  '.td-mock .nm i{display:block;width:110px;height:14px;border-radius:7px;background:#e8e8e8}' +
  '.td-mock .nm em{font-style:normal;font-size:14px;font-weight:700;color:#0a84ff;background:#e8f2ff;border-radius:6px;padding:2px 7px}' +
  '.td-mock .tx{font-size:19px;line-height:1.55;color:#222;margin-top:8px}' +
  '.td-mock .ac{display:flex;gap:20px;margin-top:10px;font-size:15px;color:#999}' +
  '.td-mock .lab{position:absolute;right:-4px;top:0;font-size:15px;font-weight:800;color:#fff;background:#111;border-radius:8px;padding:5px 10px}' +
  '.td-mock .row.me .lab{background:' + A + '}' +
  '.td-mock .row.ot .lab{background:#ff5aa8}' +
  '.td-mock .cap{margin-top:16px;font-size:15px;color:#999}' +
  '.td-real{border:1px solid #e6e6e6;border-radius:24px;overflow:hidden;background:#fff;box-shadow:0 14px 34px rgba(0,0,0,.06)}' +
  '.td-real .w{position:relative}' +
  '.td-real img{display:block;width:100%}' +
  '.td-real .lab{position:absolute;font-size:15px;font-weight:800;color:#fff;background:#111;border-radius:8px;padding:5px 10px}' +
  '.td-real .lab.me{background:' + A + '} .td-real .lab.ot{background:#ff5aa8}' +
  '.td-real figcaption{font-size:15px;color:#999;padding:12px 22px;border-top:1px solid #f0f0f0}' +
  '.td-des{display:grid;gap:16px}' +
  '.td-de{border:1px solid #eee;border-radius:20px;padding:22px 28px;display:grid;grid-template-columns:54px 1fr;gap:16px;align-items:start}' +
  '.td-de .no{width:54px;height:54px;border-radius:14px;background:#111;color:#fff;font-size:22px;font-weight:800;display:flex;align-items:center;justify-content:center}' +
  '.td-de b{display:block;font-size:24px;font-weight:800}' +
  '.td-de span{display:block;font-size:18px;color:#555;line-height:1.5;margin-top:4px}' +
  '.td-rep{margin-top:20px;border-radius:18px;border:1px solid #e6e6e6;overflow:hidden}' +
  '.td-rep .lab{background:#111;color:#fff;font-size:18px;font-weight:800;padding:12px 22px;display:flex;justify-content:space-between}' +
  '.td-rep .lab small{font-size:14px;font-weight:500;color:#aaa}' +
  '.td-rep table{width:100%;border-collapse:collapse;font-size:16px}' +
  '.td-rep th{background:#f5f2ff;color:#4b32c3;font-weight:700;text-align:left;padding:10px 18px;border-bottom:1px solid #e3e3e3}' +
  '.td-rep td{padding:10px 18px;border-bottom:1px solid #f0f0f0;color:#444}' +
  '.td-rep .blur{filter:blur(3.5px);color:#555}' +
  '.td-rep tr.hi td{font-weight:800;color:#111}' +
  /* 진행 */
  '.td-steps{display:grid;grid-template-columns:repeat(5,1fr);gap:0}' +
  '.td-step{position:relative;background:#f6f6f8;padding:36px 30px 30px 54px;height:210px;clip-path:polygon(0 0,calc(100% - 30px) 0,100% 50%,calc(100% - 30px) 100%,0 100%,30px 50%)}' +
  '.td-step:first-child{padding-left:32px;clip-path:polygon(0 0,calc(100% - 30px) 0,100% 50%,calc(100% - 30px) 100%,0 100%)}' +
  '.td-step.on{background:#111;color:#fff}' +
  '.td-step .s{font-size:15px;font-weight:800;letter-spacing:.1em;color:' + A + '}' +
  '.td-step.on .s{color:#b3a3ff}' +
  '.td-step h4{font-size:27px;font-weight:800;margin-top:8px}' +
  '.td-step p{font-size:17px;line-height:1.5;margin-top:8px;color:#555}' +
  '.td-step.on p{color:#ddd}' +
  '.td-tl2{display:grid;grid-template-columns:1.3fr 1fr;gap:28px;margin-top:40px}' +
  '.td-tl{border:1px solid #eee;border-radius:24px;padding:30px 40px;display:flex;flex-direction:column;justify-content:center}' +
  '.td-tl .t{font-size:21px;font-weight:800}' +
  '.td-tl .bar{position:relative;margin-top:44px;height:6px;background:linear-gradient(90deg,#d9d1ff,' + A + ');border-radius:3px}' +
  '.td-tl .pts{display:grid;grid-template-columns:repeat(4,1fr);margin-top:-13px}' +
  '.td-tl .pt i{display:block;width:20px;height:20px;border-radius:50%;background:#fff;border:5px solid ' + A + '}' +
  '.td-tl .pt b{display:block;font-size:30px;font-weight:800;margin-top:16px;color:' + A + '}' +
  '.td-tl .pt span{display:block;font-size:19px;color:#444;margin-top:4px}' +
  '.td-prep{background:#111;color:#fff;border-radius:24px;padding:28px 36px}' +
  '.td-prep .t{font-size:21px;font-weight:800}' +
  '.td-prep ol{list-style:none;margin-top:14px;counter-reset:p}' +
  '.td-prep li{counter-increment:p;font-size:20px;font-weight:600;padding:9px 0 9px 46px;position:relative;border-bottom:1px solid rgba(255,255,255,.12)}' +
  '.td-prep li:before{content:counter(p);position:absolute;left:0;top:8px;width:30px;height:30px;border-radius:50%;background:' + A + ';font-size:16px;font-weight:800;display:flex;align-items:center;justify-content:center}' +
  '.td-prep p{font-size:16px;color:rgba(255,255,255,.65);margin-top:14px;line-height:1.5}' +
  /* 사례 */
  '.td-case{display:grid;grid-template-columns:1fr 470px;gap:56px;align-items:start}' +
  '.td-kpi{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}' +
  '.td-kpi div{border:1px solid #eee;border-radius:18px;padding:18px 22px}' +
  '.td-kpi b{display:block;font-size:46px;font-weight:800;color:' + A + ';letter-spacing:-.02em;line-height:1.1}' +
  '.td-kpi b small{font-size:22px;margin-left:3px}' +
  '.td-kpi span{display:block;font-size:17px;color:#666;margin-top:4px}' +
  '.td-chart{margin-top:24px;border:1px solid #eee;border-radius:20px;padding:22px 26px 16px}' +
  '.td-chart .t{font-size:19px;font-weight:800;display:flex;justify-content:space-between}' +
  '.td-chart .t small{font-size:15px;color:#999;font-weight:500}' +
  '.td-bars{display:flex;align-items:flex-end;gap:7px;height:230px;margin-top:16px;border-bottom:2px solid #111}' +
  '.td-bars div{flex:1;background:#dcd5ff;border-radius:5px 5px 0 0;position:relative;min-height:3px}' +
  '.td-bars div.top{background:' + A + '}' +
  '.td-bars div span{position:absolute;bottom:100%;left:50%;transform:translateX(-50%);font-size:14px;font-weight:800;color:' + A + ';white-space:nowrap;margin-bottom:4px}' +
  '.td-bars-x{display:flex;gap:7px;margin-top:6px}' +
  '.td-bars-x span{flex:1;text-align:center;font-size:12px;color:#aaa}' +
  '.td-why{margin-top:20px}' +
  '.td-why ol{list-style:none;counter-reset:w}' +
  '.td-why li{counter-increment:w;font-size:19px;line-height:1.5;color:#333;padding:5px 0 5px 38px;position:relative}' +
  '.td-why li:before{content:counter(w);position:absolute;left:0;top:6px;width:26px;height:26px;border-radius:7px;background:#f3f0ff;color:' + A + ';font-size:15px;font-weight:800;display:flex;align-items:center;justify-content:center}' +
  '.td-basis{font-size:15px;color:#999;margin-top:12px;line-height:1.5}' +
  '.td-shot{border-radius:20px;overflow:hidden;box-shadow:0 14px 34px rgba(0,0,0,.12);border:1px solid #eee;position:relative}' +
  '.td-shot img{display:block;width:100%}' +
  '.td-shot figcaption{position:absolute;left:12px;top:12px;background:' + A + ';color:#fff;font-size:15px;font-weight:800;padding:5px 12px;border-radius:8px}' +
  /* 레퍼런스 */
  '.td-refs{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}' +
  '.td-ref{border:1px solid #e8e8e8;border-radius:18px;overflow:hidden;background:#fff;height:318px;display:flex;flex-direction:column;box-shadow:0 6px 16px rgba(0,0,0,.05)}' +
  '.td-ref .im{flex:1;overflow:hidden;background:#fff;position:relative}' +
  '.td-ref .im img{display:block;width:100%}' +
  '.td-ref .cp{padding:11px 16px;border-top:1px solid #f0f0f0;display:flex;justify-content:space-between;align-items:center;font-size:17px}' +
  '.td-ref .cp b{font-weight:800;color:#111}' +
  '.td-ref .cp span{color:#888}' +
  '.td-ref .cp em{font-style:normal;font-weight:800;color:' + A + ';font-size:18px;white-space:nowrap}' +
  '.td-ref .cp em.nw{font-size:14px;color:#0a8f5a;background:#e6f6ee;border-radius:999px;padding:4px 10px}' +
  '.td-refnote{margin-top:18px;font-size:17px;color:#777}' +
  /* FAQ + CTA */
  '.td-end{display:grid;grid-template-columns:1.25fr 1fr;gap:40px;height:100%}' +
  '.td-faq dt{font-size:22px;font-weight:800;padding-top:14px}' +
  '.td-faq dt:before{content:"Q.";color:' + A + ';margin-right:10px}' +
  '.td-faq dd{font-size:19px;color:#555;line-height:1.55;padding:6px 0 14px 38px;border-bottom:1px solid #eee}' +
  '.td-cta{border-radius:28px;background:radial-gradient(80% 80% at 100% 0%,rgba(108,71,255,.6) 0%,rgba(108,71,255,0) 60%),#0b0b0d;color:#fff;padding:46px 46px;display:flex;flex-direction:column}' +
  '.td-cta .k{font-size:16px;font-weight:800;letter-spacing:.12em;color:#b3a3ff}' +
  '.td-cta h3{font-size:42px;font-weight:800;line-height:1.3;margin-top:14px;letter-spacing:-.03em}' +
  '.td-cta p{font-size:19px;color:rgba(255,255,255,.8);margin-top:14px;line-height:1.55}' +
  '.td-cta .btn{margin-top:30px;display:flex;align-items:center;justify-content:center;height:72px;border-radius:16px;background:' + A + ';color:#fff;font-size:24px;font-weight:800}' +
  '.td-cta .btn:hover{background:#7d5cff}' +
  '.td-cta ul{list-style:none;margin-top:auto}' +
  '.td-cta li{display:flex;justify-content:space-between;font-size:20px;padding:14px 0;border-top:1px solid rgba(255,255,255,.15)}' +
  '.td-cta li span{color:rgba(255,255,255,.6)}' +
  '.td-cta li a:hover{text-decoration:underline}' +
  /* ===== 모바일 ===== */
  '.tm{background:#fff;border-radius:16px;padding:22px 18px 20px;box-shadow:0 4px 14px rgba(20,26,60,.07);border:1px solid #eee;color:#111}' +
  '.tm *{box-sizing:border-box}' +
  '.tm .k{font-size:12px;font-weight:800;color:' + A + ';letter-spacing:.1em}' +
  '.tm h3{font-size:22px;font-weight:800;line-height:1.3;margin:6px 0 8px;letter-spacing:-.02em;word-break:keep-all}' +
  '.tm .d{font-size:14px;line-height:1.6;color:#555;word-break:keep-all}' +
  '.tm-cv{position:relative;border-radius:16px;overflow:hidden;color:#fff;padding:26px 20px 22px;background:radial-gradient(80% 70% at 100% 0%,rgba(108,71,255,.6) 0%,rgba(108,71,255,0) 60%),#0b0b0d}' +
  '.tm-cv .tag{display:inline-block;font-size:12px;font-weight:700;padding:5px 10px;border:1px solid rgba(255,255,255,.45);border-radius:999px}' +
  '.tm-cv h2{font-size:30px;font-weight:800;line-height:1.22;margin-top:18px;letter-spacing:-.03em;word-break:keep-all}' +
  '.tm-cv h2 em{font-style:normal;background:linear-gradient(90deg,#a48bff,#ff7ac2);-webkit-background-clip:text;background-clip:text;color:transparent}' +
  '.tm-cv p{font-size:14.5px;line-height:1.55;margin-top:12px;color:rgba(255,255,255,.85);word-break:keep-all}' +
  '.tm-cv .pics{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:18px}' +
  '.tm-cv .pics div{background:#fff;border-radius:10px;overflow:hidden;padding:4px 2px 2px;position:relative}' +
  '.tm-cv .pics img{width:100%;display:block}' +
  '.tm-cv .pics span{position:absolute;right:6px;top:6px;background:#111;color:#fff;font-size:11px;font-weight:700;border-radius:999px;padding:3px 8px}' +
  '.tm-cv .chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:14px}' +
  '.tm-cv .chips span{font-size:12px;font-weight:600;background:rgba(255,255,255,.12);padding:6px 9px;border-radius:7px}' +
  '.tm-stat{padding:14px 0;border-bottom:1px solid #f0f0f0}' +
  '.tm-stat:last-of-type{border-bottom:0}' +
  '.tm-stat .n{font-size:40px;font-weight:800;color:' + A + ';letter-spacing:-.03em;line-height:1.1}' +
  '.tm-stat .n small{font-size:18px;margin-left:3px}' +
  '.tm-stat .l{font-size:14.5px;font-weight:600;line-height:1.5;margin-top:6px}' +
  '.tm-stat .s{font-size:11.5px;color:#999;margin-top:4px;line-height:1.4}' +
  '.tm-flow{display:flex;flex-wrap:wrap;gap:4px 6px;align-items:center;background:#f3f0ff;border-radius:12px;padding:12px;margin-top:12px;font-size:13px;font-weight:600}' +
  '.tm-flow i{font-style:normal;color:#b3a3ff}' +
  '.tm-li{list-style:none;margin-top:12px}' +
  '.tm-li li{padding:12px 0;border-top:1px solid #f0f0f0}' +
  '.tm-li li b{display:block;font-size:15.5px;font-weight:800}' +
  '.tm-li li span{display:block;font-size:13.5px;color:#555;line-height:1.55;margin-top:3px;word-break:keep-all}' +
  '.tm-li li em{display:inline-block;font-style:normal;font-size:12px;font-weight:700;color:' + A + ';margin-top:6px}' +
  '.tm-li li q{display:block;font-size:13.5px;color:#222;background:#f6f6f8;border-radius:10px;padding:8px 10px;margin-top:6px;quotes:none;line-height:1.5}' +
  '.tm-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}' +
  '.tm-chips span{font-size:12.5px;font-weight:600;border:1px solid #e3e3e8;border-radius:999px;padding:5px 10px}' +
  '.tm-pc{border:1.5px solid #ececec;border-radius:14px;padding:16px;margin-top:12px}' +
  '.tm-pc.hl{border-color:' + A + '}' +
  '.tm-pc .en{font-size:11px;font-weight:800;color:' + A + ';letter-spacing:.08em}' +
  '.tm-pc h4{font-size:19px;font-weight:800;margin-top:2px}' +
  '.tm-pc .pr{font-size:28px;font-weight:800;margin-top:8px;letter-spacing:-.02em}' +
  '.tm-pc .pr span{font-size:13px;color:#777;font-weight:500;margin-left:6px}' +
  '.tm-pc dl{display:grid;grid-template-columns:76px 1fr;row-gap:6px;font-size:13.5px;margin-top:10px}' +
  '.tm-pc dt{color:#888} .tm-pc dd{font-weight:600;word-break:keep-all}' +
  '.tm-box{border-radius:12px;padding:12px 14px;margin-top:12px;background:#f6f6f8;font-size:13px;line-height:1.6;word-break:keep-all}' +
  '.tm-box b{display:block;margin-bottom:4px;font-size:13px}' +
  '.tm-box.n{background:#fff8f0;color:#4a3a28} .tm-box.n b{color:#b45309}' +
  '.tm-box ul{list-style:none} .tm-box li:before{content:"· "}' +
  '.tm-steps{list-style:none;margin-top:12px;counter-reset:s}' +
  '.tm-steps li{counter-increment:s;position:relative;padding:10px 0 10px 40px;border-top:1px solid #f0f0f0}' +
  '.tm-steps li:before{content:counter(s);position:absolute;left:0;top:11px;width:28px;height:28px;border-radius:50%;background:#111;color:#fff;font-size:13px;font-weight:800;display:flex;align-items:center;justify-content:center}' +
  '.tm-steps b{display:block;font-size:15px;font-weight:800} .tm-steps span{font-size:13px;color:#555}' +
  '.tm-tl{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:12px}' +
  '.tm-tl div{background:#f3f0ff;border-radius:10px;padding:10px 4px;text-align:center}' +
  '.tm-tl b{display:block;color:' + A + ';font-size:14px;font-weight:800} .tm-tl span{display:block;font-size:11px;color:#444;margin-top:3px;line-height:1.35;word-break:keep-all}' +
  '.tm-kpi{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:12px}' +
  '.tm-kpi div{border:1px solid #eee;border-radius:12px;padding:10px 12px}' +
  '.tm-kpi b{display:block;font-size:26px;font-weight:800;color:' + A + '} .tm-kpi b small{font-size:13px;margin-left:2px} .tm-kpi span{font-size:12px;color:#666}' +
  '.tm-bars{display:flex;align-items:flex-end;gap:3px;height:90px;margin-top:14px;border-bottom:2px solid #111}' +
  '.tm-bars div{flex:1;background:#dcd5ff;border-radius:3px 3px 0 0;min-height:2px}' +
  '.tm-bars div.top{background:' + A + '}' +
  '.tm-refs{display:grid;grid-template-columns:1fr;gap:10px;margin-top:12px}' +
  '.tm-refs div{border:1px solid #eee;border-radius:10px;overflow:hidden;position:relative}' +
  '.tm-refs img{width:100%;display:block;max-height:220px;object-fit:cover;object-position:top}' +
  '.tm-refs span{display:block;font-size:11.5px;padding:5px 8px;border-top:1px solid #f0f0f0;color:#555}' +
  '.tm-refs span b{color:' + A + '}' +
  '.tm-basis{font-size:11.5px;color:#999;margin-top:10px;line-height:1.45}' +
  '.tm-cta{border-radius:16px;padding:22px 18px;color:#fff;background:radial-gradient(80% 70% at 100% 0%,rgba(108,71,255,.6) 0%,rgba(108,71,255,0) 60%),#0b0b0d}' +
  '.tm-cta h3{font-size:22px;font-weight:800;line-height:1.3}' +
  '.tm-cta p{font-size:13.5px;color:rgba(255,255,255,.8);margin-top:8px;line-height:1.55}' +
  '.tm-cta .btn{display:flex;align-items:center;justify-content:center;height:48px;border-radius:12px;background:' + A + ';color:#fff;font-size:16px;font-weight:800;margin-top:16px}' +
  '.tm-cta ul{list-style:none;margin-top:14px}' +
  '.tm-cta li{display:flex;justify-content:space-between;font-size:14px;padding:10px 0;border-top:1px solid rgba(255,255,255,.15)}' +
  '.tm-cta li span{color:rgba(255,255,255,.6)}' +
  '.tm a{color:inherit;text-decoration:none} .tm-cta a{color:#fff;text-decoration:none}';
  (function () { var s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); })();

  var LOGO = '<span style="font-size:18px;line-height:1;font-weight:800">@</span>';
  var ICONS = {
    'new': '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.4 5.2L20 9l-4 4 1 5.6-5-2.8-5 2.8 1-5.6-4-4 5.6-.8z"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/></svg>',
    test: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/><path d="M7.5 15h9"/></svg>'
  };
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  function top(n) {
    return '<div class="td-top"><span class="lg">' + LOGO + 'Threads</span><a class="go home" data-go="1" href="#1"><b>BRANALL</b></a><span>· ' + T.title + '</span><span class="pn">' + pad(n) + ' / ' + pad(N) + '</span></div>';
  }
  function foot() { return '<div class="td-foot"><span>www.branall.co.kr</span><span>© BRANALL Co., Ltd. · 비용은 부가세 별도</span></div>'; }
  function head(k, h, p) { return '<div class="td-hd"><div class="k">' + k + '</div><h2>' + h + '</h2>' + (p ? '<p>' + p + '</p>' : '') + '</div>'; }
  function page(n, k, h, p, body, cls, bodyTop) { return '<div class="td ' + (cls || '') + '">' + top(n) + head(k, h, p) + '<div class="td-body"' + (bodyTop ? ' style="top:' + bodyTop + 'px"' : '') + '>' + body + '</div>' + foot() + '</div>'; }
  var PRODUCTS = [P.post, P.infl, P.cmt];
  var br = function (s) { return String(s).replace(/\n/g, '<br>'); };
  var sp = function (s) { return String(s).replace(/\n/g, ' '); };
  var C = T.contact;
  var maxV = Math.max.apply(null, T.caseJ.views);
  var sorted = T.caseJ.views.slice().sort(function (a, b) { return b - a; });
  var top3 = sorted[2];
  var kfmt = function (v) { return v >= 10000 ? (Math.round(v / 1000) / 10) + '만' : (v >= 1000 ? (Math.round(v / 100) / 10) + '천' : String(v)); };
  var mockRows = [ /* 실제 진행 글 (A사, 2026.11) */
    ['', '본문 · 후기형', '친구집 가서 크림 빌려달라 했더니 A사 주는 거임… 자기는 A사 얼굴에 바르고 잔대. 하루 따라 바르고 잤는데 오.. 니가 이래서 애기피부구만…', ''],
    ['ot', '다른 계정 댓글', '나도 얼굴에 발라ㅋㅋ A사이 수분 증발 감소 성능이 상대적으로 우수하대', ''],
    ['me', '작성자 답글', '근데 진짜 순하더라? 나도 이제 바르고 자보려고 하나 샀닼ㅋㅋ', '']
  ];

  /* ---------- PC 페이지 ---------- */
  var PAGES = [null,
    /* 1 표지 */
    function () {
      return '<div class="td td-cv dark">' + top(1) +
        '<div class="txt"><span class="tag">스레드 바이럴 · 게시글 배포 · 대화 댓글</span>' +
        '<h1>사람들의 대화 속에<br>우리 브랜드가<br><em>먼저 나오게</em> 합니다</h1>' +
        '<p class="sub">광고처럼 보이지 않는 일상 이야기로,<br>스레드 피드와 댓글에서 브랜드를 처음 만나게 합니다.</p>' +
        '<div class="chips"><span>원고 기획부터 게시까지</span><span>게시 전 원고 컨펌</span><span>일반 · 인플 계정 배포</span><span>게시 URL · 결과 리포트</span></div></div>' +
        '<div class="pics">' +
          '<div class="pic" style="left:-30px;top:200px"><img src="' + img('ref-b2') + '" alt=""><div class="v">조회 <b>13만</b></div></div>' +
          '<div class="pic" style="left:230px;top:0;z-index:2;width:430px"><img src="' + img('ref-b1') + '" alt=""><div class="v">조회 <b>27만</b></div></div>' +
          '<div class="pic" style="left:400px;top:410px;z-index:3"><img src="' + img('ref-j1') + '" alt=""><div class="v">조회 <b>1.5만</b></div></div>' +
        '</div>' +
        '<div class="note">레퍼런스 게시물 화면 · 계정명과 프로필은 가렸습니다.</div>' +
        foot() + '</div>';
    },
    /* 2 왜 스레드 */
    function () {
      var s = T.stats.map(function (x) { return '<div class="td-stat"><div class="n">' + x.num + '<small>' + x.unit + '</small></div><div class="l">' + x.label + '</div><div class="td-src">출처: ' + x.src + '</div></div>'; }).join('');
      var f = '<div class="td-flow"><span class="t">스레드에서 브랜드를 만나는 흐름</span>' + T.flow.map(function (x) { return '<span>' + x + '</span>'; }).join('<i>→</i>') + '</div>';
      return page(2, 'WHY THREADS', '왜 스레드인가', '지금 국내에서 가장 빠르게 크는 SNS. 짧은 글과 댓글로 "써본 사람 이야기"가 빠르게 퍼집니다.', '<div class="td-stats">' + s + '</div>' + f);
    },
    /* 3 이럴 때 */
    function () {
      var f = T.fits.map(function (x) { return '<div class="td-fit"><div class="ic">' + ICONS[x.icon] + '</div><h3>' + x.title + '</h3><p>' + x.desc + '</p><div class="rec">추천 · ' + x.rec + '</div></div>'; }).join('');
      var c = '<div class="td-cats"><span class="t">진행 업종</span>' + T.cats.map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div>';
      var g = '<div class="td-gains"><div class="t">브랜드가 얻는 것</div>' + T.gains.map(function (x) { return '<div class="g"><b>' + x[0] + '</b><span>' + x[1] + '</span></div>'; }).join('') + '</div>';
      return page(3, 'WHEN TO START', '이럴 때 시작해 보세요', '스레드는 "광고"보다 "이야기"가 먹히는 곳입니다. 제품이 쓰이는 상황이 있다면 시작할 수 있습니다.', '<div class="td-fits">' + f + '</div>' + c + g);
    },
    /* 4 원고 유형 */
    function () {
      var t = T.types.map(function (x) { return '<div class="td-ty"><div class="v">조회 ' + x.v + '</div><div class="nm">' + x.name + '</div><div class="q">' + x.q + '</div><div class="w"><b>이럴 때</b> · ' + x.when + '</div></div>'; }).join('');
      return page(4, 'COPY TYPES', '같은 제품도, 글의 출발점은 다르게', '첫 문장은 제품이 아니라 읽는 사람의 상황에서 시작합니다. 예시 문장은 실제 게시물의 첫 줄입니다.', '<div class="td-types">' + t + '</div><div class="td-tynote">한 캠페인에 <b>유형을 섞어</b> 올리고, 반응 좋은 유형에 다음 회차 비중을 더 둡니다.</div>');
    },
    /* 5 상품 · 단가 */
    function () {
      var c = PRODUCTS.map(function (x, i) {
        return '<div class="td-pc' + (i === 0 ? ' hl' : '') + '"><div class="h">' + (i === 0 ? '<span class="best">가장 많이 시작</span>' : '') + '<div class="en">' + x.en.toUpperCase() + '</div><h3>' + x.name + '</h3><div class="tg">' + x.target + '</div></div>' +
          '<div class="pr"><b>' + x.price + '</b><span>' + (x.tag || (x.min + ' 기준 · ' + x.unit)) + '</span></div>' +
          '<dl><dt>최소 수량</dt><dd>' + x.min + '</dd><dt>추가 1건</dt><dd>' + x.add + '</dd><dt>진행 방식</dt><dd>' + br(x.way) + '</dd></dl></div>';
      }).join('');
      var incl = '<div class="td-incl"><div class="bx y"><b>배포 상품에 포함</b><ul>' + T.incl.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul></div>' +
        '<div class="bx n"><b>유의사항</b><ul>' + P.notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul></div></div>';
      return page(5, 'PRODUCTS & PRICING', '상품 구성 및 단가', '새 글로 알리거나, 이미 있는 대화에 들어가거나. 섞어서 진행할 수 있습니다. (비용 부가세 별도)', '<div class="td-price">' + c + '</div>' + incl, '', 300);
    },
    /* 6 운영 방식 */
    function () {
      var mock = '<figure class="td-real"><div class="w"><img src="' + img('ref-c1-full') + '" alt="">' +
        [['1.6%', '36%', '본문 · 후기형', ''], ['42%', '36%', '다른 계정 댓글', 'ot'], ['64%', '36%', '다른 계정 댓글', 'ot'], ['83.6%', '62%', '작성자 답글', 'me']].map(function (l) { return '<span class="lab ' + l[3] + '" style="top:' + l[0] + ';left:' + l[1] + '">' + l[2] + '</span>'; }).join('') +
        '</div><figcaption>실제 진행 화면 · A사 (2026년 11월) · 브랜드명 · 계정명 · 프로필은 가렸습니다.</figcaption></figure>';
      var des = '<div class="td-des">' + T.design.map(function (x, i) { return '<div class="td-de"><div class="no">' + (i + 1) + '</div><div><b>' + x[0] + '</b><span>' + x[1] + '</span></div></div>'; }).join('') + '</div>';
      var rep = '<div class="td-rep"><div class="lab">결과 리포트<small>시트 화면 예시</small></div><table><thead><tr><th>게시글</th><th>게시일</th><th>조회</th><th>댓글</th><th>공유</th><th>게시 URL</th></tr></thead><tbody>' +
        '<tr><td>소재 10 · 고민형</td><td>11/09</td><td>1.5만</td><td>22</td><td>3</td><td class="blur">threads.com/@xxxx/post/a1b2</td></tr>' +
        '<tr><td>소재 16 · 의견 묻기</td><td>11/11</td><td>1.4만</td><td>35</td><td>15</td><td class="blur">threads.com/@xxxx/post/c3d4</td></tr>' +
        '<tr class="hi"><td>합계 21건</td><td></td><td>4.9만</td><td>129</td><td>22</td><td></td></tr></tbody></table></div>';
      return page(6, 'HOW WE RUN', '글 한 건도, 대화가 붙게 설계합니다', '본문 + 작성자 댓글 + 다른 계정 댓글을 한 세트로 묶어, 읽는 사람이 자연스럽게 대화에 들어오게 합니다.', '<div class="td-run">' + mock + '<div>' + des + rep + '</div></div>', '', 300);
    },
    /* 7 진행 · 일정 */
    function () {
      var st = '<div class="td-steps">' + T.steps.map(function (x, i) { return '<div class="td-step' + (i === 0 ? ' on' : '') + '"><div class="s">STEP ' + pad(i + 1) + '</div><h4>' + x[0] + '</h4><p>' + x[1] + '<br>' + x[2] + '</p></div>'; }).join('') + '</div>';
      var tl = '<div class="td-tl"><div class="t">첫 게시까지 보통 열흘이면 충분합니다</div><div class="bar"></div><div class="pts">' + T.timeline.map(function (x) { return '<div class="pt"><i></i><b>' + x[0] + '</b><span>' + x[1] + '</span></div>'; }).join('') + '</div></div>';
      var pr = '<div class="td-prep"><div class="t">가이드 시트에 적어 주실 것</div><ol>' + T.prepare.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol><p>원하는 원고 예시나 방향이 있으면 함께 적어 주세요. 소구점이 다양할수록 원고가 좋아집니다.</p></div>';
      return page(7, 'PROCESS', '진행 순서와 일정', '제품 링크 하나로 시작해, 원고를 먼저 확인하고 게시합니다.', st + '<div class="td-tl2">' + tl + pr + '</div>', '', 300);
    },
    /* 8 사례 */
    function () {
      var c = T.caseJ;
      var kp = '<div class="td-kpi">' + c.kpis.map(function (x) { return '<div><b>' + x[0] + '<small>' + x[1] + '</small></b><span>' + x[2] + '</span></div>'; }).join('') + '</div>';
      var bars = '<div class="td-chart"><div class="t">게시글별 조회수 (21건)<small>' + c.period + '</small></div><div class="td-bars">' + c.views.map(function (v) { var on = v >= top3; return '<div class="' + (on ? 'top' : '') + '" style="height:' + Math.max(1.5, v / maxV * 100) + '%">' + (on ? '<span>' + kfmt(v) + '</span>' : '') + '</div>'; }).join('') + '</div>' +
        '<div class="td-bars-x">' + c.views.map(function (v, i) { return '<span>' + (i + 1) + '</span>'; }).join('') + '</div></div>';
      var why = '<div class="td-why"><ol>' + c.why.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol><div class="td-basis">' + c.basis + '</div></div>';
      var shot = '<figure class="td-shot"><img src="' + img('ref-j1-full') + '" alt=""><figcaption>반응 상위 글 · 조회 1.5만 · 댓글 22</figcaption></figure>';
      return page(8, 'CASE · JEWELRY', c.title, '', '<div class="td-case"><div>' + kp + bars + why + '</div>' + shot + '</div>', '', 230);
    },
    /* 9 레퍼런스 */
    function () {
      var g = '<div class="td-refs">' + T.refsPC.map(function (k) { return T.refs.filter(function (r) { return r[0] === k; })[0]; }).map(function (r) { return '<div class="td-ref"><div class="im"><img src="' + img('ref-' + r[0]) + '" alt=""></div><div class="cp"><span><b>' + r[2] + '</b> · ' + r[1] + '</span>' + (r[4] ? '<em class="nw">최근 진행</em>' : '<em>' + r[3] + '</em>') + '</div></div>'; }).join('') + '</div>';
      return page(9, 'REFERENCE', '유형별 레퍼런스', '업종 · 유형별 실제 스레드 게시물입니다. 숫자는 조회수, <b style="color:#0a8f5a">최근 진행</b>은 브랜올이 11~12월 진행한 게시물입니다. 브랜드명(A사 · B사), 계정명, 프로필은 가렸습니다.', g + '<div class="td-refnote">실제 게시 링크와 리포트는 상담 때 직접 보여드립니다.</div>', '', 300);
    },
    /* 10 FAQ + 상담 */
    function () {
      var q = '<dl class="td-faq">' + T.faq.map(function (x) { return '<dt>' + x[0] + '</dt><dd>' + x[1] + '</dd>'; }).join('') + '</dl>';
      var cta = '<div class="td-cta"><div class="k">CONTACT</div><h3>제품 링크 하나면<br>시작할 수 있습니다</h3><p>제품과 원하는 일정만 알려주시면<br>맞는 원고 유형과 수량, 견적을 하루 안에 드립니다.</p>' +
        '<a class="btn" href="' + C.form + '" target="_blank" rel="noopener">상담 신청하기 →</a>' +
        '<ul><li><span>카카오톡</span><a href="' + C.kakao + '" target="_blank" rel="noopener">' + C.kakaoName + '</a></li><li><span>전화</span><a href="tel:' + C.tel + '">' + C.tel + '</a></li><li><span>메일</span><a href="mailto:' + C.mail + '">' + C.mail + '</a></li></ul></div>';
      return page(10, 'FAQ & CONTACT', '자주 묻는 질문', '', '<div class="td-end"><div>' + q + '</div>' + cta + '</div>', '', 240);
    }
  ];

  /* ---------- 모바일 (같은 T, P 데이터를 세로 카드로) ---------- */
  function mcard(k, h, d, inner) { return '<div class="tm"><div class="k">' + k + '</div><h3>' + h + '</h3>' + (d ? '<p class="d">' + d + '</p>' : '') + inner + '</div>'; }
  var MPAGES = [null,
    function () {
      return '<div class="tm-cv"><span class="tag">스레드 바이럴 · 게시글 배포 · 대화 댓글</span><h2>사람들의 대화 속에<br>우리 브랜드가<br><em>먼저 나오게</em> 합니다</h2>' +
        '<p>광고처럼 보이지 않는 일상 이야기로, 스레드 피드와 댓글에서 브랜드를 처음 만나게 합니다.</p>' +
        '<div class="pics"><div><img src="' + img('ref-b1') + '" alt=""><span>조회 27만</span></div><div><img src="' + img('ref-b2') + '" alt=""><span>조회 13만</span></div></div>' +
        '<div class="chips"><span>원고 기획부터 게시까지</span><span>게시 전 원고 컨펌</span><span>일반 · 인플 계정 배포</span><span>결과 리포트</span></div></div>';
    },
    function () {
      return mcard('WHY THREADS', '왜 스레드인가', '지금 국내에서 가장 빠르게 크는 SNS입니다.',
        T.stats.map(function (x) { return '<div class="tm-stat"><div class="n">' + x.num + '<small>' + x.unit + '</small></div><div class="l">' + x.label.replace(/<br>/g, ' ') + '</div><div class="s">출처: ' + x.src + '</div></div>'; }).join('') +
        '<div class="tm-flow">' + T.flow.map(function (x) { return '<span>' + x + '</span>'; }).join('<i>→</i>') + '</div>');
    },
    function () {
      return mcard('WHEN TO START', '이럴 때 시작해 보세요', '', '<ul class="tm-li">' + T.fits.map(function (x) { return '<li><b>' + x.title + '</b><span>' + x.desc + '</span><em>추천 · ' + x.rec + '</em></li>'; }).join('') + '</ul>' +
        '<div class="tm-chips">' + T.cats.map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div>' +
        '<div class="tm-box"><b>브랜드가 얻는 것</b><ul>' + T.gains.map(function (x) { return '<li><b style="display:inline">' + x[0] + '</b> ' + x[1] + '</li>'; }).join('') + '</ul></div>');
    },
    function () {
      return mcard('COPY TYPES', '같은 제품도, 글의 출발점은 다르게', '예시 문장은 실제 게시물의 첫 줄입니다.', '<ul class="tm-li">' + T.types.map(function (x) { return '<li><b>' + x.name + ' <em style="margin:0 0 0 6px">조회 ' + x.v + '</em></b><q>' + x.q + '</q><span>이럴 때 · ' + x.when + '</span></li>'; }).join('') + '</ul>');
    },
    function () {
      return mcard('PRODUCTS & PRICING', '상품 구성 및 단가', '비용은 부가세 별도입니다.', PRODUCTS.map(function (x, i) {
        return '<div class="tm-pc' + (i === 0 ? ' hl' : '') + '"><div class="en">' + x.en.toUpperCase() + '</div><h4>' + x.name + '</h4><div class="pr">' + x.price + '<span>' + (x.tag || (x.min + ' 기준 · ' + x.unit)) + '</span></div>' +
          '<dl><dt>대상</dt><dd>' + x.target + '</dd><dt>최소 수량</dt><dd>' + x.min + '</dd><dt>추가 1건</dt><dd>' + x.add + '</dd><dt>진행 방식</dt><dd>' + sp(x.way) + '</dd></dl></div>';
      }).join('') + '<div class="tm-box"><b>배포 상품에 포함</b>' + T.incl.join(' · ') + '</div>' +
        '<div class="tm-box n"><b>유의사항</b><ul>' + P.notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul></div>');
    },
    function () {
      return mcard('HOW WE RUN', '글 한 건도, 대화가 붙게 설계합니다', '본문 + 작성자 댓글 + 다른 계정 댓글을 한 세트로 묶습니다.', '<ul class="tm-li">' + mockRows.map(function (r) { return '<li><b>' + r[1] + '</b><q>' + r[2].replace(/<br>/g, ' ') + '</q></li>'; }).join('') + '</ul>' +
        '<ul class="tm-li">' + T.design.map(function (x, i) { return '<li><b>' + (i + 1) + '. ' + x[0] + '</b><span>' + x[1] + '</span></li>'; }).join('') + '</ul>');
    },
    function () {
      return mcard('PROCESS', '진행 순서와 일정', '', '<ol class="tm-steps">' + T.steps.map(function (x) { return '<li><b>' + x[0] + '</b><span>' + x[1] + ' · ' + x[2] + '</span></li>'; }).join('') + '</ol>' +
        '<div class="tm-tl">' + T.timeline.map(function (x) { return '<div><b>' + x[0] + '</b><span>' + x[1] + '</span></div>'; }).join('') + '</div>' +
        '<div class="tm-box"><b>가이드 시트에 적어 주실 것</b>' + T.prepare.join(' · ') + '</div>');
    },
    function () {
      var c = T.caseJ;
      return mcard('CASE · JEWELRY', c.title, c.period, '<div class="tm-kpi">' + c.kpis.map(function (x) { return '<div><b>' + x[0] + '<small>' + x[1] + '</small></b><span>' + x[2] + '</span></div>'; }).join('') + '</div>' +
        '<div class="tm-bars">' + c.views.map(function (v) { return '<div class="' + (v >= top3 ? 'top' : '') + '" style="height:' + Math.max(2, v / maxV * 100) + '%"></div>'; }).join('') + '</div>' +
        '<ul class="tm-li">' + c.why.map(function (x, i) { return '<li><span>' + (i + 1) + '. ' + x + '</span></li>'; }).join('') + '</ul><div class="tm-basis">' + c.basis + '</div>');
    },
    function () {
      return mcard('REFERENCE', '유형별 레퍼런스', '실제 스레드 게시물 · 계정명과 프로필은 가렸습니다.', '<div class="tm-refs">' + T.refs.filter(function (r) { return T.refsPC.indexOf(r[0]) > -1; }).map(function (r) { return '<div><img src="' + img('ref-' + r[0]) + '" alt=""><span>' + r[2] + ' · ' + (r[4] ? '<b style="color:#0a8f5a">' + r[1] + ' · 최근 진행</b>' : '<b>조회 ' + r[3] + '</b>') + '</span></div>'; }).join('') + '</div>');
    },
    function () {
      return mcard('FAQ', '자주 묻는 질문', '', '<ul class="tm-li">' + T.faq.map(function (x) { return '<li><b>Q. ' + x[0] + '</b><span>' + x[1] + '</span></li>'; }).join('') + '</ul>') +
        '<div class="tm-cta" style="margin-top:14px"><h3>제품 링크 하나면 시작할 수 있습니다</h3><p>제품과 원하는 일정만 알려주시면 원고 유형 · 수량 · 견적을 하루 안에 드립니다.</p>' +
        '<a class="btn" href="' + C.form + '" target="_blank" rel="noopener">상담 신청하기 →</a>' +
        '<ul><li><span>카카오톡</span><a href="' + C.kakao + '" target="_blank" rel="noopener">' + C.kakaoName + '</a></li><li><span>전화</span><a href="tel:' + C.tel + '">' + C.tel + '</a></li><li><span>메일</span><a href="mailto:' + C.mail + '">' + C.mail + '</a></li></ul></div>';
    }
  ];

  window.DECK_HTML = window.DECK_HTML || {};
  window.DECK_HTML.threads = function (i) { return PAGES[i] ? PAGES[i]() : ''; };
  window.DECK_MOBILE = window.DECK_MOBILE || {};
  window.DECK_MOBILE.threads = function (i) { return MPAGES[i] ? MPAGES[i]() : ''; };
})();
