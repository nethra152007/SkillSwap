package com.skillswap.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.skillswap.backend.entity.Review;

public interface ReviewRepository extends JpaRepository<Review, Integer> {

    List<Review> findBySessionId(Integer sessionId);

    List<Review> findByRevieweeId(Integer revieweeId);

}