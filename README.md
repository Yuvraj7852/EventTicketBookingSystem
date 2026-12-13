
# EventEase – Event Ticket Booking System

## Live Deployment

- Frontend: https://event-ease-yuvraj.vercel.app
- Backend: https://eventease-1-ssg4.onrender.com
- GitHub: https://github.com/Yuvraj7852/EventEase

These links refer to the existing EventEase deployment.

## Project Overview

EventEase is an Event Ticket Booking System that allows users to explore events, book tickets, select payment methods, and manage their bookings.

The application provides separate functionality for Admin, Staff, and User roles.

## Technology Stack

### Backend
- Java
- Spring Boot
- Spring Security
- JWT Authentication
- Spring Data JPA
- Hibernate
- Maven

### Database
- MySQL

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Tailwind CSS

## Main Features

### User
- Registration and login.
- Browse and search events.
- View event details.
- Book tickets.
- Cash and QR payment options.
- View booking history.
- Cancel eligible bookings.
- Access ticket QR codes.

### Admin
- Manage events.
- Manage users and staff.
- Manage ticket availability.
- View bookings.
- Monitor and verify payments.

### Staff
- View assigned events.
- Verify tickets.
- Check in valid ticket holders.

## Payment Methods

- Cash Payment
- QR Code Payment

Payment verification must be completed by an authorized person unless a payment gateway integration is implemented.

## Project Documentation

- `docs/system-design.md` – System architecture.
- `docs/business-logic.md` – Business rules.
- `docs/payment-flow.md` – Payment workflows.
- `prompts/README.md` – AI development history.
- `prompts/manual-contributions.md` – Manual and AI-assisted contributions.

## Installation and Setup

### Prerequisites

- Java JDK 17 or the version configured by the project.
- Maven.
- MySQL.
- Node.js and npm.

### Backend Setup

1. Configure the MySQL database.
2. Update database credentials in the application configuration.
3. Open the backend project.
4. Build and run using Maven.

### Frontend Setup

1. Open the frontend directory.
2. Install dependencies using `npm install`.
3. Configure the backend API URL.
4. Start the application using `npm run dev`.

Use the actual project configuration and commands when finalizing these instructions.

## Testing

The project should include automated tests for:

- Authentication and authorization.
- Event management.
- Ticket booking.
- Seat availability.
- Booking cancellation.
- Payment verification.
- Ticket validation.

Add the actual test execution command and test report after running the tests.

## My AI Usage

AI tools such as ChatGPT and Claude were used as development assistants for selected tasks, including:

- Understanding Java and Spring Boot concepts.
- Debugging errors.
- Reviewing implementation approaches.
- Suggesting test cases.
- Preparing documentation.

The original project idea and business requirements were planned by me. AI-assisted suggestions were reviewed and tested before being accepted.

Complete relevant AI conversation histories are maintained in the `prompts/` directory.

## Live Deployment

- Frontend: https://event-ease-yuvraj.vercel.app
- Backend: https://eventease-1-ssg4.onrender.com
- GitHub: https://github.com/Yuvraj7852/EventEase

These links refer to the existing EventEase deployment.

## Screenshots

Add actual application screenshots in the `screenshots/` directory.

## Future Improvements

- Automated payment gateway integration.
- Email and SMS notifications.
- Advanced analytics.
- Improved ticket scanning and reporting.
=======

## Testing Results

### Frontend
- Test framework: Vitest
- React Testing Library
- StatusBadge: 8 tests passed
- ConfirmModal: 9 tests passed
- Total: 17 tests passed
- Production build: Successful

### Backend
- Framework: Spring Boot / JUnit
- Test report date: 13 December 2026
- Test suites: 15
- Tests: 101 passed
- Failures: 0
- Errors: 0
- Skipped: 0

Note: Backend results are from existing Surefire reports, not a fresh test run after the latest changes.
## Future Improvements

- Automated payment gateway integration.
- Email and SMS notifications.
- Advanced analytics.
- Improved ticket scanning and reporting.

## Testing Results

### Frontend
- Test framework: Vitest
- React Testing Library
- StatusBadge: 8 tests passed
- ConfirmModal: 9 tests passed
- Total: 17 tests passed
- Production build: Successful

### Backend
- Framework: Spring Boot / JUnit
- Test report date: 13 December 2026
- Test suites: 15
- Tests: 101 passed
- Failures: 0
- Errors: 0
- Skipped: 0

Note: Backend results are from existing Surefire reports, not a fresh test run after the latest changes.
