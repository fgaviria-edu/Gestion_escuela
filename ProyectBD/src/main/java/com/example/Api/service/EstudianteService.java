package com.example.Api.service;

import com.example.Api.dto.EstudianteDTO;
import com.example.Api.mapper.EstudianteMapper;
import com.example.Api.model.Estudiante;
import com.example.Api.repository.EstudianteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class EstudianteService {
    @Autowired
    private EstudianteRepository repo;

    public EstudianteDTO obtenerPorDocumento(String doc) {
        return repo.findByDocumento(doc)
                .map(EstudianteMapper::toDTO)
                .orElseThrow(() -> new RuntimeException("Estudiante no encontrado"));
    }

    public Estudiante guardar(Estudiante estudiante) {
        return repo.save(estudiante);
    }
}
