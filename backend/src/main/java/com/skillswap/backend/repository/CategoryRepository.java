package com.skillswap.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.skillswap.backend.entity.Category;

public interface CategoryRepository extends JpaRepository<Category, Integer> {
}