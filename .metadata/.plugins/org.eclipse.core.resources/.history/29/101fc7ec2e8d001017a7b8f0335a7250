package com.woo.app.domain.board.dto;

import lombok.Getter;
import lombok.Setter;

@Setter
@Getter
public class PostDto {
    private Long id;
    private String title;
    private String content;
    private String author;
    private String createdAt; // 포맷된 날짜는 문자열로 받기

    public PostDto(Long id, String title, String content, String author, String createdAt) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.author = author;
        this.createdAt = createdAt;
    }

    // Getter 생략
}