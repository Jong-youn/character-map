# Backend API 명세서

Spring Boot로 구현해야 할 API 엔드포인트 목록입니다.

## 📋 공통 사항

### Base URL
```
http://localhost:3001/api
```

### 응답 형식
모든 API는 다음 형식으로 응답합니다:

```json
{
  "success": true,
  "data": { ... }
}
```

에러 응답:
```json
{
  "success": false,
  "error": {
    "message": "에러 메시지",
    "code": "ERROR_CODE"
  }
}
```

### 헤더
```
Content-Type: application/json
```

---

## 📚 1. Books API

### 1.1 책 생성
```http
POST /api/books
Content-Type: application/json

Request Body:
{
  "title": "해리포터와 마법사의 돌",
  "author": "J.K. 롤링"  // optional
}

Response: 201 Created
{
  "success": true,
  "data": {
    "id": "uuid",
    "title": "해리포터와 마법사의 돌",
    "author": "J.K. 롤링",
    "createdAt": "2025-01-01T00:00:00Z",
    "updatedAt": "2025-01-01T00:00:00Z"
  }
}
```

**검증:**
- `title`: 필수, 문자열

---

### 1.2 모든 책 조회
```http
GET /api/books

Response: 200 OK
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "title": "해리포터와 마법사의 돌",
      "author": "J.K. 롤링",
      "createdAt": "2025-01-01T00:00:00Z",
      "updatedAt": "2025-01-01T00:00:00Z",
      "_count": {
        "characters": 10,
        "relationships": 15
      }
    }
  ]
}
```

**특징:**
- 생성일 기준 내림차순 정렬 (`createdAt DESC`)
- 인물 수와 관계 수 포함 (`_count`)

---

### 1.3 특정 책 조회 (상세)
```http
GET /api/books/:id

Response: 200 OK
{
  "success": true,
  "data": {
    "id": "uuid",
    "title": "해리포터와 마법사의 돌",
    "author": "J.K. 롤링",
    "createdAt": "2025-01-01T00:00:00Z",
    "updatedAt": "2025-01-01T00:00:00Z",
    "characters": [
      {
        "id": "uuid",
        "bookId": "uuid",
        "name": "해리 포터",
        "fullName": "Harry James Potter",
        ...
      }
    ],
    "relationships": [
      {
        "id": "uuid",
        "bookId": "uuid",
        "characterAId": "uuid",
        "characterBId": "uuid",
        "relationshipType": "친구",
        "characterA": { ... },
        "characterB": { ... }
      }
    ]
  }
}
```

**특징:**
- 모든 인물(`characters`) 포함
- 모든 관계(`relationships`) 포함
  - 각 관계는 `characterA`, `characterB` 정보 포함

**에러:**
- 404: Book not found

---

### 1.4 그래프 데이터 조회 ⭐ (중요)
```http
GET /api/books/:id/graph

Response: 200 OK
{
  "success": true,
  "data": {
    "nodes": [
      {
        "id": "character-uuid",
        "data": {
          "character": {
            "id": "uuid",
            "name": "해리 포터",
            "fullName": "Harry James Potter",
            "nickname": "살아남은 소년",
            "traits": "검은 머리, 녹색 눈",
            "pages": ["1", "15", "23-45"],
            "notes": "주인공",
            "color": "#FF5733",
            "hierarchyLevel": null,
            "metadata": {}
          }
        },
        "position": { "x": 0, "y": 0 }
      }
    ],
    "edges": [
      {
        "id": "relationship-uuid",
        "source": "character-a-uuid",
        "target": "character-b-uuid",
        "label": "친구",
        "data": {
          "relationship": {
            "id": "uuid",
            "relationshipType": "친구",
            "isHierarchical": false,
            "description": "호그와트 친구",
            ...
          }
        }
      }
    ]
  }
}
```

**특징:**
- React Flow에 바로 사용 가능한 포맷
- `nodes`: 인물 목록을 노드로 변환
- `edges`: 관계 목록을 엣지로 변환
- `position`은 `{x: 0, y: 0}`으로 초기화 (프론트에서 레이아웃 계산)

**에러:**
- 404: Book not found

---

### 1.5 책 수정
```http
PUT /api/books/:id
Content-Type: application/json

Request Body:
{
  "title": "수정된 제목",
  "author": "수정된 저자"
}

Response: 200 OK
{
  "success": true,
  "data": {
    "id": "uuid",
    "title": "수정된 제목",
    "author": "수정된 저자",
    ...
  }
}
```

