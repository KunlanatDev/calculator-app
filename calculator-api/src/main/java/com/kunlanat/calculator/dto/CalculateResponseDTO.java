package com.kunlanat.calculator.dto;

import lombok.Data;
import lombok.Builder;

@Data
@Builder
public class CalculateResponseDTO {
    private Double result;
    private Long executionTime;
}