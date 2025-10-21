# 🛍️ Product Catalog – Full Stack Application

## 📘 Overview

The **Product Catalog** is a full-stack web application that allows users to browse, filter, search, and sort products by categories. It features a Spring Boot backend with MySQL database and a React frontend with Bootstrap styling.

---

## ⚙️ Tech Stack

### Backend
- **Java 21**
- **Spring Boot 3.3.4**
- **Spring Data JPA**
- **MySQL**
- **Lombok**
- **Maven**

### Frontend
- **React 18+**
- **Vite**
- **Bootstrap 5**
- **JavaScript/JSX**

---

## 🧩 Project Structure

```
product-catalog/
│
├── backend/                          # Spring Boot Backend
│   ├── src/main/java/com/product/productcatalog/
│   │   ├── controller/              # REST Controllers
│   │   ├── model/                   # Entity classes (Product, Category)
│   │   ├── repository/              # Spring Data JPA Repositories
│   │   ├── service/                 # Business logic layer
│   │   ├── config/                  # DataSeeder and CORS configuration
│   │   └── ProductCatalogApplication.java
│   │
│   ├── src/main/resources/
│   │   └── application.properties   # DB and JPA configurations
│   │
│   └── pom.xml                      # Maven dependencies
│
└── frontend/                         # React Frontend
    ├── src/
    │   ├── App.jsx                  # Main application component
    │   ├── ProductList.jsx          # Product card display
    │   ├── CategoryFilter.jsx       # Category dropdown filter
    │   ├── App.css                  # Styling
    │   └── main.jsx                 # Entry point
    │
    ├── package.json                 # npm dependencies
    └── vite.config.js               # Vite configuration
```

---

## 🚀 Backend Setup Instructions

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/<your-username>/product-catalog.git
cd product-catalog/backend
```

### 2️⃣ Configure MySQL

Create a database:

```sql
CREATE DATABASE product_catalog;
```

### 3️⃣ Update `application.properties`

```properties
spring.application.name=productcatalog
spring.datasource.url=jdbc:mysql://localhost:3306/product_catalog
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD
spring.jpa.hibernate.ddl-auto=update
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQLDialect
spring.jpa.show-sql=true
```

### 4️⃣ Build and Run Backend

```bash
mvn clean install
mvn spring-boot:run
```

Backend will run on: **http://localhost:8080**

---

## 🎨 Frontend Setup Instructions

### 1️⃣ Navigate to Frontend Directory

```bash
cd ../frontend
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Start Development Server

```bash
npm run dev
```

Frontend will run on: **http://localhost:5173**

---

## 📊 Database Schema

### Category Entity

```java
@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Category {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String name;
    
    @OneToMany(mappedBy = "category", cascade = CascadeType.ALL)
    private List<Product> products;
}
```

### Product Entity

```java
@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String name;
    private String description;
    private Double price;
    private String image;
    
    @ManyToOne
    @JoinColumn(name = "category_id")
    private Category category;
}
```

**Note:** Products should have a `category` object with nested `id`, not just `categoryId`. Ensure your entity relationships are properly set up.

---

## 🌐 API Endpoints

### Categories

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/categories` | Get all categories |
| GET | `/api/categories/{id}` | Get category by ID |
| POST | `/api/categories` | Create new category |

### Products

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products |
| GET | `/api/products/{id}` | Get product by ID |
| POST | `/api/products` | Create new product |

---

## 📝 API Response Format

### Get All Products Response

```json
[
  {
    "id": 1,
    "name": "Smartphone",
    "description": "Latest 5G smartphone",
    "price": 699.99,
    "image": "https://example.com/phone.jpg",
    "category": {
      "id": 4,
      "name": "Electronics"
    }
  },
  {
    "id": 2,
    "name": "T-Shirt",
    "description": "Cotton casual t-shirt",
    "price": 29.99,
    "image": "https://example.com/tshirt.jpg",
    "category": {
      "id": 5,
      "name": "Clothing"
    }
  }
]
```

### Get All Categories Response

```json
[
  {
    "id": 4,
    "name": "Electronics",
    "products": [...]
  },
  {
    "id": 5,
    "name": "Clothing",
    "products": [...]
  }
]
```

---

## 🧠 DataSeeder (Automatic Sample Data)

The `DataSeeder` class runs once when the app starts and populates the database with sample data:

```java
@Component
public class DataSeeder implements CommandLineRunner {
    
    @Autowired
    private CategoryRepository categoryRepository;
    
    @Autowired
    private ProductRepository productRepository;
    
