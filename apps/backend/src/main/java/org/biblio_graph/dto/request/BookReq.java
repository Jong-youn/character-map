package org.biblio_graph.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class BookReq {

    @NotBlank(message = "Title is required")
    private String title;
    private String author = "no name";
}
