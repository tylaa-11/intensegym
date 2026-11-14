import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { describeRates } from "@/lib/gym-rates";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
});

describe("updated Intense Gym rates", () => {
  it("uses the uploaded sheet's gym and student prices", () => {
    expect(describeRates["Gym"].rows).toEqual([
      { item: "Gym Use", prices: ["₱1,500 / month", "₱200 / session"] },
      { item: "Student", prices: ["₱1,300 / month", "₱200 / session"] },
    ]);
  });
  it("uses the uploaded sheet's personal training packages", () => {
    expect(describeRates["Personal Training"].rows).toEqual([
      { item: "Member · 30 days", prices: ["₱5,000"] },
      { item: "Member · 3 months", prices: ["₱12,000"] },
      { item: "Member · 6 months", prices: ["₱25,000"] },
      { item: "PT per session", prices: ["₱300"] },
    ]);
  });
  it("uses the uploaded sheet's basketball prices", () => {
    expect(describeRates["Basketball"].rows).toEqual([
      { item: "Half-court fee / hour", prices: ["Member ₱300 · Non-member ₱350"] },
      { item: "Coaching / session", prices: ["₱400"] },
      { item: "Coaching · 10 sessions", prices: ["₱3,000"] },
    ]);
  });
  it("uses every uploaded pickleball rate", () => {
    expect(describeRates["Pickleball"].rows).toEqual([
      { item: "Court fee / hour · max 6 pax", prices: ["Member ₱300 · Non-member ₱350"] },
      { item: "Over 6 pax", prices: ["₱100 / head · both"] },
      { item: "Solo coaching · 2 hours", prices: ["₱900 / head"] },
      { item: "Coaching · 2 hours, 2 pax", prices: ["₱900 / head"] },
      { item: "Group coaching · 2 hours, 6 pax", prices: ["₱600 / head"] },
      { item: "Paddle rental", prices: ["Member ₱150 · Non-member ₱150"] },
    ]);
  });
});
