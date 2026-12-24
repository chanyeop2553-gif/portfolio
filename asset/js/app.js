const categories = [
    { id: "graphic", label: "GRAPHIC DESIGN", count: "04" },
    { id: "video", label: "VIDEO PRODUCTION", count: "02" },
    { id: "motion", label: "MOTION & TITLE", count: "02" },
    { id: "web", label: "WEB & DEVELOPMENT", count: "02" },
];

const projects = [
    {
        slug: "sunaookami-shiroko-illustration",
        category: "graphic",
        title: "스나오오카미 시로코 일러스트",
        chestLabel: "일러스트",
        description:
            "2021년 출시된 넥슨 <블루 아카이브>의 아이콘으로 자리했던 스나오오카미 시로코를 모티브로 작업한 캐릭터 일러스트입니다.",
        kind: "ILLUSTRATION",
        image: encodeURI("./asset/img/시로코짱~!-01.png"),
        tools: ["Illustrator"],
        items: [
            {
                caption: "01. 메인 일러스트",
                src: encodeURI("./asset/img/시로코짱~!-01.png"),
            },
        ],
        notes: "캐릭터의 시그니처 분위기와 색감을 살려 단일 컷으로도 인상이 남도록 구성했습니다.",
    },
    {
        slug: "banner-ad",
        category: "graphic",
        title: "배너 광고 디자인",
        chestLabel: "배너 광고",
        description:
            "여행·숙박 플랫폼 <여기어때>를 주제로 항공 할인, 성수기 해외 객실 확보, SNS 피드형 최저가 보상 등 매체와 타깃에 맞춰 제작한 3종 배너 광고 시리즈입니다.",
        kind: "BANNER DESIGN · 03 SET",
        image: encodeURI("./asset/img/대한항공 배너_수정.png"),
        images: [
            encodeURI("./asset/img/대한항공 배너_수정.png"),
            encodeURI("./asset/img/오사카 호텔 수영장 최종본.png"),
            encodeURI("./asset/img/호텔 최저가 보장 완성본.png"),
        ],
        tools: ["Photoshop"],
        items: [
            {
                caption: "01. 대한항공 전 노선 할인 프로모션 배너",
                src: encodeURI("./asset/img/대한항공 배너_수정.png"),
            },
            {
                caption: "02. 도쿄·오사카 성수기 객실 확보 와이드 배너",
                src: encodeURI("./asset/img/오사카 호텔 수영장 최종본.png"),
            },
            {
                caption: "03. 인스타그램 피드형 최저가 보상 배너",
                src: encodeURI("./asset/img/호텔 최저가 보장 완성본.png"),
            },
        ],
        notes: "와이드 웹 배너, 세로형 프로모션, 모바일 SNS 피드 등 서로 다른 지면 특성에 맞춰 타이포그래피 원근감과 정보 배치 구조를 차별화했습니다.",
    },
    {
        slug: "event-page",
        category: "graphic",
        title: "이벤트 페이지 디자인",
        chestLabel: "이벤트 페이지",
        description:
            "게임 5주년 오프라인·콜라보 행사와 여행 플랫폼 여름 프로모션을 주제로, 상단 히어로 배너부터 단계별 이벤트 섹션·CTA·유의사항까지 세로 스크롤 흐름에 맞춰 설계한 2종 이벤트 랜딩 페이지입니다.",
        kind: "EVENT PAGE · 02 SET",
        thumbPosition: "top center",
        image: encodeURI("./asset/img/블루 아카이브 5th anniversary.psd 수정본-수정 miracleㄴ.png"),
        images: [
            encodeURI("./asset/img/블루 아카이브 5th anniversary.psd 수정본-수정 miracleㄴ.png"),
            encodeURI("./asset/img/여기 어때 이벤트 페이지.png"),
        ],
        tools: ["Photoshop"],
        items: [
            {
                caption: "01. <블루 아카이브> 5주년 기념 오프라인·콜라보 이벤트 페이지",
                src: encodeURI("./asset/img/블루 아카이브 5th anniversary.psd 수정본-수정 miracleㄴ.png"),
            },
            {
                caption: "02. <여기어때> 여름 프로모션 통합 이벤트 페이지",
                src: encodeURI("./asset/img/여기 어때 이벤트 페이지.png"),
            },
        ],
        notes: "긴 세로 스크롤 환경에서도 정보 피로도가 낮도록 각 이벤트 블록마다 배경 컬러와 타이포 위계, 행동 유도 버튼(CTA)의 시각적 구분을 명확히 구성했습니다. 특히 실제 브랜드 톤에 맞춰 '피크닉' 폰트 등 관련 서체를 직접 찾아 적용하며 디테일을 살렸습니다.",
    },
    {
        slug: "everytime-ai-commercial",
        category: "video", // 기존 카테고리 배열의 영상/모션 ID와 동일하게 맞춰주세요
        title: "정관장 홍삼정 에브리타임 AI Commercial Film (팀 프로젝트)",
        chestLabel: "영상 제작",
        description:
            "취업 준비와 아르바이트를 병행하는 24세 취준생의 일상을 미니어처 공간 속 거인 콘셉트로 풀어낸 AI 광고 영상입니다. 핵심 키워드는 TIRED, EVERYTIME, MOVE입니다.",
        kind: "AI COMMERCIAL FILM · TEAM PROJECT",
        images: [encodeURI("./asset/img/발표.png")],
        video: encodeURI("./asset/video/project/최종 완성.mp4"),
        tools: ["AI Video / Motion", "Video Editing"],
        notes: "3인 공동 기획 후 실제 인물 촬영을 기반으로 캐릭터 시트를 제작하고, AI 비주얼·AI 모션 확장 및 편집을 거쳐 완성한 광고 영상입니다. 전반의 답답한 피로감과 중반의 거인·미니어처 대비를 지나 제품 등장 이후 밝은 톤으로 전환되도록 컷 호흡과 카피 타이밍을 설계했습니다.",
    },
    {
        slug: "heisei-kamen-rider-tribute",
        category: "motion", // 기존 MOTION & TITLE 카테고리 ID와 동일하게 맞춰주세요
        title: "헤이세이 가면라이더 트리뷰트 모션그래픽",
        chestLabel: "모션 그래픽",
        description:
            "56년(2026년 기준) 역사를 지닌 일본 대표 드라마 시리즈 중, 헤이세이 시대(2000~2019)를 장식한 20개 작품을 압축해 풀어낸 트리뷰트 모션그래픽입니다.",
        kind: "TRIBUTE MOTION GRAPHIC · 01:05",
        music: "Kyoran Hey Kids!! — GYROAXIA",
        video: encodeURI("./asset/video/project/모션 그래픽 완성본.mp4"),
        tools: ["After Effects"],
        notes: "56년(2026년 기준) 넘게 이어진 전체 시리즈 가운데서도 정체성과 연출 변주가 두드러진 '헤이세이 20기(20작품)'에 초점을 맞춰 구성했습니다. 30fps 타임라인을 기반으로 곡의 비트와 컷 전환을 정밀하게 동기화했으며, 키프레임 애니메이션에 Light Sweep, Glow, Bevel Alpha 이펙트를 조합해 상징적인 연출과 입체감을 살렸습니다.",
    },
    {
        slug: "coding-work",
        category: "web",
        title: "코딩 작업물",
        chestLabel: "코딩 작업",
        kind: "DEVELOPMENT",
        description:
    "SKIN-Rx - Swiper 라이브러리를 활용한 이미지 슬라이드와 상품 콘텐츠 배치, 카테고리 메뉴 구성 등을 연습한 웹 퍼블리싱 작업물입니다. | HUG - 공공·보증 서비스 톤에 맞춰 개인·기업 보증 안내와 조회/신청 동선을 정리한 작업물입니다.",
        items: [
            {
                name: "SKIN-Rx",
                url: "https://chanyeop2553-gif.github.io/SKIN-Rx/",
                summary:
                    "Swiper 라이브러리를 활용한 이미지 슬라이드와 상품 콘텐츠 배치, 카테고리 메뉴 구성 등을 연습한 웹 퍼블리싱 작업물입니다. 다양한 이미지와 콘텐츠를 활용해 화면 구성 및 슬라이드 인터랙션 구현을 경험했습니다.",
                mediaType: "image", // "image" 또는 "video"
                mediaSrc: "./asset/work/skin-rx-preview.png",
                caption: "01 / SKIN-Rx — Beauty & Commerce Layout"
            },
            {
                name: "HUG",
                url: "https://chanyeop2553-gif.github.io/HUG/",
                summary:
                    "공공·보증 서비스 톤에 맞춰 개인·기업 보증 안내와 조회/신청 동선을 정리한 작업물입니다.",
                mediaType: "image",
                mediaSrc: "./asset/work/hug-preview.png",
                caption: "02 / HUG — Public & Guarantee Service UI"
            },
        ],
        notes: "서로 다른 목적과 사용자를 가진 두 가지 웹 프로젝트를 제작했습니다. SKIN-Rx는 뷰티·커머스 중심의 정보 구성과 탐색 경험을, HUG는 공공 서비스의 신뢰성과 직관적인 정보 전달을 중심으로 설계했습니다. 각 프로젝트의 성격에 맞춰 레이아웃과 콘텐츠 구조를 구성하고, HTML·CSS·JavaScript를 활용해 실제 웹 페이지로 구현했습니다.",
    },
    {
        slug: "nugu-hotel",
        category: "web",
        title: "코딩 × 스크롤형 웹사이트",
        chestLabel: "웹사이트 제작",
        kind: "HOTEL EXPERIENCE",
        url: "https://chanyeop2553-gif.github.io/Own-project--2-/",
        tools: ["HTML", "CSS", "JavaScript"],
        description:
            "호텔과 영화관의 경험을 하나로 결합한 인터랙티브 웹 프로젝트. IN ROOM CINEMA의 자동 슬라이더를 통해 영화 포스터와 상영작을 역동적으로 소개하고, 실제 호텔 및 외부 서비스 웹사이트와 연결되는 탐색 기능을 구현했습니다.",
        notes:
            "호텔이라는 공간에 영화관의 경험을 결합한다는 콘셉트로 제작한 복합 웹 프로젝트입니다. 메인 타이틀에는 회전하는 영사기의 시각적 연출을 적용해 영화관 특유의 분위기를 표현했으며, IN ROOM CINEMA의 자동 스와이퍼를 통해 영화 포스터와 상영 정보를 연속적으로 보여주어 객실 안에서 영화를 선택하는 듯한 경험을 제공합니다. 또한 실제 호텔 및 외부 서비스 웹사이트와 연결되는 기능을 구현해 사용자가 관련 정보와 서비스를 직접 탐색할 수 있도록 했습니다. 이외에도 호텔 소개, 객실 안내, 박스오피스·최신 개봉작·상영작 탭, 호텔 탐색 기능 등을 구성했으며, HTML·CSS·JavaScript를 활용해 화면 구성과 다양한 인터랙션을 구현했습니다.",
        items: [
            {
                name: "NUGU CINEMATIC HOTEL",
                url: "https://chanyeop2553-gif.github.io/Own-project--2-/",
                summary:
                    "자동 스와이퍼 기반 IN ROOM CINEMA와 실제 외부 웹사이트 연결 기능을 결합한 호텔 웹 프로젝트",
                mediaType: "iframe",
                mediaSrc: "https://chanyeop2553-gif.github.io/Own-project--2-/",
                caption: "01 / NUGU Cinematic Hotel — Live Website Preview"
            }
        ]
    },
    {
        slug: "web-project",
        category: "web",
        title: "웹 프로젝트",
        chestLabel: "웹 애플리케이션",
        kind: "WEB DESIGN",
        url: "https://chanyeop2553-gif.github.io/KC-site-/",
        tools: ["HTML", "CSS", "JavaScript", "YGOPRODECK API"],
        description:
            "KAIBA CORPORATION | DUELIST NETWORK (https://chanyeop2553-gif.github.io/KC-site-/) - 덱 빌더 및 덱 보관함, 커스텀 카드가 포함된 시나리오 아카이브, 패러디 피드, 듀얼리스트 ID 카드 발급까지 담은 인터랙티브 웹 애플리케이션",
        notes:
            "20년 넘게 방영 중이며 유명한 카드 게임 <유희왕> 세계관 안에 있는 회사의 웹 사이트가 실제로 있다고 가정하여 만든 인터랙티브 플랫폼입니다. 역대 주인공들의 심복 몬스터들이 등장하는 인트로 연출로 세계관의 무게감을 살렸으며, 작중 대표 인물 중 한 명인 '카이바'가 이끄는 기업 카이바 코퍼레이션의 네트워크라는 설정 아래 덱 빌더·덱 보관함, 커스텀 카드 시나리오 아카이브, 패러디 대본 작성기, 듀얼리스트 ID 카드 발급까지 하나의 시스템으로 엮었습니다.",
        items: [
            {
                name: "KAIBA CORPORATION | DUELIST NETWORK",
                url: "https://chanyeop2553-gif.github.io/KC-site-/",
                summary:
                    "YGOPRODECK API 기반 덱 빌더·덱 보관함과 커스텀 카드 등록 시나리오, 패러디 작성기, 듀얼리스트 ID 카드 기능을 통합한 웹 프로젝트"
            }
        ]
    },
];

