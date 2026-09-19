package com.skillswap.backend.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.skillswap.backend.entity.SkillSession;
import com.skillswap.backend.service.SkillSessionService;

@RestController
@RequestMapping("/api/skill-sessions")
public class SkillSessionController {

    private final SkillSessionService skillSessionService;

    public SkillSessionController(SkillSessionService skillSessionService) {
        this.skillSessionService = skillSessionService;
    }

    @GetMapping
    public List<SkillSession> getAllSkillSessions() {
        return skillSessionService.getAllSkillSessions();
    }

    @GetMapping("/{id}")
    public ResponseEntity<SkillSession> getSkillSessionById(
            @PathVariable Integer id) {

        Optional<SkillSession> skillSession =
                skillSessionService.getSkillSessionById(id);

        if (skillSession.isPresent()) {
            return ResponseEntity.ok(skillSession.get());
        }

        return ResponseEntity.notFound().build();
    }

    @GetMapping("/request/{requestId}")
    public ResponseEntity<SkillSession> getSkillSessionByRequestId(
            @PathVariable Integer requestId) {

        Optional<SkillSession> skillSession =
                skillSessionService.getSkillSessionByRequestId(requestId);

        if (skillSession.isPresent()) {
            return ResponseEntity.ok(skillSession.get());
        }

        return ResponseEntity.notFound().build();
    }

    @PostMapping
    public ResponseEntity<SkillSession> createSkillSession(
            @RequestBody SkillSession skillSession) {

        return ResponseEntity.ok(
                skillSessionService.createSkillSession(skillSession)
        );
    }

    @PutMapping("/{id}")
    public ResponseEntity<SkillSession> updateSkillSession(
            @PathVariable Integer id,
            @RequestBody SkillSession skillSession) {

        SkillSession updated =
                skillSessionService.updateSkillSession(id, skillSession);

        if (updated != null) {
            return ResponseEntity.ok(updated);
        }

        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSkillSession(
            @PathVariable Integer id) {

        if (skillSessionService.deleteSkillSession(id)) {
            return ResponseEntity.noContent().build();
        }

        return ResponseEntity.notFound().build();
    }
}