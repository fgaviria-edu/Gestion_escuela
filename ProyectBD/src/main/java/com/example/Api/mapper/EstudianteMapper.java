package com.example.Api.mapper;

import com.example.Api.dto.EstudianteDTO;
import com.example.Api.model.Estudiante;

public class EstudianteMapper {
    public static EstudianteDTO toDTO(Estudiante e) {
        EstudianteDTO dto = new EstudianteDTO();
        dto.setNombre(e.getNombre());
        dto.setApellido(e.getApellido());

        dto.setCelular(e.getCelular());
        dto.setGrado(e.getGrado());
        dto.setDocumento(e.getDocumento());
        return dto;
    }
}
