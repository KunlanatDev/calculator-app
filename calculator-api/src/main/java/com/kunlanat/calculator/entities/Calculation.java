package com.kunlanat.calculator.entities;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.Builder;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "calculations")
@Getter @Setter @Builder
@NoArgsConstructor @AllArgsConstructor
public class Calculation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Double a;
    private Double b;
    private String operator;
    private Double result;
    private Long executionTime;
    private LocalDateTime createdAt;
}