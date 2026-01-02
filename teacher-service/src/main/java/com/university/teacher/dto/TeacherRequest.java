package com.university.teacher.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class TeacherRequest {
    private Integer userId;
    private String firstName;
    private String lastName;
    private String email;
    private String department;
    private Integer programmeId;
    private String title;
    private String specialization;
    private String managedClassName;
    private String password;
    private LocalDate hireDate;
}
