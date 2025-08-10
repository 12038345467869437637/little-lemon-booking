// src/tests/BookingForm.test.js
import { render, screen, fireEvent } from "@testing-library/react";
import BookingForm from "../components/BookingForm";

test("form submission calls onSubmit", () => {
  const mockSubmit = jest.fn();
  render(<BookingForm onSubmit={mockSubmit} />);

  fireEvent.change(screen.getByLabelText(/Name/i), { target: { value: "Samad" } });
  fireEvent.change(screen.getByLabelText(/Select Table/i), { target: { value: "Table 1" } });

  fireEvent.click(screen.getByText(/Confirm Booking/i));

  expect(mockSubmit).toHaveBeenCalled();
});
