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
	
	@Query(value = "SELECT \r\n"
			+ "b.id, \r\n"
			+ "CASE \r\n"
			+ "WHEN CHAR_LENGTH(b.title) > 10 THEN CONCAT(LEFT(title, 10), '...')\r\n"
			+ "ELSE title \r\n"
			+ "END AS title, \r\n"
			+ "b.content, \r\n"
			+ "b.author, \r\n"
			+ "DATE_FORMAT(b.createdAt, '%Y.%m.%d') AS createdAt,\r\n"
			+ "b.categories,\r\n"
			+ "c.category_name AS categoryname\r\n"
			+ "FROM board_posts b\r\n"
			+ "INNER JOIN categories c\r\n"
			+ "ON b.categories = c.category_key\r\n"
			+ "WHERE b.categories = :categories\r\n"
			+ "ORDER BY b.createdAt DESC", nativeQuery = true)
    List<PostDto> findAllPostsRaw(@Param("categories") String categories);
	
	@Query(value = "SELECT \r\n"
			+ "id, \r\n"
			+ "title, \r\n"
			+ "content, \r\n"
			+ "author, \r\n"
			+ "createdAt,\r\n"
			+ "categories,\r\n"
			+ "categoryname\r\n"
			+ "FROM (\r\n"
			+ "SELECT \r\n"
			+ "b.id, \r\n"
			+ "CASE \r\n"
			+ "WHEN CHAR_LENGTH(b.title) > 10 THEN CONCAT(LEFT(title, 10), '...')\r\n"
			+ "ELSE title\r\n"
			+ "END AS title, \r\n"
			+ "b.content, \r\n"
			+ "b.author, \r\n"
			+ "DATE_FORMAT(b.createdAt, '%Y.%m.%d') AS createdAt,\r\n"
			+ "b.categories,\r\n"
			+ "c.category_name AS categoryname,\r\n"
			+ "ROW_NUMBER() OVER (PARTITION BY b.categories ORDER BY b.createdAt DESC) AS rn\r\n"
			+ "FROM board_posts b\r\n"
			+ "INNER JOIN categories c ON b.categories = c.category_key\r\n"
			+ ") AS ranked\r\n"
			+ "WHERE ranked.rn <= 5\r\n"
			+ "ORDER BY ranked.categories, ranked.createdAt DESC", nativeQuery = true)
    List<PostDto> findMainPostsRaw();
	
	@Query(value = "SELECT \r\n"
			+ "b.id, \r\n"
			+ "b.title, \r\n"
			+ "b.content, \r\n"
			+ "b.author, \r\n"
			+ "DATE_FORMAT(b.createdAt, '%Y.%m.%d') AS createdAt,\r\n"
			+ "b.categories,\r\n"
			+ "c.category_name AS categoryname\r\n"
			+ "FROM board_posts b\r\n"
			+ "INNER JOIN categories c\r\n"
			+ "ON b.categories = c.category_key\r\n"
			+ "WHERE b.id=:id", nativeQuery = true)
	PostDtoInterface findOnePostsRaw(@Param("id") Long id); 
}
