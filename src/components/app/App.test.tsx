import { screen } from "@testing-library/react";
import App from "./App";
import { expect, it, describe } from "vitest";
import { renderWithRedux } from "../../test/utils.tsx";

describe("App component", function () {
  it("should render App", () => {
    renderWithRedux(<App />);
    expect(screen.getByText(/Конвертер валют онлайн/i)).toBeInTheDocument();
  });

  it("should render converter interface", () => {
    renderWithRedux(<App />);
    expect(screen.getByText("У меня есть")).toBeInTheDocument();
    expect(screen.getByText("Хочу приобрести")).toBeInTheDocument();
  });

  it("should have input fields", () => {
    renderWithRedux(<App />);
    const inputs = screen.getAllByRole("spinbutton");
    expect(inputs.length).toBeGreaterThan(0);
  });
});
