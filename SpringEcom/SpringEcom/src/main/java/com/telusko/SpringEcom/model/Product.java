package com.telusko.SpringEcom.model;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.Date;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String name;
    private String description;
    private String brand;
    private BigDecimal price;
    private String category;

    @JsonFormat(pattern = "dd-MM-yyyy")
    private Date releaseDate;

    private boolean productAvailable;
    private int stockQuantity;
    private String imageName;
    private String imageType;

    // FIX 1: Removed @Lob — in Hibernate 7.x + PostgreSQL, @Lob on byte[] maps to
    //         the 'oid' large object type. Since our column is 'bytea', Hibernate
    //         keeps trying to ALTER it to oid every startup (and fails).
    // FIX 2: @Column(columnDefinition = "bytea") tells Hibernate the exact column
    //         type — it will never try to alter this column again.
    // FIX 3: @JsonIgnore prevents the image bytes from leaking into order/product
    //         JSON responses. Images are served via GET /api/product/{id}/image.
    @Column(columnDefinition = "bytea")
    @JsonIgnore
    private byte[] imageData;

    public Product(int id) {
        this.id = id;
    }
}