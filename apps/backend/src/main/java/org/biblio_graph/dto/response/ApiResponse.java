package org.biblio_graph.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;

/**
 * API 공통 응답 형식
 * 모든 API는 { "success": true, "data": { ... } } 형식으로 응답합니다
 */
@Getter
@AllArgsConstructor
public class ApiResponse<T> {
    private boolean success;
    private T data;

    // 성공 응답 생성
    public static <T> ApiResponse<T> success(T data) {
        return new ApiResponse<>(true, data);
    }

    // 실패 응답 생성 (에러 처리에서 사용)
    public static <T> ApiResponse<T> fail(T data) {
        return new ApiResponse<>(false, data);
    }
}

