# ChatGPT Development Session 01

## Project: Event Ticket Booking System (EventEase)

**AI Tool:** ChatGPT  
**Session:** 01  
**Purpose:** Project planning, business logic, feature requirements, implementation guidance, testing and documentation.

---

# 1. Project Overview

I am developing an Event Ticket Booking System named EventEase.

The main purpose of this project is to provide an online platform where users can discover events, book tickets, select payment methods, and manage their bookings.

The system has three primary roles:

1. Admin
2. Staff
3. User

The original project idea and feature requirements are mine. I use AI assistance to understand technical concepts, improve implementation, debug errors, and prepare documentation.

# 2. Technology Stack

The project uses the following technology stack:

## Backend
- Java
- Spring Boot
- Spring Security
- JWT Authentication
- Spring Data JPA
- Hibernate
- Maven

## Database
- MySQL

## Frontend
- React.js
- HTML5
- CSS3
- Tailwind CSS
- JavaScript

## Development Tools
- IntelliJ IDEA
- Visual Studio Code
- MySQL Workbench
- Git and GitHub
- Postman

**Important:** The existing project's technology stack should be preserved. Do not replace Java Spring Boot with Node.js, Python, or another backend framework.

# 3. Original Project Requirements

The system should provide the following functionality:

- User registration and login.
- Secure authentication and authorization.
- Event creation and management.
- Event searching and filtering.
- Ticket booking.
- Seat availability management.
- Booking history.
- Booking cancellation.
- Cash and QR payment options.
- Admin dashboard.
- Staff dashboard.
- Ticket verification.
- QR-based ticket check-in.

# 4. User Role and Responsibilities

## 4.1 Admin

The administrator manages the complete application.

Required functionality:

- Admin login.
- Create new events.
- Update event details.
- Delete events.
- Manage ticket availability.
- Add additional seats.
- View registered users.
- Manage staff accounts.
- Assign staff to events.
- View all bookings.
- Monitor payment records.
- Verify pending payments.
- View dashboard statistics.

## 4.2 Staff

Staff members help manage event entry and ticket verification.

Required functionality:

- Staff login.
- View assigned events.
- View relevant booking details.
- Scan or verify ticket QR codes.
- Validate ticket status.
- Mark valid tickets as checked in.
- Reject invalid, cancelled, or already-used tickets.

## 4.3 User

Users can discover events and book tickets.

Required functionality:

- User registration.
- User login.
- View upcoming events.
- Search events.
- Filter events.
- View event details.
- Select ticket quantity.
- Book tickets.
- Select payment method.
- View booking history.
- Cancel eligible bookings.
- View booking and payment status.
- Access ticket QR code where available.

# 5. Event Management Logic

Each event should contain relevant information:

- Event name.
- Unique event code.
- Description.
- Venue.
- Category.
- Event date and time.
- Ticket price.
- Total seats.
- Available seats.
- Event status.

Business rules:

1. Every event must have a unique event code.
2. Event information can be managed by Admin.
3. Users should be able to search by event name, venue, and category.
4. Date-range and price-range filters should be supported.
5. Users should only be able to book upcoming events.
6. Available seats must be updated after successful booking.

# 6. Ticket Booking Logic

The booking process should work as follows:

1. User logs into the application.
2. User selects an event.
3. User selects the required number of tickets.
4. Backend checks whether the event exists.
5. Backend checks whether the event is in the future.
6. Backend checks ticket quantity.
7. Backend checks available seats.
8. System calculates the total booking amount.
9. Booking record is created.
10. Available seats are reduced.
11. Booking status is set to CONFIRMED.

Important validation rules:

- Ticket quantity must be at least 1.
- Ticket quantity cannot exceed available seats.
- Past events cannot be booked.
- A user cannot book tickets without authentication.
- Booking must store the ticket quantity.
- Booking must store the total price at booking time.
- Booking must store booking date and time.
- Booking must store its current status.

# 7. Payment Logic

The system provides two payment options.

## 7.1 Cash Payment

1. User selects Cash Payment.
2. Booking is created according to the payment workflow.
3. Payment status remains PENDING until collection is verified.
4. Authorized staff or admin verifies cash collection.
5. Payment status changes to PAID after successful verification.

## 7.2 QR Payment

1. User selects QR Payment.
2. Application displays the configured payment QR code.
3. User scans the QR code using a UPI application.
4. User completes payment externally.
5. Payment status remains PENDING until verification.
6. Authorized staff or admin verifies the payment.
7. Payment status changes to PAID after successful verification.

Important:

