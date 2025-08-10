// src/tests/TableSelector.test.js
import { render, screen, fireEvent } from "@testing-library/react";
import TableSelector from "../components/TableSelector";

test("selecting a table calls onSelect", () => {
  const mockSelect = jest.fn();
  render(<TableSelector selected={null} onSelect={mockSelect} />);

  fireEvent.click(screen.getByText(/Table 1/i));
  expect(mockSelect).toHaveBeenCalledWith(1);
});