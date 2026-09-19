package com.skillswap.backend.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.skillswap.backend.entity.Skill;
import com.skillswap.backend.service.SkillService;

@RestController
@RequestMapping("/api/skills")
public class SkillController {

    private final SkillService skillService;

    public SkillController(SkillService skillService) {
        this.skillService = skillService;
    }

    // Get all skills
    @GetMapping
    public List<Skill> getAllSkills() {
        return skillService.getAllSkills();
    }

    // Get skill by ID
    @GetMapping("/{id}")
    public ResponseEntity<Skill> getSkillById(@PathVariable Integer id) {
        Optional<Skill> skill = skillService.getSkillById(id);

        if (skill.isPresent()) {
            return ResponseEntity.ok(skill.get());
        }

        return ResponseEntity.notFound().build();
    }

    // Create a new skill
    @PostMapping
    public ResponseEntity<Skill> createSkill(@RequestBody Skill skill) {
        return ResponseEntity.ok(skillService.createSkill(skill));
    }

    // Update an existing skill
    @PutMapping("/{id}")
    public ResponseEntity<Skill> updateSkill(
            @PathVariable Integer id,
            @RequestBody Skill skill) {

        Skill updatedSkill = skillService.updateSkill(id, skill);

        if (updatedSkill != null) {
            return ResponseEntity.ok(updatedSkill);
        }

        return ResponseEntity.notFound().build();
    }

    // Delete a skill
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSkill(@PathVariable Integer id) {

        if (skillService.deleteSkill(id)) {
            return ResponseEntity.noContent().build();
        }

        return ResponseEntity.notFound().build();
    }
}