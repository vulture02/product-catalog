package com.product.productcatalog.config;

import com.product.productcatalog.model.Category;
import com.product.productcatalog.model.Product;
import com.product.productcatalog.repository.CategoryRepository;
import com.product.productcatalog.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;

@Component
public class DataSeeder implements CommandLineRunner {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;

    public DataSeeder(ProductRepository productRepository, CategoryRepository categoryRepository) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        // Clear previous data
        productRepository.deleteAll();
        categoryRepository.deleteAll();

        // Create categories
        Category electronics = new Category();
        electronics.setName("Electronics");

        Category clothing = new Category();
        clothing.setName("Clothing");

        Category home = new Category();
        home.setName("Home");

        categoryRepository.saveAll(Arrays.asList(electronics, clothing, home));

        // Create products
        Product phone = new Product();
        phone.setName("Smartphone");
        phone.setDescription("Latest 5G smartphone");
        phone.setImageUrl("https://placehold.co/600x400");
        phone.setPrice(25000.0);
        phone.setCategory(electronics);

        Product laptop = new Product();
        laptop.setName("Laptop");
        laptop.setDescription("High performance laptop");
        laptop.setImageUrl("https://placehold.co/600x400");
        laptop.setPrice(75000.0);
        laptop.setCategory(electronics);

        Product tshirt = new Product();
        tshirt.setName("T-Shirt");
        tshirt.setDescription("Cotton t-shirt for men");
        tshirt.setImageUrl("https://placehold.co/600x400");
        tshirt.setPrice(499.0);
        tshirt.setCategory(clothing);

        Product jacket = new Product();
        jacket.setName("Jacket");
        jacket.setDescription("Warm and comfortable jacket");
        jacket.setImageUrl("https://placehold.co/600x400");
        jacket.setPrice(5000.0);
        jacket.setCategory(clothing);

        Product sofa = new Product();
        sofa.setName("Sofa");
        sofa.setDescription("Comfortable 3-seater sofa");
        sofa.setImageUrl("https://placehold.co/600x400");
        sofa.setPrice(15000.0);
        sofa.setCategory(home);

        // Save products
        productRepository.saveAll(Arrays.asList(phone, laptop, tshirt, jacket, sofa));
    }
}