# E-Commerce Application - Complete Backend

A comprehensive E-Commerce backend application built with Spring Boot, Hibernate, and JWT authentication. This application provides all the core modules required for a complete online shopping platform.

## 🚀 Features

### Core Modules
1. **User Account & Profile Management** - Complete user registration, authentication, and profile management
2. **Product Catalog Management** - Product CRUD operations with search, filtering, and categorization
3. **Shopping Cart & Wishlist** - Cart management with add, remove, and quantity updates
4. **Order Placement & Management** - Complete order lifecycle from placement to delivery
5. **Customer Management** - Customer profiles and address management
6. **Security & Authentication** - JWT-based authentication with role-based access control

### Technical Features
- **Spring Boot 3.1.3** with Java 17
- **Spring Security** with JWT authentication
- **Spring Data JPA** with Hibernate
- **H2 Database** (configurable for production databases)
- **Lombok** for reducing boilerplate code
- **Validation** with Bean Validation API
- **CORS** support for frontend integration
- **Role-based Authorization** (CUSTOMER, ADMIN, SELLER)

## 🏗️ Architecture

```
src/main/java/com/ecommerce/
├── config/                 # Configuration classes
│   └── SecurityConfig.java # Security configuration
├── controller/             # REST API controllers
│   ├── AuthController.java
│   ├── ProductController.java
│   ├── CartController.java
│   ├── OrderController.java
│   ├── WishlistController.java
│   ├── CustomerController.java
│   └── UserController.java
├── entity/                 # JPA entities
│   ├── User.java
│   ├── Product.java
│   ├── CartItem.java
│   ├── Order.java
│   ├── OrderItem.java
│   ├── WishlistItem.java
│   ├── Customer.java
│   └── Address.java
├── repository/             # Data access layer
│   ├── UserRepository.java
│   ├── ProductRepository.java
│   ├── CartItemRepository.java
│   ├── OrderRepository.java
│   ├── WishlistItemRepository.java
│   └── CustomerRepository.java
├── service/                # Business logic layer
│   ├── UserService.java
│   ├── ProductService.java
│   ├── CartService.java
│   ├── OrderService.java
│   ├── WishlistService.java
│   └── CustomerService.java
├── service/impl/           # Service implementations
│   ├── UserServiceImpl.java
│   ├── ProductServiceImpl.java
│   ├── CartServiceImpl.java
│   ├── OrderServiceImpl.java
│   ├── WishlistServiceImpl.java
│   └── CustomerServiceImpl.java
├── security/               # Security components
│   ├── JwtTokenProvider.java
│   ├── JwtAuthenticationFilter.java
│   └── JwtAuthenticationEntryPoint.java
└── dto/                    # Data Transfer Objects
    ├── AuthRequest.java
    ├── AuthResponse.java
    └── UserRegistrationRequest.java
```

## 🛠️ Prerequisites

- Java 17 or higher
- Maven 3.6 or higher
- Spring Boot 3.1.3

## 📦 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd project_ecommerce
   ```

2. **Build the project**
   ```bash
   mvn clean install
   ```

3. **Run the application**
   ```bash
   mvn spring-boot:run
   ```

4. **Access the application**
   - Application: http://localhost:8085
   - H2 Console: http://localhost:8085/h2-console
   - API Base URL: http://localhost:8085/api

## 🔐 Authentication & Authorization

### JWT Authentication Flow
1. **Register**: `POST /api/auth/register`
2. **Login**: `POST /api/auth/login`
3. **Use Token**: Include `Authorization: Bearer <token>` header

### User Roles
- **CUSTOMER**: Can browse products, manage cart, place orders
- **ADMIN**: Full access to all operations
- **SELLER**: Can manage products and view orders

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/validate` - Validate JWT token

### Products
- `GET /api/products/public` - Get all available products
- `GET /api/products/{id}` - Get product by ID
- `POST /api/products` - Create new product (ADMIN/SELLER)
- `PUT /api/products/{id}` - Update product (ADMIN/SELLER)
- `DELETE /api/products/{id}` - Delete product (ADMIN)

### Cart
- `GET /api/cart/{userId}` - Get user's cart
- `POST /api/cart/{userId}/add` - Add item to cart
- `PUT /api/cart/item/{cartItemId}` - Update cart item quantity
- `DELETE /api/cart/{userId}/remove` - Remove item from cart

### Orders
- `POST /api/orders/{userId}/create` - Create new order
- `GET /api/orders/{id}` - Get order by ID
- `GET /api/orders/user/{userId}` - Get user's orders
- `PUT /api/orders/{id}/status` - Update order status (ADMIN)

### Wishlist
- `GET /api/wishlist/{userId}` - Get user's wishlist
- `POST /api/wishlist/{userId}/add` - Add item to wishlist
- `DELETE /api/wishlist/{userId}/remove` - Remove item from wishlist

### Users
- `GET /api/users` - Get all users (ADMIN)
- `GET /api/users/{id}` - Get user by ID
- `PUT /api/users/{id}` - Update user
- `DELETE /api/users/{id}` - Delete user (ADMIN)

### Customers
- `GET /api/customers` - Get all customers (ADMIN)
- `GET /api/customers/{id}` - Get customer by ID
- `POST /api/customers` - Create customer (ADMIN)
- `PUT /api/customers/{id}` - Update customer

## 🗄️ Database Schema

The application uses H2 in-memory database by default with the following main entities:

- **users**: User accounts and authentication
- **products**: Product catalog
- **cart_items**: Shopping cart items
- **orders**: Customer orders
- **order_items**: Order line items
- **wishlist_items**: User wishlists
- **customers**: Customer profiles
- **addresses**: Customer addresses

## 🔧 Configuration

### Application Properties
- **Server Port**: 8085
- **Database**: H2 in-memory (configurable for MySQL/PostgreSQL)
- **JWT Secret**: Configurable via `jwt.secret`
- **JWT Expiration**: 24 hours (configurable)

### Database Configuration
```properties
# For production, change to MySQL or PostgreSQL
spring.datasource.url=jdbc:mysql://localhost:3306/ecommerce
spring.datasource.username=your_username
spring.datasource.password=your_password
spring.jpa.database-platform=org.hibernate.dialect.MySQLDialect
```

## 🧪 Testing

Run tests with:
```bash
mvn test
```

## 🚀 Deployment

1. **Build JAR file**
   ```bash
   mvn clean package
   ```

2. **Run JAR file**
   ```bash
   java -jar target/project_ecommerce-0.0.1-SNAPSHOT.jar
   ```

3. **Docker (optional)**
   ```bash
   docker build -t ecommerce-app .
   docker run -p 8085:8085 ecommerce-app
   ```

## 📱 Frontend Integration

The backend is designed to work with any frontend framework. CORS is configured to allow:
- Angular (http://localhost:4200)
- React (http://localhost:3000)
- Vue.js or any other frontend

## 🔒 Security Features

- **JWT Authentication**: Stateless authentication
- **Password Encryption**: BCrypt password hashing
- **Role-based Access Control**: Fine-grained permissions
- **CORS Configuration**: Secure cross-origin requests
- **Input Validation**: Bean validation for all inputs

## 📊 Monitoring & Logging

- **Logging**: Comprehensive logging with different levels
- **H2 Console**: Database monitoring and debugging
- **Health Checks**: Built-in Spring Boot health endpoints

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the API documentation
- Review the code comments

## 🎯 Future Enhancements

- Payment gateway integration
- Email notifications
- File upload for product images
- Advanced search and filtering
- Analytics and reporting
- Multi-language support
- Mobile app API endpoints

---

**Built with ❤️ using Spring Boot and modern Java technologies**
