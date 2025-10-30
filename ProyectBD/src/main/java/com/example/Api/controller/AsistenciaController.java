package com.example.Api.controller;

import com.example.Api.model.Asistencia;
import com.example.Api.service.AsistenciaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/asistencias")
public class AsistenciaController {
    @Autowired
    private AsistenciaService service;

    @GetMapping("/{documento}")
    public ResponseEntity<List<Asistencia>> listar(@PathVariable String documento) {
        return ResponseEntity.ok(service.listarPorEstudiante(documento));
    }

    @PostMapping
    public ResponseEntity<Asistencia> registrar(@RequestBody Asistencia asistencia) {
        return ResponseEntity.ok(service.registrar(asistencia));
    }
}
