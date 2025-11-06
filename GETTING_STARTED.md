# 시작 가이드

Character Map 프로젝트를 시작하는 방법을 안내합니다.

## 📋 사전 요구사항

- **Node.js**: 18 이상
- **pnpm**: 8 이상 (설치: `npm install -g pnpm`)
- **PostgreSQL**: 16 이상 (Docker 사용 시 불필요)

## 🚀 빠른 시작 (Docker 사용)

가장 간단한 방법입니다. Docker와 Docker Compose만 있으면 됩니다.

```bash
# 1. 저장소 클론
git clone <repository-url>
cd character-map

# 2. Docker Compose로 실행
docker-compose up --build
```

서비스 접속:
- **프론트엔드**: http://localhost:3000
- **API**: http://localhost:3001
- **PostgreSQL**: localhost:5432

## 💻 로컬 개발 환경 설정

### 1단계: 의존성 설치

```bash
# 프로젝트 루트에서
pnpm install
```

### 2단계: 데이터베이스 설정

#### 옵션 A: Docker로 PostgreSQL 실행

```bash
docker run -d \
  --name character-map-postgres \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=character_map \
  -p 5432:5432 \
  postgres:16-alpine
```

#### 옵션 B: 로컬 PostgreSQL 사용

PostgreSQL이 이미 설치되어 있다면 데이터베이스를 생성하세요:

```sql
CREATE DATABASE character_map;
```

### 3단계: 환경 변수 설정

루트 디렉토리에 `.env` 파일을 생성하세요:

```bash
# .env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/character_map?schema=public"
API_PORT=3001
API_HOST=localhost
VITE_API_URL=http://localhost:3001/api
NODE_ENV=development
```

### 4단계: 데이터베이스 마이그레이션

```bash
pnpm db:migrate
```

Prisma Studio로 데이터베이스를 확인할 수 있습니다:

```bash
pnpm db:studio
```

### 5단계: 개발 서버 실행

```bash
# 모든 앱을 동시에 실행
pnpm dev
```

또는 개별적으로 실행:

```bash
# 터미널 1: API 서버
pnpm --filter @character-map/api dev

# 터미널 2: 프론트엔드
pnpm --filter @character-map/web dev
```

서비스 접속:
- **프론트엔드**: http://localhost:5173
- **API**: http://localhost:3001

## 🔧 유용한 명령어

### 전체 프로젝트

```bash
# 모든 앱 빌드
pnpm build

# 모든 앱 테스트
pnpm test

# 모든 앱 린트
pnpm lint

# 타입 체크
pnpm typecheck

# 포맷팅
pnpm format

# 정리
pnpm clean
```

### 데이터베이스

```bash
# 마이그레이션 생성 및 적용
pnpm db:migrate

# Prisma Studio 실행
pnpm db:studio

# Prisma Client 재생성
pnpm --filter @character-map/database generate
```

### 개별 패키지

```bash
# API 서버만 실행
pnpm --filter @character-map/api dev

# 프론트엔드만 실행
pnpm --filter @character-map/web dev

# 특정 패키지 빌드
pnpm --filter @character-map/api build
```

## 📁 프로젝트 구조

```
character-map/
├── apps/
│   ├── api/              # Express API 서버
│   │   ├── src/
│   │   │   ├── routes/   # API 라우트
│   │   │   ├── middleware/
│   │   │   ├── config.ts
│   │   │   └── index.ts
│   │   └── package.json
│   │
│   └── web/              # React 프론트엔드
│       ├── src/
│       │   ├── components/  # React 컴포넌트
│       │   ├── lib/         # 유틸리티
│       │   ├── store/       # Zustand 스토어
│       │   ├── App.tsx
│       │   └── main.tsx
│       └── package.json
│
├── packages/
│   ├── types/            # 공유 타입 정의
│   │   └── src/index.ts
│   │
│   └── database/         # Prisma 스키마
│       ├── prisma/
│       │   └── schema.prisma
│       └── src/index.ts
│
├── docker/               # Docker 설정
├── package.json          # 루트 package.json
├── pnpm-workspace.yaml   # pnpm 워크스페이스
├── turbo.json            # Turborepo 설정
└── tsconfig.base.json    # TypeScript 기본 설정
```

## 🎯 첫 번째 작업: 책과 인물 추가하기

1. **브라우저에서 http://localhost:5173 접속**

2. **새 책 추가**
   - 상단의 "새 책" 버튼 클릭
   - 책 제목과 저자 입력 (예: "해리포터와 마법사의 돌", "J.K. 롤링")

3. **인물 추가**
   - 왼쪽 사이드바에서 "인물" 탭 클릭
   - "+ 인물 추가" 버튼 클릭
   - 인물 정보 입력 (이름은 필수)

4. **관계 설정**
   - "관계" 탭으로 이동
   - 두 인물을 선택하고 관계 명칭 입력 (예: "친구", "모녀")

5. **시각화 확인**
   - 중앙 화면에서 인물 관계도 확인
   - 레이아웃 버튼으로 다양한 배치 시도
   - 노드 위에 마우스를 올려 상세 정보 확인

## 🐛 문제 해결

### 포트가 이미 사용 중

```bash
# 포트 사용 중인 프로세스 확인 (macOS/Linux)
lsof -i :3001
lsof -i :5173

# 프로세스 종료
kill -9 <PID>
```

### 데이터베이스 연결 실패

```bash
# PostgreSQL이 실행 중인지 확인
docker ps  # Docker 사용 시

# 연결 테스트
psql postgresql://postgres:postgres@localhost:5432/character_map
```

### pnpm 설치 문제

```bash
# npm으로 pnpm 설치
npm install -g pnpm

# Homebrew 사용 (macOS)
brew install pnpm
```

### Prisma 생성 오류

```bash
# Prisma Client 재생성
pnpm --filter @character-map/database generate

# 데이터베이스 리셋 (주의: 모든 데이터 삭제)
cd packages/database
pnpm prisma migrate reset
```

### 타입 오류

```bash
# 타입 체크
pnpm typecheck

# node_modules 재설치
pnpm clean
pnpm install
```

## 📚 추가 자료

- [React Flow 문서](https://reactflow.dev/)
- [Prisma 문서](https://www.prisma.io/docs)
- [Turborepo 가이드](https://turbo.build/repo/docs)
- [Express.js 가이드](https://expressjs.com/ko/)
- [Zustand 문서](https://docs.pmnd.rs/zustand/getting-started/introduction)

## 🤝 기여하기

1. Feature 브랜치 생성 (`git checkout -b feature/amazing-feature`)
2. 변경사항 커밋 (`git commit -m 'Add some amazing feature'`)
3. 브랜치에 Push (`git push origin feature/amazing-feature`)
4. Pull Request 생성

## 💡 다음 단계

기본 설정이 완료되었다면:
1. `TECHNICAL_RECOMMENDATIONS.md`에서 상세한 기술 문서 확인
2. Phase 1 개발 시작 (MVP 기능 구현)
3. 추가 기능 구현 (파벌 색상, 계층 구조 등)

질문이 있으시면 Issue를 열어주세요! 🚀

