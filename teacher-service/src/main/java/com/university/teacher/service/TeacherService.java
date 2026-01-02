package com.university.teacher.service;

import com.university.teacher.dto.TeacherRequest;
import com.university.teacher.dto.TeacherResponse;
import com.university.teacher.model.Teacher;
import com.university.teacher.repository.TeacherRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TeacherService {

    private final TeacherRepository repository;
    private final com.university.teacher.client.UserClient userClient;

    public TeacherResponse createTeacher(TeacherRequest request) {
        // 1. Create User account in user-service
        com.university.teacher.client.RegisterRequest registerRequest = com.university.teacher.client.RegisterRequest
                .builder()
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .email(request.getEmail())
                .password(request.getPassword())
                .role("TEACHER")
                .build();

        com.university.teacher.client.AuthResponse authResponse = userClient.register(registerRequest);
        Integer userId = authResponse.getUser().getId();

        // 2. Create Teacher profile linked to the new User
        Teacher teacher = Teacher.builder()
                .userId(userId)
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .email(request.getEmail())
                .department(request.getDepartment())
                .programmeId(request.getProgrammeId())
                .title(request.getTitle())
                .specialization(request.getSpecialization())
                .managedClassName(request.getManagedClassName())
                .hireDate(request.getHireDate())
                .build();

        Teacher savedTeacher = repository.save(teacher);
        return mapToResponse(savedTeacher);
    }

    public List<TeacherResponse> getAllTeachers() {
        return repository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public TeacherResponse getTeacherById(Integer id) {
        Teacher teacher = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Teacher not found with id: " + id));
        return mapToResponse(teacher);
    }

    public TeacherResponse getTeacherByUserId(Integer userId) {
        Teacher teacher = repository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Teacher not found for user id: " + userId));
        return mapToResponse(teacher);
    }

    public void deleteTeacher(Integer id) {
        if (!repository.existsById(id)) {
            throw new RuntimeException("Teacher not found with id: " + id);
        }
        repository.deleteById(id);
    }

    public TeacherResponse updateTeacher(Integer id, TeacherRequest request) {
        Teacher teacher = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Teacher not found with id: " + id));

        teacher.setFirstName(request.getFirstName());
        teacher.setLastName(request.getLastName());
        teacher.setEmail(request.getEmail());
        teacher.setDepartment(request.getDepartment());
        teacher.setProgrammeId(request.getProgrammeId());
        teacher.setTitle(request.getTitle());
        teacher.setSpecialization(request.getSpecialization());
        teacher.setManagedClassName(request.getManagedClassName());

        return mapToResponse(repository.save(teacher));
    }

    public List<TeacherResponse> getTeachersByProgramme(Integer programmeId) {
        return repository.findByProgrammeId(programmeId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    private TeacherResponse mapToResponse(Teacher teacher) {
        return TeacherResponse.builder()
                .id(teacher.getId())
                .userId(teacher.getUserId())
                .firstName(teacher.getFirstName())
                .lastName(teacher.getLastName())
                .email(teacher.getEmail())
                .department(teacher.getDepartment())
                .programmeId(teacher.getProgrammeId())
                .title(teacher.getTitle())
                .specialization(teacher.getSpecialization())
                .managedClassName(teacher.getManagedClassName())
                .hireDate(teacher.getHireDate())
                .build();
    }
}