const categoryById = Object.fromEntries(categories.map((item) => [item.id, item]));
const app = document.querySelector("#app");
const navLinks = [...document.querySelectorAll("[data-nav]")];
const mainBackgroundVideo = document.querySelector("#main-background-video");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let activeCategory = "all";
let cinematicIntroCleanup = null;
let heroScrollFadeHandler = null;
let textDecodeTimers = [];
let careerCipherCleanup = null;
let scrollCueCompleted = false;
let scrollCueTimers = new Set();

mainBackgroundVideo?.addEventListener("error", () => {
    if (document.body.classList.contains("is-main")) {
        document.body.classList.add("is-background-video-unavailable");
    }
});

const esc = (value) =>
    String(value).replace(
        /[&<>"']/g,
        (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char],
    );
const pageTop = (label, number) =>
    `<div class="page-topline"><span class="eyebrow">${label}</span><span class="page-number">THE ABYSS &nbsp; / &nbsp; ${number}</span></div>`;
const placeholder = (label, extra = "") =>
    `<div class="placeholder ${extra}" role="img" aria-label="${esc(label)} 이미지 영역">${esc(label)}</div>`;
const sectionHead = (kicker, title, copy = "") =>
    `<div class="section-heading"><div><span class="section-kicker">${kicker}</span><h2>${title}</h2></div>${copy ? `<p>${copy}</p>` : ""}</div>`;

/* =========================================
   THE ABYSS — HERO TEXT DECODE
========================================= */

function startTextDecode() {
    textDecodeTimers.forEach((timer) => {
        clearTimeout(timer);
        clearInterval(timer);
    });
    textDecodeTimers = [];

    if (prefersReducedMotion.matches) return;

    // 메인 히어로(THE ABYSS) 영역만 대상으로 지정
    const selectors = [".hero-title-sub"];

    const targets = [...document.querySelectorAll(selectors.join(","))];
    const randomCharacters = [
        "ᚠ",
        "ᚢ",
        "ᚦ",
        "ᚨ",
        "ᚱ",
        "ᚲ",
        "ᚷ",
        "ᚹ",
        "ᚺ",
        "ᚾ",
        "ᛁ",
        "ᛃ",
        "ᛈ",
        "ᛇ",
        "ᛉ",
        "ᛊ",
        "ᛏ",
        "ᛒ",
        "ᛖ",
        "ᛗ",
        "ᛚ",
        "ᛜ",
        "ᛞ",
        "ᛟ",
    ];

    let sequence = 0;

    targets.forEach((element) => {
        const textNodes = [...element.childNodes].filter(
            (node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim().length > 0,
        );

        textNodes.forEach((node) => {
            const originalText = node.textContent;
            const characters = Array.from(originalText);

            const fragment = document.createElement("span");
            fragment.className = "text-decode-fragment";
            fragment.textContent = originalText;
            node.replaceWith(fragment);

            const delay = sequence * 60;
            sequence++;

            const startTimer = window.setTimeout(() => {
                const startTime = performance.now();
                const duration = Math.min(900, 450 + characters.length * 35);

                const interval = window.setInterval(() => {
                    const progress = Math.min(1, (performance.now() - startTime) / duration);
                    const resolvedCount = Math.floor(progress * characters.length);

                    fragment.textContent = characters
                        .map((char, index) => {
                            if (index < resolvedCount || /\s/.test(char)) {
                                return char;
                            }
                            return randomCharacters[
                                Math.floor(Math.random() * randomCharacters.length)
                            ];
                        })
                        .join("");

                    if (progress >= 1) {
                        fragment.textContent = originalText;
                        clearInterval(interval);
                    }
                }, 80);

                textDecodeTimers.push(interval);
            }, delay);

            textDecodeTimers.push(startTimer);
        });
    });
}

function bindHeroScrollFade() {
    if (heroScrollFadeHandler) {
        window.removeEventListener("scroll", heroScrollFadeHandler);
        heroScrollFadeHandler = null;
    }

    const heroTitle = document.querySelector("#hero-title");
    if (!heroTitle) return;

    heroScrollFadeHandler = () => {
        const scrollY = window.scrollY || window.pageYOffset || 0;
        const fadeStart = 40;
        const fadeEnd = 240;
        const progress = Math.min(1, Math.max(0, (scrollY - fadeStart) / (fadeEnd - fadeStart)));
        const opacity = 1 - progress;

        heroTitle.style.opacity = opacity.toFixed(3);
        heroTitle.style.transform = `translateY(${(-progress * 18).toFixed(1)}px)`;
    };

    window.addEventListener("scroll", heroScrollFadeHandler, { passive: true });
    heroScrollFadeHandler();
}

function homePage() {
    const abyssCards = [
        {
            first: "UI",
            last: "EXPLAIN",
            sub: "01 / UI EXPLAIN",
            desc: "심해 컨셉의 시네마틱 인트로와 타이포그래피, 모션 시스템의 설계 의도를 풀어냅니다.",
            href: "#/ui-explain",
        },
        {
            first: "DEEP",
            last: "INSIGHT",
            sub: "02 / ABOUT",
            desc: "나를 움직이는 관점과 서사, 그리고 깊이 파고드는 집요함을 담은 공간입니다.",
            href: "#/about",
        },
        {
            first: "CAREER",
            last: "LOG",
            sub: "03 / PROFILE",
            desc: "비즈니스 영어 커뮤니케이션 역량과 학업·현장 속에서 다져온 단단한 이력입니다.",
            href: "#/profile",
        },
        {
            first: "MY",
            last: "WORK",
            sub: "04 / WORK",
            desc: "기획부터 인터랙티브 UI 구현까지 직접 설계하고 완성한 프로젝트 아카이브입니다.",
            href: "#/work",
        },
        {
            first: "SEND",
            last: "SIGNAL",
            sub: "05 / SIGNAL",
            desc: "심연으로 신호를 보내주세요. 새로운 협업 제안과 대화를 언제든 기다립니다.",
            href: "#/contact",
        },
    ];

    return `<div class="page-shell hero-shell">
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-orbit" aria-hidden="true"></div>

      <div class="hero-copy">
        <span class="eyebrow hero-kicker-boost">
          PERSONAL PORTFOLIO / <span class="hero-kicker-accent">SHARK × NINJA</span>
        </span>

        <div class="hero-title-row">
          <h1 id="hero-title">THE ABYSS<span class="hero-title-sub">A JOURNEY INTO THE DEEP</span></h1>

          <p class="hero-note hero-side-callout">
            쉽게 놓지 않고, 서두르지 않으며<br />
            끝내 나만의 결과로 완성합니다.
          </p>
        </div>

        <p class="hero-welcome hero-jaw-statement">
          ONCE MY JAWS LOCK ON, I NEVER LET GO UNTIL IT TAKES SHAPE.
        </p>
      </div>

      <div class="scroll-cue" role="img" aria-label="SCROLL TO EXPLORE ↓">
        <span class="scroll-cue-track" aria-hidden="true"></span>
      </div>
    </section>

    <section>
      ${sectionHead("01 / ENTER THE ABYSS", "Explore the portfolio", "나의 이야기부터 역량, 그리고 직접 구현한 프로젝트까지 다섯 가지 챕터로 둘러보세요.")}
      <div class="content-grid abyss-card-grid">
        ${abyssCards
            .map(
                (card) => `
          <a class="panel panel-pad info-card slash-card" href="${card.href}">
            <div class="slash-card-content">
              <span class="panel-label">
                <span>${card.sub}</span>
                <span aria-hidden="true">↗</span>
              </span>
              <h3 class="slash-card-title">
                <span class="split-first">${card.first}</span><span class="split-last">${card.last}</span>
              </h3>
              <p>${card.desc}</p>
            </div>
          </a>`,
            )
            .join("")}
      </div>
    </section>
  </div>`;
}

function aboutPage() {
    const visuals = [
        `<svg viewBox="0 0 120 44" width="120" height="44" fill="none" stroke="rgba(165,220,255,0.75)" stroke-width="1.2">
          <circle cx="24" cy="22" r="7" />
          <circle cx="24" cy="22" r="14" stroke-opacity="0.45" />
          <line x1="46" y1="22" x2="112" y2="22" />
          <circle cx="112" cy="22" r="2.5" fill="rgba(165,220,255,0.9)" />
        </svg>`,
        `<svg viewBox="0 0 120 44" width="120" height="44" fill="none" stroke="rgba(165,220,255,0.75)" stroke-width="1.2">
          <line x1="12" y1="32" x2="54" y2="12" />
          <line x1="54" y1="12" x2="82" y2="28" />
          <line x1="82" y1="28" x2="112" y2="10" />
          <circle cx="54" cy="12" r="2.5" fill="rgba(165,220,255,0.9)" />
          <circle cx="82" cy="28" r="2.5" fill="rgba(165,220,255,0.9)" />
        </svg>`,
        `<svg viewBox="0 0 120 44" width="120" height="44" fill="none" stroke="rgba(165,220,255,0.75)" stroke-width="1.2">
          <line x1="14" y1="22" x2="106" y2="22" stroke-opacity="0.35" />
          <rect x="46" y="10" width="24" height="24" transform="rotate(45 58 22)" />
          <circle cx="58" cy="22" r="2.5" fill="rgba(165,220,255,0.9)" />
        </svg>`,
    ];

    const cards = [
        [
            "01",
            "PRINCIPLE",
            "MY THEORY",
            "설득과 신뢰는 화려한 수사가 아니라, 상대가 불편함을 느끼기 전에 먼저 짚어주는 작은 디테일에서 시작된다고 믿습니다. 말 한마디와 화면의 여백 하나까지 받아들이는 사람의 시선에서 먼저 검증합니다.",
            visuals[0],
        ],
        [
            "02",
            "EXECUTION",
            "MY APPROACH",
            "한 번 잡은 문제는 납득할 수 있는 답이 나올 때까지 놓지 않습니다. 낯선 기술이나 막히는 구간을 만나도 요령을 피우기보다 원리를 끝까지 파고들어, 실제로 작동하는 결과물로 완성합니다.",
            visuals[1],
        ],
        [
            "03",
            "STANDARD",
            "MY PHILOSOPHY",
            "겉으로 드러나는 장식보다 '왜 이렇게 설계했는가'에 대한 분명한 기준을 세우는 것이 우선입니다. 보이지 않는 과정까지 묵묵히 다듬는 태도가 결국 전체의 완성도를 결정한다고 생각합니다.",
            visuals[2],
        ],
    ];

    return `<div class="page-shell">${pageTop("02 / DEEP INSIGHT", "01 — 06")}
    <div class="content-grid">
      <section class="panel about-intro">
        <span class="section-kicker">WHO AM I?</span>
        <h1 style="font-size:clamp(38px,5.2vw,66px);margin-top:22px;line-height:1.15">끝까지 파고들어<br />완성하는 사람,<br />김찬엽입니다.</h1>
        <p class="lead" style="font-size:clamp(18px,1.5vw,21px);line-height:1.6;color:rgba(240,248,255,0.92);margin-top:22px">상대의 맥락을 먼저 읽는 관찰력과, 막히는 지점을 끝까지 해결해 내는 집요함으로 결과물을 만듭니다.</p>
        <p class="panel-copy" style="font-size:16px;line-height:1.75;color:rgba(215,230,245,0.82);margin-top:16px">비즈니스 영어 커뮤니케이션을 전공하며 의도를 명확하게 전달하는 힘을 길렀고, 2년간 현장에서 다양한 방문객을 응대하며 어떤 상황에서도 침착하게 문제를 정리하는 태도를 익혔습니다. 이제는 기획부터 웹 구현까지 직접 부딪히며, 보는 사람의 시선이 자연스럽게 머무는 경험을 설계합니다.</p>
      </section>
      <div class="panel about-image" style="overflow:hidden;padding:0;min-height:360px">
        <img src="./asset/img/deep-insight-visual.png" alt="심해 빛줄기와 금속 칼날 실루엣 비주얼" style="width:100%;height:100%;object-fit:cover;display:block" />
      </div>
      ${cards
            .map(
                ([n, tag, title, copy, svg]) =>
                    `<article class="panel panel-pad info-card" style="display:flex;flex-direction:column;justify-content:space-between;min-height:260px">
                    <span class="panel-label"><span>${n} / ${tag}</span><span>CORE INSIGHT</span></span>
                    <div style="margin-top:24px">${svg}</div>
                    <div style="margin-top:18px">
                      <h3 style="font-size:23px;margin-bottom:12px;letter-spacing:-0.01em">${title}</h3>
                      <p style="font-size:15.5px;line-height:1.75;color:rgba(215,230,245,0.85)">${copy}</p>
                    </div>
                  </article>`,
            )
            .join("")}
    </div>
  </div>`;
}

function careerLogContent() {
    const rows = (items) =>
        `<div class="timeline">${items
            .map(
                ([date, title, desc]) =>
                    `<div class="timeline-row"><span class="timeline-date" style="font-size:13.5px;color:rgba(165,220,255,0.85)">${date}</span><div class="timeline-content"><strong style="font-size:16px">${title}</strong><span style="display:block;margin-top:4px;font-size:14.5px;line-height:1.65;color:rgba(215,230,245,0.82)">${desc}</span></div></div>`
            )
            .join("")}</div>`;

    return `<div class="page-shell">${pageTop("03 / CAREER LOG", "02 — 06")}${sectionHead(
        "CAREER LOG",
        "현장에서 쌓은 관찰력과<br />실행의 기록입니다.",
        "학업, 실무 경험, 프로젝트 제작 이력과 보유 역량을 타임라인 형태로 정리했습니다."
    )}
    <div class="content-grid profile-grid">
      <section class="panel panel-pad">
        <span class="panel-label"><span>01 / EDUCATION &amp; BASE</span><span>ACADEMIC</span></span>
        ${rows([
        ["UNDERGRADUATE", "비즈니스 영어 커뮤니케이션 전공 (4학년)", "영어 기반 비즈니스 커뮤니케이션, 발표 및 문서 구조화 역량 학습"],
        ["BASE", "서울 송파구 거주 · 김찬엽 (Chanyeop Kim)", "현장 대응력과 디지털 제작 역량을 결합한 실무형 커리어 준비"],
    ])}
      </section>
      <section class="panel panel-pad">
        <span class="panel-label"><span>02 / EXPERIENCE</span><span>FIELD &amp; BUILD</span></span>
        ${rows([
        ["2 YEARS", "현장 운영 및 방문객 안내 · 응대", "다수 방문객 동선 안내 및 현장 상황 정리·소통 경험"],
        ["WEB &amp; MOTION", "웹 포트폴리오 및 인터랙티브 UI 제작", "HTML · CSS · JavaScript 기반 화면 구성 및 영상·모션 편집 작업"],
    ])}
      </section>
      <section class="panel panel-pad">
        <span class="panel-label"><span>03 / RECORD &amp; TARGET</span><span>MILESTONE</span></span>
        ${rows([
        ["SPEAKING", "OPIc IH 목표 대비 학습 중", "실전 상황 대응 중심의 영어 스피킹 표현 및 구성 훈련"],
        ["CAREER PATH", "호스피탈리티 · 서비스 경험 지향", "세심한 관찰력과 차분한 커뮤니케이션을 살릴 수 있는 직무 탐색"],
    ])}
      </section>
      <section class="panel panel-pad" style="display:flex;flex-direction:column;justify-content:space-between">
        <div>
          <span class="panel-label"><span>04 / SKILLS</span><span>CAPABILITIES</span></span>
          <p class="panel-copy" style="font-size:17px;line-height:1.75;color:rgba(225,238,250,0.88);margin-top:16px">웹 화면 구현과 디자인·영상 편집, 커뮤니케이션 역량을 바탕으로 아이디어를 실제 작동하는 결과물로 풀어냅니다.</p>
        </div>
        <div class="skill-list" style="margin-top:24px;display:flex;flex-wrap:wrap;gap:12px">
          ${[
            [
                "HTML / CSS",
                `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" style="flex-shrink:0"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
            ],
            [
                "JavaScript",
                `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" style="flex-shrink:0"><rect x="3" y="3" width="18" height="18" rx="2.5"/><path d="M10 15v2a2 2 0 0 0 4 0v-6"/></svg>`,
            ],
            [
                "After Effects",
                `<svg width="22" height="22" viewBox="0 0 24 24" style="border-radius:5px;flex-shrink:0"><rect width="24" height="24" rx="5" fill="#1d0b4c" stroke="#9999ff" stroke-width="1.3"/><text x="12" y="15.8" text-anchor="middle" fill="#ccccff" font-size="9.8" font-weight="700" font-family="sans-serif">Ae</text></svg>`,
            ],
            [
                "Illustrator",
                `<svg width="22" height="22" viewBox="0 0 24 24" style="border-radius:5px;flex-shrink:0"><rect width="24" height="24" rx="5" fill="#330000" stroke="#ff9a00" stroke-width="1.3"/><text x="12" y="15.8" text-anchor="middle" fill="#ff9a00" font-size="9.8" font-weight="700" font-family="sans-serif">Ai</text></svg>`,
            ],
            [
                "Photoshop",
                `<svg width="22" height="22" viewBox="0 0 24 24" style="border-radius:5px;flex-shrink:0"><rect width="24" height="24" rx="5" fill="#001e36" stroke="#31a8ff" stroke-width="1.3"/><text x="12" y="15.8" text-anchor="middle" fill="#31a8ff" font-size="9.8" font-weight="700" font-family="sans-serif">Ps</text></svg>`,
            ],
            [
                "Premiere Pro",
                `<svg width="22" height="22" viewBox="0 0 24 24" style="border-radius:5px;flex-shrink:0"><rect width="24" height="24" rx="5" fill="#1a0647" stroke="#9999ff" stroke-width="1.3"/><text x="12" y="15.8" text-anchor="middle" fill="#d4bfff" font-size="9.8" font-weight="700" font-family="sans-serif">Pr</text></svg>`,
            ],
            [
                "Business English",
                `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" style="flex-shrink:0"><circle cx="12" cy="12" r="9"/><line x1="3" y1="12" x2="21" y2="12"/><path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18"/></svg>`,
            ],
            [
                "Guest Care",
                `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" style="flex-shrink:0"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
            ],
        ]
            .map(
                ([label, icon]) =>
                    `<span class="skill-chip" style="display:inline-flex;align-items:center;gap:9px;padding:12px 18px;font-size:15px">${icon}<span>${label}</span></span>`,
            )
            .join("")}
        </div>
      </section>
    </div>
  </div>`;
}

function profilePage() {
    return `
        <div class="page-shell">
            ${pageTop("03 / CAREER LOG", "02 — 06")}

            ${careerLogContent()}
        </div>
    `;
}

const toolIcons = {
    Illustrator: "./asset/icon/illustrator.png", // asset/icon/ 실제 파일명으로 수정
    Photoshop: "./asset/icon/photoshop.png",
    "After Effects": "./asset/icon/after-effects.png",
    Premiere: "./asset/icon/premiere.png",
    Figma: "./asset/icon/figma.png",
    HTML: "./asset/icon/html.png",
    CSS: "./asset/icon/css.png",
    JavaScript: "./asset/icon/js.png",
    React: "./asset/icon/react.png",
};

const toolIconColors = {
    Illustrator: {
        color: "#ff9a00",
        icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 16l2.5-8 2.5 8M8.8 13.5h3.4M16.5 10.5v5.5M16.5 7.5v.5"/></svg>`,
    },
    Photoshop: {
        color: "#31a8ff",
        icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 16V8h3a2.5 2.5 0 0 1 0 5H8M16.8 10.8a2 2 0 0 0-2 2c0 1.4 2 1.4 2 2.8a2 2 0 0 1-2 2"/></svg>`,
    },
    "After Effects": {
        color: "#9999ff",
        icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M7.5 16L10 8l2.5 8M8.3 13.5h3.4M16.5 12a2.5 2.5 0 1 0 0 4"/></svg>`,
    },
    Premiere: {
        color: "#9999ff",
        icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 16V8h3a2.5 2.5 0 0 1 0 5H8M15 16v-5a2.5 2.5 0 0 1 2.5-1"/></svg>`,
    },
};

const defaultToolIcon = {
    color: "#7cc4e0",
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
};

function renderCardTools(tools = []) {
    if (!Array.isArray(tools) || !tools.length) return "";
    const chips = tools
        .map((tool) => {
            const cfg = toolIconColors[tool] || defaultToolIcon;
            return `<span class="skill-chip" style="display:inline-flex;align-items:center;gap:9px;padding:8px 14px;font-size:13.5px"><span style="color:${cfg.color};display:inline-flex;align-items:center;flex-shrink:0">${cfg.icon}</span><span>${esc(tool)}</span></span>`;
        })
        .join("");
    return `<div class="work-tools" style="display:flex;flex-wrap:wrap;gap:10px;margin-top:16px">${chips}</div>`;
}

function getDetailItems(project) {
    if (Array.isArray(project.items) && project.items.length) {
        return project.items
            .map((item) => {
                if (!item) return null;
                const src = item.src || item.mediaSrc || "";
                return src ? { ...item, src } : null;
            })
            .filter(Boolean);
    }
    if (Array.isArray(project.detailImages) && project.detailImages.length) {
        return project.detailImages.map((src, idx) => ({
            caption: `${String(idx + 1).padStart(2, "0")}. 상세 시안`,
            src,
        }));
    }
    if (Array.isArray(project.images) && project.images.length) {
        return project.images.map((src, idx) => ({
            caption: `${String(idx + 1).padStart(2, "0")}. 프로젝트 결과물`,
            src,
        }));
    }
    if (project.image) {
        return [
            {
                caption: "01. 메인 작업물",
                src: project.image,
            },
        ];
    }
    return [];
}

function workCard(project, index) {
    const category = categoryById[project.category] || { label: project.category || "WORK" };
    const multiImages = Array.isArray(project.images) && project.images.length >= 2 ? project.images : null;
    const thumbPosition = project.thumbPosition || "center center";
    const codingEntries = typeof parseCodingWorkEntries === "function" ? parseCodingWorkEntries(project) : [];
    const previewImage = Array.isArray(project.items)
        ? project.items.find((item) => item && item.mediaType === "image" && (item.mediaSrc || item.src))
        : null;
    const previewImageSrc = previewImage?.mediaSrc || previewImage?.src || "";
    const previewUrl =
        (Array.isArray(project.items) && project.items.find((item) => item && item.url && item.mediaType !== "image")?.url) ||
        codingEntries[0]?.url ||
        project.url ||
        "";

    let thumbHtml;
    if (project.video) {
        thumbHtml = `<div class="work-thumb" style="overflow:hidden;background:#040d14"><video src="${esc(project.video)}#t=0.5" muted playsinline preload="metadata" style="width:100%;height:100%;object-fit:cover;object-position:${thumbPosition};display:block;pointer-events:none"></video></div>`;
    } else if (multiImages) {
        thumbHtml = `<div class="work-thumb" style="display:grid;grid-template-columns:repeat(${multiImages.length},minmax(0,1fr));gap:3px;padding:0;overflow:hidden;background:rgba(255,255,255,0.04)">
            ${multiImages
                .map(
                    (src, idx) =>
                        `<img src="${esc(src)}" alt="${esc(`${project.title} ${idx + 1}`)}" loading="lazy" style="width:100%;height:100%;object-fit:cover;object-position:${thumbPosition};display:block" />`
                )
                .join("")}
        </div>`;
    } else if (project.image || previewImageSrc) {
        const imageSource = project.image || previewImageSrc;
        thumbHtml = `<div class="work-thumb"><img src="${esc(imageSource)}" alt="${esc(project.title)}" loading="lazy" style="width:100%;height:100%;object-fit:cover;object-position:${thumbPosition};display:block" /></div>`;
    } else if (previewUrl) {
        thumbHtml = `<div class="work-thumb" style="overflow:hidden;background:#040d14;position:relative"><iframe src="${esc(previewUrl)}" title="${esc(project.title)}" loading="lazy" tabindex="-1" style="width:400%;height:400%;border:0;display:block;background:#fff;pointer-events:none;transform:scale(0.25);transform-origin:0 0"></iframe></div>`;
    } else {
        thumbHtml = placeholder(`PROJECT ${String(index + 1).padStart(2, "0")} / IMAGE`, "work-thumb");
    }

    return `<a class="work-card" href="#/work/${encodeURIComponent(project.slug)}">
        ${thumbHtml}
        <div class="work-card-body">
            <div class="work-meta"><span>${esc(category.label)}</span><span>${String(index + 1).padStart(2, "0")}</span></div>
            <h3>${esc(project.title)}</h3>
            <p>${esc(project.description || "")}</p>
            ${renderCardTools(project.tools)}
        </div>
    </a>`;
}

/* ========================================
   TREASURE CHEST - PROJECT BRIDGE
======================================== */

window.THE_ABYSS_PROJECTS = projects;
window.THE_ABYSS_RENDER_CARD = workCard;

/* ========================================
   TREASURE CHEST - SPLIT DETAIL RENDERERS
   Left: WORK NOTE + project navigation
   Right parchment: results/media only
======================================== */

function renderTreasureResultMedia(project) {
    const items = getDetailItems(project);
    const codingEntries = parseCodingWorkEntries(project);
    const results = [];

    if (project.video) {
        results.push(`
            <figure class="relic-result relic-result--video">
                <video src="${esc(project.video)}" controls playsinline preload="metadata"
                    aria-label="${esc(project.title)} 영상 결과물"></video>
            </figure>`);
    }

    if (items.length) {
        items.forEach((item, index) => {
            const title = item.caption || item.name || `${String(index + 1).padStart(2, "0")} / PROJECT RESULT`;
            const isIframe = item.mediaType === "iframe" || (!item.src && Boolean(item.url));
            const mediaSource = item.src || item.mediaSrc || item.url || "";
            if (!mediaSource) return;

            if (isIframe) {
                results.push(`
                    <figure class="relic-result relic-result--website">
                        <div class="relic-result__caption">${esc(title)}</div>
                        <div class="relic-desktop-frame" data-desktop-frame>
                            <iframe src="${esc(item.url || mediaSource)}" title="${esc(item.name || title)}"
                                loading="lazy" allowfullscreen></iframe>
                        </div>
                    </figure>`);
                return;
            }

            const isVideo = item.mediaType === "video";
            const media = isVideo
                ? `<video src="${esc(mediaSource)}" controls playsinline preload="metadata"></video>`
                : `<img src="${esc(mediaSource)}" alt="${esc(title)}" loading="lazy" />`;
            results.push(`
                <figure class="relic-result">
                    <div class="relic-result__caption">${esc(title)}</div>
                    ${media}
                </figure>`);
        });
    } else if (codingEntries.length) {
        codingEntries.forEach((entry, index) => {
            results.push(`
                <figure class="relic-result relic-result--website">
                    <div class="relic-result__caption">${esc(entry.name || `${String(index + 1).padStart(2, "0")} / WEBSITE`)}</div>
                    <div class="relic-desktop-frame" data-desktop-frame>
                        <iframe src="${esc(entry.url)}" title="${esc(entry.name || project.title)}"
                            loading="lazy" allowfullscreen></iframe>
                    </div>
                </figure>`);
        });
    } else if (!project.video && project.image) {
        results.push(`
            <figure class="relic-result">
                <img src="${esc(project.image)}" alt="${esc(project.title)}" loading="lazy" />
            </figure>`);
    }

    if (!results.length) {
        return `<div class="relic-results-empty">등록된 결과물이 없습니다.</div>`;
    }

    const countClass = results.length === 1 ? "is-single" : "is-multiple";
    return `<div class="relic-results-grid ${countClass}" data-result-count="${results.length}">${results.join("")}</div>`;
}

function renderTreasureSideInfo(project) {
    const index = projects.indexOf(project);
    if (index < 0) return "";
    const previous = projects[(index - 1 + projects.length) % projects.length];
    const next = projects[(index + 1) % projects.length];

    // Gather every live website URL for this project, without duplicating links.
    const projectLinks = [];
    const addProjectLink = (name, url) => {
        if (!url || projectLinks.some((link) => link.url === url)) return;
        projectLinks.push({ name: name || "LIVE WEBSITE", url });
    };
    if (Array.isArray(project.items)) {
        project.items.forEach((item) => {
            if (item && item.url) addProjectLink(item.name, item.url);
        });
    }
    if (Array.isArray(project.links)) {
        project.links.forEach((item) => {
            if (typeof item === "string") addProjectLink("LIVE WEBSITE", item);
            else if (item) addProjectLink(item.name || item.label, item.url || item.href);
        });
    }
    addProjectLink(project.linkLabel || "LIVE WEBSITE", project.url);

    const projectLinksMarkup = projectLinks.length
        ? `<section class="relic-project-links" aria-label="프로젝트 웹사이트 링크">
            <span class="relic-side-kicker">LIVE PROJECT</span>
            <div class="relic-project-links__list">
                ${projectLinks.map((link) => `<a class="relic-project-link" href="${esc(link.url)}" target="_blank" rel="noopener noreferrer"><span>${esc(link.name)}</span><span aria-hidden="true">↗</span></a>`).join("")}
            </div>
        </section>`
        : "";

    return `
        <section class="relic-work-note" aria-labelledby="relic-work-note-title">
            <span class="relic-side-kicker">PROJECT INSIGHT</span>
            <h3 id="relic-work-note-title">WORK NOTE</h3>
            <p>${esc(project.notes || "작업 노트가 등록되지 않았습니다.")}</p>
        </section>
        ${projectLinksMarkup}
        <nav class="relic-project-navigation" aria-label="프로젝트 이동">
            <button type="button" data-treasure-project-index="${projects.indexOf(previous)}" aria-label="이전 프로젝트">← PREVIOUS</button>
            <button type="button" data-treasure-project-index="${projects.indexOf(next)}" aria-label="다음 프로젝트">NEXT →</button>
        </nav>`;
}

window.THE_ABYSS_RENDER_DETAIL = function (project) {
    if (!project) return "";
    return renderTreasureResultMedia(project);
};

window.THE_ABYSS_RENDER_SIDE_INFO = function (project) {
    if (!project) return "";
    return renderTreasureSideInfo(project);
};

/*
 * Keep embedded websites at a desktop layout width (1280px), then scale
 * the rendered viewport to fit the available parchment width. This prevents
 * responsive sites from switching to their mobile layout inside narrow frames.
 */
const treasureDesktopFrameObservers = new WeakMap();

window.THE_ABYSS_CLEANUP_DESKTOP_FRAMES = function (root) {
    if (!root) return;
    root.querySelectorAll("[data-desktop-frame]").forEach((frame) => {
        const observer = treasureDesktopFrameObservers.get(frame);
        if (observer) observer.disconnect();
        if (frame._desktopFrameResizeHandler) {
            window.removeEventListener("resize", frame._desktopFrameResizeHandler);
            delete frame._desktopFrameResizeHandler;
        }
        treasureDesktopFrameObservers.delete(frame);
    });
};

window.THE_ABYSS_SETUP_DESKTOP_FRAMES = function (root) {
    if (!root) return;
    root.querySelectorAll("[data-desktop-frame]").forEach((frame) => {
        if (frame.dataset.desktopReady === "true") return;
        const iframe = frame.querySelector("iframe");
        if (!iframe) return;

        frame.dataset.desktopReady = "true";
        iframe.style.cssText = "position:absolute;inset:0 auto auto 0;width:1280px;height:900px;max-width:none;border:0;display:block;background:#fff;transform-origin:top left";
        frame.style.cssText = "position:relative;width:100%;aspect-ratio:1280 / 900;overflow:hidden;background:#fff";

        const fit = () => {
            const width = frame.clientWidth;
            if (!width) return;
            const scale = width / 1280;
            iframe.style.transform = `scale(${scale})`;
        };

        fit();
        if ("ResizeObserver" in window) {
            const observer = new ResizeObserver(fit);
            observer.observe(frame);
            treasureDesktopFrameObservers.set(frame, observer);
        } else {
            window.addEventListener("resize", fit, { passive: true });
            frame._desktopFrameResizeHandler = fit;
        }
    });
};

function workPage() {
    const shown = projects;
    const treasureCombined = `<span style="display:inline-flex;align-items:center;gap:9px;padding:7px 14px;border:1px solid rgba(251,191,36,0.38);border-radius:999px;background:linear-gradient(135deg,rgba(245,158,11,0.12),rgba(180,83,9,0.06));box-shadow:0 0 22px rgba(245,158,11,0.14),inset 0 0 12px rgba(251,191,36,0.06)"><span style="width:6px;height:6px;border-radius:50%;background:#fcd34d;box-shadow:0 0 9px rgba(251,191,36,0.9)"></span><span style="color:#fde68a;font-size:12px;font-weight:600;letter-spacing:0.16em;text-transform:uppercase;text-shadow:0 0 14px rgba(251,191,36,0.38),0 1px 1px rgba(0,0,0,0.45)">TREASURE PROJECT</span></span>`;

    return `<div class="page-shell">${pageTop("04 / MY WORK", "03 — 06")}${sectionHead("SELECTED WORKS", "작업 아카이브", treasureCombined)}
        
        <div class="work-list-single" aria-live="polite">${shown.length ? shown.map(workCard).join("") : '<p class="empty-state">이 카테고리에 등록된 작업이 없습니다.</p>'}</div>
    </div>`;
}

function parseCodingWorkEntries(project) {
    if (Array.isArray(project.entries) && project.entries.length) {
        return project.entries;
    }
    if (Array.isArray(project.items) && project.items.length) {
        const entries = project.items
            .filter((item) => item && item.url)
            .map((item) => ({
                name: item.name,
                url: item.url,
                summary: item.summary || "",
            }));

        if (entries.length) return entries;
    }
    if (!project.description || !project.description.includes("http")) {
        return [];
    }
    return project.description
        .split("|")
        .map((chunk) => chunk.trim())
        .map((chunk) => {
            const match = chunk.match(/^(.+?)\s*\((https?:\/\/[^\s)]+)\)\s*-\s*(.+)$/);
            if (!match) return null;
            return {
                name: match[1].trim(),
                url: match[2].trim(),
                summary: match[3].trim(),
            };
        })
        .filter(Boolean);
}

function detailPage(slug) {
    const project = projects.find((item) => item.slug === slug);
    if (!project)
        return `<div class="page-shell">${pageTop("WORK DETAIL", "04 — 06")}<h1>작품을 찾을 수 없습니다.</h1><a class="button-link" href="#/work">MY WORK로 돌아가기 ↗</a></div>`;

    const category = categoryById[project.category] || { label: project.category || "WORK" };
    const idx = projects.indexOf(project);
    const prev = projects[(idx - 1 + projects.length) % projects.length];
    const next = projects[(idx + 1) % projects.length];
    const items = getDetailItems(project);
    const codingEntries = parseCodingWorkEntries(project);

    const metaParts = [
        project.kind ? `<span>TYPE / ${esc(project.kind)}</span>` : "",
        project.period ? `<span>YEAR / ${esc(project.period)}</span>` : "",
        project.music ? `<span>MUSIC / ${esc(project.music)}</span>` : "",
    ]
        .filter(Boolean)
        .join("");

    // 1) 우측 영역: URL 묶음 프로젝트면 카드 3개만 표시 (중복 줄글 제거)
    const rightDescHtml = codingEntries.length
        ? `<div style="display:flex;flex-direction:column;gap:12px">
            ${codingEntries
            .map(
                (entry) => `
                <div class="panel panel-pad" style="padding:14px 18px">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:6px">
                        <strong style="color:rgba(240,248,255,0.95);font-size:15px">${esc(entry.name)}</strong>
                        <a class="back-link" href="${esc(entry.url)}" target="_blank" rel="noopener noreferrer" style="margin:0;font-size:12px">SITE ↗</a>
                    </div>
                    <p class="panel-copy" style="margin:0;font-size:14px;line-height:1.6">${esc(entry.summary)}</p>
                </div>`
            )
            .join("")}
        </div>`
        : `<p class="lead">${esc(project.description || "")}</p>`;

    const videoHtml = project.video
        ? `<figure class="panel" style="margin:0 0 28px;overflow:hidden;background:#040d14">
            <div class="panel-pad" style="padding:14px 20px;border-bottom:1px solid rgba(255,255,255,0.08)"><span class="panel-label" style="margin:0">COMMERCIAL FILM PLAYBACK</span></div>
            <video src="${esc(project.video)}" controls playsinline preload="metadata" style="width:100%;max-height:72vh;object-fit:contain;display:block;background:#000"></video>
        </figure>`
        : "";

    // 2) 하단 PROJECT GALLERY: 이미지가 없으면 라이브 사이트 iframe 3개를 세로로 배치
    const galleryHtml = items.length
        ? items
            .map((item, i) => {
                const isNugu = item.name?.toLowerCase() === "nugu cinematic hotel".toLowerCase();

                return `
        <figure class="panel" style="margin:0;overflow:hidden">
            <div class="panel-pad"
                style="padding:14px 20px;border-bottom:1px solid rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:space-between;gap:12px">

                <span class="panel-label" style="margin:0">
                    ${esc(item.caption || `${String(i + 1).padStart(2, "0")} / PROJECT VIEW`)}
                </span>

                ${isNugu
                        ? `<a class="back-link"
                            href="${esc(item.url)}"
                            target="_blank"
                            rel="noopener noreferrer"
                            style="margin:0;font-size:12px">
                            OPEN LIVE SITE ↗
                          </a>`
                        : ""
                    }
            </div>

            ${isNugu
                        ? `<iframe
                        src="${esc(item.url)}"
                        title="${esc(item.name)}"
                        loading="lazy"
                        style="width:100%;height:780px;border:0;display:block;background:#f4f0e6"
                        allowfullscreen>
                      </iframe>`
                        : `<img
                        src="${esc(item.src)}"
                        alt="${esc(item.caption || `${project.title} ${i + 1}`)}"
                        loading="lazy"
                        style="width:100%;height:auto;display:block"
                      />`
                    }
        </figure>`;
            })
            .join("")
        : codingEntries.length
            ? codingEntries
                .map(
                    (entry, i) => `
            <figure class="panel" style="margin:0;overflow:hidden;background:#040d14">
                <div class="panel-pad" style="padding:14px 20px;border-bottom:1px solid rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:space-between;gap:12px">
                    <span class="panel-label" style="margin:0">${String(i + 1).padStart(2, "0")} / ${esc(entry.name)}</span>
                    <a class="back-link" href="${esc(entry.url)}" target="_blank" rel="noopener noreferrer" style="margin:0;font-size:12px">LIVE SITE ↗</a>
                </div>
                <iframe src="${esc(entry.url)}" title="${esc(entry.name)}" loading="lazy" style="width:100%;height:720px;border:0;display:block;background:#fff"></iframe>
            </figure>`
                )
                .join("")
            : (project.video ? "" : placeholder("PROJECT COVER IMAGE / VIDEO", "placeholder-tall"));

    const notesHtml = project.notes
        ? `<section class="detail-section">${sectionHead("02 / WORK NOTE", "WORK NOTE", "작업 의도 및 주요 포인트")}<div class="panel panel-pad" style="padding:26px 28px"><p class="panel-copy" style="font-size:clamp(16px,1.35vw,19px);line-height:1.75;color:rgba(240,248,255,0.9);margin:0">${esc(project.notes)}</p></div></section>`
        : "";

    return `<div class="page-shell">${pageTop("05 / WORK DETAIL", `PROJECT ${String(idx + 1).padStart(2, "0")}`)}
    <section class="detail-hero">
      <div>
        <span class="eyebrow">${esc(category.label)}</span>
        <h1 style="font-size:clamp(42px,7vw,82px);margin-top:22px">${esc(project.title)}</h1>
        ${metaParts ? `<div class="detail-meta">${metaParts}</div>` : ""}
      </div>
      <div>
        <div style="display:flex;justify-content:flex-end;margin-bottom:20px">
          <a class="back-link" href="#/work" style="margin:0">← &nbsp; BACK TO MY WORK</a>
        </div>
        ${rightDescHtml}
        <div style="margin-top:20px">${renderCardTools(project.tools)}</div>
      </div>
    </section>
    <section class="detail-section">
      ${sectionHead("01 / ARCHIVE VIEW", "PROJECT GALLERY", "작품 상세 및 세로 스크롤 보기")}
      ${videoHtml}
      <div style="display:flex;flex-direction:column;gap:28px">
        ${galleryHtml}
      </div>
    </section>
    ${notesHtml}
    <div class="resume-row" style="margin-top:56px">
      <a class="back-link" href="#/work/${encodeURIComponent(prev.slug)}">← PREVIOUS PROJECT</a>
      <a class="back-link" href="#/work/${encodeURIComponent(next.slug)}">NEXT PROJECT →</a>
    </div>
  </div>`;
}

function contactPage() {
    return `<div class="page-shell contact-page">${pageTop("06 / CONTACT", "05 — 06")}${sectionHead("FINAL ENCOUNTER", "MISSION ACCOMPLISHED!")}
    <div class="contact-grid contact-ending-grid">
      <article class="panel panel-pad contact-ending-card">
        <span class="panel-label"><span>FINAL TRANSMISSION</span><span>COMPLETE</span></span>
        <h3 class="contact-ending-title">MISSION ACCOMPLISHED!</h3>
        <p class="contact-ending-subtitle">THE JOURNEY THROUGH THE ABYSS IS COMPLETE.</p>
        <p class="contact-ending-description">깊은 바다에서 시작된 여정.<br />수많은 도전과 과제를 거쳐 마침내 하나의 결과로 완성했습니다.</p>
        <figure class="contact-ending-visual">
          <img src="./asset/img/mission-complete.jpg" alt="수면의 청록빛을 향해 헤엄치는 메갈로돈" loading="lazy" decoding="async" />
          <figcaption>THANK YOU FOR DIVING INTO THE ABYSS.</figcaption>
        </figure>
      </article>
      <section class="panel panel-pad"><span class="panel-label"><span>CONTACT FORM</span><span>FORM / WIREFRAME</span></span><p class="panel-copy">[문의 안내 문구 입력 영역]</p><form class="form-grid" id="contact-form"><label>NAME<input name="name" autocomplete="name" placeholder="[이름 입력]" required /></label><label>EMAIL<input name="email" type="email" autocomplete="email" placeholder="[이메일 입력]" required /></label><label>MESSAGE<textarea name="message" placeholder="[메시지 입력]" required></textarea></label><button class="text-link" type="submit">SEND MESSAGE <span aria-hidden="true">↗</span></button><p class="form-note" id="form-note" aria-live="polite">폼은 와이어프레임이며 실제 메시지는 전송되지 않습니다.</p></form></section>
    </div>
  </div>`;
}

function currentRoute() {
    const path = decodeURIComponent(location.hash.replace(/^#\/?/, "")).split("/").filter(Boolean);
    if (!path.length || path[0] === "main") return { page: "main" };
    if (path[0] === "work" && path[1]) return { page: "detail", slug: path[1] };
    return { page: path[0] };
}

let skipCinematicIntroOnce = false;

document.addEventListener("click", (event) => {
    const homeLink = event.target.closest('a.brand[href="#/main"], .brand');
    if (homeLink && currentRoute().page !== "main") {
        skipCinematicIntroOnce = true;
    }
});

function startCinematicIntro() {
    if (skipCinematicIntroOnce) {
        skipCinematicIntroOnce = false;
        return null;
    }

    const heroCopy = app.querySelector(".hero-copy");
    const heroTitle = app.querySelector("#hero-title");
    const gsap = window.gsap;

    if (!heroCopy || !heroTitle || !gsap || prefersReducedMotion.matches) {
        return null;
    }

    // THE ABYSS 제목의 실제 텍스트 노드만 분리
    const titleTextNode = [...heroTitle.childNodes].find(
        (node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim().length > 0,
    );

    if (!titleTextNode) return null;

    const originalTitle = titleTextNode.textContent.trim();
    const characters = Array.from(originalTitle);

    const titleScramble = document.createElement("span");
    titleScramble.className = "ancient-title-scramble";

    const titleChars = characters.map((character) => {
        const span = document.createElement("span");
        span.className = "ancient-title-char";
        span.textContent = /\s/.test(character) ? "\u00A0" : character;
        span.setAttribute("aria-hidden", "true");
        titleScramble.append(span);
        return span;
    });

    heroTitle.setAttribute("aria-label", originalTitle);
    titleTextNode.replaceWith(titleScramble);

    const intro = document.createElement("div");
    intro.className = "cinematic-intro";
    intro.setAttribute("aria-hidden", "true");

    const sharkVideo = document.createElement("video");
    sharkVideo.className = "cinematic-intro__shark";
    sharkVideo.autoplay = false;
    sharkVideo.muted = true;
    sharkVideo.defaultMuted = true;
    sharkVideo.playsInline = true;
    sharkVideo.preload = "auto";
    sharkVideo.setAttribute("muted", "");
    sharkVideo.setAttribute("playsinline", "");
    sharkVideo.setAttribute("aria-hidden", "true");
    sharkVideo.tabIndex = -1;
    sharkVideo.src = "./asset/video/abyss/megalodon-approach.mp4";
    sharkVideo.load();

    const colorGrade = document.createElement("div");
    colorGrade.className = "cinematic-intro__color-grade";

    const light = document.createElement("div");
    light.className = "cinematic-intro__light";

    const veil = document.createElement("div");
    veil.className = "cinematic-intro__veil";

    const revealTargets = [
        document.querySelector(".site-header"),
        app,
        document.querySelector(".site-footer"),
    ].filter(Boolean);

    intro.append(sharkVideo, colorGrade, light, veil);
    document.body.append(intro);
    document.body.classList.add("is-cinematic-intro");

    const backgroundOverlay = document.querySelector(".main-background-overlay");

    let disposed = false;
    let timeline;

    const cleanup = () => {
        if (disposed) return;
        disposed = true;

        timeline?.kill();

        sharkVideo.pause();
        sharkVideo.removeAttribute("src");
        sharkVideo.load();
        intro.remove();

        document.body.classList.remove("is-cinematic-intro");
        document.body.classList.remove("is-cinematic-intro-reveal");

        gsap.set(revealTargets, {
            clearProps: "opacity,visibility",
        });

        gsap.set(heroTitle, {
            clearProps: "opacity,visibility",
        });

        if (mainBackgroundVideo) {
            gsap.set(mainBackgroundVideo, { opacity: 0.88 });
        }

        if (backgroundOverlay) {
            gsap.set(backgroundOverlay, { opacity: 0.36 });
        }

        if (currentRoute().page === "main") startScrollCueAnimation();
    };

    const fadeUnavailableShark = () => {
        if (!disposed) {
            gsap.to(sharkVideo, {
                autoAlpha: 0,
                duration: 0.3,
                overwrite: true,
            });
        }
    };

    sharkVideo.addEventListener("error", fadeUnavailableShark);
    sharkVideo.addEventListener("ended", () => sharkVideo.pause(), {
        once: true,
    });

    const playSharkVideo = () => {
        if (disposed) return;

        sharkVideo.autoplay = true;

        const playback = sharkVideo.play();
        if (playback?.catch) {
            playback.catch(fadeUnavailableShark);
        }
    };

    gsap.set(sharkVideo, {
        autoAlpha: 0,
        scale: 1.06,
    });

    gsap.set(light, { opacity: 0 });
    gsap.set(veil, { opacity: 0.5 });
    gsap.set(heroTitle, { autoAlpha: 0 });

    if (mainBackgroundVideo) {
        gsap.set(mainBackgroundVideo, { opacity: 0.48 });
    }

    if (backgroundOverlay) {
        gsap.set(backgroundOverlay, { opacity: 0.66 });
    }

    timeline = gsap.timeline({
        onComplete: cleanup,
    });

    // 기존 배경 및 상어 영상 타이밍 유지
    timeline.to(
        mainBackgroundVideo,
        {
            opacity: 0.88,
            duration: 3,
            ease: "power2.out",
        },
        0,
    );

    timeline.to(
        backgroundOverlay,
        {
            opacity: 0.36,
            duration: 3,
            ease: "power2.out",
        },
        0,
    );

    timeline.to(
        veil,
        {
            opacity: 0.28,
            duration: 3,
            ease: "power2.out",
        },
        0,
    );

    timeline.to(
        light,
        {
            opacity: 0.72,
            duration: 3,
            ease: "sine.out",
        },
        0,
    );

    timeline.call(playSharkVideo, [], 3);

    timeline.to(
        sharkVideo,
        {
            autoAlpha: 0.82,
            scale: 1,
            duration: 1.1,
            ease: "power2.out",
        },
        3,
    );

    timeline.to(
        sharkVideo,
        {
            scale: 1.025,
            duration: 3.9,
            ease: "none",
        },
        4.1,
    );

    // 기존 암전 및 메인 화면 등장 타이밍
    timeline.to(
        sharkVideo,
        {
            autoAlpha: 0,
            duration: 0.8,
            ease: "power1.out",
        },
        11,
    );

    timeline.to(
        light,
        {
            opacity: 0,
            duration: 1.2,
            ease: "power3.out",
        },
        11,
    );

    timeline.to(
        veil,
        {
            opacity: 0,
            duration: 1.6,
            ease: "power3.out",
        },
        11,
    );

    timeline.to(
        colorGrade,
        {
            opacity: 0,
            duration: 1.6,
            ease: "power3.out",
        },
        11,
    );

    timeline.call(
        () => {
            document.body.classList.add("is-cinematic-intro-reveal");
        },
        [],
        11,
    );

    timeline.fromTo(
        revealTargets,
        { autoAlpha: 0 },
        {
            autoAlpha: 1,
            duration: 2,
            ease: "power3.out",
        },
        11,
    );

    // 고대 문자 등장
    const ancientSymbols = Array.from("ᚠᚢᚦᚨᚱᚲᛉᛟᛞᚷᚹᚺᛃᛇᛈᛊᛏᛒᛖᛗᛚᛜ");

    const randomSymbol = () => ancientSymbols[Math.floor(Math.random() * ancientSymbols.length)];

    timeline.call(
        () => {
            titleChars.forEach((span, index) => {
                span.textContent = /\s/.test(characters[index]) ? "\u00A0" : randomSymbol();
            });
        },
        [],
        11,
    );

    timeline.to(
        heroTitle,
        {
            autoAlpha: 1,
            duration: 0.2,
        },
        11,
    );

    // 왼쪽부터 한 글자씩 원래 제목으로 해독
    const decodeStart = 11;

    characters.forEach((character, index) => {
        if (/\s/.test(character)) return;

        const state = { progress: 0 };
        const span = titleChars[index];

        timeline.to(
            state,
            {
                progress: 1,
                duration: 1.15,
                ease: "none",

                onStart: () => {
                    span.classList.add("is-decoding");
                },

                onUpdate: () => {
                    if (state.progress >= 1) {
                        span.textContent = character;
                    } else {
                        span.textContent = randomSymbol();
                    }
                },

                onComplete: () => {
                    span.textContent = character;
                    span.classList.remove("is-decoding");
                },
            },
            decodeStart + 0.25 + index * 0.13,
        );
    });

    // 모든 글자가 해독된 뒤 제목을 세로로 늘리고 가로로 압축
    const lastDecodeEnd = decodeStart + 0.25 + (characters.length - 1) * 0.13 + 1.15;

    timeline.to(
        titleScramble,
        {
            scaleX: 0.82,
            scaleY: 1.22,
            letterSpacing: "-0.025em",
            duration: 1.15,
            ease: "power2.out",
        },
        lastDecodeEnd,
    );

    return cleanup;
}

let slashCardResizeObserver = null;

function stopScrollCueAnimation() {
    scrollCueTimers.forEach((timer) => window.clearTimeout(timer));
    scrollCueTimers.clear();
    app.querySelectorAll(".scroll-cue-carrier").forEach((bubble) => bubble.remove());
}

function startScrollCueAnimation() {
    stopScrollCueAnimation();
    const cue = app.querySelector(".hero-shell .scroll-cue");
    const track = cue?.querySelector(".scroll-cue-track");
    if (!cue || !track) return;

    const phrase = "SCROLL TO EXPLORE ↓";
    track.replaceChildren();
    cue.setAttribute("aria-label", phrase);
    const slots = Array.from(phrase, (character) => {
        const slot = document.createElement("span");
        slot.className = `scroll-cue-letter${character === " " ? " is-space" : ""}`;
        const finalLetter = document.createElement("span");
        finalLetter.className = "scroll-cue-final-letter";
        finalLetter.textContent = character === " " ? "\u00a0" : character;
        slot.append(finalLetter);
        track.append(slot);
        return slot;
    });

    if (scrollCueCompleted) {
        slots.forEach((slot) => slot.classList.add("is-formed"));
        return;
    }

    if (prefersReducedMotion.matches) {
        slots.forEach((slot) => slot.classList.add("is-formed"));
        scrollCueCompleted = true;
        return;
    }

    let sequenceIndex = 0;
    slots.forEach((slot, index) => {
        if (phrase[index] === " ") return;
        const delay = sequenceIndex * (440 + Math.random() * 120);
        sequenceIndex += 1;
        const timer = window.setTimeout(() => {
            scrollCueTimers.delete(timer);
            if (!cue.isConnected || !document.body.classList.contains("is-main")) return;

            const bubble = document.createElement("span");
            bubble.className = "scroll-cue-carrier";
            const riseDuration = 1200 + Math.random() * 350;
            const baseBubbleSize = Math.min(54, Math.max(48, window.innerWidth * 0.042));
            const bubbleSize = Math.min(56, baseBubbleSize + Math.random() * 2);
            bubble.style.setProperty("--cue-bubble-size", `${bubbleSize}px`);
            bubble.style.setProperty("--cue-drift-a", `${(Math.random() - 0.5) * 10}px`);
            bubble.style.setProperty("--cue-drift-b", `${(Math.random() - 0.5) * 12}px`);
            bubble.style.setProperty("--cue-drift-c", `${(Math.random() - 0.5) * 10}px`);
            bubble.style.setProperty("--cue-drift-d", `${(Math.random() - 0.5) * 12}px`);
            bubble.style.setProperty("--cue-rise-duration", `${riseDuration}ms`);
            const slotHeight = slot.getBoundingClientRect().height;
            bubble.style.setProperty("--cue-arrival-bottom", `${(slotHeight - bubbleSize) / 2}px`);
            bubble.style.setProperty(
                "--cue-rise-offset",
                `${-(128 + (slotHeight - bubbleSize) / 2)}px`,
            );
            const bubbleSurface = document.createElement("span");
            bubbleSurface.className = "scroll-cue-bubble-surface";
            const carriedLetter = document.createElement("span");
            carriedLetter.className = "scroll-cue-carried-letter";
            carriedLetter.textContent = phrase[index];
            bubbleSurface.append(carriedLetter);
            bubble.append(bubbleSurface);
            slot.append(bubble);

            bubble.addEventListener(
                "animationend",
                (event) => {
                    if (event.target !== bubble) return;
                    bubble.remove();
                    slot.classList.add("is-formed");
                    if (
                        slots.every((item, i) =>
                            phrase[i] === " " || item.classList.contains("is-formed")
                        )
                    ) {
                        scrollCueCompleted = true;
                    }
                },
                { once: true },
            );
        }, delay);
        scrollCueTimers.add(timer);
    });
}

function setupMainSlashCards() {
    slashCardResizeObserver?.disconnect();
    slashCardResizeObserver = null;
    if (prefersReducedMotion.matches) return;

    const cards = app.querySelectorAll(".hero-shell .info-card.slash-card");
    const updateCut = (card) => {
        const { width, height } = card.getBoundingClientRect();
        if (!width || !height) return;
        // The cut follows the existing 28deg vertical blade exactly.
        const halfWidth = Math.tan((28 * Math.PI) / 180) * (height / 2);
        card.style.setProperty("--slash-cut-top", `${50 + (halfWidth / width) * 100}%`);
        card.style.setProperty("--slash-cut-bottom", `${50 - (halfWidth / width) * 100}%`);
    };

    cards.forEach((card) => {
        const content = card.querySelector(":scope > .slash-card-content");
        if (!content) return;
        card.classList.add("is-split-ready");

        const stage = document.createElement("div");
        stage.className = "slash-slice-stage";
        stage.setAttribute("aria-hidden", "true");
        stage.inert = true;

        const cardStyle = getComputedStyle(card);
        ["left", "right"].forEach((side) => {
            const slice = document.createElement("div");
            slice.className = `slash-slice slash-slice--${side}`;
            const surface = document.createElement("div");
            surface.className = "slash-slice-surface";
            surface.style.background = cardStyle.background;
            surface.style.border = cardStyle.border;
            surface.style.borderRadius = cardStyle.borderRadius;
            surface.style.boxShadow = cardStyle.boxShadow;
            surface.style.backdropFilter = cardStyle.backdropFilter;
            surface.style.webkitBackdropFilter = cardStyle.webkitBackdropFilter;

            const copy = content.cloneNode(true);
            copy.classList.add("slash-card-content-copy");
            copy.style.padding = cardStyle.padding;
            copy.setAttribute("aria-hidden", "true");
            copy.inert = true;
            copy.querySelector(".slash-card-title")?.classList.add("slash-slice-title");
            surface.append(copy);
            slice.append(surface);
            stage.append(slice);
        });
        card.append(stage);

        const seam = document.createElement("span");
        seam.className = "slash-card-seam";
        seam.setAttribute("aria-hidden", "true");
        seam.inert = true;
        card.append(seam);
        updateCut(card);
    });

    if ("ResizeObserver" in window) {
        slashCardResizeObserver = new ResizeObserver((entries) => {
            entries.forEach(({ target }) => updateCut(target));
        });
        cards.forEach((card) => slashCardResizeObserver.observe(card));
    }
}

function render() {
    stopScrollCueAnimation();
    slashCardResizeObserver?.disconnect();
    slashCardResizeObserver = null;
    if (careerCipherCleanup) {
        careerCipherCleanup();
        careerCipherCleanup = null;
    }
    if (cinematicIntroCleanup) {
        cinematicIntroCleanup();
        cinematicIntroCleanup = null;
    }
    const route = currentRoute();
    if (route.page !== "work") window.destroyTreasureChest?.();
    const isMainPage = route.page === "main";
    document.body.classList.toggle("is-main", isMainPage);
    document.body.classList.toggle(
        "has-ocean-background",
        ["ui-explain", "about", "profile", "work", "contact", "detail"].includes(route.page),
    );
    if (mainBackgroundVideo) {
        const source = mainBackgroundVideo.querySelector("source");
        if (isMainPage && source?.dataset.src) {
            if (!source.src) {
                source.src = source.dataset.src;
                mainBackgroundVideo.load();
            }
            const playback = mainBackgroundVideo.play();
            if (playback?.then) {
                playback
                    .then(() => document.body.classList.remove("is-background-video-unavailable"))
                    .catch(() => document.body.classList.add("is-background-video-unavailable"));
            }
        } else {
            mainBackgroundVideo.pause();
            if (source?.hasAttribute("src")) {
                source.removeAttribute("src");
                mainBackgroundVideo.load();
            }
        }
    }
    const pages = {
        main: homePage,
        "ui-explain": uiExplainPage,
        about: aboutPage,
        profile: profilePage,
        work: workPage,
        contact: contactPage,
    };
    app.innerHTML =
        route.page === "detail" ? detailPage(route.slug) : (pages[route.page] || homePage)();
    if (route.page === "work") {
        window.initTreasureChest?.(app);
    }
    if (isMainPage) setupMainSlashCards();
    if (route.page === "profile") careerCipherCleanup = setupCareerCipher();
    navLinks.forEach((link) => {
        const active =
            route.page === "detail" ? link.dataset.nav === "work" : link.dataset.nav === route.page;
        if (active) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
    });
    app.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });

    if (isMainPage) {
        bindHeroScrollFade();
        startTextDecode();
        cinematicIntroCleanup = startCinematicIntro();
        if (!cinematicIntroCleanup) startScrollCueAnimation();
    } else if (heroScrollFadeHandler) {
        window.removeEventListener("scroll", heroScrollFadeHandler);
        heroScrollFadeHandler = null;
    }
}

document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    activeCategory = button.dataset.category;
    app.innerHTML = workPage();

    window.initTreasureChest?.(app);
});

