export type RateRow = { item: string; prices: string[] };
export type RateCategory = { columns: string[]; rows: RateRow[] };

export const describeRates = {
  Gym: {
    columns: ["Member · Monthly", "Non-member · Per session"],
    rows: [
      { item: "Gym Use", prices: ["₱1,500 / month", "₱200 / session"] },
      { item: "Student", prices: ["₱1,300 / month", "₱200 / session"] },
    ],
  },
  "Personal Training": {
    columns: ["Price"],
    rows: [
      { item: "Member · 30 days", prices: ["₱5,000"] },
      { item: "Member · 3 months", prices: ["₱12,000"] },
      { item: "Member · 6 months", prices: ["₱25,000"] },
      { item: "PT per session", prices: ["₱300"] },
    ],
  },
  Basketball: {
    columns: ["Rate"],
    rows: [
      { item: "Half-court fee / hour", prices: ["Member ₱300 · Non-member ₱350"] },
      { item: "Coaching / session", prices: ["₱400"] },
      { item: "Coaching · 10 sessions", prices: ["₱3,000"] },
    ],
  },
  Pickleball: {
    columns: ["Rate"],
    rows: [
      { item: "Court fee / hour · max 6 pax", prices: ["Member ₱300 · Non-member ₱350"] },
      { item: "Over 6 pax", prices: ["₱100 / head · both"] },
      { item: "Solo coaching · 2 hours", prices: ["₱900 / head"] },
      { item: "Coaching · 2 hours, 2 pax", prices: ["₱900 / head"] },
      { item: "Group coaching · 2 hours, 6 pax", prices: ["₱600 / head"] },
      { item: "Paddle rental", prices: ["Member ₱150 · Non-member ₱150"] },
    ],
  },
} satisfies Record<string, RateCategory>;