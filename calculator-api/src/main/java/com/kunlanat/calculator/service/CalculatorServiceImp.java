package com.kunlanat.calculator.service;

import org.springframework.stereotype.Service;
import lombok.RequiredArgsConstructor;
import com.kunlanat.calculator.repository.CalculationRepository;
import com.kunlanat.calculator.utils.Utils;
import com.kunlanat.calculator.dto.CalculateRequestDTO;
import com.kunlanat.calculator.dto.CalculateResponseDTO;
import com.kunlanat.calculator.entities.Calculation;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;
import com.kunlanat.calculator.dto.HistoryResponseDTO;
import net.objecthunter.exp4j.Expression;
import net.objecthunter.exp4j.ExpressionBuilder;

@Service
@RequiredArgsConstructor
public class CalculatorServiceImp implements CalculatorService {

        private final CalculationRepository repository;

        public CalculateResponseDTO calculate(CalculateRequestDTO request) {

                long start = System.nanoTime();

                try {
                        String rawExpression = request.getExpression().replaceAll("\\s+", "");

                        if (!rawExpression.matches("[0-9+\\-*/%.()]+")) {
                                throw new IllegalArgumentException("Invalid expression");
                        }

                        if (rawExpression.matches(".*[+\\-*/]{2,}.*")) {
                                throw new IllegalArgumentException("Malformed expression");
                        }

                        String processedExpression = Utils.processPercent(rawExpression);

                        Expression expression = new ExpressionBuilder(processedExpression)
                                        .build();

                        double result = expression.evaluate();

                        long executionTime = (System.nanoTime() - start) / 1_000_000;

                        Calculation entity = Calculation.builder()
                                        .expression(rawExpression)
                                        .result(result)
                                        .executionTime(executionTime)
                                        .createdAt(LocalDateTime.now())
                                        .build();

                        repository.save(entity);

                        return CalculateResponseDTO.builder()
                                        .result(result)
                                        .executionTime(executionTime)
                                        .build();

                } catch (ArithmeticException e) {
                        throw new IllegalArgumentException("Division by zero");
                } catch (Exception e) {
                        throw new IllegalArgumentException("Invalid expression");
                }
        }

        public List<HistoryResponseDTO> calculateHistory() {
                return repository.findAll().stream()
                                .map(entity -> HistoryResponseDTO.builder()
                                                .id(entity.getId())
                                                .expression(entity.getExpression())
                                                .result(entity.getResult())
                                                .executionTime(entity.getExecutionTime())
                                                .createdAt(entity.getCreatedAt())
                                                .build())
                                .collect(Collectors.toList());
        }
}