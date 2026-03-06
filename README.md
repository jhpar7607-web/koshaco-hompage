# KOSHACO 홈페이지

현대적이고 반응형 웹사이트를 구현한 코샤코 공식 홈페이지입니다.

## 📋 프로젝트 정보

- **기술 스택**: Eleventy (11ty), Tailwind CSS, Nunjucks
- **호스팅**: GitHub Pages (준비 예정)
- **상태**: 🟢 개발 중

## 📁 프로젝트 구조

```
koshaco-homepage/
├── src/
│   ├── _includes/       # Nunjucks 레이아웃 및 컴포넌트
│   ├── _data/          # 공통 데이터 (메뉴, 설정 등)
│   ├── pages/          # 페이지 파일 (index, about, business 등)
│   ├── styles/         # Tailwind CSS와 커스텀 스타일
│   └── assets/         # 이미지, 폰트 등 정적 자산
├── _site/              # 빌드 결과 (배포용)
├── .github/            # GitHub Actions 워크플로우 및 설정
├── .eleventy.js        # Eleventy 설정
├── tailwind.config.js  # Tailwind CSS 설정
└── postcss.config.js   # PostCSS 설정
```

## 🚀 시작하기

### 필수 요구사항
- Node.js 18+
- npm 또는 yarn

### 설치 및 실행

```bash
# 의존성 설치
npm install

# 개발 서버 & CSS 감시 시작 (localhost:8080)
npm run dev

# 프로덕션 빌드 (CSS minify 포함)
npm run build

# 빌드 결과 정리
npm run clean
```

CSS는 PostCSS와 Tailwind를 사용하며, `src/styles/tailwind.css`를 처리하여 `_site/styles/tailwind.css`로 출력합니다. 개발 시 `npm run dev`가 자동으로 컴파일합니다.

## 📄 페이지 목록

| 페이지 | 경로 | 설명 |
|--------|------|------|
| 홈 | `/` | 메인 페이지 |
| 회사소개 | `/about/` | KOSHACO 소개 및 비전 |
| 사업분야 | `/business/` | 비철금속, 섬유, 무역 사업 설명 |
| 글로벌 네트워크 | `/network/` | 국제 네트워크 정보 |
| 제품 | `/products/` | 주요 제품 포트폴리오 |
| 뉴스 | `/news/` | 소식 및 공지사항 |
| 문의 | `/contact/` | 고객 문의 양식 |

## 🎨 스타일링

- **Tailwind CSS** v3.3.0 - 유틸리티 기반 CSS 프레임워크
- **커스텀 CSS** - `src/styles/main.css`에서 추가 스타일 정의
- **색상 팔레트**:
  - Primary (진회색): `#1f2937`
  - Secondary (파란색): `#3b82f6`

## 🔄 개발 워크플로우

### 브랜칭 전략

```
main (프로덕션)
  ↑
  └─ develop (개발)
      ├─ feature/xxxx (기능 개발)
      ├─ fix/xxxx (버그 수정)
      └─ docs/xxxx (문서)
```

### Pull Request 프로세스

1. 새 브랜치 생성: `git checkout -b feature/your-feature`
2. 변경 사항 커밋: `git commit -am "Add feature"`
3. 브랜치 푸시: `git push origin feature/your-feature`
4. Pull Request 생성 및 리뷰 대기
5. 승인 후 머지

## 🔧 터크 항목 (이슈)

진행 중인 작업은 GitHub Issues에서 추적합니다.

### 우선순위
- 🔴 **긴급**: 즉시 해결 필요
- 🟡 **높음**: 현재 스프린트 내 완료
- 🟢 **일반**: 다음 스프린트 예정

## 📚 데이터 관리

`src/_data/` 폴더에 JSON 또는 JavaScript 파일로 공통 데이터 정의:

```javascript
// src/_data/metadata.js
module.exports = {
  name: "KOSHACO",
  email: "info@koshaco.com",
  ...
};
```

Nunjucks 템플릿에서 접근:
```nunjucks
{{ metadata.name }}
```

## �️ 이미지 및 로고 자산

- **경로**: `src/assets/` 아래에 저장됩니다.
  - `src/assets/logos/` : 회사 로고 (`koshaco-logo.png`), 파비콘 (`favicon.ico`) 등
  - `src/assets/images/` : 페이지별 이미지, 배경 등
- 이미지는 빌드 시 `_site/assets/...`로 그대로 복사됩니다. 프로젝트 초기에는 플레이스홀더 파일이 포함되어 있으므로 실제 로고/이미지로 교체하세요.
- `metadata.js`에 로고 및 파비콘 경로를 지정하면 템플릿에서 자동으로 사용됩니다.
## 🚀 성능 최적화

- **CSS**: Tailwind CSS를 빌드할 때 `--minify` 옵션을 사용해 불필요한 유틸리티를 제거하고 압축합니다.
- **사이트맵/로봇**: `sitemap.xml` 및 `robots.txt`가 자동 생성되어 검색 엔진 최적화에 도움을 줍니다.
- **HTML**: 현재 직접적인 HTML 압축은 활성화되어 있지 않지만, 추가 도구나 빌드 스텝으로 확장 가능합니다.
## �🚢 배포

GitHub Pages를 통해 자동으로 배포됩니다.

- **프로덕션**: `main` 브랜치 푸시 시 자동 배포
- **미리보기**: Pull Request시 자동 빌드 및 검사

## 📝 라이선스

© 2026 KOSHACO. All rights reserved.

## 👥 팀

- **개발**: AI Assistant (초기 구축)
- **디자인**: TBD
- **콘텐츠**: TBD
- **운영**: KOSHACO Team

## 💬 문의 및 피드백

문제 보고 또는 기능 요청은 GitHub Issues를 사용하세요.

---

**마지막 업데이트**: 2026년 3월 6일
