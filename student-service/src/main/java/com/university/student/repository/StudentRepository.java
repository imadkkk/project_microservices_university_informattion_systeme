package com.university.student.repository;

import com.university.student.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface StudentRepository extends JpaRepository<Student, Integer> {
    Optional<Student> findByUserId(Integer userId);

    List<Student> findByProgrammeId(Integer programmeId);

    List<Student> findByClassName(String className);
}
