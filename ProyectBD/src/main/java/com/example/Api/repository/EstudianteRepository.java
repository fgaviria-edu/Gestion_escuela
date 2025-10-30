package com.example.Api.repository;

import com.example.Api.model.Estudiante;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface EstudianteRepository extends JpaRepository<Estudiante, Long> {

    boolean existsByDocumento(String documento);
    Optional<Estudiante> findByDocumento(String documento);



}


