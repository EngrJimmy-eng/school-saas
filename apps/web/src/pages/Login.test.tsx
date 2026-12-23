import { beforeEach, describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Login from "./Login";
import { login } from "../lib/api";

vi.mock("../lib/api", () => ({ login: vi.fn() }));
const mockLogin = vi.mocked(login);

const school = { id: "s1", name: "Friedel Kropfs" };

const admin = {
  id: "u1",
  schoolId: "s1",
  name: "Chiamaka Obison",
  email: "chiamakaobison1960@yahoo.com",
  role: "admin" as const,
};

async function fillAndSubmit(email: string, password: string) {
  await userEvent.type(screen.getByPlaceholderText("chiamakaobison1960@yahoo.com"), email);
  await userEvent.type(screen.getByPlaceholderText("Password"), password);
  await userEvent.click(screen.getByRole("button", { name: "Sign in" }));
}

describe("Login", () => {
  beforeEach(() => {
    mockLogin.mockReset();
  });

  it("calls onLogin with the user, token and school on success", async () => {
    mockLogin.mockResolvedValue({ token: "abc", user: admin, school });
    const onLogin = vi.fn();
    render(<Login onLogin={onLogin} />);

    await fillAndSubmit("chiamakaobison1960@yahoo.com", "demo-password-123");

    expect(mockLogin).toHaveBeenCalledWith("chiamakaobison1960@yahoo.com", "demo-password-123");
    expect(onLogin).toHaveBeenCalledWith(admin, "abc", school);
  });

  it("shows an error for wrong credentials", async () => {
    mockLogin.mockResolvedValue(null);
    const onLogin = vi.fn();
    render(<Login onLogin={onLogin} />);

    await fillAndSubmit("chiamakaobison1960@yahoo.com", "wrong");

    expect(await screen.findByText("Invalid email or password.")).toBeInTheDocument();
    expect(onLogin).not.toHaveBeenCalled();
  });

  it("shows a server error when the API is unreachable", async () => {
    mockLogin.mockRejectedValue(new Error("network"));
    const onLogin = vi.fn();
    render(<Login onLogin={onLogin} />);

    await fillAndSubmit("chiamakaobison1960@yahoo.com", "demo-password-123");

    expect(await screen.findByText("Could not reach the server.")).toBeInTheDocument();
    expect(onLogin).not.toHaveBeenCalled();
  });
});
