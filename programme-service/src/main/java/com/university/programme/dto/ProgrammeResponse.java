package com.university.programme.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ProgrammeResponse {
    private Integer id;
    private String name;
    private String description;
    private Integer durationYears;
    private List<CourseResponse> courses;
}