document.addEventListener("submit", (event) => {
    if (event.target.id !== "contact-form") return;
    event.preventDefault();
    const note = document.querySelector("#form-note");
    if (note)
        note.textContent = "입력 확인 완료 — 와이어프레임 단계라 메시지는 전송되지 않았습니다.";
});

window.addEventListener("hashchange", render);
render();

const bubbleLayer = document.querySelector(".bubble-layer");
const randomBetween = (min, max) => min + Math.random() * (max - min);
const randomInt = (min, max) => Math.floor(randomBetween(min, max + 1));

function randomBubbleSize() {
    return Math.random() < 0.78 ? randomBetween(3, 8) : randomBetween(9, 14);
}

function createBubble(container, className, options = {}) {
    const bubble = document.createElement("span");
    bubble.className = [className, options.variant && `bubble--${options.variant}`]
        .filter(Boolean)
        .join(" ");
    bubble.style.setProperty(
        "--bubble-x",
        `${randomBetween(options.minX ?? 0, options.maxX ?? 100)}%`,
    );
    bubble.style.setProperty(
        "--bubble-size",
        `${options.weightedSize ? randomBubbleSize() : randomBetween(options.minSize ?? 4, options.maxSize ?? 10)}px`,
    );
    bubble.style.setProperty(
        "--bubble-duration",
        `${randomBetween(options.minDuration ?? 7, options.maxDuration ?? 13)}s`,
    );
    const swayRange = options.swayRange;
    bubble.style.setProperty(
        "--bubble-drift-a",
        `${randomBetween(swayRange === undefined ? -16 : -swayRange * 0.5, swayRange === undefined ? 16 : swayRange * 0.5)}px`,
    );
    bubble.style.setProperty(
        "--bubble-drift-b",
        `${randomBetween(swayRange === undefined ? -24 : -swayRange * 0.7, swayRange === undefined ? 24 : swayRange * 0.7)}px`,
    );
    bubble.style.setProperty(
        "--bubble-drift-c",
        `${randomBetween(swayRange === undefined ? -20 : -swayRange * 0.6, swayRange === undefined ? 20 : swayRange * 0.6)}px`,
    );
    const sway = randomBetween(
        swayRange === undefined ? -34 : -swayRange,
        swayRange === undefined ? 34 : swayRange,
    );
    bubble.style.setProperty("--bubble-drift-end", `${sway}px`);
    bubble.style.setProperty(
        "--bubble-opacity",
        randomBetween(options.minOpacity ?? 0.32, options.maxOpacity ?? 0.5).toFixed(2),
    );
    container.append(bubble);
    bubble.addEventListener("animationend", () => bubble.remove(), { once: true });
    if (options.maxCount) {
        const ambientBubbles = container.querySelectorAll(".bubble");
        if (ambientBubbles.length > options.maxCount) ambientBubbles[0].remove();
    }
    return bubble;
}

