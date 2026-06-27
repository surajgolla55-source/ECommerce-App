package com.telusko.SpringEcom.model;

import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.List;

@Entity(name = "orders")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "order_seq")
    @SequenceGenerator(name = "order_seq", sequenceName = "order_sequence", allocationSize = 1)
    private Long id;

    @Column(unique = true)
    private String orderId;

    private String customerName;
    private String email;
    private String status;

    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate orderDate;

    // FIX: fetch = EAGER ensures orderItems are loaded when Order is fetched.
    // Without this, accessing order.getOrderItems() outside a transaction
    // throws LazyInitializationException → which maps to a 500 → "Failed to fetch orders".
    @OneToMany(cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    @JoinColumn(name = "order_fk_id")
    private List<OrderItem> orderItems;
}