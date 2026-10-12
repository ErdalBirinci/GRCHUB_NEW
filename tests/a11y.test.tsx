import React from "react";
import { render, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import { StoreProvider } from "../src/store/StoreContext";
import { Landing } from "../src/views/Landing";
import { Badges } from "../src/views/Badges";

/* ============================================================
   Accessibility smoke — axe-core runs the WCAG 2.2 rule set
   against the real markup. Rules that need a raster engine
   (colour-contrast) or a full page frame (region) cannot be
   evaluated in jsdom and are skipped; everything else — labels,
   roles, aria wiring, headings, link/button names — is checked.
   ============================================================ */

const RULES = {
  "color-contrast": { enabled: false },
  region: { enabled: false },
};

const runAxe = async (container: HTMLElement) => {
  const results = await axe.run(container, { rules: RULES });
  return results.violations;
};

const describeViolations = (violations: Awaited<ReturnType<typeof runAxe>>) =>
  violations.map(
    (v) => `${v.id}: ${v.nodes.length} node(s) — ${v.nodes[0]?.html?.slice(0, 120)}`,
  );

/** A minimal, schema-valid save so store-backed views render with a user. */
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

describe("accessibility (axe)", () => {
  it("landing page has no detectable axe violations", async () => {
    seedSavedSession();
    const { container } = render(
      <MemoryRouter initialEntries={["/"]}>
        <StoreProvider>
          <Landing />
        </StoreProvider>
      </MemoryRouter>,
    );
    await waitFor(() => expect(container.querySelector("h1")).not.toBeNull());
    const violations = await runAxe(container);
    expect(describeViolations(violations)).toEqual([]);
  });

  it("badge shelf (store-backed view) has no detectable axe violations", async () => {
    seedSavedSession();
    const { container } = render(
      <MemoryRouter initialEntries={["/badges"]}>
        <StoreProvider>
          <Badges />
        </StoreProvider>
      </MemoryRouter>,
    );
    await waitFor(() =>
      expect((container.querySelector("h1")?.textContent ?? "").toLowerCase()).toContain("badge"),
    );
    const violations = await runAxe(container);
    expect(describeViolations(violations)).toEqual([]);
  });
});
