package org.biblio_graph.service;

import org.biblio_graph.dto.request.BookReq;
import org.biblio_graph.dto.response.BookRes;
import org.biblio_graph.entity.Book;
import org.biblio_graph.repository.BookRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)  // 기본은 읽기 전용
public class BookService {

    private final BookRepository bookRepository;

    @Transactional  // 쓰기 작업은 명시적으로 표시
    public BookRes createBook(BookReq bookReq) {
        // 1. Request DTO → Entity 변환 (Service에서 담당)
        Book book = Book.builder()
            .title(bookReq.getTitle())
            .author(bookReq.getAuthor())
            .build();

        // 2. Entity 저장 (JpaRepository의 save 메서드 사용)
        Book savedBook = bookRepository.save(book);

        // 3. Entity → Response DTO 변환
        return BookRes.from(savedBook);
    }
}
