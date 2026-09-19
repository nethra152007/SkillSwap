package com.skillswap.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.skillswap.backend.entity.SwapRequest;

public interface SwapRequestRepository extends JpaRepository<SwapRequest, Integer> {

    List<SwapRequest> findByReceiverId(Integer receiverId);

}