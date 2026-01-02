package com.university.programme.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import com.fasterxml.jackson.annotation.JsonIgnore;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
@Entity
public class Course {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String name;
    private Integer credits;
    private String code; // e.g. CS101
    private Integer teacherId;

    @ManyToOne
    @JoinColumn(name = "programme_id")
    @JsonIgnore
    private Programme programme;
}
