package com.skillswap.backend.service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.skillswap.backend.entity.Teaches;
import com.skillswap.backend.entity.WantsToLearn;
import com.skillswap.backend.repository.TeachesRepository;
import com.skillswap.backend.repository.WantsToLearnRepository;

@Service
public class TeachesService {

    private final TeachesRepository teachesRepository;
    private final WantsToLearnRepository wantsToLearnRepository;

    public TeachesService(
            TeachesRepository teachesRepository,
            WantsToLearnRepository wantsToLearnRepository) {

        this.teachesRepository = teachesRepository;
        this.wantsToLearnRepository = wantsToLearnRepository;
    }

    public List<Teaches> getAllTeaches() {
        return teachesRepository.findAll();
    }

    public Optional<Teaches> getTeachesById(Integer id) {
        return teachesRepository.findById(id);
    }

    public Teaches createTeaches(Teaches teaches) {
        return teachesRepository.save(teaches);
    }

    public Teaches updateTeaches(Integer id, Teaches teaches) {

        Optional<Teaches> existing =
                teachesRepository.findById(id);

        if (existing.isPresent()) {

            Teaches updated = existing.get();

            updated.setStudentId(teaches.getStudentId());
            updated.setSkillId(teaches.getSkillId());
            updated.setSkillLevel(teaches.getSkillLevel());
            updated.setExperienceYears(teaches.getExperienceYears());

            return teachesRepository.save(updated);
        }

        return null;
    }

    public boolean deleteTeaches(Integer id) {

        if (teachesRepository.existsById(id)) {
            teachesRepository.deleteById(id);
            return true;
        }

        return false;
    }

    // Find students who teach the skills wanted by a particular student
    public List<Teaches> findMatchesForStudent(Integer studentId) {

        List<WantsToLearn> wantedSkills =
                wantsToLearnRepository.findByStudentId(studentId);

        List<Teaches> matches = new ArrayList<>();

        for (WantsToLearn wanted : wantedSkills) {

            List<Teaches> teachers =
                    teachesRepository.findBySkillId(wanted.getSkillId());

            for (Teaches teacher : teachers) {

                // Do not show the student themselves as a match
                if (!teacher.getStudentId().equals(studentId)) {
                    matches.add(teacher);
                }
            }
        }

        return matches;
    }
}