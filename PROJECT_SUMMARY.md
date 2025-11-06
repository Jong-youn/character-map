# 프로젝트 요약

## 📊 현재 상태

Character Map 프로젝트의 초기 구조가 완성되었습니다!

### ✅ 완료된 작업

#### 1. 프로젝트 설정
- [x] 모노레포 구조 (pnpm + Turborepo)
- [x] TypeScript 설정
- [x] ESLint, Prettier 설정
- [x] Docker 개발 환경
- [x] Git 설정 (.gitignore, .editorconfig)

#### 2. 데이터베이스
- [x] PostgreSQL 스키마 설계
- [x] Prisma ORM 설정
- [x] 3개 모델 정의:
  - Book (책)
  - Character (인물)
  - Relationship (관계)

#### 3. 백엔드 API
- [x] Express 서버 설정
- [x] REST API 엔드포인트 구현:
  - `/api/books` - 책 CRUD
  - `/api/characters` - 인물 CRUD
  - `/api/relationships` - 관계 CRUD
  - `/api/books/:id/graph` - 그래프 데이터
- [x] 에러 핸들링 미들웨어
- [x] 입력 검증 (Zod)
- [x] CORS, Helmet 보안 설정

#### 4. 프론트엔드
- [x] React 18 + Vite 설정
- [x] Tailwind CSS 스타일링
- [x] React Flow 그래프 시각화
- [x] Zustand 상태 관리
- [x] 주요 컴포넌트:
  - BookSelector - 책 선택/생성
  - CharacterForm - 인물 추가
  - RelationshipForm - 관계 추가
  - CharacterGraph - 그래프 시각화
  - CharacterNode - 인물 노드 (Hover 정보)
  - Sidebar - 좌측 사이드바
- [x] 4가지 레이아웃 알고리즘:
  - Force-directed (자연스러운 배치)
  - Hierarchical (계층 구조)
  - Circular (원형 배치)
  - Grid (격자 배치)

#### 5. 공유 패키지
- [x] `@character-map/types` - TypeScript 타입 정의
- [x] `@character-map/database` - Prisma 클라이언트

#### 6. 배포
- [x] Docker Compose 설정
- [x] Dockerfile (API, Web)
- [x] Nginx 설정

#### 7. 문서화
- [x] README.md
- [x] TECHNICAL_RECOMMENDATIONS.md (상세 기술 문서)
- [x] GETTING_STARTED.md (시작 가이드)
- [x] CONTRIBUTING.md (기여 가이드)
- [x] CHANGELOG.md
- [x] LICENSE (MIT)

---

## 📂 프로젝트 구조

```
character-map/
├── apps/
│   ├── api/                    # 백엔드 API (Express + TypeScript)
│   │   ├── src/
│   │   │   ├── routes/         # API 라우트
│   │   │   │   ├── books.ts
│   │   │   │   ├── characters.ts
│   │   │   │   └── relationships.ts
│   │   │   ├── middleware/     # Express 미들웨어
│   │   │   │   └── errorHandler.ts
│   │   │   ├── config.ts       # 환경 설정
│   │   │   └── index.ts        # 서버 진입점
│   │   └── package.json
│   │
│   └── web/                    # 프론트엔드 (React + Vite)
│       ├── src/
│       │   ├── components/     # React 컴포넌트
│       │   │   ├── BookSelector.tsx
│       │   │   ├── CharacterForm.tsx
│       │   │   ├── CharacterGraph.tsx
│       │   │   ├── CharacterNode.tsx
│       │   │   ├── RelationshipForm.tsx
│       │   │   └── Sidebar.tsx
│       │   ├── lib/            # 유틸리티 함수
│       │   │   ├── api.ts      # API 클라이언트
│       │   │   └── layout.ts   # 레이아웃 알고리즘
│       │   ├── store/          # 상태 관리
│       │   │   └── graphStore.ts
│       │   ├── App.tsx
│       │   ├── main.tsx
│       │   └── index.css
│       ├── index.html
│       ├── vite.config.ts
│       └── package.json
│
├── packages/
│   ├── types/                  # 공유 타입 정의
│   │   └── src/index.ts        # Book, Character, Relationship 타입
│   │
│   └── database/               # Prisma 데이터베이스
│       ├── prisma/
│       │   └── schema.prisma   # DB 스키마
│       └── src/index.ts        # Prisma 클라이언트
│
├── docker/                     # Docker 설정
│   ├── Dockerfile.api
│   ├── Dockerfile.web
│   └── nginx.conf
│
├── 문서/
│   ├── README.md
│   ├── TECHNICAL_RECOMMENDATIONS.md
│   ├── GETTING_STARTED.md
│   ├── CONTRIBUTING.md
│   ├── CHANGELOG.md
│   └── LICENSE
│
├── 설정 파일/
│   ├── package.json            # 루트 package.json
│   ├── pnpm-workspace.yaml     # pnpm 워크스페이스
│   ├── turbo.json              # Turborepo 설정
│   ├── tsconfig.base.json      # TypeScript 기본 설정
│   ├── docker-compose.yml      # Docker Compose
│   ├── .gitignore
│   ├── .dockerignore
│   ├── .editorconfig
│   └── .prettierrc
│
└── PROJECT_SUMMARY.md          # 이 파일
```

---

## 🎯 핵심 기능

