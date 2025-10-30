package com.example.Api.model;

import jakarta.persistence.Embeddable;
import jakarta.persistence.Column;

@Embeddable
public class Acudiente {


    private String parentesco;
    private String celularacudiente;

    @Column(name = "acudiente_email") // ✅ evita conflicto con Usuario.email
    private String email;

    private String direccionacudiente;

    // Getters y setters


    public String getParentesco() {
        return parentesco;
    }

    public void setParentesco(String parentesco) {
        this.parentesco = parentesco;
    }

    public String getCelular() {
        return celularacudiente;
    }

    public void setCelular(String celular) {
        this.celularacudiente = celular;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getDireccion() {
        return direccionacudiente;
    }

    public void setDireccion(String direccion) {
        this.direccionacudiente = direccion;
    }
}