let backgroundBubbleTimer;
const pendingAmbientBubbleTimers = new Set();
function randomBackgroundX(edgeOnly = false) {
    const side = Math.random() < 0.5;
    if (edgeOnly) return side ? randomBetween(3, 15) : randomBetween(85, 97);
    if (Math.random() < 0.7) return side ? randomBetween(4, 18) : randomBetween(82, 96);
    return randomBetween(72, 80);
}
function makeAmbientBubble(variant, x, options) {
    return createBubble(bubbleLayer, "bubble", {
        minX: x,
        maxX: x,
        variant,
        maxCount: 36,
        ...options,
    });
}
function createBubbleCluster() {
    const count = randomInt(3, 5);
    const centerX = randomBackgroundX(true);
    for (let index = 0; index < count; index += 1) {
        const timer = window.setTimeout(
            () => {
                pendingAmbientBubbleTimers.delete(timer);
                if (prefersReducedMotion.matches || document.hidden || !bubbleLayer) return;
                makeAmbientBubble("cluster", centerX + randomBetween(-1.8, 1.8), {
                    minSize: 3,
                    maxSize: 7,
                    minDuration: 11,
                    maxDuration: 18,
                    minOpacity: 0.28,
                    maxOpacity: 0.44,
                    swayRange: 22,
                });
            },
            index === 0 ? 0 : randomBetween(90, 260) * index,
        );
        pendingAmbientBubbleTimers.add(timer);
    }
}
function scheduleBackgroundBubble() {
    if (prefersReducedMotion.matches || !bubbleLayer) return;
    backgroundBubbleTimer = window.setTimeout(
        () => {
            if (!document.hidden) {
                const roll = Math.random();
                if (roll < 0.12) {
                    createBubbleCluster();
                } else if (roll < 0.17) {
                    const x = randomBackgroundX(true);
                    makeAmbientBubble("large", x, {
                        minSize: 28,
                        maxSize: 46,
                        minDuration: 22,
                        maxDuration: 30,
                        minOpacity: 0.16,
                        maxOpacity: 0.28,
                        swayRange: 18,
                    }).style.setProperty("--bubble-blur", `${randomBetween(0.35, 0.8)}px`);
                } else if (roll < 0.42) {
                    makeAmbientBubble("medium", randomBackgroundX(), {
                        minSize: 10,
                        maxSize: 19,
                        minDuration: 15,
                        maxDuration: 23,
                        minOpacity: 0.28,
                        maxOpacity: 0.44,
                        swayRange: 30,
                    });
                } else {
                    makeAmbientBubble("small", randomBackgroundX(), {
                        weightedSize: true,
                        minDuration: 10,
                        maxDuration: 18,
                        minOpacity: 0.32,
                        maxOpacity: 0.5,
                        swayRange: 38,
                    });
                }
            }
            scheduleBackgroundBubble();
        },
        randomBetween(360, 1120),
    );
}
function stopBackgroundBubbles() {
    window.clearTimeout(backgroundBubbleTimer);
    backgroundBubbleTimer = undefined;
    pendingAmbientBubbleTimers.forEach((timer) => window.clearTimeout(timer));
    pendingAmbientBubbleTimers.clear();
    bubbleLayer?.replaceChildren();
}

