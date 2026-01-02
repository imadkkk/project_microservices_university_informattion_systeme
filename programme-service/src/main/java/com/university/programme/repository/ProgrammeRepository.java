package com.university.programme.repository;

import com.university.programme.model.Programme;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProgrammeRepository extends JpaRepository<Programme, Integer> {
}
