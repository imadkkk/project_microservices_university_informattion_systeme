package com.university.teacher.model;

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
public class Teacher {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private Integer userId; // Linked to User Service
    private String firstName;
    private String lastName;
    private String email;
    private String department;
    private Integer programmeId;
    private String title; // e.g., Professor, Dr., etc.
    private String specialization;
    private String managedClassName; // Added for class ownership
    private LocalDate hireDate;
}
