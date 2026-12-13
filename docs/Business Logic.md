# Event Ticket Booking System – Business Logic

## 1. Project Idea

The goal of this project is to provide an online platform where users can discover events, book tickets, and manage their bookings. Administrators manage events and staff, while staff members handle ticket verification and event check-in.

The original project idea and business requirements are mine.

## 2. User Roles

### Admin
- Create, update, and delete events.
- Manage users and staff.
- Add or update event ticket availability.
- View and manage bookings.
- Monitor payment records.
- Assign staff to events.

### Staff
- View assigned events.
- Verify booking tickets and QR codes.
- Mark valid tickets as checked in.
- View relevant booking information.

### User
- Register and log in.
- Browse and search events.
- View event details and ticket availability.
- Book one or more tickets.
- Select an available payment method.
- View booking history.
- Cancel eligible bookings.

## 3. Booking Logic

1. User selects an event.
2. User selects the ticket quantity.
3. System checks event date and available seats.
4. System calculates the total price.
5. User confirms the booking.
6. System creates a booking record.
7. Available seats are reduced.
8. User can view the booking in My Bookings.

## 4. Payment Logic

### Cash Payment
- User selects cash payment.
- Booking payment status is recorded as pending.
- Authorized staff or admin verifies the cash collection.
- Payment status changes to paid after verification.

### QR Payment
- User selects QR payment.
- System displays the configured payment QR code.
- User completes payment through their UPI application.
- Payment remains pending until verified.
- Authorized staff or admin confirms the payment.

A displayed QR code alone does not confirm successful payment.

## 5. Cancellation Logic

- Only the booking owner can cancel their booking.
- Cancellation is allowed only before the event starts.
- A booking cannot be cancelled more than once.
- On successful cancellation, eligible seats are restored.
- Payment refund status must be handled separately.

## 6. Ticket Verification

- Each ticket should have a unique identifier or QR code.
- Staff verifies the ticket against the booking record.
- Already checked-in tickets must not be accepted again.
- Invalid or cancelled tickets must be rejected.

## 7. Deployment

- Frontend: https://event-ease-yuvraj.vercel.app
- Backend: https://eventease-1-ssg4.onrender.com
- GitHub: https://github.com/Yuvraj7852/EventEase

## 8. Future Improvements

- Automated payment gateway verification.
- Email and SMS booking notifications.
- Advanced analytics for administrators.
- Improved ticket scanning and reporting.
