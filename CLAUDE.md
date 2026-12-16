@AGENTS.md

# VSS ERP: rules for Claude Code

Read `node_modules/next/dist/docs/` before using a Next.js API (Next 16: `proxy.ts`, not middleware; Cache Components on, so runtime data goes inside `<Suspense>`).

## Business rules (from the Blueprint, agreed with Sourav)

- Version 1 is PM Surya Ghar home (B2C) jobs only. Tender and commercial come later.
- Roles: director (2, equal rights), gm, accountant, head_pm, site_manager. Several people can share a role and work on one job.
- Job stages, in order: Lead, Quotation, Price approval, Registration, Loan (skip if no loan), 1st installment, Material delivery, Installation, CSPDCL approval, Full payment, Subsidy dispatched.
- Only two things block a stage: installation photos (stage 8) and payments confirmed by the accountant (stages 6 and 10). Other documents are recorded, not required.
- Price approval: a director approves, or queries it back to Quotation with a note.
- Complaints can be raised on any job at any time, even after it closes.
- Leads and quotations: director, gm, head_pm.
- Expenses: anyone submits; the GM checks every one; then a director approves or queries back to the GM; the accountant pays weekly by bank transfer and marks them paid.
- Quotations follow the Tally sales-order layout: CGST 2.5% + SGST 2.5% on the pre-tax rate, HSN 85414300, round-off, amount in words (Indian lakh/crore).
- GST invoicing and filing stay in Tally.

## Code rules

- Every table has row-level security. Check roles in the database (`public.my_role()`, `public.is_director()`), not only in the UI.
- The secret key (`SUPABASE_SECRET_KEY`) is used only in `src/lib/supabase/admin.ts`, server-side, after `requireStaff(["director"])`.
- Phone-first: touch targets at least 44px, plain English labels.
- New database changes go in a new numbered file in `supabase/migrations/`.
