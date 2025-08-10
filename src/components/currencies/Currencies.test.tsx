import { screen } from "@testing-library/react";
import { expect, it, describe, vi } from "vitest";
import { renderWithRedux } from "../../test/utils.tsx";
import Currencies from "./Currencies";

const mockProps = {
  changeCurrency: vi.fn(),
  currentCurrency: "RUR",
};

describe("Currencies component", function () {
  it("should render currencies component", () => {
    renderWithRedux(<Currencies {...mockProps} />);
    expect(screen.getByText("RUR")).toBeInTheDocument();
  });

  it("should display currency switcher", () => {
    renderWithRedux(<Currencies {...mockProps} />);
    const switcher = screen.getByText("RUR");
    expect(switcher).toBeInTheDocument();
  });

  it("should render currency options", () => {
    renderWithRedux(<Currencies {...mockProps} />);
    expect(screen.getByText("RUR")).toBeInTheDocument();
  });
});
