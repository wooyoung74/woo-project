package com.woo.app.api;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.woo.app.domain.board.dto.CategoryView;
import com.woo.app.domain.board.dto.PostDto;
import com.woo.app.domain.board.dto.PostReqeustDTO;
import com.woo.app.domain.board.service.PostService;

import lombok.RequiredArgsConstructor;


@RequiredArgsConstructor
@RestController
@RequestMapping("/post")
public class BoardPostController {

	private final PostService postService;
	
	@PostMapping("/save")
	public ResponseEntity<?> save(@RequestBody PostReqeustDTO dto){
		return new ResponseEntity<>(postService.savePost(dto),HttpStatus.CREATED);
	}
	
	@GetMapping("/findall/{categories}")
	public ResponseEntity<List<PostDto>> findAll(@PathVariable(value="categories") String categories){
		List<PostDto> posts = postService.postFindAll(categories);
		return ResponseEntity.ok(posts);
	}
	
	@GetMapping("/findaMainall")
	public ResponseEntity<List<PostDto>> findMainAll(){
		List<PostDto> posts = postService.postFindMainAll();
		return ResponseEntity.ok(posts);
	}
	
	@GetMapping("/findone/{id}")
	public ResponseEntity<PostDto> findOne(@PathVariable(value="id") Long id){
		return new ResponseEntity<>(postService.postFindOne(id),HttpStatus.OK);
	}
	
	@DeleteMapping("/delete/{id}")
    public ResponseEntity<Void> deletePost(@PathVariable(value="id") Long id) {
        postService.deletePostById(id);
        return ResponseEntity.noContent().build(); // 204 No Content 반환
    }
	
	@PutMapping("/update/{id}")
	public ResponseEntity<Long> update(@PathVariable("id") Long id, @RequestBody PostReqeustDTO dto) {
	    Long updatedId = postService.updatePost(id, dto);
	    return ResponseEntity.ok(updatedId);
	}
	
	@GetMapping("/categori")
    public ResponseEntity<List<CategoryView>> getAllCategories() {
        List<CategoryView> categories = postService.getAllCategories();
        return ResponseEntity.ok(categories);
    }
}