**검증:**
- 모든 필드 optional

---

### 1.6 책 삭제
```http
DELETE /api/books/:id

Response: 200 OK
{
  "success": true,
  "data": {
    "message": "Book deleted successfully"
  }
}
```

**특징:**
- CASCADE 삭제: 관련된 모든 인물(`characters`)과 관계(`relationships`)도 자동 삭제
- PostgreSQL의 `ON DELETE CASCADE` 활용

---

## 👤 2. Characters API

### 2.1 인물 생성
```http
POST /api/characters
Content-Type: application/json

Request Body:
{
  "bookId": "uuid",               // 필수
  "name": "해리 포터",            // 필수 ⭐
  "fullName": "Harry James Potter",  // optional
  "nickname": "살아남은 소년",    // optional
  "traits": "검은 머리, 녹색 눈",  // optional
  "pages": ["1", "15", "23-45"],  // optional (문자열 배열)
  "notes": "주인공",              // optional
  "color": "#FF5733",             // optional (hex color)
  "hierarchyLevel": 0,            // optional (정수)
  "metadata": {}                  // optional (JSON)
}

Response: 201 Created
{
  "success": true,
  "data": {
    "id": "uuid",
    "bookId": "uuid",
    "name": "해리 포터",
    "fullName": "Harry James Potter",
    "nickname": "살아남은 소년",
    "traits": "검은 머리, 녹색 눈",
    "pages": ["1", "15", "23-45"],
    "notes": "주인공",
    "color": "#FF5733",
    "hierarchyLevel": 0,
    "metadata": {},
    "createdAt": "2025-01-01T00:00:00Z",
    "updatedAt": "2025-01-01T00:00:00Z"
  }
}
```

**검증:**
- `bookId`: 필수, UUID
- `name`: 필수, 문자열
- `pages`: 문자열 배열
- `metadata`: JSON 객체 (없으면 `{}`)

---

### 2.2 책의 모든 인물 조회
```http
GET /api/characters?bookId={uuid}

Response: 200 OK
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "bookId": "uuid",
      "name": "해리 포터",
      ...
    }
  ]
}
```

**특징:**
- `bookId` 쿼리 파라미터 필수
- 이름 기준 오름차순 정렬 (`name ASC`)

**에러:**
- 400: bookId query parameter is required

---

### 2.3 특정 인물 조회 (상세)
```http
GET /api/characters/:id

Response: 200 OK
{
  "success": true,
  "data": {
    "id": "uuid",
    "name": "해리 포터",
    ...
    "relationshipsAsA": [
      {
        "id": "uuid",
        "relationshipType": "친구",
        "characterB": {
          "id": "uuid",
          "name": "론 위즐리",
          ...
        }
      }
    ],
    "relationshipsAsB": [
      {
        "id": "uuid",
        "relationshipType": "멘토",
        "characterA": {
          "id": "uuid",
          "name": "덤블도어",
          ...
        }
      }
    ]
  }
}
```

**특징:**
- `relationshipsAsA`: 이 인물이 characterA인 관계들 (+ characterB 정보)
- `relationshipsAsB`: 이 인물이 characterB인 관계들 (+ characterA 정보)

**에러:**
- 404: Character not found

---

### 2.4 인물 수정
```http
PUT /api/characters/:id
Content-Type: application/json

Request Body:
{
  "name": "수정된 이름",
  "color": "#00FF00",
  ...
}

Response: 200 OK
{
  "success": true,
  "data": {
    "id": "uuid",
    "name": "수정된 이름",
    ...
  }
}
```

**검증:**
- 모든 필드 optional
- `name`을 보내면 최소 1글자 이상

---

### 2.5 인물 삭제
```http
DELETE /api/characters/:id

Response: 200 OK
{
  "success": true,
  "data": {
    "message": "Character deleted successfully"
  }
}
```

**특징:**
- CASCADE 삭제: 이 인물과 관련된 모든 관계(`relationships`)도 자동 삭제
- PostgreSQL의 `ON DELETE CASCADE` 활용

---

## 🔗 3. Relationships API

