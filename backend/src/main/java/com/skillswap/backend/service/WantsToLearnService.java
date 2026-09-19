package com.skillswap.backend.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.skillswap.backend.entity.WantsToLearn;
import com.skillswap.backend.repository.WantsToLearnRepository;

@Service
public class WantsToLearnService {

    private final WantsToLearnRepository wantsToLearnRepository;

    public WantsToLearnService(WantsToLearnRepository wantsToLearnRepository) {
        this.wantsToLearnRepository = wantsToLearnRepository;
    }

    public List<WantsToLearn> getAllWantsToLearn() {
        return wantsToLearnRepository.findAll();
    }

    public Optional<WantsToLearn> getWantsToLearnById(Integer id) {
        return wantsToLearnRepository.findById(id);
    }

    public WantsToLearn createWantsToLearn(WantsToLearn wantsToLearn) {
        return wantsToLearnRepository.save(wantsToLearn);
    }

    public WantsToLearn updateWantsToLearn(Integer id, WantsToLearn wantsToLearn) {

        Optional<WantsToLearn> existing =
                wantsToLearnRepository.findById(id);

        if (existing.isPresent()) {

            WantsToLearn updated = existing.get();

            updated.setStudentId(wantsToLearn.getStudentId());
            updated.setSkillId(wantsToLearn.getSkillId());
            updated.setPriority(wantsToLearn.getPriority());
            updated.setTargetLevel(wantsToLearn.getTargetLevel());

            return wantsToLearnRepository.save(updated);
        }

        return null;
    }

    public boolean deleteWantsToLearn(Integer id) {

        if (wantsToLearnRepository.existsById(id)) {
            wantsToLearnRepository.deleteById(id);
            return true;
        }

        return false;
    }

    public List<WantsToLearn> getSkillsWantedByStudent(Integer studentId) {
        return wantsToLearnRepository.findByStudentId(studentId);
    }
}