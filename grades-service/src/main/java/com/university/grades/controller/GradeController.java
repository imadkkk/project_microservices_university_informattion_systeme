package com.university.grades.controller;

import com.university.grades.dto.GradeRequest;
import com.university.grades.dto.GradeResponse;
import com.university.grades.service.GradeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/grades")
@RequiredArgsConstructor
public class GradeController {

    private final GradeService service;

    @PostMapping
    public ResponseEntity<GradeResponse> createGrade(@RequestBody GradeRequest request) {
        return ResponseEntity.ok(service.createGrade(request));
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<GradeResponse>> getGradesByStudent(@PathVariable Integer studentId) {
        return ResponseEntity.ok(service.getGradesForStudent(studentId));
    }

    @GetMapping("/course/{courseId}")
    public ResponseEntity<List<GradeResponse>> getGradesByCourse(@PathVariable Integer courseId) {
        return ResponseEntity.ok(service.getGradesForCourse(courseId));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteGrade(@PathVariable Integer id) {
        service.deleteGrade(id);
        return ResponseEntity.ok().build();
    }
}