Displaying a QR code does not automatically confirm payment. Actual automated verification requires a payment gateway or verified payment integration.

# 8. Booking Cancellation Logic

The cancellation rules are:

- Only the booking owner can cancel their booking.
- A booking can only be cancelled before the event starts.
- Already cancelled bookings cannot be cancelled again.
- Available seats should be restored after successful cancellation.
- Payment refund status should be tracked separately.
- Cancelled tickets must not be accepted at event entry.

# 9. QR Ticket Verification

Each individual ticket should have a unique ticket identifier or QR code.

Verification workflow:

1. Staff scans the QR code.
2. Backend validates the ticket.
3. Backend checks whether the ticket exists.
4. Backend checks booking and payment status according to the event's entry policy.
5. Backend checks whether the ticket has already been used.
6. Valid tickets are marked as checked in.
7. Invalid or previously used tickets are rejected.

# 10. Database Requirements

The database should persist application information using MySQL.

Important entities include:

- Users
- Roles
- Events
- Bookings
- Tickets
- Payments
- Staff assignments

Relationships and constraints should maintain data consistency.

Booking records should preserve the ticket quantity, total price snapshot, booking timestamp, and booking status.

# 11. Security Requirements

- Use secure password hashing.
- Protect private endpoints.
- Use JWT authentication.
- Apply role-based authorization.
- Only Admin should manage events and staff.
- Only booking owners should cancel their bookings.
- Only authorized staff or admins should verify payments and tickets.
- Validate user inputs on the backend.

# 12. Testing Requirements

Testing should cover:

## Authentication
- Successful registration.
- Duplicate email registration.
- Successful login.
- Invalid credentials.
- Unauthorized access.

## Event Management
- Admin creates an event.
- Admin updates an event.
- Admin deletes an event.
- Duplicate event code rejection.
- Event search and filtering.

## Booking
- Successful booking.
- Invalid ticket quantity.
- Insufficient available seats.
- Booking a past event.
- Booking without authentication.
- Multiple booking requests and seat consistency.

## Cancellation
- Booking owner cancellation.
- Unauthorized cancellation.
- Cancellation after event starts.
- Duplicate cancellation.
- Seat restoration.

## Payments
- Cash payment pending status.
- QR payment pending status.
- Successful payment verification.
- Unauthorized payment verification.
- Invalid payment status transitions.

## Staff and Tickets
- Assigned event access.
- Valid ticket verification.
- Invalid ticket rejection.
- Duplicate check-in rejection.
- Cancelled ticket rejection.

# 13. TDD Development Approach

Development should follow:

1. Write a test first.
2. Run the test and observe failure (Red).
3. Write the minimum implementation.
4. Run the test and make it pass (Green).
5. Refactor the code.
6. Run tests again.

Git commits should clearly demonstrate test-first development wherever TDD is used.

AI-generated test cases or implementation should be reviewed and executed before being considered complete.

# 14. AI Assistance Instructions

ChatGPT should assist with:

- Explaining Java and Spring Boot concepts.
- Understanding existing project code.
- Debugging backend errors.
- Reviewing business logic.
- Suggesting test cases.
- Explaining database relationships.
- Reviewing React integration.
- Preparing technical documentation.

Instructions:

- Preserve the existing Java Spring Boot backend.
- Preserve the existing MySQL database.
- Preserve the existing React frontend.
- Do not unnecessarily rewrite working code.
- Do not claim an incomplete feature is implemented.
- Explain changes in simple language.
- Provide step-by-step debugging guidance.
- Keep the implementation understandable and maintainable.

# 15. My Manual Contributions

My contributions include:

- Original project concept.
- Identifying the problem and project objectives.
- Planning Admin, Staff, and User roles.
- Defining event management requirements.
- Designing booking and cancellation rules.
- Deciding Cash and QR payment workflows.
- Defining ticket verification requirements.
- Reviewing application logic.
- Understanding and testing implemented functionality.

The exact manual and AI-assisted code contributions should be documented separately based on the actual development work.

# 16. Deployment References

**Existing EventEase deployment:**

- Frontend: https://event-ease-yuvraj.vercel.app
- Backend: https://eventease-1-ssg4.onrender.com
- GitHub: https://github.com/Yuvraj7852/EventEase

These are the existing project's deployment references, not proof that every requirement in this assessment has been implemented.

# 17. Development Responsibility

AI tools are used as development assistants. I am responsible for understanding the implementation, reviewing suggested code, running tests, debugging issues, and verifying application functionality.

This document records the project requirements and development instructions. It is not a substitute for the complete original ChatGPT conversation transcript.
