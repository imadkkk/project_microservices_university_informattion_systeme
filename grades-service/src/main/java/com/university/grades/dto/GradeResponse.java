package com.university.grades.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class GradeResponse {
    private Integer id;
    private Integer studentId;
    private Integer teacherId;
    private Integer courseId;
    private Double score;
    private String feedback;
    private String gradeType;
    private LocalDateTime assessmentDate;
}
