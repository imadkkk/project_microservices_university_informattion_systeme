package com.university.timetable.service;

import com.university.timetable.dto.ScheduleRequest;
import com.university.timetable.dto.ScheduleResponse;
import com.university.timetable.model.Schedule;
import com.university.timetable.repository.ScheduleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ScheduleService {

    private final ScheduleRepository repository;

    public ScheduleResponse createSchedule(ScheduleRequest request) {
        Schedule schedule = Schedule.builder()
                .courseId(request.getCourseId())
                .teacherId(request.getTeacherId())
                .programmeId(request.getProgrammeId())
                .dayOfWeek(request.getDayOfWeek())
                .startTime(request.getStartTime())
                .endTime(request.getEndTime())
                .room(request.getRoom())
                .build();
        Schedule saved = repository.save(schedule);
        return mapToResponse(saved);
    }

    public List<ScheduleResponse> getAllSchedules() {
        return repository.findAll().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public List<ScheduleResponse> getSchedulesByProgramme(Integer programmeId) {
        return repository.findByProgrammeId(programmeId).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public List<ScheduleResponse> getSchedulesByTeacher(Integer teacherId) {
        return repository.findByTeacherId(teacherId).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public void deleteSchedule(Integer id) {
        repository.deleteById(id);
    }

    public ScheduleResponse updateSchedule(Integer id, ScheduleRequest request) {
        Schedule schedule = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Schedule not found"));

        schedule.setCourseId(request.getCourseId());
        schedule.setTeacherId(request.getTeacherId());
        schedule.setProgrammeId(request.getProgrammeId());
        schedule.setDayOfWeek(request.getDayOfWeek());
        schedule.setStartTime(request.getStartTime());
        schedule.setEndTime(request.getEndTime());
        schedule.setRoom(request.getRoom());

        return mapToResponse(repository.save(schedule));
    }

    private ScheduleResponse mapToResponse(Schedule schedule) {
        return ScheduleResponse.builder()
                .id(schedule.getId())
                .courseId(schedule.getCourseId())
                .teacherId(schedule.getTeacherId())
                .programmeId(schedule.getProgrammeId())
                .dayOfWeek(schedule.getDayOfWeek())
                .startTime(schedule.getStartTime())
                .endTime(schedule.getEndTime())
                .room(schedule.getRoom())
                .build();
    }
}
