package com.skillswap.backend.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.skillswap.backend.entity.SwapRequest;
import com.skillswap.backend.repository.SwapRequestRepository;

@Service
public class SwapRequestService {

    private final SwapRequestRepository swapRequestRepository;

    public SwapRequestService(SwapRequestRepository swapRequestRepository) {
        this.swapRequestRepository = swapRequestRepository;
    }

    public List<SwapRequest> getAllSwapRequests() {
        return swapRequestRepository.findAll();
    }

    public Optional<SwapRequest> getSwapRequestById(Integer id) {
        return swapRequestRepository.findById(id);
    }

    public List<SwapRequest> getSwapRequestsByReceiver(Integer receiverId) {
        return swapRequestRepository.findByReceiverId(receiverId);
    }

    public SwapRequest createSwapRequest(SwapRequest swapRequest) {
        return swapRequestRepository.save(swapRequest);
    }

    public SwapRequest updateSwapRequest(Integer id, SwapRequest swapRequest) {
        Optional<SwapRequest> existing =
                swapRequestRepository.findById(id);

        if (existing.isPresent()) {
            SwapRequest updated = existing.get();

            updated.setSenderId(swapRequest.getSenderId());
            updated.setReceiverId(swapRequest.getReceiverId());
            updated.setSenderSkillId(swapRequest.getSenderSkillId());
            updated.setReceiverSkillId(swapRequest.getReceiverSkillId());
            updated.setMatchScore(swapRequest.getMatchScore());
            updated.setMessage(swapRequest.getMessage());
            updated.setStatus(swapRequest.getStatus());

            return swapRequestRepository.save(updated);
        }

        return null;
    }

    public boolean deleteSwapRequest(Integer id) {
        if (swapRequestRepository.existsById(id)) {
            swapRequestRepository.deleteById(id);
            return true;
        }

        return false;
    }
}