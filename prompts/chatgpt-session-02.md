#Promt 2 -: 


# ROLE: Senior Full-Stack Engineer & Software Architect

You are working on my existing EventEase Event Ticket Booking project. Your task is to audit, fix, and upgrade the complete application to a professional, production-ready, enterprise-level event ticket booking platform.

## 1. MOST IMPORTANT RULES — DO NOT BREAK EXISTING PROJECT

Before making any changes:

1. Analyze the complete frontend and backend architecture.
2. Understand the existing database schema, APIs, authentication, JWT implementation, user roles, admin functionality, and booking workflow.
3. Identify existing bugs and incomplete features.
4. Preserve existing users, user IDs, admin accounts, event records, bookings, and database relationships.
5. Do not delete existing tables, data, APIs, or working features.
6. Do not replace the existing database or authentication system.
7. Do not create duplicate entities, controllers, services, or database tables unnecessarily.
8. Make changes incrementally and maintain compatibility with the currently deployed application.
9. Create a backup or Git branch before making major changes.
10. Never claim a feature is complete without testing it.

## 2. FIX THE PAYMENT SYSTEM

Currently, the admin can enter a UPI ID, but users do not see a payment option during booking. The application directly confirms bookings without payment.

Fix the complete payment workflow.

### A. UPI Payment

- Display UPI payment as an option during checkout when enabled by the admin.
- Fetch the configured UPI ID dynamically from the backend.
- Generate a proper UPI payment intent using the configured UPI ID and booking amount.
- Display a QR code for payment.
- Show the payable amount, event name, booking ID, and payment status.
- Allow users to initiate payment using compatible UPI applications.
- Do not automatically mark payment as successful merely because a user clicks a payment button or uploads a screenshot.
- Implement genuine payment verification through a supported payment gateway and verified server-side callbacks/webhooks.
- If gateway credentials are unavailable, create a clearly labelled manual verification workflow with PENDING_VERIFICATION status.
- Never fake successful transactions.

### B. Cash on Booking

Implement Cash on Booking as a separate payment method.

- Admin can enable or disable Cash on Booking.
- Users can select Cash on Booking during checkout.
- Store payment method as CASH.
- Track payment status separately from booking status.
- Provide an appropriate pending cash payment state.
- Admin can mark cash as received.
- Record who confirmed the payment and when.
- Prevent users from falsely marking cash payments as paid.

### C. Payment Architecture

Use appropriate payment states, for example:

- PENDING
- PENDING_VERIFICATION
- SUCCESS
- FAILED
- REFUNDED

Use appropriate booking states separately.

Ensure:
- No duplicate payments.
- No duplicate bookings due to repeated clicks.
- Server-side amount calculation.
- Secure payment verification.
- Proper transaction handling.
- Payment history and transaction references.
- Clear payment failure and retry handling.

## 3. FIX QR CODE AND MULTIPLE TICKET SCANNING

Current issue: When the admin scans a ticket, multiple tickets are not properly deactivated or validated.

Implement a professional ticket validation system.

### Requirements

1. Every individual ticket must have its own unique ticket ID and QR code.
2. Each QR must be securely associated with its ticket and booking.
3. Admin or authorized event staff can scan tickets.
4. Validate ticket authenticity on the backend.
5. Check whether the ticket belongs to the correct event.
6. Check whether the ticket is already used.
7. Prevent duplicate scans and duplicate check-ins.
8. Record scan time, event, ticket ID, and staff/admin ID.
9. Display clear results:
   - VALID TICKET
   - ALREADY USED
   - INVALID TICKET
   - WRONG EVENT
   - CANCELLED TICKET

### Multiple Ticket Booking

If a user books two or more tickets:

- Generate separate QR codes for every ticket.
- Display all tickets in the user's booking details.
- Scanning one ticket should deactivate only that ticket.
- Other tickets must remain valid until individually scanned.

Do not deactivate every ticket just because one QR code was scanned.

Implement this workflow using secure backend validation and database transactions.

## 4. ADMIN DASHBOARD IMPROVEMENTS

Upgrade the admin dashboard with:

