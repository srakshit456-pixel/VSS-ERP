"use client";

import { useActionState } from "react";
import { ROLES, ROLE_LABELS, type Role } from "@/lib/roles";
import { addStaff, resetPassword, updateStaff, type FormState } from "./actions";

function Message({ state }: { state: FormState }) {
  if (state.error) {
    return (
      <p role="alert" className="rounded-lg bg-warn-bg px-3 py-2 text-sm text-warn-fg">
        {state.error}
      </p>
    );
  }
  if (state.ok) {
    return (
      <p role="status" className="rounded-lg bg-ok-bg px-3 py-2 text-sm text-ok-fg">
        {state.ok}
      </p>
    );
  }
  return null;
}

function RoleSelect({ defaultValue, id }: { defaultValue?: Role; id: string }) {
  return (
    <select id={id} name="role" defaultValue={defaultValue ?? ""} required className="field">
      <option value="" disabled>
        Choose a role
      </option>
      {ROLES.map((r) => (
        <option key={r} value={r}>
          {ROLE_LABELS[r]}
        </option>
      ))}
    </select>
  );
}

export function AddStaffForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(addStaff, {});
  return (
    <form action={action} className="card flex flex-col gap-3">
      <h2 className="text-lg font-bold">Add a person</h2>
      <label className="flex flex-col gap-1 text-sm text-muted">
        Full name
        <input name="full_name" required className="field" />
      </label>
      <label className="flex flex-col gap-1 text-sm text-muted">
        Email (used to log in)
        <input name="email" type="email" required className="field" />
      </label>
      <label className="flex flex-col gap-1 text-sm text-muted">
        Phone (optional)
        <input name="phone" type="tel" inputMode="tel" className="field" />
      </label>
      <label htmlFor="new-role" className="flex flex-col gap-1 text-sm text-muted">
        Role
        <RoleSelect id="new-role" />
      </label>
      <label className="flex flex-col gap-1 text-sm text-muted">
        First password (at least 8 characters)
        <input name="password" type="text" minLength={8} required autoComplete="off" className="field" />
      </label>
      <Message state={state} />
      <button type="submit" disabled={pending} className="btn-primary">
        {pending ? "Adding…" : "Add person"}
      </button>
    </form>
  );
}

export type StaffRow = {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  role: Role;
  active: boolean;
};

export function StaffCard({ person, isMe }: { person: StaffRow; isMe: boolean }) {
  const [state, action, pending] = useActionState<FormState, FormData>(updateStaff, {});
  const [pwState, pwAction, pwPending] = useActionState<FormState, FormData>(resetPassword, {});

  return (
    <div className={`card flex flex-col gap-3 ${person.active ? "" : "opacity-70"}`}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-col">
          <span className="font-semibold">
            {person.full_name}
            {isMe ? " (you)" : ""}
          </span>
          <span className="text-sm text-muted">{person.email}</span>
          {person.phone ? <span className="text-sm text-muted">{person.phone}</span> : null}
        </div>
        {!person.active ? (
          <span className="rounded-md bg-surface-2 px-2 py-0.5 text-xs font-semibold text-muted">Inactive</span>
        ) : null}
      </div>

      <form action={action} className="flex flex-wrap items-end gap-3">
        <input type="hidden" name="id" value={person.id} />
        <label htmlFor={`role-${person.id}`} className="flex min-w-40 flex-1 flex-col gap-1 text-sm text-muted">
          Role
          <RoleSelect id={`role-${person.id}`} defaultValue={person.role} />
        </label>
        <label className="flex min-h-11 items-center gap-2 text-sm">
          <input type="checkbox" name="active" defaultChecked={person.active} className="size-5" />
          Active
        </label>
        <button type="submit" disabled={pending} className="btn-secondary">
          {pending ? "Saving…" : "Save"}
        </button>
      </form>
      <Message state={state} />

      {!isMe ? (
        <details className="text-sm">
          <summary className="min-h-11 cursor-pointer py-2 font-semibold text-brand">Reset password</summary>
          <form action={pwAction} className="flex flex-wrap items-end gap-3 pt-2">
            <input type="hidden" name="id" value={person.id} />
            <label className="flex min-w-40 flex-1 flex-col gap-1 text-muted">
              New password
              <input name="password" type="text" minLength={8} required autoComplete="off" className="field" />
            </label>
            <button type="submit" disabled={pwPending} className="btn-secondary">
              {pwPending ? "Changing…" : "Change"}
            </button>
          </form>
          <div className="pt-2">
            <Message state={pwState} />
          </div>
        </details>
      ) : null}
    </div>
  );
}
