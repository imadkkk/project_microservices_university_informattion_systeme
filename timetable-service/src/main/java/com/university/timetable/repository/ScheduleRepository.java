package com.university.timetable.repository;

import com.university.timetable.model.Schedule;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ScheduleRepository extends JpaRepository<Schedule, Integer> {
    List<Schedule> findByProgrammeId(Integer programmeId);

    List<Schedule> findByTeacherId(Integer teacherId);

    List<Schedule> findByCourseId(Integer courseId);
}
