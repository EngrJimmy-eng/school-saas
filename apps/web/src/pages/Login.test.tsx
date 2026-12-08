import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Login from "./Login";

describe("Login", () => {
  it("calls onLogin with the user for a valid email", async () => {
    const onLogin = vi.fn();
    render(<Login onLogin={onLogin} />);

    await userEvent.type(
      screen.getByPlaceholderText("admin@greenfield.test"),
      "admin@greenfield.test"
    );
    await userEvent.click(screen.getByRole("button", { name: "Sign in" }));

    expect(onLogin).toHaveBeenCalledTimes(1);
    expect(onLogin.mock.calls[0][0].name).toBe("Ada Okafor");
  });

  it("shows an error for an unknown email", async () => {
    const onLogin = vi.fn();
    render(<Login onLogin={onLogin} />);

    await userEvent.type(
      screen.getByPlaceholderText("admin@greenfield.test"),
      "nobody@test.com"
    );
    await userEvent.click(screen.getByRole("button", { name: "Sign in" }));

    expect(await screen.findByText("No account found for that email.")).toBeInTheDocument();
    expect(onLogin).not.toHaveBeenCalled();
  });
});
