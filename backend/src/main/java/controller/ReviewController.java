package com.skillswap.backend.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.skillswap.backend.entity.Review;
import com.skillswap.backend.service.ReviewService;

@RestController
@RequestMapping("/api/reviews")
public class ReviewController {

    private final ReviewService reviewService;

    public ReviewController(ReviewService reviewService) {
        this.reviewService = reviewService;
    }

    @GetMapping
    public List<Review> getAllReviews() {
        return reviewService.getAllReviews();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Review> getReviewById(
            @PathVariable Integer id) {

        Optional<Review> review =
                reviewService.getReviewById(id);

        if (review.isPresent()) {
            return ResponseEntity.ok(review.get());
        }

        return ResponseEntity.notFound().build();
    }

    @GetMapping("/session/{sessionId}")
    public ResponseEntity<List<Review>> getReviewsBySession(
            @PathVariable Integer sessionId) {

        return ResponseEntity.ok(
                reviewService.getReviewsBySession(sessionId)
        );
    }

    @GetMapping("/reviewee/{revieweeId}")
    public ResponseEntity<List<Review>> getReviewsByReviewee(
            @PathVariable Integer revieweeId) {

        return ResponseEntity.ok(
                reviewService.getReviewsByReviewee(revieweeId)
        );
    }

    @PostMapping
    public ResponseEntity<Review> createReview(
            @RequestBody Review review) {

        return ResponseEntity.ok(
                reviewService.createReview(review)
        );
    }

    @PutMapping("/{id}")
    public ResponseEntity<Review> updateReview(
            @PathVariable Integer id,
            @RequestBody Review review) {

        Review updated =
                reviewService.updateReview(id, review);

        if (updated != null) {
            return ResponseEntity.ok(updated);
        }

        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteReview(
            @PathVariable Integer id) {

        if (reviewService.deleteReview(id)) {
            return ResponseEntity.noContent().build();
        }

        return ResponseEntity.notFound().build();
    }
}