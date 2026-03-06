module.exports = {
  name: "KOSHACO",
  title: "KOSHACO - Global Trading Company",
  description: "글로벌 비철금속, 섬유, 무역 전문 회사 | Non-ferrous metals, Textiles, Trading",
  url: "https://koshaco.com",
  language: "ko",
  
  // 회사 정보
  company: {
    name: "KOSHACO",
    fullName: "코샤코 주식회사",
    logo: "/assets/logos/koshaco-logo.png",    // 헤더/푸터용 로고
    favicon: "/assets/logos/favicon.ico",   // 파비콘 경로
    established: "2010",
    description: "신뢰와 효율성을 바탕으로 글로벌 시장에서 선두적인 역할을 하는 종합 무역회사입니다.",
    
    // 연락처
    contact: {
      email: "info@koshaco.com",
      phone: {
        main: "+82-2-XXXX-XXXX",
        fax: "+82-2-XXXX-XXXX"
      },
      address: {
        main: "서울특별시 강남구 역삼동\nKOSHACO Building",
        zipcode: "06000"
      },
      businessHours: {
        weekday: "09:00 ~ 18:00",
        saturday: "09:00 ~ 13:00",
        closed: "일요일, 공휴일"
      }
    },
    
    // 사업 분야
    business: [
      {
        id: "non-ferrous",
        name: "비철금속",
        nameEn: "Non-Ferrous Metals",
        icon: "⚙️",
        description: "고품질의 비철금속 제품을 세계 여러 시장에 공급합니다.",
        items: [
          "구리 및 구리 합금 (99.99% 순도)",
          "알루미늄 주괴 및 제품",
          "아연 판재 및 잉곳"
        ]
      },
      {
        id: "textile",
        name: "섬유",
        nameEn: "Textile",
        icon: "🧵",
        description: "다양한 섬유 소재와 솔루션을 제공하여 글로벌 의류 산업을 지원합니다.",
        items: [
          "면 혼합 원단",
          "폴리에스터 원단",
          "기술 섬유 (Technical Textiles)"
        ]
      },
      {
        id: "trade",
        name: "무역",
        nameEn: "Trading",
        icon: "🌐",
        description: "국제 무역 및 물류 서비스를 통해 글로벌 공급망을 효율적으로 관리합니다.",
        items: [
          "수출입 중개 및 브로커링",
          "해상 및 항공 운송",
          "통관 및 인증 지원"
        ]
      }
    ],
    
    // 핵심가치
    values: [
      {
        title: "신뢰",
        icon: "🤝",
        description: "투명한 거래와 약속이행으로 신뢰관계를 구축합니다"
      },
      {
        title: "효율성",
        icon: "⚡",
        description: "최적화된 프로세스로 빠르고 정확한 서비스를 제공합니다"
      },
      {
        title: "글로벌",
        icon: "🌍",
        description: "국제적 네트워크와 파트너십으로 세계 시장을 리드합니다"
      }
    ]
  },
  
  // 네비게이션
  navigation: [
    { title: "홈", url: "/" },
    { title: "회사소개", url: "/about/" },
    { title: "사업분야", url: "/business/" },
    { title: "글로벌 네트워크", url: "/network/" },
    { title: "제품", url: "/products/" },
    { title: "뉴스", url: "/news/" },
    { title: "문의", url: "/contact/" }
  ],
  
  // 푸터 정보
  footer: {
    sections: [
      {
        title: "회사정보",
        links: [
          { text: "회사소개", url: "/about/" },
          { text: "채용정보", url: "#careers" },
          { text: "사업 영역", url: "/business/" }
        ]
      },
      {
        title: "서비스",
        links: [
          { text: "제품", url: "/products/" },
          { text: "글로벌 네트워크", url: "/network/" },
          { text: "뉴스", url: "/news/" }
        ]
      },
      {
        title: "고객 지원",
        links: [
          { text: "문의", url: "/contact/" },
          { text: "FAQ", url: "#faq" },
          { text: "기술 지원", url: "#support" }
        ]
      }
    ],
    copyright: "© 2026 KOSHACO. All rights reserved.",
    social: [
      { platform: "LinkedIn", url: "#" },
      { platform: "Facebook", url: "#" },
      { platform: "Twitter", url: "#" }
    ]
  },
  
  // 글로벌 네트워크
  network: {
    regions: [
      {
        name: "🌏 아시아",
        countries: ["한국 (서울, 부산)", "중국 (상하이, 선전)", "일본 (도쿄, 오사카)", "싱가포르"]
      },
      {
        name: "🌍 유럽",
        countries: ["독일 (함부르크, 프랑크푸르트)", "영국 (런던)", "네덜란드 (암스테르담)"]
      },
      {
        name: "🌎 북미",
        countries: ["미국 (뉴욕, 로스앤젤레스)", "캐나다 (토론토)", "멕시코"]
      },
      {
        name: "📍 기타 지역",
        countries: ["호주", "브라질", "중동 지역", "아프리카"]
      }
    ]
  },
  
  // 최신 뉴스
  news: [
    {
      date: "2026-03-06",
      title: "신규 홈페이지 오픈",
      excerpt: "KOSHACO 신규 홈페이지가 공식 오픈되었습니다. 개선된 사용성과 더욱 편의적인 정보 접근이 가능합니다.",
      category: "공지"
    },
    {
      date: "2026-02-15",
      title: "중국 지사 확대",
      excerpt: "상하이 지사의 운영 체계를 확대하여 더욱 신속한 서비스를 제공하게 되었습니다.",
      category: "뉴스"
    },
    {
      date: "2026-01-10",
      title: "환경 친화적 제품 라인 추가",
      excerpt: "지속 가능성을 위해 환경 친화적 섬유 제품을 새로 추가했습니다.",
      category: "제품"
    }
  ]
};
