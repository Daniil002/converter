import { screen } from "@testing-library/react";
import { expect, it, describe, vi } from "vitest";
import { renderWithRedux } from "../../test/utils.tsx";
import Converter from "./Converter";

const mockProps = {
  rateFirstCurrency: 1.5,
  rateSecondCurrency: 0.67,
  changeCurrency: vi.fn(),
  currencies: [
    { CharCode: "USD", Value: 100, ID: "1", Name: "Доллар", Nominal: 1, NumCode: "840", Previous: 99 },
    { CharCode: "EUR", Value: 150, ID: "2", Name: "Евро", Nominal: 1, NumCode: "978", Previous: 149 },
  ],
  changeFirstFieldValue: vi.fn(),
  changeSecondFieldValue: vi.fn(),
};

describe("Converter component", function () {
  it("should render converter title", () => {
    renderWithRedux(<Converter {...mockProps} />);
    expect(screen.getByText("Конвертер валют онлайн")).toBeInTheDocument();
  });

  it("should render both converter sections", () => {
    renderWithRedux(<Converter {...mockProps} />);
    expect(screen.getByText("У меня есть")).toBeInTheDocument();
    expect(screen.getByText("Хочу приобрести")).toBeInTheDocument();
  });

  it("should display exchange rate information", () => {
    renderWithRedux(<Converter {...mockProps} />);
    expect(screen.getByText(/1 RUR =/)).toBeInTheDocument();
    expect(screen.getByText(/1 USD =/)).toBeInTheDocument();
  });

  it("should render converter interface", () => {
    renderWithRedux(<Converter {...mockProps} />);
    expect(screen.getByText("У меня есть")).toBeInTheDocument();
    expect(screen.getByText("Хочу приобрести")).toBeInTheDocument();
  });
});
