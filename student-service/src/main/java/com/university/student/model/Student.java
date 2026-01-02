package com.university.student.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
@Entity
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private Integer userId; // Linked to User Service
    private String firstName;
    private String lastName;
    private String email;
    private String address;
    private Integer programmeId;
    private String className; // e.g. "Class A", "Group 1"
    private LocalDate dateOfBirth;
    private LocalDate enrollmentDate;
}
