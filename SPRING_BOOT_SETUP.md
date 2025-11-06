# Spring Boot 백엔드 설정 가이드

Node.js 백엔드가 삭제되었습니다. Spring Boot로 백엔드를 구현하세요.

## 🚀 빠른 시작

### 1. Spring Boot 프로젝트 생성

#### 방법 A: Spring Initializr 사용
https://start.spring.io/ 에서 프로젝트 생성

**설정:**
- Project: Maven 또는 Gradle
- Language: Java
- Spring Boot: 3.2.x
- Java: 17 이상
- Packaging: Jar
- Dependencies:
  - Spring Web
  - Spring Data JPA
  - PostgreSQL Driver
  - Lombok
  - Validation

#### 방법 B: IDE에서 생성
- IntelliJ IDEA: File → New → Project → Spring Initializr
- Eclipse: File → New → Spring Starter Project

생성한 프로젝트를 `apps/api-spring-boot/` 디렉토리에 배치하세요.

---

## 📦 필수 의존성

### Maven (pom.xml)
```xml
<dependencies>
    <!-- Spring Boot Starter -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-web</artifactId>
    </dependency>
    
    <!-- JPA -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-data-jpa</artifactId>
    </dependency>
    
    <!-- PostgreSQL -->
    <dependency>
        <groupId>org.postgresql</groupId>
        <artifactId>postgresql</artifactId>
        <scope>runtime</scope>
    </dependency>
    
    <!-- Validation -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-validation</artifactId>
    </dependency>
    
    <!-- Lombok -->
    <dependency>
        <groupId>org.projectlombok</groupId>
        <artifactId>lombok</artifactId>
        <optional>true</optional>
    </dependency>
    
    <!-- Hibernate Types (JSON/JSONB 지원) -->
    <dependency>
        <groupId>io.hypersistence</groupId>
        <artifactId>hypersistence-utils-hibernate-60</artifactId>
        <version>3.7.0</version>
    </dependency>
    
    <!-- Test -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-test</artifactId>
        <scope>test</scope>
    </dependency>
</dependencies>
```

### Gradle (build.gradle)
```gradle
dependencies {
    implementation 'org.springframework.boot:spring-boot-starter-web'
    implementation 'org.springframework.boot:spring-boot-starter-data-jpa'
    implementation 'org.springframework.boot:spring-boot-starter-validation'
    implementation 'io.hypersistence:hypersistence-utils-hibernate-60:3.7.0'
    
    runtimeOnly 'org.postgresql:postgresql'
    
    compileOnly 'org.projectlombok:lombok'
    annotationProcessor 'org.projectlombok:lombok'
    
    testImplementation 'org.springframework.boot:spring-boot-starter-test'
}
```

---

## ⚙️ application.yml 설정

```yaml
spring:
  application:
    name: character-map-api
  
  datasource:
    url: jdbc:postgresql://localhost:5432/character_map
    username: postgres
    password: postgres
    driver-class-name: org.postgresql.Driver
  
  jpa:
    hibernate:
      ddl-auto: validate  # Prisma 마이그레이션을 사용하므로 validate
    show-sql: true
    properties:
      hibernate:
        format_sql: true
        dialect: org.hibernate.dialect.PostgreSQLDialect
        jdbc:
          lob:
            non_contextual_creation: true

server:
  port: 3001  # 프론트엔드가 3001 포트를 기대함
  servlet:
    context-path: /

logging:
  level:
    root: INFO
    com.charactermap: DEBUG
```

---

## 🗄️ Entity 작성 예시

### Book.java
```java
package com.charactermap.api.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "books")
@Getter @Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Book {
    
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;
    
    @Column(nullable = false)
    private String title;
    
    @Column
    private String author;
    
    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;
    
    @UpdateTimestamp
    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;
    
    @OneToMany(mappedBy = "book", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Character> characters;
    
    @OneToMany(mappedBy = "book", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Relationship> relationships;
}
```

