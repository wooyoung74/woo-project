package com.woo.app.domain.board.entity;

import java.time.LocalDateTime;

import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EntityListeners;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@EntityListeners(AuditingEntityListener.class)
@Table(name = "board_posts")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PostEntity {

	@Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
	
	@Column(name = "title", nullable = false)
	private String title;
	 
	@Lob
    @Column(name = "content", nullable = false, columnDefinition = "LONGTEXT")
    private String content;
    
	@Column(name = "author", nullable = false)
    private String author;
	
	@Column(name = "categories", nullable = false)
    private String categories;
	
	@CreatedDate
    @Column(name = "createdAt", updatable = false)
    private LocalDateTime createdAt;
	
    @LastModifiedDate
    @Column(name = "onUpdate")
    private LocalDateTime onUpdate;
   
}
