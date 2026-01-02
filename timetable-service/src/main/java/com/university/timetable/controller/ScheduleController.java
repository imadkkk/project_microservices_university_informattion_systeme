package com.university.timetable.controller;

import com.university.timetable.dto.ScheduleRequest;
import com.university.timetable.dto.ScheduleResponse;
import com.university.timetable.service.ScheduleService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/timetables")
@RequiredArgsConstructor
public class ScheduleController {

    private final ScheduleService service;

    @PostMapping
    public ResponseEntity<ScheduleResponse> create(@RequestBody ScheduleRequest request) {
        return ResponseEntity.ok(service.createSchedule(request));
    }

    @GetMapping
    public ResponseEntity<List<ScheduleResponse>> findAll() {
        return ResponseEntity.ok(service.getAllSchedules());
    }

    @GetMapping("/programme/{programmeId}")
    public ResponseEntity<List<ScheduleResponse>> findByProgramme(@PathVariable Integer programmeId) {
        return ResponseEntity.ok(service.getSchedulesByProgramme(programmeId));
    }

    @GetMapping("/teacher/{teacherId}")
    public ResponseEntity<List<ScheduleResponse>> findByTeacher(@PathVariable Integer teacherId) {
        return ResponseEntity.ok(service.getSchedulesByTeacher(teacherId));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        service.deleteSchedule(id);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/{id}")
    public ResponseEntity<ScheduleResponse> update(@PathVariable Integer id, @RequestBody ScheduleRequest request) {
        return ResponseEntity.ok(service.updateSchedule(id, request));
    }
}
