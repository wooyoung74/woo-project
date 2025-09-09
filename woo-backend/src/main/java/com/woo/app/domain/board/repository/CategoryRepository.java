package com.woo.app.domain.board.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.woo.app.domain.board.dto.CategoryView;
import com.woo.app.domain.board.entity.CategoryEntity;

@Repository
public interface CategoryRepository extends JpaRepository<CategoryEntity, Long> {

    @Query(value = "SELECT category_key AS category, category_name AS categoryName FROM categories", nativeQuery = true)
    List<CategoryView> findAllCategories();
}