package com.skillswap.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.skillswap.backend.entity.WantsToLearn;

public interface WantsToLearnRepository extends JpaRepository<WantsToLearn, Integer> {

    List<WantsToLearn> findByStudentId(Integer studentId);
}