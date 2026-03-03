package com.kunlanat.calculator.dto;

import lombok.Data;
import lombok.Builder;
import java.time.LocalDateTime;

@Data
@Builder
public class HistoryResponseDTO {
    private Long id;
    private String expression;
    private Double result;
    private Long executionTime;
    private LocalDateTime createdAt;
}