# Character Map - 기술 추천 및 개발 계획

## 📋 프로젝트 개요
책을 읽을 때 인물 관계도를 정리하고 시각화하는 서비스

---

## 🛠 추천 기술 스택

### 1. 프론트엔드
**추천: React + TypeScript + Vite**
- **React 18+**: 컴포넌트 기반 UI 개발
- **TypeScript**: 타입 안정성 (인물, 관계 데이터 구조 명확히 정의)
- **Vite**: 빠른 개발 환경

**그래프 시각화 라이브러리 (핵심)**
1. **React Flow (추천 ⭐)**
   - 장점: 
     - 모던한 API, React 네이티브
     - 자동 레이아웃 알고리즘 내장 (dagre, elk)
     - 드래그 앤 드롭 지원
     - 줌, 팬 기능
     - 커스터마이징 용이
   - 단점: 복잡한 계층 구조는 추가 작업 필요
   - 사용 케이스: 대부분의 관계도 시나리오에 적합

2. **Cytoscape.js (대안)**
   - 장점:
     - 강력한 그래프 분석 기능
     - 다양한 레이아웃 알고리즘
     - 대규모 네트워크 처리 가능
   - 단점: React 통합이 React Flow보다 번거로움
   - 사용 케이스: 수백 명 이상의 복잡한 관계도

3. **D3.js (고급)**
   - 장점: 완전한 커스터마이징
   - 단점: 학습 곡선이 가파름
   - 사용 케이스: 매우 특수한 시각화 요구사항

**UI 라이브러리**
- **Tailwind CSS**: 빠른 스타일링
- **Radix UI / Shadcn UI**: 접근성 좋은 컴포넌트 (모달, 폼, 팝오버 등)
- **React Hook Form**: 인물 정보 입력 폼 관리
- **Zod**: 데이터 유효성 검증

**상태 관리**
- **Zustand** 또는 **Jotai**: 경량, 간단한 상태 관리
- Redux는 이 프로젝트엔 오버엔지니어링

---

### 2. 백엔드
**추천: Node.js + Express/Fastify + TypeScript**
- **이유**: 프론트와 같은 언어로 타입 공유 가능 (모노레포 이점)
- **대안**: Python + FastAPI (데이터 분석 기능 추가 시 유리)

**데이터베이스**
1. **PostgreSQL (추천 ⭐)**
   - 관계형 데이터에 최적
   - JSON 타입으로 유연한 메타데이터 저장 가능
   - 무료, 안정적, 성숙한 생태계
   
   **테이블 구조 예시:**
   ```sql
   -- 책 테이블
   books (id, title, author, created_at)
   
   -- 인물 테이블
   characters (
     id, 
     book_id,
     name (필수),
     full_name,
     nickname,
     traits,
     pages TEXT[],
     notes,
     color (파벌 색상),
     hierarchy_level (계층 레벨),
     metadata JSONB
   )
   
   -- 관계 테이블
   relationships (
     id,
     book_id,
     character_a_id,
     character_b_id,
     relationship_type (모녀, 친구 등),
     is_hierarchical (상하관계 여부),
     description,
     metadata JSONB
   )
   ```

2. **SQLite (초기 단계)**
   - 간단한 배포
   - 파일 기반, 설정 불필요
   - PostgreSQL로 쉽게 마이그레이션 가능

**ORM/Query Builder**
- **Prisma (추천)**: TypeScript 네이티브, 자동 타입 생성
- **Drizzle ORM**: 경량 대안
- **Kysely**: 타입 세이프 쿼리 빌더

**API 스타일**
- **REST API**: 충분히 간단하고 효과적
- GraphQL은 현재 요구사항엔 불필요

---

### 3. 모노레포 구조
**추천: pnpm workspace + Turborepo**

```
character-map/
├── apps/
│   ├── web/              # 프론트엔드 (React + Vite)
│   └── api/              # 백엔드 (Node.js + Express)
├── packages/
│   ├── types/            # 공유 타입 정의
│   ├── database/         # Prisma 스키마, 마이그레이션
│   └── ui/               # 공유 UI 컴포넌트 (선택사항)
├── docker/
│   ├── Dockerfile.web
│   ├── Dockerfile.api
│   └── docker-compose.yml
├── package.json
├── pnpm-workspace.yaml
├── turbo.json
└── README.md
```

**이유:**
- **pnpm**: 디스크 효율적, 빠름
- **Turborepo**: 캐싱, 병렬 빌드, 간단한 설정
- **대안**: Nx (더 많은 기능, 복잡도 증가)

