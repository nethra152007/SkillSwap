package com.skillswap.backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "wants_to_learn")
public class WantsToLearn {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "learn_id")
    private Integer learnId;

    @Column(name = "student_id", nullable = false)
    private Integer studentId;

    @Column(name = "skill_id", nullable = false)
    private Integer skillId;

    @Column(name = "priority")
    private Integer priority;

    @Column(name = "target_level")
    private String targetLevel;

    public WantsToLearn() {}

    public Integer getLearnId() {
        return learnId;
    }

    public void setLearnId(Integer learnId) {
        this.learnId = learnId;
    }

    public Integer getStudentId() {
        return studentId;
    }

    public void setStudentId(Integer studentId) {
        this.studentId = studentId;
    }

    public Integer getSkillId() {
        return skillId;
    }

    public void setSkillId(Integer skillId) {
        this.skillId = skillId;
    }

    public Integer getPriority() {
        return priority;
    }

    public void setPriority(Integer priority) {
        this.priority = priority;
    }

    public String getTargetLevel() {
        return targetLevel;
    }

    public void setTargetLevel(String targetLevel) {
        this.targetLevel = targetLevel;
    }
}