package com.university.programme.repository;

import com.university.programme.model.Course;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CourseRepository extends JpaRepository<Course, Integer> {
    List<Course> findByProgrammeId(Integer programmeId);

    List<Course> findByTeacherId(Integer teacherId);
}
