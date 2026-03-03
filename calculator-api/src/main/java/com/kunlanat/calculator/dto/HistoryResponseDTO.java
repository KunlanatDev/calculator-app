package com.kunlanat.calculator.dto;

import lombok.Data;
import lombok.Builder;
import java.time.LocalDateTime;

@Data
@Builder
public class HistoryResponseDTO {
    private Long id;
    private Double a;
    private Double b;
    private String operator;
    private Double result;
    private Long executionTime;
    private LocalDateTime createdAt;
}