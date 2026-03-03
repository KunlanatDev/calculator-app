package com.kunlanat.calculator.utils;

public class Utils {
    public static String processPercent(String expression) {

    // กรณี A + B% หรือ A - B%
    expression = expression.replaceAll(
            "(\\d+(\\.\\d+)?)([+\\-])(\\d+(\\.\\d+)?)%",
            "($1$3($1*$4/100))"
    );

    // กรณี A * B% หรือ A / B%
    expression = expression.replaceAll(
            "(\\d+(\\.\\d+)?)([*/])(\\d+(\\.\\d+)?)%",
            "($1$3($4/100))"
    );

    // กรณี B% เดี่ยว ๆ
    expression = expression.replaceAll(
            "(\\d+(\\.\\d+)?)%",
            "($1/100)"
    );

    return expression;
}
}
