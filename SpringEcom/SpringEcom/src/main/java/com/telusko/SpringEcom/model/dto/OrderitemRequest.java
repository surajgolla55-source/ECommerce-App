package com.telusko.SpringEcom.model.dto;

import java.math.BigDecimal;

public record OrderitemRequest(
        int productId,
        int quantity

) {

}