---

### 4. 배포 및 설치
**Docker Compose (추천 ⭐)**
```yaml
version: '3.8'
services:
  postgres:
    image: postgres:16
    volumes:
      - pgdata:/var/lib/postgresql/data
  
  api:
    build: ./apps/api
    environment:
      - DATABASE_URL=postgresql://...
    depends_on:
      - postgres
  
  web:
    build: ./apps/web
    ports:
      - "3000:3000"
```

**사용자 설치 방법:**
1. `docker-compose up` (가장 간단)
2. `git clone` + `pnpm install` + `pnpm dev` (개발자용)
3. brew formula (나중에 고려 - 복잡도 높음)

---

## 📐 그래프 레이아웃 알고리즘

자동 정리 기능을 위한 알고리즘:

1. **Force-directed layout**: 물리 시뮬레이션, 자연스러운 배치
2. **Hierarchical/Dagre**: 계층 구조에 최적 (상하관계 표현)
3. **Circular**: 그룹/파벌 표현에 유용
4. **Grid**: 정렬된 느낌

**React Flow에서 사용:**
```typescript
import dagre from 'dagre';
// 자동 레이아웃 적용
```

---

## 🎨 UI/UX 고려사항

### 인물 정보 Hover
- **Tooltip/Popover**: Floating UI 라이브러리 사용
- 표시 정보: 이름, full name, 별명, 특징, 등장 페이지, 메모

### 관계 표현
- **엣지 라벨**: 관계 명칭 표시
- **엣지 스타일**: 
  - 실선/점선 (관계 강도)
  - 화살표 (방향성, 상하관계)
  - 색상 (관계 유형)

### 파벌/그룹 표현
- **노드 색상**: 배경색으로 파벌 구분
- **그룹 영역**: 반투명 배경으로 그룹 영역 표시

### 상하관계 시각화
- **Hierarchical layout** 사용
- Y축 위치로 계층 표현
- 화살표 방향으로 관계 명시

---

## 📝 개발 단계별 계획

### Phase 1: MVP (최소 기능 제품) - 2-3주
**목표: 핵심 기능 구현**

#### Week 1: 프로젝트 설정 및 데이터 모델
- [ ] 모노레포 구조 설정 (pnpm + Turborepo)
- [ ] 프론트엔드 보일러플레이트 (React + Vite + TypeScript)
- [ ] 백엔드 보일러플레이트 (Node.js + Express + TypeScript)
- [ ] PostgreSQL + Prisma 설정
- [ ] 데이터베이스 스키마 정의
  - [ ] Book 모델
  - [ ] Character 모델
  - [ ] Relationship 모델
- [ ] 공유 타입 패키지 생성
- [ ] Docker 개발 환경 구성

#### Week 2: 백엔드 API
- [ ] REST API 엔드포인트 구현
  - [ ] `POST /api/books` - 책 생성
  - [ ] `GET /api/books/:id` - 책 조회
  - [ ] `POST /api/books/:id/characters` - 인물 추가
  - [ ] `PUT /api/characters/:id` - 인물 수정
  - [ ] `DELETE /api/characters/:id` - 인물 삭제
  - [ ] `GET /api/books/:id/characters` - 인물 목록
  - [ ] `POST /api/relationships` - 관계 생성
  - [ ] `PUT /api/relationships/:id` - 관계 수정
  - [ ] `DELETE /api/relationships/:id` - 관계 삭제
  - [ ] `GET /api/books/:id/graph` - 전체 그래프 데이터
- [ ] 입력 검증 (name 필수)
- [ ] 에러 핸들링

#### Week 3: 프론트엔드 UI
- [ ] React Flow 통합
- [ ] 인물 추가 폼
  - [ ] 이름 (필수)
  - [ ] Full name
  - [ ] 별명
  - [ ] 특징
  - [ ] 등장 페이지 (배열)
  - [ ] 메모
- [ ] 관계 생성 UI
  - [ ] 두 인물 선택
  - [ ] 관계 명칭 입력
- [ ] 그래프 시각화
  - [ ] 노드로 인물 표시
  - [ ] 엣지로 관계 표시
  - [ ] Hover 시 상세 정보 표시 (Tooltip)
- [ ] 기본 CRUD 연동

### Phase 2: 레이아웃 및 UX 개선 - 1-2주
- [ ] 자동 레이아웃 기능
  - [ ] Force-directed layout
  - [ ] Hierarchical layout
  - [ ] 레이아웃 전환 버튼
