package com.woo.app.domain.board.dto;

public record PostResponseDTO(Long id, String title, Boolean content, String author, String createdAt, String onUpdate)  {

}
