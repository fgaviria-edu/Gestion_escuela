package com.example.Api.service;

import com.example.Api.model.Usuario;
import com.example.Api.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class LoginService {

    @Autowired
    private UsuarioRepository repo;

    public boolean autenticar(String documento, String clave) {
        Optional<Usuario> usuario = repo.findByDocumento(documento);

        return usuario.isPresent() && usuario.get().getClave().equals(clave);
    }
}

