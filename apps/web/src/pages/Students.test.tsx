import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Outlet, Route, Routes } from "react-router-dom";
import Students from "./Students";
import type { AppContext } from "../components/Layout";

const context: AppContext = {
  user: {
    id: "u1",
    schoolId: "s1",
    name: "Chiamaka Obison",
    email: "chiamakaobison1960@yahoo.com",
    role: "admin",
  },
  school: { id: "s1", name: "Friedel Kropfs" },
  error: "",
  loading: false,
  classes: [],
  students: [
    { id: "1", name: "Chidi Eze", class_name: "JSS 1A" },
    { id: "2", name: "Amina Yusuf", class_name: "JSS 1A" },
    { id: "3", name: "Tunde Ade", class_name: "JSS 2B" },
  ],
};

function renderStudents(ctx: AppContext = context) {
  return render(
    <MemoryRouter>
      <Routes>
        <Route element={<Outlet context={ctx} />}>
          <Route index element={<Students />} />
        </Route>
      </Routes>
    </MemoryRouter>
  );
}

function rows(): string[] {
  return screen.getAllByRole("listitem").map((li) => li.textContent ?? "");
}

describe("Students page", () => {
  it("lists every student sorted A to Z by default", () => {
    renderStudents();
    const list = rows();
    expect(list).toHaveLength(3);
    expect(list[0]).toContain("Amina Yusuf");
    expect(list[2]).toContain("Tunde Ade");
    expect(screen.getByText("3 of 3 shown")).toBeInTheDocument();
  });

  it("filters by class", async () => {
    renderStudents();
    await userEvent.click(screen.getByRole("button", { name: "JSS 2B" }));
    const list = rows();
    expect(list).toHaveLength(1);
    expect(list[0]).toContain("Tunde Ade");
  });

  it("searches by name", async () => {
    renderStudents();
    await userEvent.type(screen.getByPlaceholderText("Search by name"), "amina");
    const list = rows();
    expect(list).toHaveLength(1);
    expect(list[0]).toContain("Amina Yusuf");
  });

  it("reverses the order with the sort button", async () => {
    renderStudents();
    await userEvent.click(screen.getByRole("button", { name: "A to Z" }));
    expect(rows()[0]).toContain("Tunde Ade");
    expect(screen.getByRole("button", { name: "Z to A" })).toBeInTheDocument();
  });

  it("shows an empty message when nothing matches", async () => {
    renderStudents();
    await userEvent.type(screen.getByPlaceholderText("Search by name"), "zzz");
    expect(screen.getByText("No students match your search.")).toBeInTheDocument();
  });

  it("shows the error message when loading failed", () => {
    renderStudents({ ...context, students: [], error: "Could not load students." });
    expect(screen.getByText("Could not load students.")).toBeInTheDocument();
  });
});
