package com.university.grades.repository;

import com.university.grades.model.Grade;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface GradeRepository extends JpaRepository<Grade, Integer> {
    List<Grade> findByStudentId(Integer studentId);

    List<Grade> findByCourseId(Integer courseId);

    List<Grade> findByTeacherId(Integer teacherId);

    List<Grade> findByStudentIdAndCourseId(Integer studentId, Integer courseId);
}
