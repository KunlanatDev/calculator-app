package com.kunlanat.calculator.service;

import com.kunlanat.calculator.dto.CalculateRequestDTO;
import com.kunlanat.calculator.dto.CalculateResponseDTO;
import com.kunlanat.calculator.dto.HistoryResponseDTO;
import java.util.List;

public interface CalculatorService {
    public CalculateResponseDTO calculate(CalculateRequestDTO request);
    public List<HistoryResponseDTO> calculateHistory();
}