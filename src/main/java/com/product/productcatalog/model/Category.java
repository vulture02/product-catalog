package com.product.productcatalog.model;

import com.fasterxml.jackson.annotation.JsonManagedReference; // <-- IMPORT THIS
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

import java.util.Set;

@Entity
@Getter
@Setter
public class Category {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @OneToMany(mappedBy = "category", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @ToString.Exclude
    @JsonManagedReference // <-- ADD THIS ANNOTATION
    private Set<Product> products;
}