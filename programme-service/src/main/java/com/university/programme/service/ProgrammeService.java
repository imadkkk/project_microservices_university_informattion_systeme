package com.university.programme.service;

import com.university.programme.dto.CourseRequest;
import com.university.programme.dto.CourseResponse;
import com.university.programme.dto.ProgrammeRequest;
import com.university.programme.dto.ProgrammeResponse;
import com.university.programme.model.Course;
import com.university.programme.model.Programme;
import com.university.programme.repository.CourseRepository;
import com.university.programme.repository.ProgrammeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class ProgrammeService {

    private final ProgrammeRepository programmeRepository;
    private final CourseRepository courseRepository;

    public ProgrammeResponse createProgramme(ProgrammeRequest request) {
        Programme programme = Programme.builder()
                .name(request.getName())
                .description(request.getDescription())
                .durationYears(request.getDurationYears())
                .build();
        return mapToProgrammeResponse(programmeRepository.save(programme));
    }

    public List<ProgrammeResponse> getAllProgrammes() {
        return programmeRepository.findAll()
                .stream()
                .map(this::mapToProgrammeResponse)
                .collect(Collectors.toList());
    }

    public ProgrammeResponse getProgrammeById(Integer id) {
        return programmeRepository.findById(id)
                .map(this::mapToProgrammeResponse)
                .orElseThrow(() -> new RuntimeException("Programme not found"));
    }

    public List<CourseResponse> getAllCourses() {
        return courseRepository.findAll()
                .stream()
                .map(this::mapToCourseResponse)
                .collect(Collectors.toList());
    }

    public CourseResponse addCourse(Integer programmeId, CourseRequest request) {
        Programme programme = programmeRepository.findById(programmeId)
                .orElseThrow(() -> new RuntimeException("Programme not found"));

        Course course = Course.builder()
                .name(request.getName())
                .code(request.getCode())
                .credits(request.getCredits())
                .teacherId(request.getTeacherId())
                .programme(programme)
                .build();

        return mapToCourseResponse(courseRepository.save(course));
    }

    public CourseResponse updateCourse(Integer id, CourseRequest request) {
        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        course.setName(request.getName());
        course.setCode(request.getCode());
        course.setCredits(request.getCredits());
        course.setTeacherId(request.getTeacherId());

        return mapToCourseResponse(courseRepository.save(course));
    }

    public void deleteCourse(Integer id) {
        courseRepository.deleteById(id);
    }

    public List<CourseResponse> getCoursesByTeacher(Integer teacherId) {
        return courseRepository.findByTeacherId(teacherId)
                .stream()
                .map(this::mapToCourseResponse)
                .collect(Collectors.toList());
    }

    private ProgrammeResponse mapToProgrammeResponse(Programme programme) {
        List<CourseResponse> courses = null;
        if (programme.getCourses() != null) {
            courses = programme.getCourses().stream()
                    .map(this::mapToCourseResponse)
                    .collect(Collectors.toList());
        }

        return ProgrammeResponse.builder()
                .id(programme.getId())
                .name(programme.getName())
                .description(programme.getDescription())
                .durationYears(programme.getDurationYears())
                .courses(courses)
                .build();
    }

    private CourseResponse mapToCourseResponse(Course course) {
        return CourseResponse.builder()
                .id(course.getId())
                .name(course.getName())
                .code(course.getCode())
                .credits(course.getCredits())
                .teacherId(course.getTeacherId())
                .programmeId(course.getProgramme() != null ? course.getProgramme().getId() : null)
                .build();
    }
}