### Character.java
```java
package com.charactermap.api.entity;

import io.hypersistence.utils.hibernate.type.json.JsonBinaryType;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.Type;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Entity
@Table(name = "characters")
@Getter @Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Character {
    
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "book_id", nullable = false)
    private Book book;
    
    @Column(nullable = false)
    private String name;
    
    @Column(name = "full_name")
    private String fullName;
    
    @Column
    private String nickname;
    
    @Column
    private String traits;
    
    @Column(columnDefinition = "text[]")
    private String[] pages;
    
    @Column
    private String notes;
    
    @Column
    private String color;
    
    @Column(name = "hierarchy_level")
    private Integer hierarchyLevel;
    
    @Type(JsonBinaryType.class)
    @Column(columnDefinition = "jsonb")
    private Map<String, Object> metadata;
    
    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;
    
    @UpdateTimestamp
    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;
    
    @OneToMany(mappedBy = "characterA", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Relationship> relationshipsAsA;
    
    @OneToMany(mappedBy = "characterB", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Relationship> relationshipsAsB;
}
```

### Relationship.java
```java
package com.charactermap.api.entity;

import io.hypersistence.utils.hibernate.type.json.JsonBinaryType;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.Type;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.Map;
import java.util.UUID;

@Entity
@Table(name = "relationships")
@Getter @Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Relationship {
    
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "book_id", nullable = false)
    private Book book;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "character_a_id", nullable = false)
    private Character characterA;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "character_b_id", nullable = false)
    private Character characterB;
    
    @Column(name = "relationship_type", nullable = false)
    private String relationshipType;
    
    @Column(name = "is_hierarchical", nullable = false)
    private Boolean isHierarchical = false;
    
    @Column
    private String description;
    
    @Type(JsonBinaryType.class)
    @Column(columnDefinition = "jsonb")
    private Map<String, Object> metadata;
    
    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;
    
    @UpdateTimestamp
    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;
}
```

---

## 🎯 API 구현

자세한 API 명세는 **`BACKEND_API_SPEC.md`**를 참고하세요.

### Controller 예시

```java
@RestController
@RequestMapping("/api/books")
@RequiredArgsConstructor
public class BookController {
    
    private final BookService bookService;
    
    @PostMapping
    public ResponseEntity<ApiResponse<BookDTO>> createBook(
            @Valid @RequestBody CreateBookRequest request) {
        BookDTO book = bookService.createBook(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success(book));
    }
    
    @GetMapping
    public ResponseEntity<ApiResponse<List<BookDTO>>> getAllBooks() {
        List<BookDTO> books = bookService.getAllBooks();
        return ResponseEntity.ok(ApiResponse.success(books));
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<BookDetailDTO>> getBook(@PathVariable UUID id) {
        BookDetailDTO book = bookService.getBookById(id);
        return ResponseEntity.ok(ApiResponse.success(book));
    }
    
    @GetMapping("/{id}/graph")
    public ResponseEntity<ApiResponse<GraphDataDTO>> getGraphData(@PathVariable UUID id) {
        GraphDataDTO graphData = bookService.getGraphData(id);
        return ResponseEntity.ok(ApiResponse.success(graphData));
    }
    
    // PUT, DELETE...
}
```

---

## 🔧 CORS 설정

```java
@Configuration
public class WebConfig implements WebMvcConfigurer {
    
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/**")
                .allowedOrigins("http://localhost:5173", "http://localhost:3000")
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(true);
    }
}
```

---

## 🚀 실행 방법

### 1. 데이터베이스 시작
```bash
docker-compose up postgres
```

### 2. Spring Boot 실행
```bash
cd apps/api-spring-boot
./mvnw spring-boot:run

# 또는 Gradle
./gradlew bootRun
```

### 3. 프론트엔드 실행
```bash
pnpm dev:web
```

---

## 📝 체크리스트

- [ ] Spring Boot 프로젝트 생성
- [ ] Entity 작성 (Book, Character, Relationship)
- [ ] Repository 작성
- [ ] Service 작성
- [ ] Controller 작성
- [ ] DTO 작성
- [ ] Exception Handler 작성
- [ ] CORS 설정
- [ ] application.yml 설정
- [ ] 테스트 작성
- [ ] API 테스트 (Postman/curl)

---

## 🔗 참고 자료

- [Spring Boot 공식 문서](https://spring.io/projects/spring-boot)
- [Spring Data JPA](https://spring.io/projects/spring-data-jpa)
- [Hibernate Types](https://github.com/vladmihalcea/hypersistence-utils)
- [BACKEND_API_SPEC.md](./BACKEND_API_SPEC.md) - 구현해야 할 API 명세

---

**화이팅! 🚀**

