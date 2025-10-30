package com.example.Api.controller;

import com.example.Api.model.Usuario;
import com.example.Api.repository.UsuarioRepository;
import com.example.Api.repository.EstudianteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/login")
@CrossOrigin(origins = "http://localhost:5173")
public class LoginController {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private EstudianteRepository estudianteRepository;

    @PostMapping
    public ResponseEntity<Map<String, Object>> login(@RequestBody Usuario usuarioRecibido) {
        Map<String, Object> respuesta = new HashMap<>();

        // Validación básica
        if (usuarioRecibido.getDocumento() == null || usuarioRecibido.getClave() == null) {
            respuesta.put("estado", "faltan datos");
            return ResponseEntity.badRequest().body(respuesta);
        }

        // Buscar usuario por documento
        Optional<Usuario> existente = usuarioRepository.findByDocumento(usuarioRecibido.getDocumento());

        if (existente.isEmpty()) {
            respuesta.put("estado", "no existe");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(respuesta);
        }

        Usuario encontrado = existente.get();

        // Comparar claves
        if (!usuarioRecibido.getClave().equals(encontrado.getClave())) {
            respuesta.put("estado", "clave incorrecta");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(respuesta);
        }

        // Login exitoso
        respuesta.put("estado", "ok");
        respuesta.put("rol", encontrado.getRol());

        boolean tieneEstudiante = estudianteRepository.existsByDocumento(encontrado.getDocumento());
        respuesta.put("tieneEstudiante", tieneEstudiante);

        return ResponseEntity.ok(respuesta);
    }
}


