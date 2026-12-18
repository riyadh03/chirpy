import type { ReactNode } from "react";
import "./Layout.css";

interface LayoutProps {
  header: ReactNode;
  sidebar?: ReactNode;
  children: ReactNode;
}

export function Layout({ header, sidebar, children }: LayoutProps) {
  const hasSidebar = sidebar !== undefined && sidebar !== null;

  return (
    <div className={`layout${hasSidebar ? "" : " layout--no-sidebar"}`}>
      <div className="layout__header">{header}</div>
      <main className="layout__main">{children}</main>
      {hasSidebar && (
        <aside className="layout__sidebar" aria-label="Suggestions">
          {sidebar}
        </aside>
      )}
    </div>
  );
}
