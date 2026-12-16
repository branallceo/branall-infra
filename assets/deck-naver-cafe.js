/* 네이버 카페 커뮤니티 여론관리 상품소개서 - HTML 슬라이드 (1920x1080 기준, 화면 크기에 맞게 자동 축소)
 * - 틀: 스레드 상품소개서(deck-threads.js)와 같은 구조
 * - 단가: assets/naver-cafe-data.js 의 PRICES.cafe (공개본은 '개별 문의')
 * - 문구/수치: 아래 T 객체만 고치면 PC · 모바일 화면에 같이 반영된다.
 * - 원가 · 실행사 이름은 넣지 않는다. 실제 진행 글 캡처는 브랜드명 · 카페명 · 닉네임 · 프로필을 회색으로 가렸다.
 */
(function () {
  var P = window.PRICES.cafe;
  var IMGV = '?v=20261216a'; /* 카페 이미지 교체 시 이 값만 바꾸면 됨 */
  var img = function (k) { return 'img/cf-' + k + '.jpg' + IMGV; };
  var N = 10;

  var T = {
    title: '네이버 카페 여론관리 상품소개서',
    contact: {
      form: 'https://www.branall.co.kr/contact.html',
      kakao: 'https://pf.kakao.com/_QLwxlX', kakaoName: '@브랜올',
      tel: '070-4108-2296', mail: 'contact@branall.co.kr'
    },
    stats: [
      { num: '10억', unit: '명+', label: '네이버 카페 누적 가입자<br>누적 개설 카페 1,200만 개', src: '네이버 발표, 2023년 12월 (연합뉴스 2023.12.10)' },
      { num: '4.6', unit: '개', label: '사용자 1명이 가입한 카페 수(평균)<br>10개 넘게 가입한 사용자 200만 명', src: '네이버 발표, 2022년 기준 (전자신문 2023.01.24)' },
      { num: '952', unit: '만 명', label: '네이버 카페 앱 월 사용자<br>국내 SNS 앱 중 3위', src: '와이즈앱·리테일, 2025년 2월 기준 (머니투데이 2025.04.02)' }
    ],
    flow: ['검색 · 카페에서 글 발견', '내 고민과 같은 글', '댓글로 묻고 답하기', '매장 방문 · 구매'],
    services: [
      { no: '01', name: '정보성 · 후기성 발행', en: 'POST', one: '카페에 브랜드 이야기를 새로 올립니다', how: '질문 · 후기 · 일상 · 발품 정보 글 + 작성자 댓글', unit: '건 단위', when: '신제품 · 행사 · 매장을 알릴 때' },
      { no: '02', name: '여론관리', en: 'OPINION CARE', one: '정해 둔 카페의 분위기를 한 달 동안 지킵니다', how: '지정 카페 2곳 · 키워드 3개, 브랜드 관련 글에 옹호 댓글', unit: '월 정액', when: '브랜드 언급이 많거나 부정 글이 걱정될 때' },
      { no: '03', name: '댓글 모니터링', en: 'MONITORING', one: '새로 올라온 질문 글에 먼저 답합니다', how: '매일 키워드 검색, 24시간 안의 새 글에 추천 · 정보 댓글', unit: '기간 · 키워드 협의', when: '"뭐 사요?" 질문이 자주 올라오는 카테고리' }
    ],
    combo: ['발행으로 이야기를 만들고', '모니터링으로 새 질문에 답하고', '여론관리로 분위기를 지킵니다'],
    types: [
      { name: '질문형', q: '이 쇼파 살까요? 말까요?', when: '고르는 고민을 꺼내 댓글로 추천이 붙게 할 때', avg: '366' },
      { name: '후기형', q: '주체못하고 또 왕창 사왔네요~ㅎ', when: '다녀온 · 써본 경험을 자연스럽게 전할 때', avg: '301' },
      { name: '일상형', q: '오늘은 남동공단 갔다오려구요~', when: '일상 이야기 속에 브랜드를 살짝 보여줄 때', avg: '203' },
      { name: '발품 · 정보형', q: '여러 곳을 비교해 본 정리 글', when: '선택 기준 · 가격 · 혜택을 정리해 알릴 때', avg: '' }
    ],
    postRun: ['게시글 1건 + 작성자 댓글로 대화 이어가기', '게시 전날 원고 컨펌, 확인된 원고만 게시', '카페 활동 이력이 있는 회원 계정으로 게시', '게재일로부터 30일 모니터링 · 삭제 시 1회 재발행'],
    opinion: {
      cafes: ['지정 카페 A', '지정 카페 B'],
      keys: ['브랜드명', '제품명', '카테고리 키워드'],
      points: ['정해 둔 카페에서 키워드가 들어간 글을 매일 확인합니다.', '한 달 정액으로, 댓글 수 제한 없이 브랜드에 대한 좋은 인식을 만듭니다.', '과장 · 비방 없이, 써본 사람의 근거 있는 답으로 신뢰를 쌓습니다.']
    },
    issue: [
      { k: '옹호할 수 있는 글', d: '오해 · 정보 부족에서 나온 부정 글', a: ['브랜드와 대응 방향 협의', '사실 기반 옹호 댓글 추가', '또는 무대응 (이슈 확산 방지)'] },
      { k: '옹호하기 어려운 글', d: '실제 불만 · 품질 이슈 글', a: ['브랜드와 대응 방향 협의', '자사 게시글이면 삭제 처리', '실회원 글이면 무대응'] }
    ],
    monitor: {
      steps: [['매일 검색', '지정 키워드로 카페 글 검색'], ['새 글 선별', '24시간 안에 올라온 질문 · 고민 글'], ['맥락 확인', '글쓴이 상황 · 다른 댓글 확인'], ['댓글 작성', '추천 · 경험담 · 정보로 답하기'], ['시트 공유', '글 URL · 댓글 내용 기록']],
      exQ: '30대 건성인데 겨울에 쓸 수분크림 추천 좀 해주세요ㅠ 당김이 너무 심해요',
      exA: '저도 건성이라 겨울마다 고생했는데 요즘 쓰는 OO 크림은 아침까지 촉촉하더라고요. 향이 거의 없어서 무난했어요!',
      why: [['이미 사려는 사람에게', '질문 글을 쓴 사람은 고르는 중입니다. 답을 찾는 순간에 닿습니다.'], ['새 글 없이 자연스럽게', '이미 있는 대화에 참여해, 카페 분위기를 해치지 않습니다.'], ['다음 소재가 쌓입니다', '어떤 질문이 자주 나오는지 시트에 남아 발행 원고의 소재가 됩니다.']]
    },
    incl: ['타겟 카페 제안', '원고 기획 · 작성', '게시 전날 원고 컨펌', '게시 + 작성자 댓글 운영', '30일 모니터링 · 삭제 시 1회 재발행', '실시간 진행 시트 (URL · 조회 · 댓글)'],
    steps: [
      ['타겟 카페 선정', '제품 · 타겟에 맞는', '카페 제안'],
      ['원고 기획', '질문 · 후기 등', '유형 · 방향 설정'],
      ['컨펌 · 게시', '게시 전날 컨펌', '확인 후 업로드'],
      ['여론 관리', '댓글 확인', '소통 유지'],
      ['이슈 대응 · A/S', '부정 이슈 협의 대응', '삭제 시 1회 재발행'],
      ['데일리 리포트', '구글 시트로', '진행 상황 공유']
    ],
    prepare: ['브랜드 · 상품 소개', '브랜드 · 상품 URL', '타겟층 (예: 이사 · 혼수 준비하는 3040)', '꼭 들어갈 키워드 (브랜드명 · 상품명)', '경쟁사 대비 특장점', '경쟁사 · 행사 · 특이사항'],
    caseD: {
      title: '장인가구 · 인천 지역 맘카페 25건',
      period: '2026년 11월 3일 ~ 20일 게시',
      basis: '진행 시트(2026.11) 기준 · 조회 · 댓글은 시트 기록 값이며 삭제된 2건은 조회에서 뺐습니다. 카페명 · 닉네임 · 프로필은 가렸습니다. 1건의 사례이며 결과는 캠페인마다 다릅니다.',
      kpis: [['25', '건', '게시'], ['11', '곳', '지역 맘카페'], ['7,511', '', '누적 조회'], ['105', '개', '댓글']],
      views: [888, 0, 232, 281, 744, 635, 226, 278, 389, 222, 280, 215, 534, 0, 212, 226, 274, 209, 207, 180, 215, 422, 217, 223, 202],
      types: [['질문형', 12, 366], ['후기형', 10, 301], ['일상형', 3, 203]],
      why: ['질문형 글이 평균 조회 366으로 가장 높았습니다. 조회 1 · 2위도 "어디서 살지" 묻는 질문 글이었습니다.', '댓글에서 다른 회원이 매장 위치를 묻고, 작성자 답글로 위치 · 행사를 안내했습니다.', '삭제 등으로 내려간 글 4건은 다른 카페에 다시 올렸습니다.']
    },
    faq: [
      ['어떤 카페에 올리나요?', '제품 · 타겟에 맞는 카페를 먼저 제안드립니다. 맘카페, 지역 카페, 패션 · 뷰티 · 쇼핑 등 관심사 카페 중에서 골라 확정 후 진행합니다.'],
      ['원고를 미리 볼 수 있나요?', '네. 게시 전날 원고를 보내드리고, 확인된 원고만 올립니다.'],
      ['글이 삭제되면요?', '게재일로부터 30일 동안 모니터링하고, 삭제된 글은 1회 다시 올려 드립니다. 반응이 적은 것은 재발행 · 환불 대상이 아닙니다.'],
      ['여론관리와 댓글 모니터링은 뭐가 다른가요?', '여론관리는 정해 둔 카페 2곳 · 키워드 3개를 한 달 동안 지키는 상품이고, 댓글 모니터링은 매일 새로 올라온 질문 글을 찾아 답하는 상품입니다.'],
      ['원하는 시간에 올릴 수 있나요?', '작업 시간은 오전 9시 ~ 오후 6시입니다. 원하는 시간이 있으면 2일 전까지 알려 주세요. 시간 외 진행은 추가 비용이 있습니다.'],
      ['결제와 세금계산서는요?', '선결제로 진행하며, 충전 후 차감 방식도 가능합니다. 세금계산서를 발행하며 카드 결제는 받지 않습니다.']
    ]
  };

  var A = '#00a862', A2 = '#ff7a2f', DK = '#0b1712', LT = '#e9f8f0';
  var CSS = '' +
  '.cd{position:absolute;inset:0;background:#fff;color:#111;word-break:keep-all}' +
  '.cd *{box-sizing:border-box}' +
  '.cd-top{position:absolute;left:110px;right:110px;top:40px;height:34px;display:flex;align-items:center;gap:14px;font-size:17px;color:#777;z-index:3}' +
  '.cd-top .lg{display:flex;align-items:center;gap:7px;background:' + A + ';color:#fff;font-weight:800;font-size:15px;padding:5px 11px;border-radius:6px;letter-spacing:.02em}' +
  '.cd-top .lg svg{width:16px;height:16px}' +
  '.cd-top b{color:#111;font-weight:700;letter-spacing:.04em}' +
  '.cd-top .pn{margin-left:auto;font-weight:600;color:#999}' +
  '.cd.dark .cd-top{color:rgba(255,255,255,.7)} .cd.dark .cd-top b{color:#fff} .cd.dark .cd-top .pn{color:rgba(255,255,255,.55)}' +
  '.cd-foot{position:absolute;left:110px;right:110px;bottom:34px;display:flex;justify-content:space-between;font-size:15px;color:#999}' +
  '.cd.dark .cd-foot{color:rgba(255,255,255,.5)}' +
  '.cd-hd{position:absolute;left:110px;right:110px;top:120px}' +
  '.cd-hd .k{font-size:18px;font-weight:800;color:' + A + ';letter-spacing:.12em}' +
  '.cd-hd h2{font-size:54px;font-weight:800;letter-spacing:-.03em;margin-top:12px;line-height:1.2}' +
  '.cd-hd p{font-size:23px;color:#5a5a5a;margin-top:14px;line-height:1.5}' +
  '.cd-body{position:absolute;left:110px;right:110px;top:330px;bottom:96px}' +
  '.cd-src{font-size:15px;color:#999;line-height:1.5}' +
  /* 표지 */
  '.cd-cv{background:radial-gradient(70% 90% at 92% 8%,rgba(0,200,110,.45) 0%,rgba(0,200,110,0) 60%),radial-gradient(50% 60% at 65% 100%,rgba(255,140,60,.18) 0%,rgba(255,140,60,0) 70%),' + DK + ';color:#fff}' +
  '.cd-cv .txt{position:absolute;left:110px;top:220px;width:920px}' +
  '.cd-cv .tag{display:inline-block;font-size:21px;font-weight:700;padding:9px 18px;border:1.5px solid rgba(255,255,255,.45);border-radius:999px}' +
  '.cd-cv h1{font-size:88px;font-weight:800;line-height:1.16;letter-spacing:-.04em;margin-top:34px}' +
  '.cd-cv h1 em{font-style:normal;background:linear-gradient(90deg,#4be39a,#c6f36b);-webkit-background-clip:text;background-clip:text;color:transparent}' +
  '.cd-cv .sub{font-size:27px;line-height:1.55;margin-top:30px;color:rgba(255,255,255,.85)}' +
  '.cd-cv .sv3{display:flex;gap:12px;margin-top:44px}' +
  '.cd-cv .sv3 span{font-size:20px;font-weight:700;background:rgba(255,255,255,.1);padding:12px 18px;border-radius:10px}' +
  '.cd-cv .sv3 span b{color:#4be39a;margin-right:8px}' +
  '.cd-cv .pics{position:absolute;right:110px;top:130px;width:760px;height:850px}' +
  '.cd-cv .pic{position:absolute;width:380px;border-radius:24px;overflow:hidden;box-shadow:0 30px 60px rgba(0,0,0,.5);background:#fff;border:8px solid #fff}' +
  '.cd-cv .pic img{display:block;width:100%}' +
  '.cd-cv .pic .v{position:absolute;left:12px;bottom:12px;background:' + A + ';color:#fff;border-radius:999px;padding:7px 14px;font-size:16px;font-weight:800}' +
  '.cd-cv .note{position:absolute;left:110px;bottom:84px;font-size:16px;color:rgba(255,255,255,.5)}' +
  /* 통계 */
  '.cd-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:32px}' +
  '.cd-stat{border:1px solid #eee;border-radius:24px;padding:40px 40px 32px;background:#fff;box-shadow:0 10px 30px rgba(0,0,0,.04);display:flex;flex-direction:column;height:400px}' +
  '.cd-stat .n{font-size:110px;font-weight:800;color:' + A + ';letter-spacing:-.04em;line-height:1}' +
  '.cd-stat .n small{font-size:44px;margin-left:6px}' +
  '.cd-stat .l{font-size:24px;font-weight:600;line-height:1.5;margin-top:26px;color:#222}' +
  '.cd-stat .cd-src{margin-top:auto;padding-top:18px;border-top:1px solid #f0f0f0}' +
  '.cd-flow{display:flex;align-items:center;gap:14px;margin-top:50px;background:' + LT + ';border-radius:18px;padding:26px 36px}' +
  '.cd-flow .t{font-size:20px;font-weight:800;color:' + A + ';margin-right:16px;white-space:nowrap}' +
  '.cd-flow span{font-size:22px;font-weight:600}' +
  '.cd-flow i{font-style:normal;color:#7fd6ad;font-size:24px}' +
  /* 서비스 3종 */
  '.cd-svcs{display:grid;grid-template-columns:repeat(3,1fr);gap:28px}' +
  '.cd-svc{border-radius:26px;border:1.5px solid #e8ece9;overflow:hidden;display:flex;flex-direction:column;height:470px;background:#fff}' +
  '.cd-svc .h{background:' + DK + ';color:#fff;padding:30px 34px 26px;position:relative}' +
  '.cd-svc .h .no{font-size:64px;font-weight:800;color:#4be39a;line-height:1;letter-spacing:-.03em}' +
  '.cd-svc .h .en{position:absolute;right:30px;top:34px;font-size:15px;font-weight:800;letter-spacing:.12em;color:rgba(255,255,255,.5)}' +
  '.cd-svc .h h3{font-size:36px;font-weight:800;margin-top:14px;letter-spacing:-.02em}' +
  '.cd-svc .h p{font-size:20px;color:rgba(255,255,255,.8);margin-top:8px}' +
  '.cd-svc dl{padding:24px 34px 0;display:grid;grid-template-columns:84px 1fr;row-gap:14px;font-size:20px}' +
  '.cd-svc dt{color:#888;font-weight:600}' +
  '.cd-svc dd{font-weight:600;color:#222;line-height:1.45}' +
  '.cd-svc .wh{margin:auto 34px 28px;background:' + LT + ';border-radius:14px;padding:14px 18px;font-size:19px;font-weight:700;color:#0a6b40}' +
  '.cd-combo{display:flex;align-items:center;gap:16px;margin-top:30px;background:#f6f7f6;border-radius:18px;padding:24px 34px;font-size:23px;font-weight:700}' +
  '.cd-combo .t{color:' + A + ';font-weight:800;margin-right:10px}' +
  '.cd-combo i{font-style:normal;color:#9bd9bb}' +
  /* 서비스 상세 공통 */
  '.cd-split{display:grid;grid-template-columns:330px 330px 1fr;gap:22px;align-items:start}' +
  '.cd-split > div:last-child{margin-left:28px}' +
  '.cd-phone{border-radius:28px;border:9px solid #16211c;overflow:hidden;background:#fff;box-shadow:0 20px 44px rgba(0,0,0,.16);position:relative;height:650px}' +
  '.cd-phone img{display:block;width:100%}' +
  '.cd-phone .lab{position:absolute;font-size:15px;font-weight:800;color:#fff;background:#111;border-radius:8px;padding:5px 10px;white-space:nowrap}' +
  '.cd-phone .lab.me{background:' + A2 + '} .cd-phone .lab.ot{background:' + A + '}' +
  '.cd-phone .cap{position:absolute;left:0;right:0;bottom:0;background:rgba(255,255,255,.96);border-top:1px solid #eee;font-size:14px;color:#888;padding:10px 16px}' +
  '.cd-types{display:grid;grid-template-columns:repeat(2,1fr);gap:18px}' +
  '.cd-ty{border:1px solid #e8e8e8;border-radius:20px;padding:22px 24px;height:212px;display:flex;flex-direction:column;position:relative;background:#fff}' +
  '.cd-ty .nm{font-size:26px;font-weight:800;letter-spacing:-.02em}' +
  '.cd-ty .v{position:absolute;right:22px;top:22px;font-size:15px;font-weight:700;color:#0a6b40;background:' + LT + ';border-radius:999px;padding:5px 12px}' +
  '.cd-ty .q{margin-top:12px;font-size:19px;line-height:1.5;color:#222;background:#f6f7f6;border-radius:12px;padding:12px 16px}' +
  '.cd-ty .q.g{color:#888;font-style:italic}' +
  '.cd-ty .w{margin-top:auto;font-size:17px;color:#666}' +
  '.cd-ty .w b{color:#111}' +
  '.cd-run{margin-top:22px;background:' + DK + ';color:#fff;border-radius:20px;padding:22px 30px}' +
  '.cd-run b{font-size:19px;font-weight:800;color:#4be39a}' +
  '.cd-run ul{list-style:none;display:grid;grid-template-columns:1fr;gap:8px;margin-top:10px}' +
  '.cd-run li{font-size:18px;line-height:1.45;padding-left:24px;position:relative;color:rgba(255,255,255,.9)}' +
  '.cd-run li:before{content:"";position:absolute;left:0;top:6px;width:14px;height:8px;border-left:3px solid #4be39a;border-bottom:3px solid #4be39a;transform:rotate(-45deg)}' +
  /* 여론관리 */
  '.cd-op{display:grid;grid-template-columns:640px 1fr;gap:50px;align-items:start}' +
  '.cd-scope{border-radius:26px;background:' + DK + ';color:#fff;padding:34px 38px;height:654px;display:flex;flex-direction:column}' +
  '.cd-scope .t{font-size:18px;font-weight:800;letter-spacing:.1em;color:#4be39a}' +
  '.cd-scope h3{font-size:40px;font-weight:800;margin-top:10px;letter-spacing:-.02em}' +
  '.cd-scope h3 em{font-style:normal;color:#4be39a}' +
  '.cd-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:24px}' +
  '.cd-grid .cafe{border:1.5px dashed rgba(255,255,255,.35);border-radius:16px;padding:16px 18px}' +
  '.cd-grid .cafe b{font-size:20px;font-weight:800}' +
  '.cd-grid .cafe div{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}' +
  '.cd-grid .cafe span{font-size:15px;font-weight:700;background:rgba(75,227,154,.16);color:#9ff0c6;border-radius:999px;padding:5px 11px}' +
  '.cd-scope ul{list-style:none;margin-top:auto}' +
  '.cd-scope li{font-size:19px;line-height:1.5;padding:12px 0 12px 30px;border-top:1px solid rgba(255,255,255,.14);position:relative;color:rgba(255,255,255,.88)}' +
  '.cd-scope li:before{content:"";position:absolute;left:4px;top:21px;width:10px;height:10px;border-radius:50%;background:#4be39a}' +
  '.cd-iss .t{font-size:24px;font-weight:800}' +
  '.cd-iss .t small{font-size:17px;color:#888;font-weight:500;margin-left:10px}' +
  '.cd-iss .start{margin-top:16px;display:inline-flex;align-items:center;gap:10px;background:#fff1ea;color:#c2410c;font-size:19px;font-weight:800;border-radius:12px;padding:12px 20px}' +
  '.cd-iss .cols{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:18px}' +
  '.cd-iss .col{border:1.5px solid #e6e9e7;border-radius:20px;padding:22px 24px}' +
  '.cd-iss .col.b{border-color:#ffd3bd;background:#fffaf7}' +
  '.cd-iss .col h4{font-size:24px;font-weight:800}' +
  '.cd-iss .col .d{font-size:17px;color:#777;margin-top:4px}' +
  '.cd-iss .col ol{list-style:none;margin-top:14px}' +
  '.cd-iss .col li{font-size:19px;font-weight:600;padding:12px 16px;border-radius:12px;background:#f4f6f5;margin-top:10px;position:relative}' +
  '.cd-iss .col li + li:before{content:"↓";position:absolute;left:50%;top:-19px;font-size:16px;color:#aaa;transform:translateX(-50%)}' +
  '.cd-iss .col li.or{background:#fff;border:1.5px dashed #d5dbd8;color:#666;font-weight:500}' +
  '.cd-iss .col li.or:before{content:"또는";font-size:13px;top:-18px}' +
  '.cd-iss .note{margin-top:18px;font-size:18px;color:#555;background:#f6f7f6;border-radius:14px;padding:16px 20px;line-height:1.5}' +
  /* 모니터링 */
  '.cd-msteps{display:grid;grid-template-columns:repeat(5,1fr);gap:0}' +
  '.cd-mstep{position:relative;background:#f4f6f5;padding:26px 26px 22px 46px;height:150px;clip-path:polygon(0 0,calc(100% - 26px) 0,100% 50%,calc(100% - 26px) 100%,0 100%,26px 50%)}' +
  '.cd-mstep:first-child{padding-left:28px;clip-path:polygon(0 0,calc(100% - 26px) 0,100% 50%,calc(100% - 26px) 100%,0 100%);background:' + DK + ';color:#fff}' +
  '.cd-mstep .s{font-size:14px;font-weight:800;letter-spacing:.1em;color:' + A + '}' +
  '.cd-mstep:first-child .s{color:#4be39a}' +
  '.cd-mstep h4{font-size:25px;font-weight:800;margin-top:6px}' +
  '.cd-mstep p{font-size:16px;line-height:1.45;margin-top:6px;color:#555}' +
  '.cd-mstep:first-child p{color:#cfd8d3}' +
  '.cd-msteps .cd-mstep{height:122px;padding-top:20px}' +
  '.cd-sheet{margin-top:22px;border:1px solid #dfe5e1;border-radius:18px;overflow:hidden;background:#fff;box-shadow:0 12px 30px rgba(0,0,0,.05)}' +
  '.cd-sheet .lab{background:' + DK + ';color:#fff;font-size:18px;font-weight:800;padding:10px 22px;display:flex;justify-content:space-between;align-items:center}' +
  '.cd-sheet .lab small{font-size:14px;font-weight:500;color:#9fb3a8}' +
  '.cd-sheet img{display:block;width:100%}' +
  '.cd-sheet figcaption{display:flex;justify-content:space-between;font-size:14px;color:#888;padding:8px 18px;border-top:1px solid #eee}' +
  '.cd-sheet figcaption i{display:inline-block;width:14px;height:10px;background:#f4cccc;border:1px solid #e3a5a5;margin-right:6px;vertical-align:0}' +
  '.cm-sheet{margin-top:12px;border:1px solid #e3e3e3;border-radius:10px;overflow-x:auto}' +
  '.cm-sheet img{display:block;width:820px;max-width:none}' +
  '.cd-mex{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:30px}' +
  '.cd-thread{border:1px solid #e6e6e6;border-radius:22px;padding:22px 26px;background:#fff;box-shadow:0 12px 30px rgba(0,0,0,.05);position:relative}' +
  '.cd-thread .ex{position:absolute;right:20px;top:18px;font-size:14px;font-weight:800;color:#999;border:1px solid #ddd;border-radius:999px;padding:3px 10px}' +
  '.cd-thread .row{display:grid;grid-template-columns:44px 1fr;gap:14px}' +
  '.cd-thread .row + .row{margin-top:16px;padding-top:16px;border-top:1px solid #f0f0f0;margin-left:40px}' +
  '.cd-thread .av{width:44px;height:44px;border-radius:50%;background:#e4e4e4}' +
  '.cd-thread .row.me .av{background:#c9f0dc}' +
  '.cd-thread .nm{display:flex;align-items:center;gap:8px}' +
  '.cd-thread .nm i{display:block;width:100px;height:13px;border-radius:7px;background:#e8e8e8}' +
  '.cd-thread .nm em{font-style:normal;font-size:13px;font-weight:800;color:#fff;background:#111;border-radius:6px;padding:3px 8px}' +
  '.cd-thread .row.me .nm em{background:' + A + '}' +
  '.cd-thread .tx{font-size:19px;line-height:1.55;color:#222;margin-top:6px}' +
  '.cd-thread .tm{font-size:14px;color:#aaa;margin-top:6px}' +
  '.cd-rep{border-radius:20px;border:1px solid #e6e6e6;overflow:hidden}' +
  '.cd-rep .lab{background:' + DK + ';color:#fff;font-size:18px;font-weight:800;padding:12px 22px;display:flex;justify-content:space-between}' +
  '.cd-rep .lab small{font-size:14px;font-weight:500;color:#9fb3a8}' +
  '.cd-rep table{width:100%;border-collapse:collapse;font-size:16px}' +
  '.cd-rep th{background:' + LT + ';color:#0a6b40;font-weight:700;text-align:left;padding:10px 16px;border-bottom:1px solid #dfe9e3}' +
  '.cd-rep td{padding:10px 16px;border-bottom:1px solid #f0f0f0;color:#444}' +
  '.cd-rep .blur{filter:blur(3.5px);color:#555}' +
  '.cd-rep .ok{color:' + A + ';font-weight:800}' +
  '.cd-mnote{margin-top:14px;font-size:16px;color:#888}' +
  '.cd-mwhy{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:26px}' +
  '.cd-mwhy div{border-radius:18px;background:' + LT + ';padding:20px 26px}' +
  '.cd-mwhy b{display:block;font-size:21px;font-weight:800;color:#0a6b40}' +
  '.cd-mwhy span{display:block;font-size:17px;color:#40534a;line-height:1.5;margin-top:6px}' +
  /* 단가 */
  '.cd-price{display:grid;grid-template-columns:repeat(3,1fr);gap:26px}' +
  '.cd-pc{border-radius:24px;border:1.5px solid #ececec;overflow:hidden;display:flex;flex-direction:column;background:#fff}' +
  '.cd-pc .h{position:relative;padding:24px 30px 20px;background:#fafafa;border-bottom:1px solid #eee}' +
  '.cd-pc.hl{border-color:' + A + ';box-shadow:0 14px 36px rgba(0,168,98,.14)} .cd-pc.hl .h{background:' + LT + '}' +
  '.cd-pc .h .en{font-size:15px;font-weight:800;letter-spacing:.1em;color:' + A + '}' +
  '.cd-pc .h h3{font-size:32px;font-weight:800;margin-top:6px}' +
  '.cd-pc .h .tg{font-size:18px;color:#555;margin-top:6px}' +
  '.cd-pc .h .no{position:absolute;right:26px;top:22px;font-size:40px;font-weight:800;color:#d9e6df}' +
  '.cd-pc .pr{padding:20px 30px 4px;display:flex;align-items:baseline;gap:12px}' +
  '.cd-pc .pr b{font-size:48px;font-weight:800;letter-spacing:-.03em}' +
  '.cd-pc .pr span{font-size:18px;color:#777}' +
  '.cd-pc dl{padding:8px 30px 22px;display:grid;grid-template-columns:96px 1fr;row-gap:10px;font-size:18px}' +
  '.cd-pc dt{color:#888} .cd-pc dd{font-weight:600;color:#222;line-height:1.45}' +
  '.cd-incl{display:grid;grid-template-columns:1fr 1.15fr;gap:26px;margin-top:22px}' +
  '.cd-incl .bx{border-radius:20px;padding:20px 28px;background:#f6f7f6}' +
  '.cd-incl .bx b{font-size:19px;font-weight:800;display:block;margin-bottom:8px}' +
  '.cd-incl .bx ul{list-style:none;display:grid;grid-template-columns:1fr 1fr;gap:5px 18px}' +
  '.cd-incl .bx.n ul{grid-template-columns:1fr}' +
  '.cd-incl li{font-size:17px;color:#444;line-height:1.45;padding-left:24px;position:relative}' +
  '.cd-incl .bx.y li:before{content:"";position:absolute;left:0;top:5px;width:14px;height:8px;border-left:3px solid ' + A + ';border-bottom:3px solid ' + A + ';transform:rotate(-45deg)}' +
  '.cd-incl .bx.n{background:#fff8f0} .cd-incl .bx.n b{color:#b45309}' +
  '.cd-incl .bx.n li:before{content:"·";position:absolute;left:8px;top:-2px;font-weight:800;color:#b45309}' +
  /* 진행 */
  '.cd-steps{display:grid;grid-template-columns:repeat(6,1fr);gap:0}' +
  '.cd-step{position:relative;background:#f4f6f5;padding:32px 24px 26px 48px;height:200px;clip-path:polygon(0 0,calc(100% - 28px) 0,100% 50%,calc(100% - 28px) 100%,0 100%,28px 50%)}' +
  '.cd-step:first-child{padding-left:30px;clip-path:polygon(0 0,calc(100% - 28px) 0,100% 50%,calc(100% - 28px) 100%,0 100%)}' +
  '.cd-step.on{background:' + DK + ';color:#fff}' +
  '.cd-step .s{font-size:14px;font-weight:800;letter-spacing:.1em;color:' + A + '}' +
  '.cd-step.on .s{color:#4be39a}' +
  '.cd-step h4{font-size:24px;font-weight:800;margin-top:8px;letter-spacing:-.02em}' +
  '.cd-step p{font-size:16px;line-height:1.5;margin-top:8px;color:#555}' +
  '.cd-step.on p{color:#cfd8d3}' +
  '.cd-pp{display:grid;grid-template-columns:1fr 1.2fr;gap:28px;margin-top:36px}' +
  '.cd-share{border:1px solid #eee;border-radius:24px;padding:28px 34px}' +
  '.cd-share .t{font-size:22px;font-weight:800}' +
  '.cd-share ul{list-style:none;margin-top:12px}' +
  '.cd-share li{font-size:19px;line-height:1.5;padding:10px 0 10px 30px;border-bottom:1px solid #f2f2f2;position:relative;color:#333}' +
  '.cd-share li:before{content:"";position:absolute;left:2px;top:19px;width:12px;height:12px;border-radius:4px;background:' + A + '}' +
  '.cd-prep{background:' + DK + ';color:#fff;border-radius:24px;padding:26px 34px}' +
  '.cd-prep .t{font-size:22px;font-weight:800}' +
  '.cd-prep .t small{font-size:16px;font-weight:500;color:#9fb3a8;margin-left:10px}' +
  '.cd-prep ol{list-style:none;margin-top:12px;counter-reset:p;display:grid;grid-template-columns:1fr 1fr;column-gap:26px}' +
  '.cd-prep li{counter-increment:p;font-size:19px;font-weight:600;padding:10px 0 10px 42px;position:relative;border-bottom:1px solid rgba(255,255,255,.12)}' +
  '.cd-prep li:before{content:counter(p);position:absolute;left:0;top:10px;width:28px;height:28px;border-radius:50%;background:' + A + ';font-size:15px;font-weight:800;display:flex;align-items:center;justify-content:center}' +
  '.cd-prep p{font-size:16px;color:rgba(255,255,255,.65);margin-top:12px;line-height:1.5}' +
  /* 사례 */
  '.cd-case{display:grid;grid-template-columns:1fr 430px;gap:56px;align-items:start}' +
  '.cd-kpi{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}' +
  '.cd-kpi div{border:1px solid #eee;border-radius:18px;padding:16px 22px}' +
  '.cd-kpi b{display:block;font-size:46px;font-weight:800;color:' + A + ';letter-spacing:-.02em;line-height:1.1}' +
  '.cd-kpi b small{font-size:22px;margin-left:3px}' +
  '.cd-kpi span{display:block;font-size:17px;color:#666;margin-top:4px}' +
  '.cd-chart{margin-top:20px;border:1px solid #eee;border-radius:20px;padding:20px 26px 14px}' +
  '.cd-chart .t{font-size:19px;font-weight:800;display:flex;justify-content:space-between}' +
  '.cd-chart .t small{font-size:15px;color:#999;font-weight:500}' +
  '.cd-bars{display:flex;align-items:flex-end;gap:7px;height:190px;margin-top:34px;border-bottom:2px solid #111}' +
  '.cd-bars div{flex:1;background:#c7ecd9;border-radius:5px 5px 0 0;position:relative;min-height:3px}' +
  '.cd-bars div.top{background:' + A + '}' +
  '.cd-bars div.del{background:repeating-linear-gradient(45deg,#ffd9c4 0 4px,#fff 4px 8px);height:22px!important;border:1px dashed #f0a27a;border-bottom:0}' +
  '.cd-bars div span{position:absolute;bottom:100%;left:50%;transform:translateX(-50%);font-size:14px;font-weight:800;color:' + A + ';white-space:nowrap;margin-bottom:4px}' +
  '.cd-bars div.del span{color:#c2410c;font-size:12px}' +
  '.cd-bars-x{display:flex;gap:7px;margin-top:6px}' +
  '.cd-bars-x span{flex:1;text-align:center;font-size:12px;color:#aaa}' +
  '.cd-tyavg{display:flex;gap:12px;margin-top:14px}' +
  '.cd-tyavg div{flex:1;background:#f6f7f6;border-radius:12px;padding:10px 16px;font-size:17px;color:#555;display:flex;justify-content:space-between}' +
  '.cd-tyavg div b{color:#111}' +
  '.cd-tyavg div em{font-style:normal;font-weight:800;color:' + A + '}' +
  '.cd-why{margin-top:14px}' +
  '.cd-why ol{list-style:none;counter-reset:w}' +
  '.cd-why li{counter-increment:w;font-size:18px;line-height:1.5;color:#333;padding:4px 0 4px 38px;position:relative}' +
  '.cd-why li:before{content:counter(w);position:absolute;left:0;top:5px;width:26px;height:26px;border-radius:7px;background:' + LT + ';color:' + A + ';font-size:15px;font-weight:800;display:flex;align-items:center;justify-content:center}' +
  '.cd-basis{font-size:14px;color:#999;margin-top:8px;line-height:1.5}' +
  '.cd-shot{border-radius:26px;border:10px solid #16211c;overflow:hidden;box-shadow:0 14px 34px rgba(0,0,0,.14);position:relative;height:720px;background:#fff}' +
  '.cd-shot img{display:block;width:100%}' +
  '.cd-shot figcaption{position:absolute;left:12px;top:12px;background:' + A + ';color:#fff;font-size:15px;font-weight:800;padding:5px 12px;border-radius:8px}' +
  /* FAQ + CTA */
  '.cd-end{display:grid;grid-template-columns:1.25fr 1fr;gap:40px;height:100%}' +
  '.cd-faq dt{font-size:21px;font-weight:800;padding-top:12px}' +
  '.cd-faq dt:before{content:"Q.";color:' + A + ';margin-right:10px}' +
  '.cd-faq dd{font-size:18px;color:#555;line-height:1.5;padding:5px 0 12px 36px;border-bottom:1px solid #eee}' +
  '.cd-cta{border-radius:28px;background:radial-gradient(80% 80% at 100% 0%,rgba(0,200,110,.5) 0%,rgba(0,200,110,0) 60%),' + DK + ';color:#fff;padding:46px 46px;display:flex;flex-direction:column}' +
  '.cd-cta .k{font-size:16px;font-weight:800;letter-spacing:.12em;color:#4be39a}' +
  '.cd-cta h3{font-size:42px;font-weight:800;line-height:1.3;margin-top:14px;letter-spacing:-.03em}' +
  '.cd-cta p{font-size:19px;color:rgba(255,255,255,.8);margin-top:14px;line-height:1.55}' +
  '.cd-cta .btn{margin-top:30px;display:flex;align-items:center;justify-content:center;height:72px;border-radius:16px;background:' + A + ';color:#fff;font-size:24px;font-weight:800}' +
  '.cd-cta .btn:hover{background:#00bf70}' +
  '.cd-cta ul{list-style:none;margin-top:auto}' +
  '.cd-cta li{display:flex;justify-content:space-between;font-size:20px;padding:14px 0;border-top:1px solid rgba(255,255,255,.15)}' +
  '.cd-cta li span{color:rgba(255,255,255,.6)}' +
  '.cd-cta li a:hover{text-decoration:underline}' +
  /* ===== 모바일 ===== */
  '.cm{background:#fff;border-radius:16px;padding:22px 18px 20px;box-shadow:0 4px 14px rgba(20,40,30,.07);border:1px solid #eee;color:#111}' +
  '.cm *{box-sizing:border-box}' +
  '.cm .k{font-size:12px;font-weight:800;color:' + A + ';letter-spacing:.1em}' +
  '.cm h3{font-size:22px;font-weight:800;line-height:1.3;margin:6px 0 8px;letter-spacing:-.02em;word-break:keep-all}' +
  '.cm .d{font-size:14px;line-height:1.6;color:#555;word-break:keep-all}' +
  '.cm-cv{position:relative;border-radius:16px;overflow:hidden;color:#fff;padding:26px 20px 22px;background:radial-gradient(80% 70% at 100% 0%,rgba(0,200,110,.5) 0%,rgba(0,200,110,0) 60%),' + DK + '}' +
  '.cm-cv .tag{display:inline-block;font-size:12px;font-weight:700;padding:5px 10px;border:1px solid rgba(255,255,255,.45);border-radius:999px}' +
  '.cm-cv h2{font-size:29px;font-weight:800;line-height:1.24;margin-top:18px;letter-spacing:-.03em;word-break:keep-all}' +
  '.cm-cv h2 em{font-style:normal;background:linear-gradient(90deg,#4be39a,#c6f36b);-webkit-background-clip:text;background-clip:text;color:transparent}' +
  '.cm-cv p{font-size:14.5px;line-height:1.55;margin-top:12px;color:rgba(255,255,255,.85);word-break:keep-all}' +
  '.cm-cv .pics{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:18px}' +
  '.cm-cv .pics div{background:#fff;border-radius:10px;overflow:hidden;height:220px}' +
  '.cm-cv .pics img{width:100%;display:block}' +
  '.cm-cv .sv3{display:grid;gap:6px;margin-top:14px}' +
  '.cm-cv .sv3 span{font-size:13px;font-weight:700;background:rgba(255,255,255,.1);padding:8px 10px;border-radius:8px}' +
  '.cm-cv .sv3 b{color:#4be39a;margin-right:6px}' +
  '.cm-stat{padding:14px 0;border-bottom:1px solid #f0f0f0}' +
  '.cm-stat:last-of-type{border-bottom:0}' +
  '.cm-stat .n{font-size:40px;font-weight:800;color:' + A + ';letter-spacing:-.03em;line-height:1.1}' +
  '.cm-stat .n small{font-size:18px;margin-left:3px}' +
  '.cm-stat .l{font-size:14.5px;font-weight:600;line-height:1.5;margin-top:6px}' +
  '.cm-stat .s{font-size:11.5px;color:#999;margin-top:4px;line-height:1.4}' +
  '.cm-flow{display:flex;flex-wrap:wrap;gap:4px 6px;align-items:center;background:' + LT + ';border-radius:12px;padding:12px;margin-top:12px;font-size:13px;font-weight:600}' +
  '.cm-flow i{font-style:normal;color:#7fd6ad}' +
  '.cm-li{list-style:none;margin-top:12px}' +
  '.cm-li li{padding:12px 0;border-top:1px solid #f0f0f0}' +
  '.cm-li li b{display:block;font-size:15.5px;font-weight:800}' +
  '.cm-li li span{display:block;font-size:13.5px;color:#555;line-height:1.55;margin-top:3px;word-break:keep-all}' +
  '.cm-li li em{display:inline-block;font-style:normal;font-size:12px;font-weight:700;color:' + A + ';margin-top:6px}' +
  '.cm-li li q{display:block;font-size:13.5px;color:#222;background:#f6f7f6;border-radius:10px;padding:8px 10px;margin-top:6px;quotes:none;line-height:1.5}' +
  '.cm-svc{border-radius:14px;overflow:hidden;border:1px solid #e8ece9;margin-top:12px}' +
  '.cm-svc .h{background:' + DK + ';color:#fff;padding:14px 16px}' +
  '.cm-svc .h b{color:#4be39a;font-size:20px;margin-right:8px}' +
  '.cm-svc .h strong{font-size:18px}' +
  '.cm-svc .h p{font-size:13px;color:rgba(255,255,255,.8);margin-top:4px}' +
  '.cm-svc dl{display:grid;grid-template-columns:60px 1fr;row-gap:6px;font-size:13.5px;padding:12px 16px}' +
  '.cm-svc dt{color:#888} .cm-svc dd{font-weight:600;word-break:keep-all}' +
  '.cm-img{border-radius:14px;overflow:hidden;border:6px solid #16211c;margin-top:12px;max-height:420px}' +
  '.cm-img img{width:100%;display:block}' +
  '.cm-box{border-radius:12px;padding:12px 14px;margin-top:12px;background:#f6f7f6;font-size:13px;line-height:1.6;word-break:keep-all}' +
  '.cm-box b{display:block;margin-bottom:4px;font-size:13px}' +
  '.cm-box.dk{background:' + DK + ';color:#fff} .cm-box.dk b{color:#4be39a}' +
  '.cm-box.n{background:#fff8f0;color:#4a3a28} .cm-box.n b{color:#b45309}' +
  '.cm-box ul{list-style:none} .cm-box li:before{content:"· "}' +
  '.cm-pc{border:1.5px solid #ececec;border-radius:14px;padding:16px;margin-top:12px}' +
  '.cm-pc.hl{border-color:' + A + '}' +
  '.cm-pc .en{font-size:11px;font-weight:800;color:' + A + ';letter-spacing:.08em}' +
  '.cm-pc h4{font-size:19px;font-weight:800;margin-top:2px}' +
  '.cm-pc .pr{font-size:26px;font-weight:800;margin-top:8px;letter-spacing:-.02em}' +
  '.cm-pc .pr span{font-size:13px;color:#777;font-weight:500;margin-left:6px}' +
  '.cm-pc dl{display:grid;grid-template-columns:70px 1fr;row-gap:6px;font-size:13.5px;margin-top:10px}' +
  '.cm-pc dt{color:#888} .cm-pc dd{font-weight:600;word-break:keep-all}' +
  '.cm-steps{list-style:none;margin-top:12px;counter-reset:s}' +
  '.cm-steps li{counter-increment:s;position:relative;padding:10px 0 10px 40px;border-top:1px solid #f0f0f0}' +
  '.cm-steps li:before{content:counter(s);position:absolute;left:0;top:11px;width:28px;height:28px;border-radius:50%;background:' + DK + ';color:#fff;font-size:13px;font-weight:800;display:flex;align-items:center;justify-content:center}' +
  '.cm-steps b{display:block;font-size:15px;font-weight:800} .cm-steps span{font-size:13px;color:#555}' +
  '.cm-kpi{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:12px}' +
  '.cm-kpi div{border:1px solid #eee;border-radius:12px;padding:10px 12px}' +
  '.cm-kpi b{display:block;font-size:26px;font-weight:800;color:' + A + '} .cm-kpi b small{font-size:13px;margin-left:2px} .cm-kpi span{font-size:12px;color:#666}' +
  '.cm-bars{display:flex;align-items:flex-end;gap:3px;height:90px;margin-top:14px;border-bottom:2px solid #111}' +
  '.cm-bars div{flex:1;background:#c7ecd9;border-radius:3px 3px 0 0;min-height:2px}' +
  '.cm-bars div.top{background:' + A + '} .cm-bars div.del{background:#ffd9c4;height:8px!important}' +
  '.cm-basis{font-size:11.5px;color:#999;margin-top:10px;line-height:1.45}' +
  '.cm-cta{border-radius:16px;padding:22px 18px;color:#fff;background:radial-gradient(80% 70% at 100% 0%,rgba(0,200,110,.5) 0%,rgba(0,200,110,0) 60%),' + DK + '}' +
  '.cm-cta h3{font-size:22px;font-weight:800;line-height:1.3}' +
  '.cm-cta p{font-size:13.5px;color:rgba(255,255,255,.8);margin-top:8px;line-height:1.55}' +
  '.cm-cta .btn{display:flex;align-items:center;justify-content:center;height:48px;border-radius:12px;background:' + A + ';color:#fff;font-size:16px;font-weight:800;margin-top:16px}' +
  '.cm-cta ul{list-style:none;margin-top:14px}' +
  '.cm-cta li{display:flex;justify-content:space-between;font-size:14px;padding:10px 0;border-top:1px solid rgba(255,255,255,.15)}' +
  '.cm-cta li span{color:rgba(255,255,255,.6)}' +
  '.cm a{color:inherit;text-decoration:none} .cm-cta a{color:#fff;text-decoration:none}';
  (function () { var s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); })();

  var LOGO = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M16 10h2a2.5 2.5 0 0 1 0 5h-2"/><path d="M8 3c0 1.5 1.5 1.5 1.5 3M12 3c0 1.5 1.5 1.5 1.5 3"/></svg>';
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  function top(n) {
    return '<div class="cd-top"><span class="lg">' + LOGO + 'Naver Cafe</span><a class="go home" data-go="1" href="#1"><b>BRANALL</b></a><span>· ' + T.title + '</span><span class="pn">' + pad(n) + ' / ' + pad(N) + '</span></div>';
  }
  function foot() { return '<div class="cd-foot"><span>www.branall.co.kr</span><span>© BRANALL Co., Ltd. · 비용은 부가세 별도</span></div>'; }
  function head(k, h, p) { return '<div class="cd-hd"><div class="k">' + k + '</div><h2>' + h + '</h2>' + (p ? '<p>' + p + '</p>' : '') + '</div>'; }
  function page(n, k, h, p, body, cls, bodyTop) { return '<div class="cd ' + (cls || '') + '">' + top(n) + head(k, h, p) + '<div class="cd-body"' + (bodyTop ? ' style="top:' + bodyTop + 'px"' : '') + '>' + body + '</div>' + foot() + '</div>'; }
  var PRODUCTS = [P.post, P.opinion, P.monitor];
  var br = function (s) { return String(s).replace(/\n/g, '<br>'); };
  var sp = function (s) { return String(s).replace(/\n/g, ' '); };
  var C = T.contact;
  var CS = T.caseD;
  var maxV = Math.max.apply(null, CS.views);
  var top3 = CS.views.slice().sort(function (a, b) { return b - a; })[2];
  var fmt = function (v) { return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ','); };
  var MO = T.monitor;

  /* ---------- PC 페이지 ---------- */
  var PAGES = [null,
    /* 1 표지 */
    function () {
      return '<div class="cd cd-cv dark">' + top(1) +
        '<div class="txt"><span class="tag">네이버 카페 · 커뮤니티 여론관리</span>' +
        '<h1>카페 속 대화에서<br>우리 브랜드가<br><em>추천되게</em> 합니다</h1>' +
        '<p class="sub">맘카페 · 지역 · 관심사 카페에서 글을 올리고,<br>댓글을 살피고, 브랜드 여론을 지킵니다.</p>' +
        '<div class="sv3">' + T.services.map(function (s) { return '<span><b>' + s.no + '</b>' + s.name + '</span>'; }).join('') + '</div></div>' +
        '<div class="pics">' +
          '<div class="pic" style="left:0;top:60px"><img src="' + img('qa-post') + '" alt=""><div class="v">질문형 · 댓글 10</div></div>' +
          '<div class="pic" style="left:370px;top:330px;z-index:2;height:500px"><img src="' + img('rv-cmt') + '" alt=""><div class="v">후기형 · 작성자 답글</div></div>' +
        '</div>' +
        '<div class="note">실제 진행 글 화면 (장인가구, 2026년 11월) · 닉네임 · 프로필은 가렸습니다.</div>' +
        foot() + '</div>';
    },
    /* 2 왜 네이버 카페 */
    function () {
      var s = T.stats.map(function (x) { return '<div class="cd-stat"><div class="n">' + x.num + '<small>' + x.unit + '</small></div><div class="l">' + x.label + '</div><div class="cd-src">출처: ' + x.src + '</div></div>'; }).join('');
      var f = '<div class="cd-flow"><span class="t">카페에서 브랜드를 만나는 흐름</span>' + T.flow.map(function (x) { return '<span>' + x + '</span>'; }).join('<i>→</i>') + '</div>';
      return page(2, 'WHY NAVER CAFE', '왜 네이버 카페인가', '같은 관심사 · 같은 동네 사람들이 모여 "어디서 사요?"를 묻는 곳. 카페 글은 네이버 검색에도 오래 남습니다.', '<div class="cd-stats">' + s + '</div>' + f);
    },
    /* 3 서비스 3종 */
    function () {
      var c = T.services.map(function (x) {
        return '<div class="cd-svc"><div class="h"><div class="no">' + x.no + '</div><div class="en">' + x.en + '</div><h3>' + x.name + '</h3><p>' + x.one + '</p></div>' +
          '<dl><dt>방식</dt><dd>' + x.how + '</dd><dt>단위</dt><dd>' + x.unit + '</dd></dl><div class="wh">이럴 때 · ' + x.when + '</div></div>';
      }).join('');
      var cb = '<div class="cd-combo"><span class="t">함께 쓰면</span>' + T.combo.map(function (x) { return '<span>' + x + '</span>'; }).join('<i>→</i>') + '</div>';
      return page(3, 'SERVICES', '서비스는 세 가지입니다', '새 글로 알리고, 새 질문에 답하고, 정해 둔 카페의 분위기를 지킵니다. 따로도, 묶어서도 진행할 수 있습니다.', '<div class="cd-svcs">' + c + '</div>' + cb, '', 310);
    },
    /* 4 서비스 01 발행 */
    function () {
      var ph = '<div class="cd-phone"><img src="' + img('qa-post') + '" alt="">' +
        '<span class="lab" style="top:12px;right:12px">본문 · 질문형</span>' +
        '<div class="cap">장인가구 실제 진행 글 (2026년 11월)<br>닉네임 · 프로필 가림</div></div>' +
        '<div class="cd-phone"><img src="' + img('qa-cmt') + '" alt="">' +
        '<span class="lab ot" style="top:66px;right:12px">다른 회원 댓글</span>' +
        '<span class="lab me" style="top:140px;right:12px">작성자 답글</span>' +
        '<span class="lab ot" style="top:212px;right:12px">"매장 어디예요?"</span>' +
        '<span class="lab me" style="top:306px;right:12px">위치 안내 답글</span>' +
        '<div class="cap">같은 글의 댓글 10개 중 일부</div></div>';
      var ty = '<div class="cd-types">' + T.types.map(function (x) { return '<div class="cd-ty">' + (x.avg ? '<div class="v">사례 평균 조회 ' + x.avg + '</div>' : '') + '<div class="nm">' + x.name + '</div><div class="q' + (x.avg ? '' : ' g') + '">' + x.q + '</div><div class="w"><b>이럴 때</b> · ' + x.when + '</div></div>'; }).join('') + '</div>';
      var run = '<div class="cd-run"><b>운영 방식</b><ul>' + T.postRun.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul></div>';
      return page(4, 'SERVICE 01 · POST', '정보성 · 후기성 발행', '첫 문장은 제품이 아니라 읽는 사람의 고민에서 시작합니다. 예시 제목은 실제 진행 글의 제목입니다.', '<div class="cd-split">' + ph + '<div>' + ty + run + '</div></div>', '', 290);
    },
    /* 5 서비스 02 여론관리 */
    function () {
      var O = T.opinion;
      var sc = '<div class="cd-scope"><div class="t">SCOPE</div><h3>카페 <em>2곳</em> × 키워드 <em>3개</em><br>한 달 정액</h3>' +
        '<div class="cd-grid">' + O.cafes.map(function (c) { return '<div class="cafe"><b>' + c + '</b><div>' + O.keys.map(function (k) { return '<span>' + k + '</span>'; }).join('') + '</div></div>'; }).join('') + '</div>' +
        '<ul>' + O.points.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul></div>';
      var is = '<div class="cd-iss"><div class="t">부정 이슈 대응<small>모니터링 중 부정 글을 두 갈래로 나눠 대응합니다</small></div>' +
        '<div class="start">⚠ 부정 댓글 · 게시글 발견</div>' +
        '<div class="cols">' + T.issue.map(function (x, i) { return '<div class="col' + (i ? ' b' : '') + '"><h4>' + x.k + '</h4><div class="d">' + x.d + '</div><ol>' + x.a.map(function (a, j) { return '<li' + (j === 2 ? ' class="or"' : '') + '>' + a + '</li>'; }).join('') + '</ol></div>'; }).join('') + '</div>' +
        '<div class="note">모든 대응은 <b>브랜드와 먼저 협의</b>한 뒤 진행합니다. 실회원이 쓴 글은 지우거나 반박하지 않습니다.</div></div>';
      return page(5, 'SERVICE 02 · OPINION CARE', '여론관리', '정해 둔 카페에서 브랜드 이야기가 나오면, 써본 사람의 목소리로 먼저 답합니다.', '<div class="cd-op">' + sc + is + '</div>', '', 300);
    },
    /* 6 서비스 03 댓글 모니터링 */
    function () {
      var st = '<div class="cd-msteps">' + MO.steps.map(function (x, i) { return '<div class="cd-mstep"><div class="s">STEP ' + pad(i + 1) + '</div><h4>' + x[0] + '</h4><p>' + x[1] + '</p></div>'; }).join('') + '</div>';
      var sh = '<figure class="cd-sheet"><div class="lab">모니터링 시트<small>매일 구글 시트로 공유</small></div><img src="' + img('monitor-sheet') + '" alt="">' +
        '<figcaption><span><i></i>분홍 줄 · 브랜드 이름이 직접 나온 글</span><span>화면 예시 · 키워드 · 문구는 예시이며 브랜드명 · URL · 닉네임은 가렸습니다.</span></figcaption></figure>';
      return page(6, 'SERVICE 03 · MONITORING', '댓글 모니터링', '매일 키워드로 검색해, 24시간 안에 올라온 질문 글에 자연스럽게 답합니다. 이미 사려는 사람에게 닿는 방법입니다.', st + sh, '', 290);
    },
    /* 7 상품 · 단가 */
    function () {
      var c = PRODUCTS.map(function (x, i) {
        return '<div class="cd-pc' + (i === 0 ? ' hl' : '') + '"><div class="h"><span class="no">0' + (i + 1) + '</span><div class="en">' + x.en.toUpperCase() + '</div><h3>' + x.name + '</h3><div class="tg">' + x.target + '</div></div>' +
          '<div class="pr"><b>' + x.price + '</b><span>' + x.tag + '</span></div>' +
          '<dl><dt>단위</dt><dd>' + x.unit + '</dd><dt>진행 방식</dt><dd>' + br(x.way) + '</dd></dl></div>';
      }).join('');
      var incl = '<div class="cd-incl"><div class="bx y"><b>발행 상품에 포함</b><ul>' + T.incl.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul></div>' +
        '<div class="bx n"><b>유의사항</b><ul>' + P.notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul></div></div>';
      return page(7, 'PRODUCTS & PRICING', '상품 구성 및 단가', '카페 · 수량 · 기간에 맞춰 견적을 드립니다. 세 상품은 묶어서 진행할 수 있습니다. (비용 부가세 별도)', '<div class="cd-price">' + c + '</div>' + incl, '', 290);
    },
    /* 8 진행 */
    function () {
      var st = '<div class="cd-steps">' + T.steps.map(function (x, i) { return '<div class="cd-step' + (i === 0 ? ' on' : '') + '"><div class="s">STEP ' + pad(i + 1) + '</div><h4>' + x[0] + '</h4><p>' + x[1] + '<br>' + x[2] + '</p></div>'; }).join('') + '</div>';
      var sh = '<div class="cd-share"><div class="t">진행 중에는 이렇게 공유합니다</div><ul><li>게시 후 30일 동안 글과 댓글을 모니터링합니다.</li><li>구글 시트로 URL · 조회 · 댓글 현황을 매일 공유합니다.</li><li>원하는 게시 시간은 2일 전까지 알려 주세요. (작업 시간 09~18시)</li></ul></div>';
      var pr = '<div class="cd-prep"><div class="t">작업 전 작성지에 적어 주실 것<small>양식은 따로 보내드립니다</small></div><ol>' + T.prepare.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol><p>소구점과 행사 내용이 구체적일수록 원고가 좋아집니다.</p></div>';
      return page(8, 'PROCESS', '진행 순서', '카페 선정부터 원고 확인, 게시 후 관리와 리포트까지 한 번에 맡깁니다.', st + '<div class="cd-pp">' + sh + pr + '</div>', '', 300);
    },
    /* 9 사례 */
    function () {
      var kp = '<div class="cd-kpi">' + CS.kpis.map(function (x) { return '<div><b>' + x[0] + (x[1] ? '<small>' + x[1] + '</small>' : '') + '</b><span>' + x[2] + '</span></div>'; }).join('') + '</div>';
      var bars = '<div class="cd-chart"><div class="t">게시글별 조회수 (25건)<small>' + CS.period + '</small></div><div class="cd-bars">' + CS.views.map(function (v) { if (!v) return '<div class="del"><span>삭제</span></div>'; var on = v >= top3; return '<div class="' + (on ? 'top' : '') + '" style="height:' + Math.max(1.5, v / maxV * 100) + '%">' + (on ? '<span>' + v + '</span>' : '') + '</div>'; }).join('') + '</div>' +
        '<div class="cd-bars-x">' + CS.views.map(function (v, i) { return '<span>' + (i + 1) + '</span>'; }).join('') + '</div>' +
        '<div class="cd-tyavg">' + CS.types.map(function (t) { return '<div><b>' + t[0] + ' ' + t[1] + '건</b><span>평균 조회 <em>' + t[2] + '</em></span></div>'; }).join('') + '</div></div>';
      var why = '<div class="cd-why"><ol>' + CS.why.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol><div class="cd-basis">' + CS.basis + '</div></div>';
      var shot = '<figure class="cd-shot"><img src="' + img('rv-cmt') + '" alt="" style="margin-top:44px"><figcaption>후기형 글의 댓글 · 작성자 답글로 대화 이어가기</figcaption></figure>';
      return page(9, 'CASE · 장인가구', CS.title, '', '<div class="cd-case"><div>' + kp + bars + why + '</div>' + shot + '</div>', '', 230);
    },
    /* 10 FAQ + 상담 */
    function () {
      var q = '<dl class="cd-faq">' + T.faq.map(function (x) { return '<dt>' + x[0] + '</dt><dd>' + x[1] + '</dd>'; }).join('') + '</dl>';
      var cta = '<div class="cd-cta"><div class="k">CONTACT</div><h3>제품과 타겟만 알려주시면<br>카페부터 제안드립니다</h3><p>어떤 카페에 어떤 글을 몇 건 올릴지,<br>여론관리 · 모니터링이 필요한지 함께 정리해 드립니다.</p>' +
        '<a class="btn" href="' + C.form + '" target="_blank" rel="noopener">상담 신청하기 →</a>' +
        '<ul><li><span>카카오톡</span><a href="' + C.kakao + '" target="_blank" rel="noopener">' + C.kakaoName + '</a></li><li><span>전화</span><a href="tel:' + C.tel + '">' + C.tel + '</a></li><li><span>메일</span><a href="mailto:' + C.mail + '">' + C.mail + '</a></li></ul></div>';
      return page(10, 'FAQ & CONTACT', '자주 묻는 질문', '', '<div class="cd-end"><div>' + q + '</div>' + cta + '</div>', '', 240);
    }
  ];

  /* ---------- 모바일 (같은 T, P 데이터를 세로 카드로) ---------- */
  function mcard(k, h, d, inner) { return '<div class="cm"><div class="k">' + k + '</div><h3>' + h + '</h3>' + (d ? '<p class="d">' + d + '</p>' : '') + inner + '</div>'; }
  var MPAGES = [null,
    function () {
      return '<div class="cm-cv"><span class="tag">네이버 카페 · 커뮤니티 여론관리</span><h2>카페 속 대화에서<br>우리 브랜드가<br><em>추천되게</em> 합니다</h2>' +
        '<p>맘카페 · 지역 · 관심사 카페에서 글을 올리고, 댓글을 살피고, 브랜드 여론을 지킵니다.</p>' +
        '<div class="pics"><div><img src="' + img('qa-post') + '" alt=""></div><div><img src="' + img('rv-cmt') + '" alt=""></div></div>' +
        '<div class="sv3">' + T.services.map(function (s) { return '<span><b>' + s.no + '</b>' + s.name + '</span>'; }).join('') + '</div></div>';
    },
    function () {
      return mcard('WHY NAVER CAFE', '왜 네이버 카페인가', '같은 관심사 · 같은 동네 사람들이 "어디서 사요?"를 묻는 곳입니다.',
        T.stats.map(function (x) { return '<div class="cm-stat"><div class="n">' + x.num + '<small>' + x.unit + '</small></div><div class="l">' + x.label.replace(/<br>/g, ' · ') + '</div><div class="s">출처: ' + x.src + '</div></div>'; }).join('') +
        '<div class="cm-flow">' + T.flow.map(function (x) { return '<span>' + x + '</span>'; }).join('<i>→</i>') + '</div>');
    },
    function () {
      return mcard('SERVICES', '서비스는 세 가지입니다', '따로도, 묶어서도 진행할 수 있습니다.', T.services.map(function (x) {
        return '<div class="cm-svc"><div class="h"><b>' + x.no + '</b><strong>' + x.name + '</strong><p>' + x.one + '</p></div><dl><dt>방식</dt><dd>' + x.how + '</dd><dt>단위</dt><dd>' + x.unit + '</dd><dt>이럴 때</dt><dd>' + x.when + '</dd></dl></div>';
      }).join(''));
    },
    function () {
      return mcard('SERVICE 01 · POST', '정보성 · 후기성 발행', '예시 제목은 실제 진행 글의 제목입니다.', '<div class="cm-img"><img src="' + img('qa-full') + '" alt=""></div>' +
        '<ul class="cm-li">' + T.types.map(function (x) { return '<li><b>' + x.name + (x.avg ? ' <em style="margin:0 0 0 6px">사례 평균 조회 ' + x.avg + '</em>' : '') + '</b><q>' + x.q + '</q><span>이럴 때 · ' + x.when + '</span></li>'; }).join('') + '</ul>' +
        '<div class="cm-box dk"><b>운영 방식</b><ul>' + T.postRun.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul></div>');
    },
    function () {
      var O = T.opinion;
      return mcard('SERVICE 02 · OPINION CARE', '여론관리', '카페 2곳 × 키워드 3개, 한 달 정액으로 댓글 수 제한 없이 진행합니다.', '<ul class="cm-li">' + O.points.map(function (t) { return '<li><span>' + t + '</span></li>'; }).join('') + '</ul>' +
        T.issue.map(function (x, i) { return '<div class="cm-box' + (i ? ' n' : '') + '"><b>' + x.k + ' (' + x.d + ')</b>' + x.a.join(' → ').replace(' → 또는', ' / 또는') + '</div>'; }).join('') +
        '<div class="cm-box">모든 대응은 브랜드와 먼저 협의한 뒤 진행합니다.</div>');
    },
    function () {
      return mcard('SERVICE 03 · MONITORING', '댓글 모니터링', '매일 키워드로 검색해, 24시간 안에 올라온 질문 글에 답합니다.', '<ol class="cm-steps">' + MO.steps.map(function (x) { return '<li><b>' + x[0] + '</b><span>' + x[1] + '</span></li>'; }).join('') + '</ol>' +
        '<div class="cm-sheet"><img src="' + img('monitor-sheet') + '" alt=""></div><p class="cm-basis">모니터링 시트 화면 예시 (옆으로 밀어 보기) · 분홍 줄은 브랜드 이름이 직접 나온 글 · 브랜드명 · URL · 닉네임 가림</p>');
    },
    function () {
      return mcard('PRODUCTS & PRICING', '상품 구성 및 단가', '비용은 부가세 별도입니다.', PRODUCTS.map(function (x, i) {
        return '<div class="cm-pc' + (i === 0 ? ' hl' : '') + '"><div class="en">' + x.en.toUpperCase() + '</div><h4>' + x.name + '</h4><div class="pr">' + x.price + '<span>' + x.tag + '</span></div>' +
          '<dl><dt>대상</dt><dd>' + x.target + '</dd><dt>단위</dt><dd>' + x.unit + '</dd><dt>진행 방식</dt><dd>' + sp(x.way) + '</dd></dl></div>';
      }).join('') + '<div class="cm-box"><b>발행 상품에 포함</b>' + T.incl.join(' · ') + '</div>' +
        '<div class="cm-box n"><b>유의사항</b><ul>' + P.notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul></div>');
    },
    function () {
      return mcard('PROCESS', '진행 순서', '', '<ol class="cm-steps">' + T.steps.map(function (x) { return '<li><b>' + x[0] + '</b><span>' + x[1] + ' ' + x[2] + '</span></li>'; }).join('') + '</ol>' +
        '<div class="cm-box">게시 후 30일 모니터링 · 구글 시트로 매일 공유 · 원하는 게시 시간은 2일 전까지 (작업 시간 09~18시)</div>' +
        '<div class="cm-box dk"><b>작업 전 작성지에 적어 주실 것</b>' + T.prepare.join(' · ') + '</div>');
    },
    function () {
      return mcard('CASE · 장인가구', CS.title, CS.period, '<div class="cm-kpi">' + CS.kpis.map(function (x) { return '<div><b>' + x[0] + (x[1] ? '<small>' + x[1] + '</small>' : '') + '</b><span>' + x[2] + '</span></div>'; }).join('') + '</div>' +
        '<div class="cm-bars">' + CS.views.map(function (v) { return v ? '<div class="' + (v >= top3 ? 'top' : '') + '" style="height:' + Math.max(2, v / maxV * 100) + '%"></div>' : '<div class="del"></div>'; }).join('') + '</div>' +
        '<ul class="cm-li">' + CS.why.map(function (x, i) { return '<li><span>' + (i + 1) + '. ' + x + '</span></li>'; }).join('') + '</ul><div class="cm-basis">' + CS.basis + '</div>');
    },
    function () {
      return mcard('FAQ', '자주 묻는 질문', '', '<ul class="cm-li">' + T.faq.map(function (x) { return '<li><b>Q. ' + x[0] + '</b><span>' + x[1] + '</span></li>'; }).join('') + '</ul>') +
        '<div class="cm-cta" style="margin-top:14px"><h3>제품과 타겟만 알려주시면 카페부터 제안드립니다</h3><p>어떤 카페에 어떤 글을 몇 건 올릴지 함께 정리해 드립니다.</p>' +
        '<a class="btn" href="' + C.form + '" target="_blank" rel="noopener">상담 신청하기 →</a>' +
        '<ul><li><span>카카오톡</span><a href="' + C.kakao + '" target="_blank" rel="noopener">' + C.kakaoName + '</a></li><li><span>전화</span><a href="tel:' + C.tel + '">' + C.tel + '</a></li><li><span>메일</span><a href="mailto:' + C.mail + '">' + C.mail + '</a></li></ul></div>';
    }
  ];

  window.DECK_HTML = window.DECK_HTML || {};
  window.DECK_HTML['naver-cafe'] = function (i) { return PAGES[i] ? PAGES[i]() : ''; };
  window.DECK_MOBILE = window.DECK_MOBILE || {};
  window.DECK_MOBILE['naver-cafe'] = function (i) { return MPAGES[i] ? MPAGES[i]() : ''; };
})();
