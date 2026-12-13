# EventEase – Payment Flow Documentation

## 1. Overview

EventEase supports two payment methods:

1. Cash Payment
2. QR Code Payment

The payment module records payment details and tracks payment status for event bookings.

## 2. Payment Status

The application should maintain clear payment statuses:

- PENDING – Payment has not yet been verified.
- PAID – Payment has been successfully verified.
- FAILED – Payment was unsuccessful.
- REFUNDED – Payment has been refunded, where applicable.

Actual supported statuses must match the application implementation.

## 3. Cash Payment Workflow

1. User logs into the application.
2. User selects an event.
3. User selects ticket quantity.
4. System calculates the total amount.
5. User selects Cash Payment.
6. Booking and payment records are created according to the booking workflow.
7. Payment status remains PENDING.
8. User pays cash to authorized event staff.
9. Authorized staff or admin verifies cash collection.
10. Payment status changes to PAID.

## 4. QR Payment Workflow

1. User selects an event.
2. User selects ticket quantity.
3. System calculates the total amount.
4. User selects QR Payment.
5. Application displays the configured UPI payment QR code.
6. User scans the QR code using a UPI application.
7. User completes the payment externally.
8. Payment status remains PENDING until verification.
9. Authorized staff or admin verifies the payment.
10. Payment status changes to PAID after successful verification.

Important: Displaying a QR code does not prove that payment was completed. Actual automated payment confirmation requires a payment gateway or trusted verification integration.

## 5. Payment Authorization

- Users can initiate payment for their own bookings.
- Staff or Admin can verify payments only when authorized.
- Users must not be allowed to change their payment status directly.
- Payment verification should be recorded for auditing.

## 6. Booking and Payment Relationship

Each payment should be associated with the relevant booking.

Payment information should include:

- Booking reference.
- Payment method.
- Payment amount.
- Payment status.
- Payment creation time.
- Verification details, where applicable.

The payment amount should match the booking's stored total price.

## 7. Cancellation and Refund

1. User requests booking cancellation.
2. Backend checks booking ownership.
3. Backend checks whether the event has started.
4. Eligible booking is cancelled.
5. Available seats are restored.
6. Payment refund status is handled separately.

A cancelled booking does not automatically mean that a payment has been refunded.

## 8. Security Requirements

- Payment verification must require authorization.
- Users cannot mark their own payments as PAID.
- Payment records should not be overwritten without validation.
- Verification actions should be auditable.
- Sensitive payment credentials must never be stored in plain text.

## 9. Future Improvements

- Payment gateway integration.
- Automatic UPI payment verification.
- Refund automation.
- Payment receipt generation.
- Payment transaction reports.

## 10. Deployment References

- Frontend: https://event-ease-yuvraj.vercel.app
- Backend: https://eventease-1-ssg4.onrender.com
- GitHub: https://github.com/Yuvraj7852/EventEase
