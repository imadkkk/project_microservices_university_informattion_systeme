package com.university.grades.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "grades")
public class Grade {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private Integer studentId;
    private Integer teacherId;
    private Integer courseId;
    private Double score;
    private String feedback;
    private String gradeType; // e.g., Exam, Assignment, Quiz
    private LocalDateTime assessmentDate;
}
