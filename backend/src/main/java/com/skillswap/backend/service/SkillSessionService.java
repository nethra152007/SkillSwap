package com.skillswap.backend.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.skillswap.backend.entity.SkillSession;
import com.skillswap.backend.repository.SkillSessionRepository;

@Service
public class SkillSessionService {

    private final SkillSessionRepository skillSessionRepository;

    public SkillSessionService(SkillSessionRepository skillSessionRepository) {
        this.skillSessionRepository = skillSessionRepository;
    }

    public List<SkillSession> getAllSkillSessions() {
        return skillSessionRepository.findAll();
    }

    public Optional<SkillSession> getSkillSessionById(Integer id) {
        return skillSessionRepository.findById(id);
    }

    public Optional<SkillSession> getSkillSessionByRequestId(Integer requestId) {
        return skillSessionRepository.findByRequestId(requestId);
    }

    public SkillSession createSkillSession(SkillSession skillSession) {
        return skillSessionRepository.save(skillSession);
    }

    public SkillSession updateSkillSession(Integer id, SkillSession skillSession) {
        Optional<SkillSession> existing =
                skillSessionRepository.findById(id);

        if (existing.isPresent()) {
            SkillSession updated = existing.get();

            updated.setRequestId(skillSession.getRequestId());
            updated.setScheduledDate(skillSession.getScheduledDate());
            updated.setStartTime(skillSession.getStartTime());
            updated.setEndTime(skillSession.getEndTime());
            updated.setMode(skillSession.getMode());
            updated.setLocation(skillSession.getLocation());
            updated.setStatus(skillSession.getStatus());

            return skillSessionRepository.save(updated);
        }

        return null;
    }

    public boolean deleteSkillSession(Integer id) {
        if (skillSessionRepository.existsById(id)) {
            skillSessionRepository.deleteById(id);
            return true;
        }

        return false;
    }
}