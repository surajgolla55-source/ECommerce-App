package com.telusko.SpringEcom.model.dto;

import com.fasterxml.jackson.annotation.JsonFormat;

import java.time.LocalDate;
import java.util.List;

public record OrderResponse(
        String orderId,
        String customerName,
        String email,
        String status,
        @JsonFormat(pattern = "yyyy-MM-dd")   // formats date as "2024-06-15" in JSON response
        LocalDate orderDate,
        List<OrderItemResponse> items
) {
}