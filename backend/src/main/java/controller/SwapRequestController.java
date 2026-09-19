package com.skillswap.backend.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.skillswap.backend.entity.SwapRequest;
import com.skillswap.backend.service.SwapRequestService;

@RestController
@RequestMapping("/api/swap-requests")
public class SwapRequestController {

    private final SwapRequestService swapRequestService;

    public SwapRequestController(SwapRequestService swapRequestService) {
        this.swapRequestService = swapRequestService;
    }

    @GetMapping
    public List<SwapRequest> getAllSwapRequests() {
        return swapRequestService.getAllSwapRequests();
    }

    @GetMapping("/{id}")
    public ResponseEntity<SwapRequest> getSwapRequestById(
            @PathVariable Integer id) {

        Optional<SwapRequest> swapRequest =
                swapRequestService.getSwapRequestById(id);

        if (swapRequest.isPresent()) {
            return ResponseEntity.ok(swapRequest.get());
        }

        return ResponseEntity.notFound().build();
    }

    @GetMapping("/receiver/{receiverId}")
    public ResponseEntity<List<SwapRequest>> getSwapRequestsByReceiver(
            @PathVariable Integer receiverId) {

        return ResponseEntity.ok(
                swapRequestService.getSwapRequestsByReceiver(receiverId)
        );
    }

    @PostMapping
    public ResponseEntity<SwapRequest> createSwapRequest(
            @RequestBody SwapRequest swapRequest) {

        return ResponseEntity.ok(
                swapRequestService.createSwapRequest(swapRequest)
        );
    }

    @PutMapping("/{id}")
    public ResponseEntity<SwapRequest> updateSwapRequest(
            @PathVariable Integer id,
            @RequestBody SwapRequest swapRequest) {

        SwapRequest updated =
                swapRequestService.updateSwapRequest(id, swapRequest);

        if (updated != null) {
            return ResponseEntity.ok(updated);
        }

        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSwapRequest(
            @PathVariable Integer id) {

        if (swapRequestService.deleteSwapRequest(id)) {
            return ResponseEntity.noContent().build();
        }

        return ResponseEntity.notFound().build();
    }
}