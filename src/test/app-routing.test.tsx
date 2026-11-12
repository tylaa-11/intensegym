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
    const gym = describeRates["Gym"].rows;
    expect(gym.map((row) => row.prices)).toEqual([
      ["₱1,500 / month", "₱200 / session"],
      ["₱1,300 / month", "₱200 / session"],
    ]);
  });
  it("uses the uploaded sheet's personal training packages", () => {
    expect(describeRates["Personal Training"].rows.map((row) => row.prices)).toEqual([
      ["₱5,000"], ["₱12,000"], ["₱25,000"], ["₱300"],
    ]);
  });
  it("uses the uploaded sheet's basketball prices", () => {
    expect(describeRates["Basketball"].rows.map((row) => row.prices)).toEqual([
      ["Member ₱300 · Non-member ₱350"], ["₱400"], ["₱3,000"],
    ]);
  });
  it("includes solo pickleball coaching and the group coaching rate", () => {
    expect(describeRates["Pickleball"].rows.map((row) => row.prices)).toContainEqual(["₱900 / head"]);
    expect(describeRates["Pickleball"].rows.map((row) => row.prices)).toContainEqual(["₱600 / head"]);
  });
});