    @Override
    public void run(String... args) throws Exception {
        if (categoryRepository.count() == 0) {
            // Create categories
            Category electronics = new Category();
            electronics.setName("Electronics");
            categoryRepository.save(electronics);
            
            Category clothing = new Category();
            clothing.setName("Clothing");
            categoryRepository.save(clothing);
            
            // Create products
            Product phone = new Product();
            phone.setName("Smartphone");
            phone.setDescription("Latest 5G smartphone");
            phone.setPrice(699.99);
            phone.setCategory(electronics);
            productRepository.save(phone);
            
            // Add more products...
        }
    }
}
```

---

## ✨ Frontend Features

### 1. Category Filter
- Dropdown to filter products by category
- "All Categories" option to show all products

### 2. Search Functionality
- Real-time search by product name or description
- Case-insensitive search

### 3. Price Sorting
- Sort by Price: Low to High
- Sort by Price: High to Low

### 4. Responsive Design
- Mobile-friendly layout using Bootstrap grid
- Cards adapt to screen sizes (col-lg-4, col-md-6, col-sm-12)

---

## 🔧 CORS Configuration

Add this to your Spring Boot backend to allow frontend requests:

```java
@Configuration
public class WebConfig implements WebMvcConfigurer {
    
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins("http://localhost:5173")
                .allowedMethods("GET", "POST", "PUT", "DELETE")
                .allowedHeaders("*");
    }
}
```

---

## 📮 Postman Collection

Import this JSON into Postman to test the APIs:

```json
{
  "info": {
    "name": "Product Catalog API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Get All Products",
      "request": {
        "method": "GET",
        "header": [],
        "url": {
          "raw": "http://localhost:8080/api/products",
          "protocol": "http",
          "host": ["localhost"],
          "port": "8080",
          "path": ["api", "products"]
        }
      }
    },
    {
      "name": "Get All Categories",
      "request": {
        "method": "GET",
        "header": [],
        "url": {
          "raw": "http://localhost:8080/api/categories",
          "protocol": "http",
          "host": ["localhost"],
          "port": "8080",
          "path": ["api", "categories"]
        }
      }
    },
    {
      "name": "Create Product",
      "request": {
        "method": "POST",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"name\": \"Laptop\",\n  \"description\": \"High performance laptop\",\n  \"price\": 999.99,\n  \"image\": \"https://example.com/laptop.jpg\",\n  \"category\": {\n    \"id\": 4\n  }\n}"
        },
        "url": {
          "raw": "http://localhost:8080/api/products",
          "protocol": "http",
          "host": ["localhost"],
          "port": "8080",
          "path": ["api", "products"]
        }
      }
    }
  ]
}
```

---

## 💡 Troubleshooting

### Backend Issues

❌ **Error: Cannot find symbol `setName(String)`**
- ✅ Add `@Data` or `@Setter` to your model class

❌ **Error: TypeTag UNKNOWN**
- ✅ Use Spring Boot 3.3.4 (not 3.5.x) and rebuild project

❌ **Database not found**
- ✅ Ensure MySQL is running and database name matches `application.properties`

❌ **Port 8080 already in use**
- ✅ Change port in `application.properties`: `server.port=8081`

### Frontend Issues

❌ **Products showing `categoryId: undefined`**
- ✅ Check that your Product entity has a `@ManyToOne` relationship with Category
- ✅ Ensure the API response includes nested `category` object with `id`

❌ **CORS error**
- ✅ Add CORS configuration in Spring Boot (see above)

❌ **Filter not working**
- ✅ Verify products have `category.id` in API response (not just `categoryId`)
- ✅ Check console logs for data structure

---

## 📦 Dependencies

### Backend (pom.xml)

```xml
<parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>3.3.4</version>
</parent>

<dependencies>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-web</artifactId>
    </dependency>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-data-jpa</artifactId>
    </dependency>
    <dependency>
        <groupId>com.mysql</groupId>
        <artifactId>mysql-connector-j</artifactId>
    </dependency>
    <dependency>
        <groupId>org.projectlombok</groupId>
        <artifactId>lombok</artifactId>
    </dependency>
</dependencies>
```

### Frontend (package.json)

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "bootstrap": "^5.3.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.0.0",
    "vite": "^4.3.9"
  }
}
```

---

## 👨‍💻 Author

**Amith P** 
---

## 📄 License

This project is open-source and available under the MIT License.

---

## 🙏 Acknowledgments

- Spring Boot Documentation
- React Official Documentation
- Bootstrap Framework
- MySQL Database

---

## 🎯 Future Enhancements

- [ ] Add pagination for products
- [ ] Implement user authentication
- [ ] Add shopping cart functionality
- [ ] Image upload for products
- [ ] Admin dashboard for CRUD operations
- [ ] Product reviews and ratings
- [ ] Advanced search with filters (price range, ratings)

---

**Happy Coding! 🚀**
