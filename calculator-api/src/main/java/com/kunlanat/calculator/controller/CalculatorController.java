package com.kunlanat.calculator.controller;

import java.util.List;
import com.kunlanat.calculator.dto.*;
import com.kunlanat.calculator.service.CalculatorService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin("*")
@RequiredArgsConstructor
public class CalculatorController {

    private final CalculatorService service;

    @PostMapping("/calculate")
    public ResponseEntity<CalculateResponseDTO> calculate(
            @RequestBody CalculateRequestDTO request) {

        return ResponseEntity.ok(service.calculate(request));
    }

    @GetMapping("/calculate/history")
    public ResponseEntity<List<HistoryResponseDTO>> calculateHistory() {

        return ResponseEntity.ok(service.calculateHistory());
    }
}