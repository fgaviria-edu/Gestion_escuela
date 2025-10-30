package com.example.Api.model;

import jakarta.persistence.*;

import java.time.LocalDate;
import java.time.LocalTime;

@Entity
public class Asistencia {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private LocalDate fecha;
    private LocalTime hora;
    private String asignatura;
    private String estado;
    private String observaciones;

    @ManyToOne
    private Estudiante estudiante;
}
