// VOL. 04 — I Know Kung Fu: SF 영화 × 미래 기술 3D 팝업북 데이터 (100% 일반 독자용)

export const BOOK_META = {
  vol: "VOL. 04",
  series: "1%의 미래 설계도 · 3D POP-UP EDITION",
  title: "I KNOW KUNG FU",
  subtitle: "SF 영화가 현실 기술이 되는 순간",
  years: "2026 — 2030",
  author: "INTERACTIVE 3D POP-UP BOOK"
};

export const SPREADS = [
  {
    id: 0,
    type: "cover",
    tab: "표지",
    audio: null
  },
  {
    id: 1,
    type: "map",
    tab: "전체 지도",
    audio: null,
    left: {
      kicker: "PROLOGUE · FULL POP-UP MAP",
      year: "2026–2030",
      title: "영화 속 상상이 현실이 되다",
      quote: "“미래는 어느 날 갑자기 오지 않는다. 영화 속 명장면 하나씩 현실로 걸어 나올 뿐이다.”",
      image: "./assets/cover.jpg",
      caption: "한눈에 보는 SF 영화 → 현실 기술 7대 연결고리"
    },
    right: {
      kicker: "TABLE OF CONTENTS · 7 CHAPTERS",
      title: "이 책에서 펼쳐지는 7가지 미래",
      items: [
        ["01", "매트릭스 (1999)", "에이전트 스킬 & 휴머노이드 VLA"],
        ["02", "아이언맨 (2008)", "자율 AI 에이전트 & AR 글래스"],
        ["03", "허 · Her (2013)", "0.3초 실시간 멀티모달 음성 AI"],
        ["04", "마이너리티 리포트 (2002)", "공간 UI 핸드 트래킹 & 초개인화"],
        ["05", "월-E (2008)", "노동 소멸 & 생각 주권의 싸움"],
        ["06", "블레이드 러너 2049", "실시간 3D 디지털 휴먼 아바타"],
        ["07", "공각기동대 · 아바타", "BCI & AI 외부 장기기억(제2의 뇌)"]
      ],
      tip: "마우스로 책을 360도 돌려보고, 하단 재생 버튼으로 한국어 성우 해설을 들어보세요."
    }
  },
  {
    id: 2,
    type: "chapter",
    popupId: "matrix",
    tab: "01 매트릭스",
    audio: "./audio/ch01.mp3",
    left: {
      kicker: "CHAPTER 01 · SF ARCHIVE",
      year: "1999",
      title: "매트릭스",
      quote: "“I know Kung Fu.” — 3초 만에 기술 다운로드",
      image: "./assets/ch01.jpg",
      desc: "오퍼레이터가 버튼을 누르면 3초 만에 헬기 조종법과 쿵푸를 뇌에 내려받아 곧바로 실행하는 명장면."
    },
    right: {
      kicker: "REALITY BRIDGE · 진행 중 80%",
      title: "에이전트 스킬 & 휴머노이드 VLA",
      sub: "로봇 1대 학습 → 전 세계 100만 대 즉시 복제",
      bullets: [
        "1999 상상: 인간 뇌에 케이블을 꽂아 3초 만에 기술을 다운로드",
        "2026 현실: AI 에이전트가 스킬을 갈아 끼우고, 휴머노이드가 동작을 클라우드로 복제",
        "2030 미래: 로봇 1대가 요리·간호를 익히면 100만 대가 3초 만에 똑같이 장착"
      ],
      tip: "필요할 때마다 전문 기능을 갈아 끼우는 AI 스킬이 매트릭스의 현실판입니다."
    }
  },
  {
    id: 3,
    type: "chapter",
    popupId: "ironman",
    tab: "02 아이언맨",
    audio: "./audio/ch02.mp3",
    left: {
      kicker: "CHAPTER 02 · SF ARCHIVE",
      year: "2008",
      title: "아이언맨",
      quote: "“자비스, 새 슈트 설계하고 시뮬레이션 돌려줘.”",
      image: "./assets/ch02.jpg",
      desc: "작업실에서 말 한마디로 자료 조사, 3D 시뮬레이션, 시스템 제어까지 총괄 지휘하는 전속 AI 비서."
    },
    right: {
      kicker: "REALITY BRIDGE · 진행 중 85%",
      title: "자율 AI 에이전트 & AR 글래스",
      sub: "노트북 한 대로 나만의 AI 팀을 지휘하는 시대",
      bullets: [
        "2008 상상: 억만장자 천재 한 명만 가질 수 있었던 전속 초지능 비서",
        "2026 현실: 누구나 노트북 한 대로 여러 AI 에이전트 팀에게 코딩·기획·영상 지시",
        "2030 미래: 가벼운 일상용 AR 안경을 쓰고 걸어가며 눈앞에서 결과물 검수"
      ],
      tip: "이제는 억만장자가 아니어도 나만의 '자비스 팀'을 직접 고용하는 시대입니다."
    }
  },
  {
    id: 4,
    type: "chapter",
    popupId: "her",
    tab: "03 허 (Her)",
    audio: "./audio/ch03.mp3",
    left: {
      kicker: "CHAPTER 03 · SF ARCHIVE",
      year: "2013",
      title: "허 (Her)",
      quote: "“목소리만으로 내 마음을 알아주는 AI, 사만다”",
      image: "./assets/ch03.jpg",
      desc: "화면도 몸체도 없이, 이어폰 너머의 목소리만으로 인간과 깊은 감정과 일상을 나누는 운영체제 AI."
    },
    right: {
      kicker: "REALITY BRIDGE · 이미 현실 95%",
      title: "초저지연 실시간 멀티모달 음성 AI",
      sub: "0.3초 응답 · 감정 톤 · 카메라 시각 동시 공유",
      bullets: [
        "2013 상상: 딱딱한 기계음 시절, 사람처럼 웃고 숨 쉬며 대화하는 음성 AI",
        "2026 현실: 0.3초 만에 자연스럽게 대답하고 카메라로 세상을 함께 보는 음성 AI 상용화",
        "2030 미래: 평생의 기억을 공유하며 멘토·비서 역할을 동시에 수행하는 동반자"
      ],
      tip: "음성 기술은 이미 도착했고, 이제는 '누가 내 기억과 맥락을 쥐느냐'의 싸움입니다."
    }
  },
  {
    id: 5,
    type: "chapter",
    popupId: "minority",
    tab: "04 마이너리티 리포트",
    audio: "./audio/ch04.mp3",
    left: {
      kicker: "CHAPTER 04 · SF ARCHIVE",
      year: "2002",
      title: "마이너리티 리포트",
      quote: "허공에 손을 휘저어 영상을 편집하고, 눈을 읽는 광고",
      image: "./assets/ch04.jpg",
      desc: "특수 장갑을 끼고 허공에서 영상을 끌어다 맞추고, 거리 전광판이 개인을 식별해 맞춤 광고를 띄우는 세계."
    },
    right: {
      kicker: "REALITY BRIDGE · 부분 현실 70%",
      title: "공간 UI 핸드 트래킹 & AI 초개인화",
      sub: "XR 손동작 인식 · 실시간 개인 맞춤형 AI 콘텐츠",
      bullets: [
        "2002 상상: 특수 장갑으로 투명 스크린을 조작하고 전광판이 이름을 부르는 미래",
        "2026 현실: 장갑 없이 카메라가 손끝을 읽고 알고리즘이 취향을 먼저 예측",
        "2030 미래: 시선·표정·맥락을 읽어 나만을 위한 화면이 실시간 생성되는 공간 웹"
      ],
      tip: "범죄 사전 예측 대신, '시청자가 0.1초 만에 반응할 화면 예측'으로 현실화되었습니다."
    }
  },
  {
    id: 6,
    type: "chapter",
    popupId: "walle",
    tab: "05 월-E",
    audio: "./audio/ch05.mp3",
    left: {
      kicker: "CHAPTER 05 · SF ARCHIVE",
      year: "2008",
      title: "월-E (WALL-E)",
      quote: "로봇이 모든 일을 대신하고, 인간은 의자에 누워 화면만 본다",
      image: "./assets/ch05.jpg",
      desc: "AI와 로봇이 식사·이동·노동을 100% 대신하자, 인간은 떠다니는 의자에 누워 스크린만 보며 퇴화하는 풍경."
    },
    right: {
      kicker: "REALITY BRIDGE · 다가오는 중 60%",
      title: "노동 소멸 · 기본소득 · 도파민 종속",
      sub: "총 든 로봇보다 훨씬 현실적인 디스토피아",
      bullets: [
        "2008 상상: 유쾌한 애니메이션으로 웃으며 봤던 '게으른 미래 인류' 풍자",
        "2026 현실: 숏폼 도파민 중독과 AI 자동화 실업 불안이 겹치며 가장 현실적인 경고로 부상",
        "2030 미래: 의자에 누워 소비만 하는 다수 vs AI를 설계·지휘하는 소수로 양극화"
      ],
      tip: "부자들의 하와이 벙커보다 중요한 건, 월-E 의자에 눕지 않는 '생각 주권'입니다."
    }
  },
  {
    id: 7,
    type: "chapter",
    popupId: "bladerunner",
    tab: "06 블레이드 러너",
    audio: "./audio/ch06.mp3",
    left: {
      kicker: "CHAPTER 06 · SF ARCHIVE",
      year: "2017",
      title: "블레이드 러너 2049",
      quote: "“내가 원하는 모든 걸 들어주는 홀로그램 동반자, 조이”",
      image: "./assets/ch06.jpg",
      desc: "고독한 주인공의 집에 투영되어 함께 식사하고 위로해 주는 초현실적 3D 인공지능 홀로그램 동반자."
    },
    right: {
      kicker: "REALITY BRIDGE · 진행 중 75%",
      title: "실시간 3D 디지털 휴먼 & 아바타",
      sub: "3D 가우시안 스플래팅 · 초실사 AI 캐릭터",
      bullets: [
        "2017 상상: 2049년에나 가능할 것 같았던 표정·감정 연기 홀로그램 캐릭터",
        "2026 현실: 가우시안 스플래팅과 실시간 영상 생성으로 웹·스마트폰에서 살아 움직임",
        "2030 미래: 교육·상담·엔터테인먼트·돌봄까지 실사급 3D AI 캐릭터가 일상화"
      ],
      tip: "영화 속 홀로그램 동반자는 이제 1인 크리에이터도 만들 수 있는 3D AI 캐릭터입니다."
    }
  },
  {
    id: 8,
    type: "chapter",
    popupId: "bci",
    tab: "07 공각기동대·아바타",
    audio: "./audio/ch07.mp3",
    left: {
      kicker: "CHAPTER 07 · SF ARCHIVE",
      year: "1995 / 2009",
      title: "공각기동대 · 아바타",
      quote: "뇌와 기계를 직접 잇고, 기억을 외부에 백업한다",
      image: "./assets/ch07.jpg",
      desc: "인간의 뇌신경이 네트워크에 직접 연결되고, 기억과 지식을 외부 장치에 저장·검색하며 원격 육체를 조종."
    },
    right: {
      kicker: "REALITY BRIDGE · 초기 단계 35%",
      title: "BCI (뉴럴링크) & AI 외부 장기기억",
      sub: "뇌파 커서 조작 + 나의 모든 기록을 기억하는 제2의 뇌",
      bullets: [
        "1995 상상: 뇌에 칩을 꽂아 생각만으로 기계를 조종하고 기억을 백업하는 사이버펑크",
        "2026 현실: 뇌 이식은 초기 단계지만, 내 기록을 기억하는 AI 외부 장기기억은 이미 가동 중",
        "2030+ 미래: 비침습 뇌파 인터페이스와 평생 기억 AI가 결합해 인간 인지를 확장"
      ],
      tip: "머리에 칩을 심지 않아도, 나의 경험과 지식을 기억하는 AI가 이미 '제2의 뇌'입니다."
    }
  }
];
