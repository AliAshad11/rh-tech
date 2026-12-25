import { type ReactNode, ViewTransition } from "react";

/** Wraps each page so the next one wipes in along the slant of the logo. */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div className="bg-white">{children}</div>
    </ViewTransition>
  );
}
