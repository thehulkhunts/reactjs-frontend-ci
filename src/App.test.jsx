import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App.jsx";

describe("OpsBoard dashboard", () => {
  it("renders the dashboard and initial task list", () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: /team dashboard/i })).toBeInTheDocument();
    expect(screen.getByText("Review frontend pull request")).toBeInTheDocument();
    expect(screen.getByText("Validate Nginx health endpoint")).toBeInTheDocument();
  });

  it("filters tasks by status", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: "Pending" }));
    expect(screen.getByText("Validate Nginx health endpoint")).toBeInTheDocument();
    expect(screen.queryByText("Review frontend pull request")).not.toBeInTheDocument();
  });


it("marks a task as completed and updates the summary", async () => {
  const user = userEvent.setup();
  render(<App />);

  // Initially, two tasks are completed
  expect(screen.getAllByText("✓ Done")).toHaveLength(2);

  // Complete another task
  await user.click(
    screen.getByRole("button", {
      name: "Complete Review frontend pull request"
    })
  );

  // Now three tasks should be completed
  expect(screen.getAllByText("✓ Done")).toHaveLength(3);

  // Completion rate should be 75%
  expect(screen.getByText("75%")).toBeInTheDocument();
});
});
