package com.university.teacher.controller;

import com.university.teacher.dto.TeacherRequest;
import com.university.teacher.dto.TeacherResponse;
import com.university.teacher.service.TeacherService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/teachers")
@RequiredArgsConstructor
public class TeacherController {

    private final TeacherService service;

    @PostMapping
    public ResponseEntity<TeacherResponse> createTeacher(@RequestBody TeacherRequest request) {
        return ResponseEntity.ok(service.createTeacher(request));
    }

    @GetMapping
    public ResponseEntity<List<TeacherResponse>> findAllTeachers() {
        return ResponseEntity.ok(service.getAllTeachers());
    }

    @GetMapping("/{id}")
    public ResponseEntity<TeacherResponse> getTeacherById(@PathVariable("id") Integer id) {
        return ResponseEntity.ok(service.getTeacherById(id));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<TeacherResponse> findByUserId(@PathVariable("userId") Integer userId) {
        return ResponseEntity.ok(service.getTeacherByUserId(userId));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTeacher(@PathVariable("id") Integer id) {
        service.deleteTeacher(id);
        return ResponseEntity.ok().build();
    }

    @PutMapping("/{id}")
    public ResponseEntity<TeacherResponse> updateTeacher(@PathVariable("id") Integer id,
            @RequestBody TeacherRequest request) {
        return ResponseEntity.ok(service.updateTeacher(id, request));
    }

    @GetMapping("/programme/{programmeId}")
    public ResponseEntity<List<TeacherResponse>> findByProgrammeId(@PathVariable("programmeId") Integer programmeId) {
        return ResponseEntity.ok(service.getTeachersByProgramme(programmeId));
    }
}
