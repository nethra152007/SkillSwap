package com.skillswap.backend.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.skillswap.backend.entity.Student;
import com.skillswap.backend.repository.StudentRepository;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Optional<Student> getStudentById(Integer id) {
        return studentRepository.findById(id);
    }

    public Optional<Student> getStudentByEmail(String email) {
        return studentRepository.findByEmail(email);
    }

    public Student createStudent(Student student) {
        return studentRepository.save(student);
    }

    public Student updateStudent(Integer id, Student student) {

        Optional<Student> existingStudent =
                studentRepository.findById(id);

        if (existingStudent.isPresent()) {

            Student updatedStudent = existingStudent.get();

            updatedStudent.setName(student.getName());
            updatedStudent.setEmail(student.getEmail());
            updatedStudent.setPasswordHash(student.getPasswordHash());
            updatedStudent.setDepartment(student.getDepartment());
            updatedStudent.setYear(student.getYear());
            updatedStudent.setBio(student.getBio());
            updatedStudent.setRole(student.getRole());

            return studentRepository.save(updatedStudent);
        }

        return null;
    }

    public boolean deleteStudent(Integer id) {

        if (studentRepository.existsById(id)) {
            studentRepository.deleteById(id);
            return true;
        }

        return false;
    }
}