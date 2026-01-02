package com.university.programme.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
@Entity
public class Programme {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String name; // e.g. Computer Science
    private String description;
    private Integer durationYears;

    @OneToMany(mappedBy = "programme", cascade = CascadeType.ALL)
    private List<Course> courses;
}
