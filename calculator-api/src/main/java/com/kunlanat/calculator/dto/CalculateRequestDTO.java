package com.kunlanat.calculator.dto;

import lombok.Data;

@Data
public class CalculateRequestDTO {
    private double a;
    private double b;
    private String operator;
}