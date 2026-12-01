# 맥도날드 코리아 — 시그니처 메뉴 쇼케이스 & 매장 찾기

맥도날드 코리아 시그니처 7종 버거를 2D 일러스트·실사·3D 분해 뷰로 살펴보고, 미니 뽑기 버거 추천, 영양 비교, 전국 매장 찾기 기능을 제공하는 React + Vite 웹 애플리케이션입니다.

## GitHub Pages 배포 방법

이 저장소에는 GitHub Actions 자동 배포 워크플로(`.github/workflows/deploy.yml`)가 포함되어 있으며, GitHub Pages 하위 경로(`https://<아이디>.github.io/<저장소명>/`)에서도 이미지와 정적 리소스가 정상 동작하도록 상대 경로 빌드(`base: './'`)가 적용되어 있습니다.

1. 이 프로젝트 코드를 GitHub 저장소의 `main`(또는 `master`) 브랜치에 푸시합니다.
2. GitHub 저장소 상단 메뉴에서 **Settings → Pages**로 이동합니다.
3. **Build and deployment**의 **Source**를 **GitHub Actions**로 선택합니다.
4. 이후 `main`/`master` 브랜치에 푸시하거나 **Actions → Deploy to GitHub Pages → Run workflow**를 실행하면 자동으로 빌드 및 배포가 완료됩니다.

## 로컬 실행 및 빌드

```bash
npm install
npm run dev      # 개발 서버 실행
npm run build    # 프로덕션 빌드 (dist/ 생성)
npm run preview  # 빌드 결과 로컬 미리보기
```
