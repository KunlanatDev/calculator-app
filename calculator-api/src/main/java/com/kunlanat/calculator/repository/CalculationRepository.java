package com.kunlanat.calculator.repository;

import com.kunlanat.calculator.entities.Calculation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CalculationRepository 
        extends JpaRepository<Calculation, Long> {
}