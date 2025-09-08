package com.woo.app.domain.jwt.dto;

public record JWTResponseDTO(String accessToken, String refreshToken) {
}