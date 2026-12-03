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

## Credits

> **학생 과제용 가상 페이지 · 공식 아님**  
> 본 프로젝트는 교육 및 학생 과제용으로 제작된 비공식 페이지이며, 한국맥도날드와 제휴하거나 승인받은 공식 웹사이트가 아닙니다.

- **내가 한 일**: 프로젝트 주제 및 핵심 기능 기획, 한국맥도날드 실제 레시피 및 추가 토핑 불가 규정 검수, 미니 뽑기 UI 전환·한글화·모바일 가로 밀림 수정·이미지 용량 최적화 및 GitHub Pages 배포 문제 해결 요청·검수
- **AI가 한 일**: React + TypeScript 웹 애플리케이션 구조 설계 및 구현, 2D/3D SVG 버거 아트워크·뽑기 기계 인터랙션 제작, 영양 계산기·매장 찾기 UI 구현, 반응형 스타일 및 GitHub Actions 배포 워크플로 작성
- **출처**: 메뉴명, 표준 레시피, 영양성분표, 알레르기 유발 물질 및 매장 정보는 한국맥도날드 공식 홈페이지([mcdonalds.co.kr](https://www.mcdonalds.co.kr)) 공개 자료를 참고했습니다.
- **AI로 만든 이미지 표시**: 사이트에 사용된 사진 4장(`big_mac_real_*.jpg`, `best_burger_grill_*.jpg`, `mcdelivery_table_*.jpg`, `happy_meal_toys_*.jpg`)은 모두 AI로 생성한 이미지이며, 공식 브랜드 촬영 사진이 아닙니다.

