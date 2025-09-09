package com.woo.app.domain.board.dto;

public interface PostDtoInterface {

	Long getId();
    String getTitle();
    String getContent();
    String getAuthor();
    String getCreatedAt(); // DATE_FORMAT 결과를 String으로 받기
    String getCategories();
    String getCategoryname();
    
}
