> **2026-11-28: READY 서비스는 [통합 포털 취업 준비 점검](https://portal.k-bigdata.kr/ready.html)으로 이관되었습니다. 이 저장소는 이전 버전 보존 및 리디렉션 용도이며 신규 학생 등록이나 정기 점검을 실행하지 않습니다.**

# READY

한국폴리텍대학 서울강서캠퍼스 빅데이터소프트웨어공학과의 취업 포트폴리오 관리 시스템입니다. 학생의 GitHub·프로젝트·기술블로그·포트폴리오·이력서·자기소개서·자격증 상태를 관리하고, 교수자가 점검이 필요한 학생을 빠르게 찾도록 돕습니다. 순위나 평가 점수를 만들지 않습니다.

## 공개 및 공동학습 운영

READY 홈에서는 학과 학생들이 서로의 이름·학년·희망직무·GitHub 활동일·프로젝트·준비상태·주요 보완사항을 볼 수 있습니다. 활동 순서 정렬과 최근 7일간 등록·수정 기록은 학생들의 준비 동기를 높이기 위한 기능입니다. 학번, PIN 및 교수 메모는 공개 응답에 포함되지 않습니다. 공개 홈은 로그인 없이 외부에서도 접근 가능합니다. 신규 등록 시 이 점을 안내하고 동의 시각을 저장합니다. 기존 등록 학생의 공개 고지·동의 여부는 운영자가 별도로 확인해야 합니다.

## 주요 기능

- 학번 + 6자리 PIN 학생 인증, 별도 관리자 PIN 인증, 6시간 세션 및 로그인 5회 실패/15분 제한
- 단계형 최초 등록, 영역별 프로필 수정, Repository 최대 5개 soft delete, 자격증 관리 및 변경 이력
- 학생 본인 대시보드, 공개 정보만 제공하는 학과 현황, 관리자 요약·필터·학생 상세·비공개 교수 메모
- GitHub REST API로 최근 7일·14일 활동일, Repository 기본 품질, README 9개 내용 영역 점검
- 학생 이름과 우선 보완사항 최대 3개를 메인 화면에 공개하고, Notion API로 문서 마지막 수정일과 장기 미업데이트 상태 점검
- 준비상태를 `관심 필요 → 준비 중 → 준비 양호 → 준비 우수`로 표시하며 학년별 필수조건을 공통 평가 함수로 판정
- 매일 06시·07시, 당일 미점검 학생을 최대 30명씩 우선 점검하고 남는 처리량으로 FAILED/PARTIAL 학생을 재시도. Notion·포트폴리오도 같은 학생 묶음으로 점검
- GitHub Pages 접속 및 Jekyll/Hugo/일반 콘텐츠 폴더 탐지, 10분 즉시 점검 쿨다운, 등록된 포트폴리오·블로그·Pages URL 개별 검사
- 매주 월요일 08시 HTML 주간 리포트와 `WEEKLY_SNAPSHOT` 전주 비교
- 모바일 우선 360px 반응형 GitHub Pages 프론트엔드

## 구조

`index.html`/`assets`는 GitHub Pages 정적 프론트엔드이고, `apps-script`는 Sheets를 사용하는 Web App 백엔드입니다. 상세 설치는 [SETUP](docs/SETUP.md), API는 [API](docs/API.md), 스키마는 [DATA_SCHEMA](docs/DATA_SCHEMA.md)를 봅니다.

## Apps Script 자동배포

GAS 백엔드는 GitHub의 `apps-script/`를 원본으로 관리합니다. GAS 관련 변경이 `main`에 반영되면 GitHub Actions가 회귀 테스트와 배포 번들 동기화를 확인한 뒤 clasp로 기존 Apps Script Web App 배포를 갱신할 수 있습니다.

최초 1회 Google 인증 및 GitHub Actions Secret 설정이 필요합니다. 자세한 절차는 [GAS_AUTO_DEPLOY](docs/GAS_AUTO_DEPLOY.md)를 확인합니다.

## 보안

GitHub Token, PIN 원문, Salt, Spreadsheet ID는 저장소에 두지 않습니다. 학생 PIN과 관리자 PIN은 `PIN_SALT + PIN`의 SHA-256 해시만 서버에서 비교합니다. 공개 API는 교수 메모, PIN 해시, 내부 로그를 반환하지 않습니다. URL 검증과 출력 HTML escape를 적용합니다.

## 운영 문제 해결

- “API URL 설정 필요”: `assets/js/config.js`의 빈 `API_URL`에 `/exec` 배포 URL을 입력합니다.
- 로그인 실패: Script Properties의 Salt와 해시 생성 방식을 확인합니다.
- GitHub 실패: Token 권한·만료·rate limit과 관리자 상세의 기술 오류를 확인합니다.
- 예약 작업 누락: Apps Script 실행 기록 및 트리거를 확인한 뒤 `setupTriggers()`를 다시 실행합니다.
- Pages 도메인 오류: Settings → Pages에서 `main / (root)`, Custom domain, Enforce HTTPS를 확인합니다.
