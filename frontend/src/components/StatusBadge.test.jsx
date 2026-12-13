
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import {
  PaymentStatusBadge,
  BookingStatusBadge,
} from "./StatusBadge";

describe("PaymentStatusBadge", () => {
  it("shows Success for SUCCESS status", () => {
    render(<PaymentStatusBadge status="SUCCESS" />);
    expect(screen.getByText("Success")).toBeInTheDocument();
  });

  it("shows Pending Verification for SUBMITTED status", () => {
    render(<PaymentStatusBadge status="SUBMITTED" />);
    expect(screen.getByText("Pending Verification")).toBeInTheDocument();
  });

  it("shows Failed for FAILED status", () => {
    render(<PaymentStatusBadge status="FAILED" />);
    expect(screen.getByText("Failed")).toBeInTheDocument();
  });

  it("shows Unknown when status is missing", () => {
    render(<PaymentStatusBadge />);
    expect(screen.getByText("Unknown")).toBeInTheDocument();
  });
});

describe("BookingStatusBadge", () => {
  it("shows Confirmed for confirmed booking", () => {
    render(
      <BookingStatusBadge booking={{ status: "CONFIRMED" }} />
    );
    expect(screen.getByText("Confirmed")).toBeInTheDocument();
  });

  it("shows Cash Pending for pending cash booking", () => {
    render(
      <BookingStatusBadge
        booking={{ status: "PENDING", paymentMethod: "CASH" }}
      />
    );
    expect(screen.getByText("Cash Pending")).toBeInTheDocument();
  });

  it("shows Awaiting Payment for pending online booking", () => {
    render(
      <BookingStatusBadge
        booking={{ status: "PENDING", paymentMethod: "ONLINE" }}
      />
    );
    expect(screen.getByText("Awaiting Payment")).toBeInTheDocument();
  });

  it("shows Expired for expired booking", () => {
    render(
      <BookingStatusBadge booking={{ status: "EXPIRED" }} />
    );
    expect(screen.getByText("Expired")).toBeInTheDocument();
  });
});
