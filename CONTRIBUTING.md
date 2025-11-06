# 기여 가이드

Character Map 프로젝트에 기여해 주셔서 감사합니다! 🎉

## 개발 프로세스

### 1. 이슈 생성

새로운 기능이나 버그를 발견하면 먼저 Issue를 생성해주세요.

### 2. 브랜치 생성

```bash
# 메인 브랜치에서 최신 코드 가져오기
git checkout main
git pull origin main

# Feature 브랜치 생성
git checkout -b feature/your-feature-name

# 또는 버그 수정
git checkout -b fix/bug-description
```

브랜치 네이밍 컨벤션:
- `feature/`: 새로운 기능
- `fix/`: 버그 수정
- `docs/`: 문서 업데이트
- `refactor/`: 리팩토링
- `test/`: 테스트 추가/수정
- `chore/`: 기타 작업

### 3. 개발

```bash
# 의존성 설치
pnpm install

# 개발 서버 실행
pnpm dev

# 코드 작성...
```

### 4. 코드 품질 확인

커밋 전에 반드시 확인:

```bash
# 린트
pnpm lint

# 타입 체크
pnpm typecheck

# 포맷팅
pnpm format

# 테스트
pnpm test
```

### 5. 커밋

의미 있는 커밋 메시지를 작성해주세요:

```bash
git add .
git commit -m "feat: add character color picker"
```

커밋 메시지 컨벤션:
- `feat`: 새로운 기능
- `fix`: 버그 수정
- `docs`: 문서 변경
- `style`: 코드 포맷팅 (기능 변경 없음)
- `refactor`: 리팩토링
- `test`: 테스트 추가/수정
- `chore`: 빌드, 설정 등

### 6. Pull Request 생성

```bash
# 브랜치 Push
git push origin feature/your-feature-name
```

GitHub에서 Pull Request를 생성하고:
- 명확한 제목과 설명 작성
- 관련 Issue 번호 연결
- 스크린샷 첨부 (UI 변경 시)
- 테스트 방법 설명

## 코딩 스타일

### TypeScript

- 명시적 타입 사용
- `any` 사용 최소화
- Zod로 런타임 검증

```typescript
// Good
interface Character {
  id: string;
  name: string;
  color?: string;
}

const character: Character = {...};

// Bad
const character: any = {...};
```

### React

- Functional Components 사용
- 적절한 Hook 사용
- Props는 인터페이스로 정의

```typescript
// Good
interface ButtonProps {
  label: string;
  onClick: () => void;
}

export function Button({ label, onClick }: ButtonProps) {
  return <button onClick={onClick}>{label}</button>;
}
```

### CSS/Tailwind

- Tailwind utility classes 우선 사용
- 복잡한 스타일은 컴포넌트로 분리
- 일관된 간격 사용 (4, 8, 16, 24px 등)

### 파일 구조

```
src/
├── components/       # UI 컴포넌트
│   ├── Button.tsx
│   └── CharacterNode.tsx
├── lib/             # 유틸리티, 헬퍼
│   ├── api.ts
│   └── layout.ts
├── store/           # 상태 관리
│   └── graphStore.ts
└── types/           # 타입 정의 (로컬)
```

## 테스팅

### 단위 테스트 작성

```typescript
// CharacterNode.test.tsx
import { render, screen } from '@testing-library/react';
import { CharacterNode } from './CharacterNode';

describe('CharacterNode', () => {
  it('renders character name', () => {
    const character = {
      id: '1',
      name: 'Harry Potter',
      // ...
    };
    
    render(<CharacterNode data={{ character }} />);
    expect(screen.getByText('Harry Potter')).toBeInTheDocument();
  });
});
```

### API 테스트

```typescript
// books.test.ts
import request from 'supertest';
import app from '../index';

describe('POST /api/books', () => {
  it('creates a new book', async () => {
    const response = await request(app)
      .post('/api/books')
      .send({ title: 'Test Book' });
    
    expect(response.status).toBe(201);
    expect(response.body.data.title).toBe('Test Book');
  });
});
```

## 데이터베이스 변경

Prisma 스키마를 변경한 경우:

```bash
# 1. schema.prisma 수정
# 2. 마이그레이션 생성
cd packages/database
pnpm prisma migrate dev --name your_migration_name

# 3. 타입 업데이트 확인
pnpm generate
```

## 문서화

코드에 JSDoc 주석 추가:

```typescript
/**
 * 그래프 레이아웃을 계산합니다
 * @param nodes - 노드 배열
 * @param edges - 엣지 배열
 * @param algorithm - 레이아웃 알고리즘
 * @returns 레이아웃이 적용된 노드와 엣지
 */
export function getLayoutedElements(
  nodes: Node[],
  edges: Edge[],
  algorithm: LayoutAlgorithm
) {
  // ...
}
```

## 리뷰 프로세스

Pull Request 리뷰 시 확인 사항:
- [ ] 코드가 동작하는가?
- [ ] 테스트가 통과하는가?
- [ ] 코드 스타일이 일관적인가?
- [ ] 타입이 올바르게 정의되었는가?
- [ ] 문서가 업데이트되었는가?
- [ ] 성능 문제는 없는가?
- [ ] 보안 취약점은 없는가?

## 질문이 있나요?

- GitHub Discussions에 질문 올리기
- Issue에 `question` 라벨로 등록
- 메인테이너에게 연락

감사합니다! 🙏

