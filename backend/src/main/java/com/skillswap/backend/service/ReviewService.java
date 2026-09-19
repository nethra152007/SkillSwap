package com.skillswap.backend.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.skillswap.backend.entity.Review;
import com.skillswap.backend.repository.ReviewRepository;

@Service
public class ReviewService {

    private final ReviewRepository reviewRepository;

    public ReviewService(ReviewRepository reviewRepository) {
        this.reviewRepository = reviewRepository;
    }

    public List<Review> getAllReviews() {
        return reviewRepository.findAll();
    }

    public Optional<Review> getReviewById(Integer id) {
        return reviewRepository.findById(id);
    }

    public List<Review> getReviewsBySession(Integer sessionId) {
        return reviewRepository.findBySessionId(sessionId);
    }

    public List<Review> getReviewsByReviewee(Integer revieweeId) {
        return reviewRepository.findByRevieweeId(revieweeId);
    }

    public Review createReview(Review review) {
        return reviewRepository.save(review);
    }

    public Review updateReview(Integer id, Review review) {
        Optional<Review> existing =
                reviewRepository.findById(id);

        if (existing.isPresent()) {
            Review updated = existing.get();

            updated.setSessionId(review.getSessionId());
            updated.setReviewerId(review.getReviewerId());
            updated.setRevieweeId(review.getRevieweeId());
            updated.setRating(review.getRating());
            updated.setComment(review.getComment());

            return reviewRepository.save(updated);
        }

        return null;
    }

    public boolean deleteReview(Integer id) {
        if (reviewRepository.existsById(id)) {
            reviewRepository.deleteById(id);
            return true;
        }

        return false;
    }
}