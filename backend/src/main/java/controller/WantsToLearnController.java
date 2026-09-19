package com.skillswap.backend.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.skillswap.backend.entity.WantsToLearn;
import com.skillswap.backend.service.WantsToLearnService;

@RestController
@RequestMapping("/api/wants-to-learn")
public class WantsToLearnController {

    private final WantsToLearnService wantsToLearnService;

    public WantsToLearnController(WantsToLearnService wantsToLearnService) {
        this.wantsToLearnService = wantsToLearnService;
    }

    @GetMapping
    public List<WantsToLearn> getAllWantsToLearn() {
        return wantsToLearnService.getAllWantsToLearn();
    }

    @GetMapping("/{id}")
    public ResponseEntity<WantsToLearn> getWantsToLearnById(
            @PathVariable Integer id) {

        Optional<WantsToLearn> wantsToLearn =
                wantsToLearnService.getWantsToLearnById(id);

        if (wantsToLearn.isPresent()) {
            return ResponseEntity.ok(wantsToLearn.get());
        }

        return ResponseEntity.notFound().build();
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<WantsToLearn>> getSkillsWantedByStudent(
            @PathVariable Integer studentId) {

        return ResponseEntity.ok(
                wantsToLearnService.getSkillsWantedByStudent(studentId)
        );
    }

    @PostMapping
    public ResponseEntity<WantsToLearn> createWantsToLearn(
            @RequestBody WantsToLearn wantsToLearn) {

        return ResponseEntity.ok(
                wantsToLearnService.createWantsToLearn(wantsToLearn)
        );
    }

    @PutMapping("/{id}")
    public ResponseEntity<WantsToLearn> updateWantsToLearn(
            @PathVariable Integer id,
            @RequestBody WantsToLearn wantsToLearn) {

        WantsToLearn updated =
                wantsToLearnService.updateWantsToLearn(id, wantsToLearn);

        if (updated != null) {
            return ResponseEntity.ok(updated);
        }

        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteWantsToLearn(
            @PathVariable Integer id) {

        if (wantsToLearnService.deleteWantsToLearn(id)) {
            return ResponseEntity.noContent().build();
        }

        return ResponseEntity.notFound().build();
    }
}