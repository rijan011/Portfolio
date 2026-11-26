import { ViewTransition } from "react";

/**
 * Route transition: old page fades out, new page rises in.
 * Must wrap content inside each page (layouts persist, so enter/exit never fire there).
 * Browsers without the View Transitions API simply navigate without animation.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
