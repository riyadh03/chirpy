import type { ReactNode } from "react";

interface LayoutProps {
  header: ReactNode;
  sidebar: ReactNode;
  children: ReactNode;
}

export function Layout({ header, sidebar, children }: LayoutProps) {
  return (
    <div className="page-shell">
      <div className="app-header-row">{header}</div>
      <div className="page-layout">
        <main className="main-content">{children}</main>
        <aside className="sidebar" aria-label="Suggestions">
          {sidebar}
        </aside>
      </div>
    </div>
  );
}
