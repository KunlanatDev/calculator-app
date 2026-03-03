package com.kunlanat.calculator;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

import java.time.LocalDateTime;
import java.util.List;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.kunlanat.calculator.dto.CalculateRequestDTO;
import com.kunlanat.calculator.dto.CalculateResponseDTO;
import com.kunlanat.calculator.dto.HistoryResponseDTO;
import com.kunlanat.calculator.entities.Calculation;
import com.kunlanat.calculator.repository.CalculationRepository;
import com.kunlanat.calculator.service.CalculatorServiceImp;

@ExtendWith(MockitoExtension.class)
class CalculatorServiceTest {

    @Mock
    private CalculationRepository repository;

    @InjectMocks
    private CalculatorServiceImp service;

    private CalculateRequestDTO request;

    @BeforeEach
    void setup() {
        request = new CalculateRequestDTO();
    }

    // SUCCESS CASE
    @Test
    void calculate_success_simpleExpression() {
        request.setExpression("1+2");

        CalculateResponseDTO response = service.calculate(request);

        assertEquals(3.0, response.getResult());
        assertTrue(response.getExecutionTime() >= 0);

        verify(repository, times(1)).save(any(Calculation.class));
    }

    @Test
    void calculate_success_complexExpression() {
        request.setExpression("2+4-1*2/1");

        CalculateResponseDTO response = service.calculate(request);

        assertEquals(4.0, response.getResult());
        verify(repository).save(any(Calculation.class));
    }

    // FAIL CASE (Validation)
    @Test
    void calculate_fail_invalidCharacters() {
        request.setExpression("1+abc");

        assertThrows(IllegalArgumentException.class, () -> {
            service.calculate(request);
        });

        verify(repository, never()).save(any());
    }

    @Test
    void calculate_fail_specialCharacters() {
        request.setExpression("1+2$");

        assertThrows(IllegalArgumentException.class, () -> {
            service.calculate(request);
        });
    }

    // ERROR CASE (Runtime)
    @Test
    void calculate_error_divideByZero() {
        request.setExpression("5/0");
        assertThrows(IllegalArgumentException.class, () -> {
            service.calculate(request);
        });
    }

    @Test
    void calculate_error_malformedExpression() {
        request.setExpression("1++2");

        assertThrows(Exception.class, () -> {
            service.calculate(request);
        });
    }

    // HISTORY TEST
    @Test
    void calculateHistory_success() {

        Calculation mockEntity = Calculation.builder()
                .id(1L)
                .expression("1+2")
                .result(3.0)
                .executionTime(10L)
                .createdAt(LocalDateTime.now())
                .build();

        when(repository.findAll()).thenReturn(List.of(mockEntity));

        List<HistoryResponseDTO> result = service.calculateHistory();

        assertEquals(1, result.size());
        assertEquals("1+2", result.get(0).getExpression());
        assertEquals(3.0, result.get(0).getResult());
    }

    @Test
    void calculateHistory_empty() {
        when(repository.findAll()).thenReturn(List.of());

        List<HistoryResponseDTO> result = service.calculateHistory();

        assertTrue(result.isEmpty());
    }
}
