"use client";

import { useActionState, useEffect, useRef, type ReactNode } from "react";
import type { ActionState } from "@/app/admin/actions";
import { broadcastContentUpdate } from "@/lib/liveContentSync";

type Action = (prev: ActionState, fd: FormData) => Promise<ActionState>;

/** Form bound to a server action that returns { ok, message }. */
export function ActionForm({
  action,
  children,
  submitLabel = "Save",
  pendingLabel = "Saving…",
  className,
  buttonClassName = "admin-button",
  actionsClassName,
  stickyFooter = false,
  resetOnSuccess = false,
  confirmMessage,
}: {
  action: Action;
  children: ReactNode;
  submitLabel?: string;
  pendingLabel?: string;
  className?: string;
  buttonClassName?: string;
  actionsClassName?: string;
  stickyFooter?: boolean;
  resetOnSuccess?: boolean;
  confirmMessage?: string;
}) {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [state, formAction, pending] = useActionState(action, null);

  useEffect(() => {
    if (!state?.ok) return;
    if (resetOnSuccess) formRef.current?.reset();
    broadcastContentUpdate();
  }, [resetOnSuccess, state]);

  const barClass = [
    "admin-actions",
    stickyFooter ? "admin-actions-sticky" : "",
    actionsClassName ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <form
      ref={formRef}
      action={formAction}
      className={className}
      onSubmit={(e) => {
        if (confirmMessage && !window.confirm(confirmMessage)) {
          e.preventDefault();
        }
      }}
    >
      {children}
      <div className={barClass}>
        <button type="submit" disabled={pending} className={buttonClassName}>
          {pending ? pendingLabel : submitLabel}
        </button>
        {state && (
          <p role="status" className={state.ok ? "admin-status admin-ok" : "admin-status admin-error"}>
            {state.message}
          </p>
        )}
      </div>
    </form>
  );
}