### 1. 인물 관리
- ✅ 이름 (필수)
- ✅ Full Name
- ✅ 별명
- ✅ 특징
- ✅ 등장 페이지
- ✅ 메모
- ✅ 색상 (파벌 표시용)

### 2. 관계 설정
- ✅ 두 인물 간 관계
- ✅ 관계 명칭 (친구, 모녀, 동료 등)
- ✅ 상하관계 플래그
- ✅ 관계 설명

### 3. 시각화
- ✅ React Flow 그래프
- ✅ Hover 시 상세 정보
- ✅ 4가지 레이아웃
- ✅ 줌/팬 기능
- ✅ 미니맵
- ✅ 드래그로 노드 이동

### 4. 다중 책 지원
- ✅ 여러 책 관리
- ✅ 책별 인물/관계 분리

---

## 🛠 기술 스택

### Frontend
- **React 18**: UI 프레임워크
- **TypeScript**: 타입 안정성
- **Vite**: 빠른 개발 환경
- **React Flow**: 그래프 시각화
- **Tailwind CSS**: 스타일링
- **Zustand**: 상태 관리
- **React Hook Form + Zod**: 폼 관리 및 검증

### Backend
- **Node.js 20**: 런타임
- **Express**: 웹 프레임워크
- **TypeScript**: 타입 안정성
- **Prisma**: ORM
- **Zod**: 스키마 검증

### Database
- **PostgreSQL 16**: 관계형 데이터베이스

### DevOps
- **pnpm**: 패키지 매니저
- **Turborepo**: 모노레포 빌드
- **Docker & Docker Compose**: 컨테이너화
- **Nginx**: 프론트엔드 서빙

---

## 📈 API 엔드포인트

### Books
- `GET /api/books` - 모든 책 조회
- `GET /api/books/:id` - 특정 책 조회
- `POST /api/books` - 책 생성
- `PUT /api/books/:id` - 책 수정
- `DELETE /api/books/:id` - 책 삭제
- `GET /api/books/:id/graph` - 그래프 데이터 조회

### Characters
- `GET /api/characters?bookId=:id` - 책의 인물 목록
- `GET /api/characters/:id` - 특정 인물 조회
- `POST /api/characters` - 인물 생성
- `PUT /api/characters/:id` - 인물 수정
- `DELETE /api/characters/:id` - 인물 삭제

### Relationships
- `GET /api/relationships?bookId=:id` - 책의 관계 목록
- `GET /api/relationships/:id` - 특정 관계 조회
- `POST /api/relationships` - 관계 생성
- `PUT /api/relationships/:id` - 관계 수정
- `DELETE /api/relationships/:id` - 관계 삭제

---

## 🚀 시작하기

### Quick Start (Docker)
```bash
# 1. 의존성 설치 없이 바로 실행
docker-compose up --build

# 2. 브라우저에서 접속
# Frontend: http://localhost:3000
# API: http://localhost:3001
```

### 로컬 개발
```bash
# 1. 의존성 설치
pnpm install

# 2. 환경 변수 설정
cp .env.example .env

# 3. 데이터베이스 마이그레이션
pnpm db:migrate

# 4. 개발 서버 실행
pnpm dev

# Frontend: http://localhost:5173
# API: http://localhost:3001
```

자세한 내용은 `GETTING_STARTED.md`를 참고하세요.

---

## 📋 다음 단계 (Phase 2+)

### 우선순위 높음
- [ ] 인물/관계 수정 기능
- [ ] 인물/관계 삭제 기능
- [ ] 그래프 데이터 자동 새로고침
- [ ] 에러 토스트 알림
- [ ] 로딩 상태 개선

### 중요 기능
- [ ] 파벌/그룹 색상 자동 적용
- [ ] 계층 구조 시각화 강화
- [ ] 인물 검색 기능
- [ ] 관계 필터링
- [ ] 데이터 내보내기 (JSON)

### 추가 기능
- [ ] 다크 모드
- [ ] 인물 이미지 업로드
- [ ] 타임라인 뷰
- [ ] 관계 강도 표시
- [ ] 메모 마크다운 지원
- [ ] 키보드 단축키
- [ ] 실행 취소/다시 실행

### 개선사항
- [ ] 단위 테스트 작성
- [ ] E2E 테스트 (Playwright)
- [ ] CI/CD 파이프라인
- [ ] 성능 최적화
- [ ] 접근성 개선

---

## 💡 추천 개발 순서

1. **먼저 해보기**: 프로젝트 실행하고 기본 기능 테스트
2. **수정/삭제 기능**: 인물과 관계 편집 가능하게
3. **실시간 업데이트**: 그래프 자동 새로고침
4. **UX 개선**: 에러 처리, 로딩 상태, 폼 검증
5. **고급 기능**: 검색, 필터, 내보내기
6. **테스트**: 단위 테스트 및 E2E 테스트

---

## 🎓 학습 자료

- [React Flow Tutorial](https://reactflow.dev/learn)
- [Prisma Getting Started](https://www.prisma.io/docs/getting-started)
- [Turborepo Handbook](https://turbo.build/repo/docs/handbook)
- [Zustand Guide](https://docs.pmnd.rs/zustand)

---

## 🤝 기여하기

`CONTRIBUTING.md`를 읽어보세요!

---

## 📝 라이선스

MIT License - 자유롭게 사용하세요!

---

**프로젝트 시작 준비 완료! 🎉**

이제 `pnpm install` → `pnpm dev` 로 시작하세요!

