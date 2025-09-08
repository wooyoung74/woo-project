package com.woo.app.domain.board.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.woo.app.domain.board.dto.PostDto;
import com.woo.app.domain.board.dto.PostDtoInterface;
import com.woo.app.domain.board.dto.PostReqeustDTO;
import com.woo.app.domain.board.entity.PostEntity;
import com.woo.app.domain.board.repository.PostRepository;

import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor
@Service
public class PostService {

	private final PostRepository postRepository;

	//게시판 등록
	@Transactional
	public Long savePost(PostReqeustDTO boardPostDTO) {
		PostEntity entity = PostEntity.builder()
                .title(boardPostDTO.getTitle())
                .content(boardPostDTO.getContent())
                .author(boardPostDTO.getAuthor())
                .build();
		return postRepository.save(entity).getId();
	}
	
	//게시판 전체 조회
	@Transactional(readOnly = true) 
	public List<PostDto> postFindAll(){
		return postRepository.findAllPostsRaw();
	}
	
	//게시판 수정하기
	@Transactional
	public Long updatePost(Long id, PostReqeustDTO dto) {
	    PostEntity entity = postRepository.findById(id)
	        .orElseThrow(() -> new IllegalArgumentException("존재하지 않는 게시글입니다."));

	    if (!entity.getAuthor().equals(dto.getAuthor())) {
	        throw new IllegalArgumentException("본인만 수정할 수 있습니다.");
	    }

	    entity.setTitle(dto.getTitle());
	    entity.setContent(dto.getContent());

	    return postRepository.save(entity).getId();
	}
	
	//한건만 조회
	@Transactional(readOnly = true) 
	public PostDto postFindOne(Long id){
		PostDtoInterface projection = postRepository.findOnePostsRaw(id);
	    
	    if (projection == null) {
	        throw new IllegalArgumentException("ID를 확인하세요");
	    }

	    return new PostDto(
	        projection.getId(),
	        projection.getTitle(),
	        projection.getContent(),
	        projection.getAuthor(),
	        projection.getCreatedAt()
	    );
	} 
	
	//삭제하기
	@Transactional
    public void deletePostById(Long id) {
		if(!postRepository.existsById(id)) {
	        throw new IllegalArgumentException("해당 ID가 존재하지 않습니다.");
	    }
        postRepository.deleteById(id);
    }
	
}
