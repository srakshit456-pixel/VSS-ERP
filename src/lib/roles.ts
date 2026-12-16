export const ROLES = [
  "director",
  "gm",
  "accountant",
  "head_pm",
  "site_manager",
] as const;

export type Role = (typeof ROLES)[number];

export const ROLE_LABELS: Record<Role, string> = {
  director: "Director",
  gm: "GM",
  accountant: "Accountant",
  head_pm: "Head Project Manager",
  site_manager: "Site Manager",
};

export function isRole(value: unknown): value is Role {
  return typeof value === "string" && (ROLES as readonly string[]).includes(value);
}

export type MenuItem = {
  title: string;
  description: string;
  href?: string; // no href = coming in a later module
};

const JOBS: MenuItem = {
  title: "PM Surya Ghar jobs",
  description: "Track each job through its 11 stages",
};
const MY_JOBS: MenuItem = {
  title: "My jobs",
  description: "Jobs assigned to you, and installation photos",
};
const QUOTE: MenuItem = {
  title: "New quotation",
  description: "Make a quotation PDF from your template",
};
const EXPENSES: MenuItem = {
  title: "My expenses",
  description: "Add an expense with a bill photo",
};
const COMPLAINTS: MenuItem = {
  title: "Complaints",
  description: "Raise or follow up a customer complaint",
};
const STAFF: MenuItem = {
  title: "Staff",
  description: "Add people, change roles, deactivate leavers",
  href: "/admin/staff",
};

/** What each role sees on the home screen, from the Blueprint's permissions grid. */
export const MENUS: Record<Role, MenuItem[]> = {
  director: [
    JOBS,
    { title: "Approvals", description: "Prices and expenses waiting for you" },
    QUOTE,
    { title: "Owner dashboard", description: "Stuck jobs and money pending" },
    COMPLAINTS,
    EXPENSES,
    STAFF,
  ],
  gm: [
    JOBS,
    QUOTE,
    { title: "Check expenses", description: "First check on every expense" },
    { title: "Owner dashboard", description: "Stuck jobs and money pending" },
    COMPLAINTS,
    EXPENSES,
  ],
  accountant: [
    { title: "Confirm payments", description: "Receipts waiting for confirmation" },
    { title: "Weekly payouts", description: "Approved expenses to pay this week" },
    JOBS,
    COMPLAINTS,
    EXPENSES,
  ],
  head_pm: [
    JOBS,
    QUOTE,
    { title: "Installation teams", description: "Assign teams, delivery and installation updates" },
    COMPLAINTS,
    EXPENSES,
  ],
  site_manager: [MY_JOBS, COMPLAINTS, EXPENSES],
};
