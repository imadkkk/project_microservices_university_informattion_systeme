package com.university.grades.service;

import com.university.grades.dto.GradeRequest;
import com.university.grades.dto.GradeResponse;
import com.university.grades.model.Grade;
import com.university.grades.repository.GradeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class GradeService {

    private final GradeRepository repository;

    public GradeResponse createGrade(GradeRequest request) {
        Grade grade = Grade.builder()
                .studentId(request.getStudentId())
                .teacherId(request.getTeacherId())
                .courseId(request.getCourseId())
                .score(request.getScore())
                .feedback(request.getFeedback())
                .gradeType(request.getGradeType())
                .assessmentDate(request.getAssessmentDate() != null ? request.getAssessmentDate() : LocalDateTime.now())
                .build();

        Grade savedGrade = repository.save(grade);
        return mapToResponse(savedGrade);
    }

    public List<GradeResponse> getGradesForStudent(Integer studentId) {
        return repository.findByStudentId(studentId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public List<GradeResponse> getGradesForCourse(Integer courseId) {
        return repository.findByCourseId(courseId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public void deleteGrade(Integer id) {
        repository.deleteById(id);
    }

    private GradeResponse mapToResponse(Grade grade) {
        return GradeResponse.builder()
                .id(grade.getId())
                .studentId(grade.getStudentId())
                .teacherId(grade.getTeacherId())
                .courseId(grade.getCourseId())
                .score(grade.getScore())
                .feedback(grade.getFeedback())
                .gradeType(grade.getGradeType())
                .assessmentDate(grade.getAssessmentDate())
                .build();
    }
}
