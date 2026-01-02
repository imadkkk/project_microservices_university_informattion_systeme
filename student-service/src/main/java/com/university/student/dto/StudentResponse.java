package com.university.student.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class StudentResponse {
    private Integer id;
    private Integer userId;
    private String firstName;
    private String lastName;
    private String email;
    private String address;
    private Integer programmeId;
    private String className;
    private LocalDate dateOfBirth;
    private LocalDate enrollmentDate;
}
