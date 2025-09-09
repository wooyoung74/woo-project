package com.woo.app.domain.board.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PostReqeustDTO {
	
	private Long id;
	private String title;
    private String content;
    private String author;
    private String categories;
    
}
