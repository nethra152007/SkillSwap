package com.skillswap.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.skillswap.backend.entity.Skill;

public interface SkillRepository extends JpaRepository<Skill, Integer> {
}