package com.university.student.service;

import com.opencsv.CSVReader;
import com.opencsv.bean.CsvToBean;
import com.opencsv.bean.CsvToBeanBuilder;
import com.university.student.client.RegisterRequest;
import com.university.student.client.UserClient;
import com.university.student.dto.StudentRequest;
import com.university.student.dto.StudentResponse;
import com.university.student.model.Student;
import com.university.student.repository.StudentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.io.Reader;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class StudentService {

    private final StudentRepository repository;
    private final UserClient userClient;

    public StudentResponse createStudent(StudentRequest request) {
        Integer userId = request.getUserId();

        // Auto-register user if not provided but password is
        if (userId == null && request.getPassword() != null && !request.getPassword().isEmpty()) {
            RegisterRequest registerRequest = RegisterRequest.builder()
                    .firstName(request.getFirstName())
                    .lastName(request.getLastName())
                    .email(request.getEmail())
                    .password(request.getPassword())
                    .role("STUDENT")
                    .build();
            userId = userClient.register(registerRequest).getUser().getId();
        }

        Student student = Student.builder()
                .userId(userId)
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .email(request.getEmail())
                .address(request.getAddress())
                .programmeId(request.getProgrammeId())
                .className(request.getClassName())
                .dateOfBirth(request.getDateOfBirth())
                .enrollmentDate(LocalDate.now())
                .build();

        Student savedStudent = repository.save(student);
        return mapToResponse(savedStudent);
    }

    public List<StudentResponse> getAllStudents() {
        return repository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public StudentResponse getStudentByUserId(Integer userId) {
        Student student = repository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Student not found for user id: " + userId));
        return mapToResponse(student);
    }

    public void deleteStudent(Integer id) {
        if (!repository.existsById(id)) {
            throw new RuntimeException("Student not found with id: " + id);
        }
        repository.deleteById(id);
    }

    public StudentResponse updateStudent(Integer id, StudentRequest request) {
        Student student = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Student not found with id: " + id));

        student.setFirstName(request.getFirstName());
        student.setLastName(request.getLastName());
        student.setEmail(request.getEmail());
        student.setAddress(request.getAddress());
        student.setDateOfBirth(request.getDateOfBirth());
        student.setProgrammeId(request.getProgrammeId());
        student.setClassName(request.getClassName());

        return mapToResponse(repository.save(student));
    }

    public List<StudentResponse> getStudentsByProgramme(Integer programmeId) {
        return repository.findByProgrammeId(programmeId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public List<StudentResponse> getStudentsByClassName(String className) {
        return repository.findByClassName(className)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public List<StudentResponse> importStudentsFromCsv(MultipartFile file, Integer programmeId, String className) {
        List<StudentResponse> responses = new ArrayList<>();
        try (Reader reader = new BufferedReader(new InputStreamReader(file.getInputStream()))) {
            CSVReader csvReader = new CSVReader(reader);
            String[] nextRecord;
            // Skip header if exists
            csvReader.readNext();

            while ((nextRecord = csvReader.readNext()) != null) {
                if (nextRecord.length < 3)
                    continue;

                String firstName = nextRecord[0];
                String lastName = nextRecord[1];
                String email = nextRecord[2];
                String password = nextRecord.length > 3 ? nextRecord[3] : "Student123!"; // Default password

                StudentRequest request = StudentRequest.builder()
                        .firstName(firstName)
                        .lastName(lastName)
                        .email(email)
                        .password(password)
                        .programmeId(programmeId)
                        .className(className)
                        .build();

                try {
                    responses.add(createStudent(request));
                } catch (Exception e) {
                    System.err.println("Error importing student " + email + ": " + e.getMessage());
                }
            }
        } catch (Exception e) {
            throw new RuntimeException("CSV import failed: " + e.getMessage());
        }
        return responses;
    }

    private StudentResponse mapToResponse(Student student) {
        return StudentResponse.builder()
                .id(student.getId())
                .userId(student.getUserId())
                .firstName(student.getFirstName())
                .lastName(student.getLastName())
                .email(student.getEmail())
                .address(student.getAddress())
                .programmeId(student.getProgrammeId())
                .className(student.getClassName())
                .dateOfBirth(student.getDateOfBirth())
                .enrollmentDate(student.getEnrollmentDate())
                .build();
    }
}
