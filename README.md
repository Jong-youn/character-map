# Character Map 📚

책을 읽을 때 등장인물의 관계를 한눈에 파악할 수 있도록 도와주는 인물 관계도 시각화 도구입니다.

## ✨ 주요 기능

- 📝 **인물 정보 관리**: 이름, 별명, 특징, 등장 페이지 등을 기록
- 🔗 **관계 설정**: 인물 간의 관계를 정의하고 명칭 부여 (친구, 모녀, 동료 등)
- 🎨 **시각화**: 직관적인 그래프로 복잡한 인물 관계를 한눈에 파악
- 🖱️ **인터랙티브**: Hover로 상세 정보 확인, 드래그로 위치 조정
- 🔄 **자동 레이아웃**: 복잡한 관계도를 깔끔하게 자동 정리

## 🎯 향후 계획

- 계층 구조 시각화 (상하관계)
- 파벌/그룹별 색상 구분
- 데이터 내보내기/가져오기
- 여러 책 관리

## 🛠 기술 스택

- **Frontend**: React, TypeScript, React Flow, Tailwind CSS
- **Backend**: Node.js, Express, TypeScript
- **Database**: PostgreSQL, Prisma
- **Monorepo**: pnpm workspace, Turborepo
- **Deployment**: Docker Compose

## 🚀 시작하기

### Docker로 실행 (권장)

```bash
git clone https://github.com/yourusername/character-map.git
cd character-map
docker-compose up
```

브라우저에서 `http://localhost:3000` 접속

### 로컬 개발 환경

**필요 조건:**
- Node.js 18+
- pnpm 8+
- PostgreSQL 16+

```bash
# 저장소 클론
git clone https://github.com/yourusername/character-map.git
cd character-map

# 의존성 설치
pnpm install

# 데이터베이스 설정
cp .env.example .env
# .env 파일에서 DATABASE_URL 수정

# 데이터베이스 마이그레이션
pnpm db:migrate

# 개발 서버 실행
pnpm dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:3001

## 📖 사용 방법

1. **책 생성**: 새로운 책을 추가합니다
2. **인물 추가**: '+ 인물 추가' 버튼을 클릭하여 등장인물을 등록합니다
3. **관계 설정**: 두 인물을 선택하고 관계 명칭을 입력합니다
4. **시각화**: 자동으로 생성된 관계도를 확인합니다
5. **정리**: '자동 정리' 버튼으로 레이아웃을 최적화합니다

## 🤝 기여하기

이슈 및 PR 환영합니다!

## 📄 라이선스

MIT

## 📚 더 알아보기

자세한 기술 문서는 [TECHNICAL_RECOMMENDATIONS.md](./TECHNICAL_RECOMMENDATIONS.md)를 참고하세요.