### 3.1 관계 생성
```http
POST /api/relationships
Content-Type: application/json

Request Body:
{
  "bookId": "uuid",              // 필수
  "characterAId": "uuid",        // 필수
  "characterBId": "uuid",        // 필수
  "relationshipType": "친구",    // 필수 ⭐
  "isHierarchical": false,       // optional (기본값: false)
  "description": "호그와트 친구", // optional
  "metadata": {}                 // optional (JSON)
}

Response: 201 Created
{
  "success": true,
  "data": {
    "id": "uuid",
    "bookId": "uuid",
    "characterAId": "uuid",
    "characterBId": "uuid",
    "relationshipType": "친구",
    "isHierarchical": false,
    "description": "호그와트 친구",
    "metadata": {},
    "createdAt": "2025-01-01T00:00:00Z",
    "updatedAt": "2025-01-01T00:00:00Z",
    "characterA": {
      "id": "uuid",
      "name": "해리 포터",
      ...
    },
    "characterB": {
      "id": "uuid",
      "name": "론 위즐리",
      ...
    }
  }
}
```

**검증:**
- `bookId`: 필수, UUID
- `characterAId`: 필수, UUID
- `characterBId`: 필수, UUID
- `relationshipType`: 필수, 문자열
- `metadata`: JSON 객체 (없으면 `{}`)

**비즈니스 로직 검증:**
1. `characterA`와 `characterB`가 존재하는지 확인
   - 404: One or both characters not found
2. 두 인물이 같은 책에 속하는지 확인
   - 400: Characters must belong to the specified book
3. 같은 인물끼리 관계를 맺을 수 없음
   - 400: Cannot create relationship with the same character

---

### 3.2 책의 모든 관계 조회
```http
GET /api/relationships?bookId={uuid}

Response: 200 OK
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "bookId": "uuid",
      "characterAId": "uuid",
      "characterBId": "uuid",
      "relationshipType": "친구",
      "isHierarchical": false,
      "characterA": {
        "id": "uuid",
        "name": "해리 포터",
        ...
      },
      "characterB": {
        "id": "uuid",
        "name": "론 위즐리",
        ...
      }
    }
  ]
}
```

**특징:**
- `bookId` 쿼리 파라미터 필수
- `characterA`, `characterB` 정보 포함

**에러:**
- 400: bookId query parameter is required

---

### 3.3 특정 관계 조회
```http
GET /api/relationships/:id

Response: 200 OK
{
  "success": true,
  "data": {
    "id": "uuid",
    "relationshipType": "친구",
    ...
    "characterA": { ... },
    "characterB": { ... }
  }
}
```

**에러:**
- 404: Relationship not found

---

### 3.4 관계 수정
```http
PUT /api/relationships/:id
Content-Type: application/json

Request Body:
{
  "relationshipType": "절친",
  "description": "수정된 설명",
  ...
}

Response: 200 OK
{
  "success": true,
  "data": {
    "id": "uuid",
    "relationshipType": "절친",
    ...
    "characterA": { ... },
    "characterB": { ... }
  }
}
```

**검증:**
- 모든 필드 optional

---

### 3.5 관계 삭제
```http
DELETE /api/relationships/:id

Response: 200 OK
{
  "success": true,
  "data": {
    "message": "Relationship deleted successfully"
  }
}
```

---

## 🛠️ 4. 추가 기능

### 4.1 헬스 체크
```http
GET /health

Response: 200 OK
{
  "status": "ok",
  "timestamp": "2025-01-01T00:00:00Z"
}
```

---

## 🔒 5. CORS 설정

모든 오리진 허용 (개발 환경)

---

## 📦 6. 데이터베이스 연결

PostgreSQL 연결 정보:
```
Host: localhost (또는 postgres 컨테이너)
Port: 5432
Database: character_map
User: postgres
Password: postgres
```

**연결 URL:**
```
postgresql://postgres:postgres@localhost:5432/character_map
```

---

## 🚨 7. 에러 처리

### 에러 응답 형식
```json
{
  "success": false,
  "error": {
    "message": "에러 설명",
    "code": "ERROR_CODE"
  }
}
```

### 주요 에러 코드
- **400 Bad Request**: 검증 실패
- **404 Not Found**: 리소스 없음
- **500 Internal Server Error**: 서버 오류

---

## 📝 8. 참고사항

### 8.1 UUID 사용
모든 ID는 UUID 형식

### 8.2 Timestamp 형식
ISO 8601 형식: `2025-01-01T00:00:00Z`

### 8.3 배열 필드
- `pages`: 문자열 배열 `["1", "15", "23-45"]`
- PostgreSQL: `TEXT[]` 타입

### 8.4 JSON 필드
- `metadata`: JSONB 타입
- PostgreSQL: `JSONB`

---

