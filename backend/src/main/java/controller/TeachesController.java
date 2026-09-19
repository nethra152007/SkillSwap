package com.skillswap.backend.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.skillswap.backend.entity.Teaches;
import com.skillswap.backend.service.TeachesService;

@RestController
@RequestMapping("/api/teaches")
public class TeachesController {

    private final TeachesService teachesService;

    public TeachesController(TeachesService teachesService) {
        this.teachesService = teachesService;
    }

    @GetMapping
    public List<Teaches> getAllTeaches() {
        return teachesService.getAllTeaches();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Teaches> getTeachesById(
            @PathVariable Integer id) {

        Optional<Teaches> teaches =
                teachesService.getTeachesById(id);

        if (teaches.isPresent()) {
            return ResponseEntity.ok(teaches.get());
        }

        return ResponseEntity.notFound().build();
    }

    @GetMapping("/matches/{studentId}")
    public ResponseEntity<List<Teaches>> findMatchesForStudent(
            @PathVariable Integer studentId) {

        return ResponseEntity.ok(
                teachesService.findMatchesForStudent(studentId)
        );
    }

    @PostMapping
    public ResponseEntity<Teaches> createTeaches(
            @RequestBody Teaches teaches) {

        return ResponseEntity.ok(
                teachesService.createTeaches(teaches)
        );
    }

    @PutMapping("/{id}")
    public ResponseEntity<Teaches> updateTeaches(
            @PathVariable Integer id,
            @RequestBody Teaches teaches) {

        Teaches updated =
                teachesService.updateTeaches(id, teaches);

        if (updated != null) {
            return ResponseEntity.ok(updated);
        }

        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTeaches(
            @PathVariable Integer id) {

        if (teachesService.deleteTeaches(id)) {
            return ResponseEntity.noContent().build();
        }

        return ResponseEntity.notFound().build();
    }
}