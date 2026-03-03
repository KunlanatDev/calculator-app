package com.kunlanat.calculator;

import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import java.util.List;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.kunlanat.calculator.controller.CalculatorController;
import com.kunlanat.calculator.dto.CalculateRequestDTO;
import com.kunlanat.calculator.dto.CalculateResponseDTO;
import com.kunlanat.calculator.dto.HistoryResponseDTO;
import com.kunlanat.calculator.service.CalculatorService;

@WebMvcTest(CalculatorController.class)
class CalculatorControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private CalculatorService service;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void calculate_success() throws Exception {

        CalculateRequestDTO request = new CalculateRequestDTO();
        request.setExpression("1+2");

        CalculateResponseDTO response = CalculateResponseDTO.builder()
                .result(3.0)
                .executionTime(5L)
                .build();

        when(service.calculate(any())).thenReturn(response);

        mockMvc.perform(post("/api/calculate")
                .contentType("application/json")
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.result").value(3.0));
    }

    @Test
    void calculateHistory_success() throws Exception {

        HistoryResponseDTO history = HistoryResponseDTO.builder()
                .id(1L)
                .expression("1+2")
                .result(3.0)
                .executionTime(10L)
                .build();

        when(service.calculateHistory()).thenReturn(List.of(history));

        mockMvc.perform(get("/api/calculate/history"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].expression").value("1+2"));
    }
}