if (!prefersReducedMotion.matches) {
    scheduleBackgroundBubble();
    const hoverNavLinks = document.querySelectorAll(".global-nav a[data-nav]");
    const hoverBubbleStates = [];
    hoverNavLinks.forEach((link) => {
        const state = { link, active: false, timer: undefined, emit: undefined };
        state.emit = () => {
            if (!state.active || prefersReducedMotion.matches || !link.matches(":hover")) return;
            const bubbleCount = randomInt(1, 2);
            for (let index = 0; index < bubbleCount; index += 1) {
                createBubble(link, "nav-bubble", {
                    minX: 8,
                    maxX: 92,
                    minSize: 9,
                    maxSize: 14,
                    minDuration: 1.15,
                    maxDuration: 2.35,
                    minOpacity: 0.54,
                    maxOpacity: 0.7,
                });
            }
            state.timer = window.setTimeout(state.emit, randomBetween(400, 800));
        };
        hoverBubbleStates.push(state);
        link.addEventListener("pointerenter", () => {
            if (prefersReducedMotion.matches || state.active) return;
            state.active = true;
            state.emit();
        });
        link.addEventListener("pointerleave", () => {
            state.active = false;
            window.clearTimeout(state.timer);
            state.timer = undefined;
        });
    });
    prefersReducedMotion.addEventListener("change", (event) => {
        if (event.matches) {
            stopBackgroundBubbles();
            hoverBubbleStates.forEach((state) => {
                state.active = false;
                window.clearTimeout(state.timer);
                state.timer = undefined;
                state.link.querySelectorAll(".nav-bubble").forEach((bubble) => bubble.remove());
            });
        } else {
            scheduleBackgroundBubble();
            hoverBubbleStates.forEach((state) => {
                if (state.link.matches(":hover")) {
                    state.active = true;
                    state.emit();
                }
            });
        }
    });
} else {
    bubbleLayer?.remove();
}

