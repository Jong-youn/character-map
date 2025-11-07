package org.biblio_graph.repository;

import java.util.UUID;

import org.biblio_graph.entity.Book;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;


public interface BookRepository extends JpaRepository<Book, UUID> {
}
