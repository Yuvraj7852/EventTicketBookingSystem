# EventEase – System Design

## 1. System Overview

EventEase is an Event Ticket Booking System developed to manage events, users, staff, ticket bookings, payments, and event entry verification.

The application follows a frontend-backend architecture.

## 2. Technology Architecture

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Tailwind CSS

The frontend provides interfaces for Admin, Staff, and User roles.

### Backend
- Java
- Spring Boot
- Spring Security
- JWT Authentication
- Spring Data JPA
- Hibernate
- Maven

The backend handles business logic, authentication, authorization, booking operations, and payment workflows.

### Database
- MySQL

MySQL stores user accounts, events, bookings, tickets, payments, and staff assignments.

## 3. Application Architecture

The backend follows a layered architecture:

### Controller Layer
Receives HTTP requests and returns responses.

### Service Layer
Contains business logic, validations, and application workflows.

### Repository Layer
Handles database operations using Spring Data JPA.

### Entity Layer
Defines database entities and their relationships.

### Security Layer
Handles authentication, JWT validation, and role-based access.

## 4. Main Modules

### Authentication Module
- Registration
- Login
- JWT generation and validation
- Role-based authorization

### Event Module
- Create events
- Update events
- Delete events
- Search and filter events
- Manage seat availability

### Booking Module
- Create bookings
- Calculate total price
- Validate ticket quantity
- Manage booking status
- Cancel eligible bookings

### Payment Module
- Cash payment
- QR payment
- Payment status management
- Payment verification

### Staff Module
- Staff management
- Event assignment
- Ticket verification
- Check-in management

### Admin Module
- Event management
- User management
- Staff management
- Booking management
- Payment monitoring

## 5. Database Design

The main database entities are:

### Users
Stores user account information and assigned roles.

### Events
Stores event details, ticket price, date, and seat availability.

### Bookings
Stores user bookings, ticket quantity, total price snapshot, booking time, and status.

### Tickets
Stores individual ticket identifiers and verification status.

### Payments
Stores payment method, payment amount, payment status, and verification information.

### Staff Assignments
Stores the relationship between staff members and assigned events.

## 6. Important Relationships

- One user can have multiple bookings.
- One event can have multiple bookings.
- One booking can contain multiple individual tickets.
- One booking can have associated payment information.
- Staff members can be assigned to multiple events.

Actual entity relationships should match the implemented database schema.

## 7. Security Design

- Passwords should be stored using secure hashing.
- JWT should protect authenticated endpoints.
- Admin, Staff, and User permissions should be enforced.
- Booking ownership should be checked before cancellation.
- Payment verification should be restricted to authorized roles.
- Backend validation should protect important business operations.

## 8. Booking Transaction

Booking operations should maintain database consistency.

The system should validate available seats and create the booking within a database transaction.

Concurrent booking requests must not cause overselling.

## 9. Deployment References

- Frontend: https://event-ease-yuvraj.vercel.app
- Backend: https://eventease-1-ssg4.onrender.com
- GitHub: https://github.com/Yuvraj7852/EventEase

## 10. Future Improvements

- Automated payment gateway integration.
- Email and SMS notifications.
- Advanced analytics.
- Improved reporting.
- Scalable ticket verification.
