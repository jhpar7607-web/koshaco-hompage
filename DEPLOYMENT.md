# 🚀 배포 준비 가이드

## 배포 전 확인 사항

### ✅ 완료된 항목
- [x] 프로젝트 구조 및 데이터 정의
- [x] 네비게이션 및 헤더 개설
- [x] 레이아웃 및 UI/UX 개선 (반응형)
- [x] 이미지/로고 자산 지원 통합
- [x] WCAG 접근성 검증 완료
- [x] 성능 최적화 (CSS minify, sitemap, robots.txt)
- [x] 프로덕션 빌드 테스트 성공

---

## 배포 단계별 진행

### 1️⃣ GitHub 저장소 생성 및 설정

**필요 작업:**
```bash
# 1. GitHub에서 새 저장소 생성
# 저장소명: koshaco-homepage
# 공개/비공개: 공개 (GitHub Pages 사용 예정)

# 2. 로컬 저장소에 원본 추가
git remote add origin https://github.com/YOUR_USERNAME/koshaco-homepage.git

# 3. 브랜치명을 main으로 변경 (GitHub Pages 배포 기본값)
git branch -M main

# 4. 원본으로 푸시
git push -u origin main
```

**GitHub 저장소 URL:** `https://github.com/YOUR_USERNAME/koshaco-homepage`

---

### 2️⃣ GitHub Pages 활성화

**설정 단계:**
1. GitHub 저장소 → Settings → Pages
2. Source: Deploy from a branch
3. Branch: main / Folder: (root) 선택
4. Save

**또는 GitHub Actions 사용 (권장):**
- 이미 `.github/workflows/deploy.yml`이 구성되어 있습니다
- `main` 브랜치에 푸시할 때마다 자동 배포

---

### 3️⃣ 사용자 정의 도메인 설정 (선택)

**도메인이 있는 경우:**
1. Settings → Pages → Custom domain 입력
2. DNS 레코드 확인 및 설정
3. HTTPS 자동 활성화 대기

**설정 예시:**
- 도메인: `koshaco.com`
- CNAME 레코드: `koshaco.com` → `YOUR_USERNAME.github.io`

---

### 4️⃣ GitHub Actions 배포 자동화

**현재 설정:**
- 워크플로우: `.github/workflows/deploy.yml`
- 트리거: `main` 또는 `master` 브랜치 푸시
- 자동 배포: GitHub Pages

**배포 확인:**
1. GitHub 저장소 → Actions 탭 확인
2. 빌드 및 배포 로그 검토
3. 배포 완료 후 URL 방문: `https://YOUR_USERNAME.github.io/koshaco-homepage`

---

### 5️⃣ 프로덕션 URL 확인

배포 후 접속 가능한 URL:
- **GitHub Pages (기본):** `https://YOUR_USERNAME.github.io/koshaco-homepage`
- **사용자 정의 도메인:** `https://koshaco.com` (설정 시)

---

## 로컬 프로덕션 빌드 검증

```bash
# 빌드 실행
npm run build

# 결과 확인 (_site 폴더)
ls -la _site/

# 빌드 파일 크기 확인
du -sh _site/
```

**빌드 결과 체크:**
- ✅ `_site/index.html` (홈 페이지)
- ✅ `_site/pages/*/index.html` (각 페이지)
- ✅ `_site/styles/tailwind.css` (CSS, minified)
- ✅ `_site/assets/` (로고, 이미지)
- ✅ `_site/sitemap.xml` (SEO)
- ✅ `_site/robots.txt` (검색 엔진)

---

## 배포 후 체크리스트

- [ ] GitHub 저장소에 정상 푸시됨
- [ ] GitHub Actions 빌드 성공
- [ ] GitHub Pages 배포 완료
- [ ] 배포된 사이트 접속 확인
- [ ] 모든 페이지 정상 로드
- [ ] 이미지 및 스타일 적용됨
- [ ] 모바일 반응형 작동
- [ ] 검색 엔진 크롤링 확인 (sitemap, robots.txt)

---

## 환경 변수 설정 (필요 시)

GitHub Pages 배포에 특별한 환경 변수는 필요하지 않습니다.
필요 시 `.github/workflows/deploy.yml`에 다음 추가:

```yaml
env:
  NODE_OPTIONS: --max-old-space-size=4096
```

---

## 문제 해결

| 문제 | 해결 방법 |
|------|----------|
| 빌드 실패 | GitHub Actions → Actions 탭 → 로그 확인 |
| 페이지 미표시 | GitHub Pages 설정 → Source 확인 (main 브랜치) |
| 스타일 미적용 | CSS 파일 경로 확인 (`/styles/tailwind.css`) |
| 도메인 연결 안됨 | DNS 설정 및 CNAME 레코드 확인 |

---

## 배포 완료 후

1. **모니터링 설정:**
   - GitHub 저장소 활동 모니터링
   - 배포 로그 정기 확인

2. **콘텐츠 업데이트:**
   ```bash
   git add .
   git commit -m "Update content"
   git push origin main
   ```

3. **버전 관리:**
   - 태그 생성: `git tag -a v1.0.0 -m "Release v1.0.0"`
   - 태그 푸시: `git push origin v1.0.0`

---

**배포 준비 완료! 🎉**
