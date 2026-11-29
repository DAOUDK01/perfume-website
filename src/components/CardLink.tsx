"use client";

import { useRouter } from "next/navigation";
import type { HTMLAttributes, KeyboardEvent, MouseEvent, ReactNode } from "react";

/**
 * A clickable card that navigates like a link but is not an <a> element,
 * so the browser does not show the destination URL in the bottom-left
 * status bar on hover.
 *
 * Keeps link behaviour: click / Enter navigates, Ctrl/Cmd/Shift-click and
 * middle-click open a new tab, and the route is prefetched on hover.
 * Clicks on nested buttons, links or inputs are ignored so they keep
 * working on their own.
 */
type CardLinkProps = Omit<HTMLAttributes<HTMLDivElement>, "onClick"> & {
  href: string;
  children: ReactNode;
  onNavigate?: () => void;
};

const INTERACTIVE = "a, button, input, select, textarea, label, [role='button']";

function fromNestedControl(target: EventTarget, card: HTMLElement) {
  const el = (target as HTMLElement).closest?.(INTERACTIVE);
  return Boolean(el && el !== card && card.contains(el));
}

export default function CardLink({
  href,
  children,
  className = "",
  onNavigate,
  onMouseEnter,
  ...rest
}: CardLinkProps) {
  const router = useRouter();

  function openNewTab() {
    window.open(href, "_blank", "noopener");
  }

  function go() {
    onNavigate?.();
    router.push(href);
  }

  function handleClick(e: MouseEvent<HTMLDivElement>) {
    if (e.defaultPrevented || fromNestedControl(e.target, e.currentTarget))
      return;
    if (e.ctrlKey || e.metaKey || e.shiftKey) {
      openNewTab();
      return;
    }
    go();
  }

  function handleAuxClick(e: MouseEvent<HTMLDivElement>) {
    if (e.button !== 1 || fromNestedControl(e.target, e.currentTarget)) return;
    e.preventDefault();
    openNewTab();
  }

  function handleKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.target !== e.currentTarget) return;
    if (e.key === "Enter") {
      e.preventDefault();
      go();
    }
  }

  return (
    <div
      role="link"
      tabIndex={0}
      onClick={handleClick}
      onAuxClick={handleAuxClick}
      onKeyDown={handleKeyDown}
      onMouseEnter={(e) => {
        router.prefetch(href);
        onMouseEnter?.(e);
      }}
      className={`cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground/40 focus-visible:ring-offset-2 ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