function uiExplainPage() {
    return `
        <section class="ui-explain">
            <header class="ui-explain__header">
                <span>01 / UI EXPLAIN</span>
                <h2>MEGALODON × BLADE NINJA</h2>
                <p>한 번 물면 끝까지 놓지 않는 메갈로돈의 집요함과, 칼을 쓰는 닌자(忍者)의 인내심·끈기를 제 태도와 모션 감각에 담았습니다.</p>
            </header>

            <div class="ui-explain__grid">
                <div class="ui-explain__panel">
                    <div>01 / WHY MEGALODON × BLADE NINJA</div>
                    <div class="ui-explain__media-box">
                        <img src="./asset/img/메갈로돈과 무인의 칼.png" alt="메갈로돈과 칼을 쓰는 닌자 비주얼">
                    </div>
                    <p>상어가 먹이를 끝까지 물고 뼈까지 씹어먹듯, 한 번 맡은 일은 끝까지 물고 늘어져 마무리합니다. 여기에 닌자(忍者)가 지닌 인내심과 끈기를 중심에 두고, 칼을 쓰는 닌자의 날카롭고 절제된 궤적을 모션으로 풀어냈습니다.</p>
                </div>

                <div class="ui-explain__panel">
                    <div>02 / MEANING & MOTION</div>
                    <div class="ui-explain__item">
                        <h3>메갈로돈 — 끝까지 물고 늘어지는 실행력</h3>
                        <p>한 번 잡은 목표나 과제를 중간에 놓지 않고 끝까지 밀어붙여 완성하는 집요함을 담았습니다. 흔들리지 않는 기준과 완수력을 나타냅니다.</p>
                    </div>
                    <div class="ui-explain__item">
                        <h3>칼을 쓰는 닌자(忍者) — 인내심과 끈기</h3>
                        <p>본질은 한자 忍者가 뜻하는 강한 인내심과 끈기이며, 칼을 쓰는 닌자의 정확하고 흐트러짐 없는 움직임으로 그 결을 표현했습니다. 과정을 끝까지 버티고 다듬어 내는 태도를 보여줍니다.</p>
                    </div>
                </div>
            </div>
        </section>
    `;
}
