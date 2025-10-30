package com.example.Api.service;

import com.example.Api.model.Asistencia;
import com.example.Api.repository.AsistenciaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AsistenciaService {
    @Autowired
    private AsistenciaRepository repo;

    public List<Asistencia> listarPorEstudiante(String documento) {
        return repo.findByEstudianteDocumento(documento);
    }

    public Asistencia registrar(Asistencia asistencia) {
        return repo.save(asistencia);
    }
}
