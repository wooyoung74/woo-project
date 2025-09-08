package com.woo.app.domain.board.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.woo.app.domain.board.dto.PostDto;
import com.woo.app.domain.board.dto.PostDtoInterface;
import com.woo.app.domain.board.entity.PostEntity;
public interface PostRepository extends JpaRepository<PostEntity, Long> {
	
	Optional<PostEntity> findByAuthor(String author); //작성자 조회
	
	@Query(value = "SELECT id, title, content, author, DATE_FORMAT(createdAt, '%Y-%m-%d') AS createdAt FROM board_posts", nativeQuery = true)
    List<PostDto> findAllPostsRaw();
	
	@Query(value = "SELECT id, title, content, author, DATE_FORMAT(createdAt, '%Y-%m-%d') AS createdAt FROM board_posts where id=:id", nativeQuery = true)
	PostDtoInterface findOnePostsRaw(@Param("id") Long id); 
}