- Total users.
- Total events.
- Total bookings.
- Confirmed bookings.
- Pending payments.
- Successful payments.
- Cash payments pending.
- Total revenue based only on verified successful payments.
- Event-wise ticket sales.
- Recent transactions.
- Recent bookings.
- Ticket check-in statistics.
- Payment verification management.
- Cash payment confirmation.
- UPI configuration.
- Payment method enable/disable controls.

Admin actions must be authorized on the backend, not just hidden in the frontend.

## 5. PROFESSIONAL ENTERPRISE-LEVEL UI/UX

Improve the entire platform, not only the checkout page.

### User Interface

- Professional landing page.
- Modern event discovery and search.
- Event categories and filters.
- Professional event detail page.
- Smooth booking experience.
- Modern checkout page.
- Responsive ticket display.
- User booking history.
- Payment history.
- QR ticket display.
- Clear loading, empty, error, and success states.
- Mobile, tablet, and desktop responsiveness.

### Admin Interface

- Professional dashboard.
- Consistent navigation.
- Clean data tables.
- Search, filters, and pagination.
- Confirmation dialogs for sensitive actions.
- Proper charts and analytics.
- Payment and ticket management screens.

Maintain a consistent professional design system, typography, spacing, colors, and reusable components.

Do not add unnecessary animations or visual effects that affect performance.

## 6. SECURITY AND BACKEND QUALITY

Review and improve:

- JWT authentication.
- Role-based authorization.
- Admin-only endpoints.
- Input validation.
- Exception handling.
- SQL/database transaction safety.
- Duplicate request prevention.
- Payment verification security.
- QR token security.
- CORS configuration.
- Sensitive information protection.
- Logging and audit records.

Never expose passwords, JWT secrets, payment secrets, or database credentials in frontend code or GitHub.

## 7. DATABASE MIGRATION RULES

Before modifying the database:

1. Inspect the existing schema.
2. Identify the required changes.
3. Prefer backward-compatible migrations.
4. Preserve all existing records.
5. Add appropriate indexes and constraints.
6. Avoid destructive schema updates.
7. Test migrations against a backup or local database first.

Do not drop or recreate existing production tables.

## 8. TESTING REQUIREMENTS

Test all important workflows:

### Booking
- Single ticket booking.
- Multiple ticket booking.
- Available and sold-out events.
- Concurrent booking attempts.
- Duplicate booking prevention.

### Payments
- UPI payment initiation.
- Verified successful payment.
- Failed payment.
- Pending verification.
- Cash on Booking.
- Admin cash confirmation.
- Payment retry.
- Duplicate payment prevention.

### QR Scanning
- Valid ticket scan.
- Duplicate scan.
- Multiple ticket booking.
- Individual ticket check-in.
- Invalid QR.
- Wrong event QR.
- Cancelled ticket.

### Authentication
- User login.
- User registration.
- Admin login.
- Unauthorized admin endpoint access.
- Expired JWT handling.

## 9. IMPLEMENTATION WORKFLOW

Follow these steps in order:

PHASE 1: Complete codebase audit and identify the root causes.

PHASE 2: Fix the payment and booking backend.

PHASE 3: Implement UPI and Cash on Booking frontend workflows.

PHASE 4: Fix individual QR ticket generation and scanning.

PHASE 5: Upgrade the admin dashboard and management features.

PHASE 6: Improve the complete frontend UI/UX.

PHASE 7: Test the complete application locally.

PHASE 8: Verify production deployment compatibility.

After each phase:
- Explain what files were modified.
- Explain what database changes were made.
- Run relevant tests.
- Fix compilation errors.
- Confirm existing functionality still works.

## 10. FINAL DELIVERY

At completion, provide:

1. Summary of all implemented features.
2. List of modified and newly created files.
3. Database migration instructions.
4. Required environment variables.
5. Payment gateway setup instructions.
6. Local backend and frontend run commands.
7. Test results.
8. Deployment instructions.
9. Any features requiring external credentials or manual configuration.

IMPORTANT:

Do not merely redesign the frontend or create dummy buttons.

Implement real end-to-end functionality with proper frontend, backend, database, authentication, and validation.

Do not remove existing working features.

Do not invent payment gateway credentials or fake payment success.

Work carefully and prioritize data safety, backward compatibility, security, and reliability.