- [ ] 드래그로 노드 위치 조정
- [ ] 줌/팬 기능
- [ ] 노드 스타일 커스터마이징
- [ ] 엣지 라벨 표시
- [ ] 데이터 저장/불러오기 기능
- [ ] 반응형 디자인

### Phase 3: 고급 기능 - 2주
- [ ] 파벌/그룹 기능
  - [ ] 인물에 그룹 할당
  - [ ] 색상으로 그룹 표시
  - [ ] 그룹 영역 시각화
- [ ] 계층 구조
  - [ ] 상하관계 플래그
  - [ ] Hierarchical layout 적용
  - [ ] 계층 레벨 편집
- [ ] 검색 및 필터링
  - [ ] 인물 이름 검색
  - [ ] 관계 타입 필터
  - [ ] 그룹 필터
- [ ] 데이터 내보내기 (JSON, PNG)

### Phase 4: 배포 및 문서화 - 1주
- [ ] Docker Compose 최종 설정
- [ ] 환경 변수 관리
- [ ] README 작성
  - [ ] 설치 방법
  - [ ] 사용 방법
  - [ ] 스크린샷
- [ ] CHANGELOG 작성
- [ ] GitHub Release

---

## 🧪 테스팅 전략

### 백엔드
- **Unit Tests**: Vitest
- **Integration Tests**: Supertest
- **데이터베이스**: Docker로 테스트 DB 분리

### 프론트엔드
- **Unit Tests**: Vitest + React Testing Library
- **E2E Tests**: Playwright (선택사항)

---

## 🚀 추가 고려사항

### 성능
- **프론트엔드**: 
  - 100개 이상 노드 시 가상화 고려
  - Debounce/Throttle로 레이아웃 재계산 최적화
- **백엔드**:
  - 인덱싱 (book_id, character_id)
  - 페이지네이션 (대량 데이터)

### 보안
- 현재는 로컬 사용이므로 인증 불필요
- 웹서비스 전환 시:
  - JWT 인증
  - Rate limiting
  - Input sanitization

### 데이터 백업
- 로컬 파일 시스템에 JSON 백업 기능
- PostgreSQL 덤프

### 확장성
- 다중 책 지원 (이미 설계에 포함)
- 태그 시스템 (나중에 추가)
- 타임라인 기능 (인물 등장 순서)
- 이미지 업로드 (인물 아바타)

---

## 🎯 시작하기 권장 순서

1. **모노레포 + Docker 환경 설정** (1일)
2. **데이터베이스 스키마 정의** (1일)
3. **백엔드 API 구현** (3-4일)
4. **React Flow 기본 연동** (2일)
5. **인물 CRUD UI** (3일)
6. **관계 생성 UI** (2일)
7. **레이아웃 자동화** (2일)
8. **세부 기능 개선** (계속)

---

## 📚 참고 자료

- [React Flow 공식 문서](https://reactflow.dev/)
- [Prisma 문서](https://www.prisma.io/docs)
- [Turborepo 가이드](https://turbo.build/repo/docs)
- [Dagre 레이아웃 알고리즘](https://github.com/dagrejs/dagre)
- [Graph Theory for Character Relationships](https://en.wikipedia.org/wiki/Social_network_analysis)

---

## 💡 비슷한 프로젝트 참고

- Obsidian Graph View
- yEd Graph Editor
- Kumu (relationship mapping)
- Family tree software (GenoPro, MyHeritage)

---

## ⚠️ 잠재적 도전 과제

1. **레이아웃 알고리즘**: 복잡한 관계도에서 읽기 좋은 배치가 어려울 수 있음
   - **해결**: 여러 레이아웃 옵션 제공, 수동 조정 가능하게

2. **대규모 데이터**: 수백 명의 인물이 있을 때 성능 저하
   - **해결**: 가상화, 레벨 오브 디테일, 클러스터링

3. **사용자 학습 곡선**: 관계 입력이 번거로울 수 있음
   - **해결**: 직관적인 UI, 튜토리얼, 단축키

4. **데이터 이동**: 다른 기기로 데이터 옮기기
   - **해결**: JSON 내보내기/가져오기, 클라우드 동기화 (추후)

---

**결론**: React Flow + Node.js + PostgreSQL + Turborepo 조합이 가장 균형잡힌 선택입니다. 빠르게 시작하고, 점진적으로 기능을 확장할 수 있습니다. 시작하시면 막히는 부분 언제든 물어보세요! 🚀

