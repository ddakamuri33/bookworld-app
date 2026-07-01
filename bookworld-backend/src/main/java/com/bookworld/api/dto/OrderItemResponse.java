package com.bookworld.api.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class OrderItemResponse {
    private Long bookId;
    private String title;
    private Integer quantity;
    private Double priceAtPurchase;
}
