import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";
import SearchBar from "./SearchBar.jsx";

describe("SearchBar", () => {
  test("updates input value as user types", async () => {
    const user = userEvent.setup();
    render(<SearchBar onSearch={jest.fn()} />);

    const input = screen.getByPlaceholderText("Enter city name...");
    await user.type(input, "Nairobi");

    expect(input).toHaveValue("Nairobi");
  });

  test("submits trimmed city and clears input on click", async () => {
    const user = userEvent.setup();
    const onSearch = jest.fn();
    render(<SearchBar onSearch={onSearch} />);

    const input = screen.getByLabelText("City");
    const button = screen.getByRole("button", { name: /search/i });

    await user.type(input, "  Nairobi  ");
    await user.click(button);

    expect(onSearch).toHaveBeenCalledTimes(1);
    expect(onSearch).toHaveBeenCalledWith("Nairobi");
    expect(input).toHaveValue("");
  });

  test("does not submit when input is empty or whitespace", async () => {
    const user = userEvent.setup();
    const onSearch = jest.fn();
    render(<SearchBar onSearch={onSearch} />);

    const input = screen.getByLabelText("City");
    const button = screen.getByRole("button", { name: /search/i });

    await user.clear(input);
    await user.click(button);
    expect(onSearch).not.toHaveBeenCalled();

    await user.type(input, "   ");
    await user.click(button);
    expect(onSearch).not.toHaveBeenCalled();
  });

  test("supports submitting with Enter key", async () => {
    const user = userEvent.setup();
    const onSearch = jest.fn();
    render(<SearchBar onSearch={onSearch} />);

    const input = screen.getByLabelText("City");
    await user.type(input, "Mombasa{enter}");

    expect(onSearch).toHaveBeenCalledWith("Mombasa");
  });
});
