package com.example.Api.dto;

public class EstudianteDTO {
    private String nombre;
    private String apellido;
    private String email;
    private String celular;
    private String grado;
    private String documento;

    // Getters
    public String getNombre() {
        return nombre;
    }

    public String getApellido() {
        return apellido;
    }

    public String getEmail() {
        return email;
    }

    public String getCelular() {
        return celular;
    }

    public String getGrado() {
        return grado;
    }

    public String getDocumento() {
        return documento;
    }

    // Setters
    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public void setApellido(String apellido) {
        this.apellido = apellido;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public void setCelular(String celular) {
        this.celular = celular;
    }

    public void setGrado(String grado) {
        this.grado = grado;
    }

    public void setDocumento(String documento) {
        this.documento = documento;
    }
}
