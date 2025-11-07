package org.biblio_graph.controller;

import org.biblio_graph.dto.request.BookReq;
import org.biblio_graph.dto.response.ApiResponse;
import org.biblio_graph.dto.response.BookRes;
import org.biblio_graph.service.BookService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/books")
@RequiredArgsConstructor
@Validated
public class BookController {

    private final BookService bookService;

    /**
     * 책 생성 API
     * POST /api/books
     */
    @PostMapping
    public ResponseEntity<ApiResponse<BookRes>> createBook(@Valid @RequestBody BookReq bookReq) {
        BookRes bookRes = bookService.createBook(bookReq);
        

        return ResponseEntity
            .status(HttpStatus.CREATED)
            .body(ApiResponse.success(bookRes));
    }
}
