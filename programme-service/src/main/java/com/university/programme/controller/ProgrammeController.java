package com.university.programme.controller;

import com.university.programme.dto.CourseRequest;
import com.university.programme.dto.CourseResponse;
import com.university.programme.dto.ProgrammeRequest;
import com.university.programme.dto.ProgrammeResponse;
import com.university.programme.service.ProgrammeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/programmes")
@RequiredArgsConstructor
public class ProgrammeController {

    private final ProgrammeService service;

    @PostMapping
    public ResponseEntity<ProgrammeResponse> createProgramme(@RequestBody ProgrammeRequest request) {
        return ResponseEntity.ok(service.createProgramme(request));
    }

    @GetMapping
    public ResponseEntity<List<ProgrammeResponse>> getAllProgrammes() {
        return ResponseEntity.ok(service.getAllProgrammes());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProgrammeResponse> getProgrammeById(@PathVariable Integer id) {
        return ResponseEntity.ok(service.getProgrammeById(id));
    }

    @GetMapping("/courses")
    public ResponseEntity<List<CourseResponse>> getAllCourses() {
        return ResponseEntity.ok(service.getAllCourses());
    }

    @PostMapping("/{id}/courses")
    public ResponseEntity<CourseResponse> addCourse(
            @PathVariable Integer id,
            @RequestBody CourseRequest request) {
        return ResponseEntity.ok(service.addCourse(id, request));
    }

    @PutMapping("/courses/{courseId}")
    public ResponseEntity<CourseResponse> updateCourse(
            @PathVariable Integer courseId,
            @RequestBody CourseRequest request) {
        return ResponseEntity.ok(service.updateCourse(courseId, request));
    }

    @DeleteMapping("/courses/{courseId}")
    public ResponseEntity<Void> deleteCourse(@PathVariable Integer courseId) {
        service.deleteCourse(courseId);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/courses/teacher/{teacherId}")
    public ResponseEntity<List<CourseResponse>> getCoursesByTeacher(@PathVariable Integer teacherId) {
        return ResponseEntity.ok(service.getCoursesByTeacher(teacherId));
    }
}
