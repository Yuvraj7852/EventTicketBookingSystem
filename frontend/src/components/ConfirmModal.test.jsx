
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import ConfirmModal from "./ConfirmModal";

describe("ConfirmModal", () => {
  it("does not render when closed", () => {
    render(<ConfirmModal open={false} title="Delete Event" />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("renders title and description when open", () => {
    render(
      <ConfirmModal
        open={true}
        title="Delete Event"
        description="Are you sure?"
        onCancel={vi.fn()}
        onConfirm={vi.fn()}
      />
    );

    expect(screen.getByText("Delete Event")).toBeInTheDocument();
    expect(screen.getByText("Are you sure?")).toBeInTheDocument();
  });

  it("calls onCancel when Cancel is clicked", () => {
    const onCancel = vi.fn();

    render(
      <ConfirmModal
        open={true}
        title="Confirm"
        onCancel={onCancel}
        onConfirm={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it("calls onConfirm when Confirm is clicked", () => {
    const onConfirm = vi.fn();

    render(
      <ConfirmModal
        open={true}
        title="Confirm"
        onCancel={vi.fn()}
        onConfirm={onConfirm}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Confirm" }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it("disables confirmation when required reason is empty", () => {
    render(
      <ConfirmModal
        open={true}
        title="Reject Payment"
        requireReason={true}
        reason=""
        onReasonChange={vi.fn()}
        onCancel={vi.fn()}
        onConfirm={vi.fn()}
      />
    );

    expect(screen.getByRole("button", { name: "Confirm" })).toBeDisabled();
  });

  it("calls onReasonChange when reason is entered", () => {
    const onReasonChange = vi.fn();

    render(
      <ConfirmModal
        open={true}
        title="Reject Payment"
        requireReason={true}
        reason=""
        onReasonChange={onReasonChange}
        onCancel={vi.fn()}
        onConfirm={vi.fn()}
      />
    );

    fireEvent.change(screen.getByLabelText("Reason"), {
      target: { value: "Invalid payment" },
    });

    expect(onReasonChange).toHaveBeenCalledWith("Invalid payment");
  });

  it("disables buttons and shows Processing while busy", () => {
    render(
      <ConfirmModal
        open={true}
        title="Confirm"
        busy={true}
        onCancel={vi.fn()}
        onConfirm={vi.fn()}
      />
    );

    expect(screen.getByRole("button", { name: "Cancel" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Processing..." })).toBeDisabled();
  });

  it("calls onCancel when Escape is pressed", () => {
    const onCancel = vi.fn();

    render(
      <ConfirmModal
        open={true}
        title="Confirm"
        onCancel={onCancel}
        onConfirm={vi.fn()}
      />
    );

    fireEvent.keyDown(window, { key: "Escape" });
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it("does not close on Escape while busy", () => {
    const onCancel = vi.fn();

    render(
      <ConfirmModal
        open={true}
        title="Confirm"
        busy={true}
        onCancel={onCancel}
        onConfirm={vi.fn()}
      />
    );

    fireEvent.keyDown(window, { key: "Escape" });
    expect(onCancel).not.toHaveBeenCalled();
  });
});
