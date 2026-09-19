package com.skillswap.backend.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.skillswap.backend.entity.Skill;
import com.skillswap.backend.repository.SkillRepository;

@Service
public class SkillService {

    private final SkillRepository skillRepository;

    public SkillService(SkillRepository skillRepository) {
        this.skillRepository = skillRepository;
    }

    public List<Skill> getAllSkills() {
        return skillRepository.findAll();
    }

    public Optional<Skill> getSkillById(Integer id) {
        return skillRepository.findById(id);
    }

    public Skill createSkill(Skill skill) {
        return skillRepository.save(skill);
    }

    public Skill updateSkill(Integer id, Skill skill) {
        Optional<Skill> existingSkill = skillRepository.findById(id);

        if (existingSkill.isPresent()) {
            Skill updatedSkill = existingSkill.get();

            updatedSkill.setSkillName(skill.getSkillName());
            updatedSkill.setCategory(skill.getCategory());
            updatedSkill.setDescription(skill.getDescription());

            return skillRepository.save(updatedSkill);
        }

        return null;
    }

    public boolean deleteSkill(Integer id) {
        if (skillRepository.existsById(id)) {
            skillRepository.deleteById(id);
            return true;
        }

        return false;
    }
}