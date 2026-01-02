package com.university.teacher.repository;

import com.university.teacher.model.Teacher;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface TeacherRepository extends JpaRepository<Teacher, Integer> {
    Optional<Teacher> findByUserId(Integer userId);

    List<Teacher> findByProgrammeId(Integer programmeId);
}
