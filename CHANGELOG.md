# Changelog

이 프로젝트의 모든 주목할 만한 변경사항이 이 파일에 기록됩니다.

형식은 [Keep a Changelog](https://keepachangelog.com/ko/1.0.0/)를 기반으로 하며,
이 프로젝트는 [Semantic Versioning](https://semver.org/lang/ko/)을 따릅니다.

## [Unreleased]

### 계획된 기능
- 계층 구조 시각화 (상하관계)
- 파벌/그룹별 색상 구분
- 데이터 내보내기/가져오기 (JSON, CSV)
- 다크 모드
- 인물 검색 및 필터링
- 타임라인 기능
- 인물 아바타 이미지 업로드
- 관계 강도 표시
- 메모 마크다운 지원

## [0.1.0] - 2025-01-XX

### 추가
- 초기 프로젝트 구조 설정
- 모노레포 구성 (pnpm + Turborepo)
- PostgreSQL + Prisma 데이터베이스 설정
- REST API 구현
  - Books CRUD
  - Characters CRUD
  - Relationships CRUD
  - Graph 데이터 조회
- React 프론트엔드 구현
  - React Flow 그래프 시각화
  - 인물 추가/관리 폼
  - 관계 추가/관리 폼
  - 여러 레이아웃 알고리즘 (Force, Hierarchical, Circular, Grid)
  - Hover 시 인물 상세 정보 표시
- Docker Compose 배포 설정
- 기본 문서 (README, TECHNICAL_RECOMMENDATIONS, GETTING_STARTED)

### 기술 스택
- **Frontend**: React 18, TypeScript, React Flow, Tailwind CSS, Zustand
- **Backend**: Node.js, Express, TypeScript, Prisma
- **Database**: PostgreSQL 16
- **Monorepo**: pnpm workspace, Turborepo
- **Deployment**: Docker, Docker Compose

---

## 변경 유형 설명

- `추가`: 새로운 기능
- `변경`: 기존 기능의 변경사항
- `제거`: 삭제된 기능
- `수정`: 버그 수정
- `보안`: 보안 관련 수정
- `더 이상 사용되지 않음`: 곧 제거될 기능

