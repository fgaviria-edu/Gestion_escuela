package com.example.Api.controller;

import com.example.Api.model.Acudiente;
import com.example.Api.model.Estudiante;
import com.example.Api.model.Usuario;
import com.example.Api.repository.EstudianteRepository;
import com.example.Api.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/estudiantes")
@CrossOrigin(origins = "http://localhost:5173")
public class EstudianteController {

    @Autowired
    private EstudianteRepository estudianteRepository;

    @Autowired
    private UsuarioRepository usuarioRepository;

    @PostMapping
    public ResponseEntity<?> guardarEstudiante(@RequestBody Estudiante estudiante) {
        try {
            System.out.println("📥 Recibiendo estudiante:");
            System.out.println("Nombre: " + estudiante.getNombre());
            System.out.println("Documento: " + estudiante.getDocumento());

            if (estudiante.getAcudiente() == null) {
                estudiante.setAcudiente(new Acudiente());
            }

            Estudiante guardado = estudianteRepository.save(estudiante);
            System.out.println("✅ Estudiante guardado con ID: " + guardado.getId());

            return ResponseEntity.status(HttpStatus.CREATED).body(guardado);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error al guardar estudiante");
        }
    }




    // ✅ Buscar estudiante por documento
    @GetMapping("/documento/{documento}")
    public ResponseEntity<Estudiante> buscarPorDocumento(@PathVariable String documento) {
        System.out.println("🔎 Buscando estudiante por documento: " + documento);
        Optional<Estudiante> estudiante = estudianteRepository.findByDocumento(documento);
        return estudiante.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}


