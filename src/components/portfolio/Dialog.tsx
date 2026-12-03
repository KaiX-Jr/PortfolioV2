"use client";

import { X } from "lucide-react";
import { useRef, type ReactNode } from "react";

export function PortfolioDialog({ id, title, trigger, label, triggerClass, closeLabel, children }: {
  id: string;
  title: string;
  trigger: ReactNode;
  label?: string;
  triggerClass: string;
  closeLabel: string;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const outside = useRef(false);

  return (
    <>
      <button ref={button} className={triggerClass} type="button" aria-haspopup="dialog" aria-controls={id} aria-label={label}
        onClick={() => dialog.current?.showModal()}>
        {trigger}
      </button>
      <dialog ref={dialog} className="portfolio-dialog" id={id} aria-labelledby={`${id}-title`}
        onClose={() => button.current?.focus({ preventScroll: true })}
        onKeyDown={(event) => {
          if (event.key !== "Tab") return;
          const controls = event.currentTarget.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
          const first = controls[0];
          const last = controls[controls.length - 1];
          const boundary = event.shiftKey ? first : last;
          if (document.activeElement === boundary) {
            event.preventDefault();
            (event.shiftKey ? last : first)?.focus();
          }
        }}
        onPointerDown={(event) => { outside.current = event.target === event.currentTarget; }}
        onClick={(event) => {
          if (outside.current && event.target === event.currentTarget) dialog.current?.close();
          outside.current = false;
        }}>
        <div className="dialog-inner">
          <header className="dialog-header">
            <h2 id={`${id}-title`}>{title}</h2>
            <button className="icon-button" type="button" autoFocus onClick={() => dialog.current?.close()} aria-label={closeLabel}>
              <X size={21} aria-hidden="true" />
            </button>
          </header>
          {children}
        </div>
      </dialog>
    </>
  );
}
