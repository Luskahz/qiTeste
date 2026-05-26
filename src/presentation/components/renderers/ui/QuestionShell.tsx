import type { ReactNode } from "react";

interface QuestionShellProps {
  header: ReactNode;
  meta: ReactNode;
  body: ReactNode;
  footer: ReactNode;
}

export function QuestionShell({
  header,
  meta,
  body,
  footer
}: QuestionShellProps) {
  return (
    <section className="panel question-shell">
      {header}
      {meta}
      <div className="question-shell-body">{body}</div>
      {footer}
    </section>
  );
}
