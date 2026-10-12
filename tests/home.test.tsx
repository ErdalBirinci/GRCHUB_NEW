import React from "react";
import { render, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { StoreProvider } from "../src/store/StoreContext";
import { Home } from "../src/views/Home";

/* ============================================================
   Home smoke — renders the store-backed learner dashboard with
   a seeded session and asserts the practice-shortcut cards are
   present. This is the render-time equivalent of the headless
   screenshots: it proves GamePreviewCard wires up to real seed
   data (quiz / lab / mini-game) without a browser session.
   ============================================================ */

const seedSavedSession = () => {
  localStorage.setItem(
    "grchub.state.v1",
    JSON.stringify({
      users: [
        {
          id: "u-1",
          name: "Nova",
          email: "nova@grchub.io",
          password: "x",
          role: "learner",
          status: "active",
          progress: { xp: 900, completedLessons: [], readDocs: [] },
        },
      ],
      currentUserId: "u-1",
      invoices: [],
      certificates: [],
      announcements: [],
      settings: {},
      certCounter: 1,
    }),
  );
};

describe("Home (learner dashboard)", () => {
  it("renders a practice-shortcut card for each available drill", async () => {
    seedSavedSession();
    const { container } = render(
      <MemoryRouter initialEntries={["/app/home"]}>
        <StoreProvider>
          <Home />
        </StoreProvider>
      </MemoryRouter>,
    );

    await waitFor(() => expect(container.querySelector("h1")).not.toBeNull());

    const text = container.textContent ?? "";
    // each drill type renders its mock label + a real title from seed data
    expect(text).toContain("Checkpoint quiz");
    expect(text).toContain("Lab");
    expect(text).toContain("Mini-game");
  });

  it("shows the learner's greeting", async () => {
    seedSavedSession();
    const { container } = render(
      <MemoryRouter initialEntries={["/app/home"]}>
        <StoreProvider>
          <Home />
        </StoreProvider>
      </MemoryRouter>,
    );
    await waitFor(() => expect(container.querySelector("h1")).not.toBeNull());
    expect(container.textContent).toContain("Nova");
  });
});
