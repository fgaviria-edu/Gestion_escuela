package com.example.Api.controller;

import com.example.Api.model.Usuario;
import com.example.Api.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/usuarios")
@CrossOrigin(origins = "http://localhost:5173") // permite solicitudes desde React
public class UsuarioController {

    @Autowired
    private UsuarioRepository usuarioRepository;

    // ✅ Registrar nuevo usuario por documento
    @PostMapping
    public ResponseEntity<String> registrar(@RequestBody Usuario usuario) {
        Optional<Usuario> existente = usuarioRepository.findByDocumento(usuario.getDocumento());

        if (existente.isPresent()) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body("El documento ya está registrado");
        }

        usuarioRepository.save(usuario);
        return ResponseEntity.status(HttpStatus.CREATED).body("Usuario registrado");
    }

    // ✅ Login por documento y clave
    @PostMapping("/login")
    public ResponseEntity<Usuario> login(@RequestBody Usuario datos) {
        Optional<Usuario> usuario = usuarioRepository.findByDocumento(datos.getDocumento());

        if (usuario.isPresent() && usuario.get().getClave().equals(datos.getClave())) {
            return ResponseEntity.ok(usuario.get());
        } else {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
    }

    // ✅ Consultar usuario por documento
    @GetMapping("/documento/{documento}")
    public ResponseEntity<Usuario> obtenerPorDocumento(@PathVariable String documento) {
        Optional<Usuario> existente = usuarioRepository.findByDocumento(documento);

        return existente.map(ResponseEntity::ok)
                .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND).build());
    }
}
