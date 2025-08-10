import { screen, fireEvent } from "@testing-library/react";
import { expect, it, describe, vi } from "vitest";
import { renderWithRedux } from "../../test/utils.tsx";
import ConverterView from "./ConverterView";

const mockProps = {
  count: "100",
  onChangeFieldValue: vi.fn(),
  changeCurrency: vi.fn(),
  currentCurrency: "USD",
};

describe("ConverterView component", function () {
  it("should render input field", () => {
    renderWithRedux(<ConverterView {...mockProps} />);
    const input = screen.getByRole("spinbutton");
    expect(input).toBeInTheDocument();
  });

  it("should render input with correct value", () => {
    renderWithRedux(<ConverterView {...mockProps} />);
    const input = screen.getByRole("spinbutton");
    expect(input).toHaveValue(100);
  });

  it("should be disabled when disabled prop is true", () => {
    renderWithRedux(<ConverterView {...mockProps} disabled={true} />);
    const input = screen.getByRole("spinbutton");
    expect(input).toBeDisabled();
  });

  it("should be enabled when disabled prop is false", () => {
    renderWithRedux(<ConverterView {...mockProps} disabled={false} />);
    const input = screen.getByRole("spinbutton");
    expect(input).not.toBeDisabled();
  });
});
