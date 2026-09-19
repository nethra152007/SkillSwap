package com.skillswap.backend.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.skillswap.backend.entity.SkillSession;

public interface SkillSessionRepository extends JpaRepository<SkillSession, Integer> {

    Optional<SkillSession> findByRequestId(Integer requestId);

}