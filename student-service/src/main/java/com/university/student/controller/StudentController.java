package com.university.student.controller;

import com.university.student.dto.StudentRequest;
import com.university.student.dto.StudentResponse;
import com.university.student.service.StudentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/students")
@RequiredArgsConstructor
public class StudentController {

    private final StudentService service;

    @PostMapping
    public ResponseEntity<StudentResponse> createStudent(@RequestBody StudentRequest request) {
        return ResponseEntity.ok(service.createStudent(request));
    }

    @GetMapping
    public ResponseEntity<List<StudentResponse>> findAllStudents(
            @RequestParam(value = "className", required = false) String className) {
        if (className != null && !className.isEmpty()) {
            return ResponseEntity.ok(service.getStudentsByClassName(className));
        }
        return ResponseEntity.ok(service.getAllStudents());
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<StudentResponse> findByUserId(@PathVariable("userId") Integer userId) {
        return ResponseEntity.ok(service.getStudentByUserId(userId));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStudent(@PathVariable("id") Integer id) {
        service.deleteStudent(id);
        return ResponseEntity.ok().build();
    }

    @PutMapping("/{id}")
    public ResponseEntity<StudentResponse> updateStudent(@PathVariable("id") Integer id,
            @RequestBody StudentRequest request) {
        return ResponseEntity.ok(service.updateStudent(id, request));
    }

    @GetMapping("/programme/{programmeId}")
    public ResponseEntity<List<StudentResponse>> findByProgrammeId(@PathVariable("programmeId") Integer programmeId) {
        return ResponseEntity.ok(service.getStudentsByProgramme(programmeId));
    }

    @PostMapping("/import")
    public ResponseEntity<List<StudentResponse>> importStudents(
            @RequestParam("file") org.springframework.web.multipart.MultipartFile file,
            @RequestParam("programmeId") Integer programmeId,
            @RequestParam(value = "className", required = false) String className) {
        return ResponseEntity.ok(service.importStudentsFromCsv(file, programmeId, className));
    }
}
