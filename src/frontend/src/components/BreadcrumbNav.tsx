import { Link } from "@tanstack/react-router";

interface Crumb {
  label: string;
  href?: string;
}

export default function BreadcrumbNav({
  crumbs,
  light,
}: { crumbs: Crumb[]; light?: boolean }) {
  return (
    <nav aria-label="breadcrumb" className="mb-6">
      <ol
        className={`flex flex-wrap items-center gap-1 text-sm ${light ? "text-white/70" : "text-muted-foreground"}`}
      >
        {crumbs.map((crumb, i) => (
          <li
            key={crumb.label || crumb.href}
            className="flex items-center gap-1"
          >
            {i > 0 && (
              <span
                className={light ? "text-white/40" : "text-muted-foreground/50"}
              >
                ›
              </span>
            )}
            {crumb.href ? (
              <Link
                to={crumb.href}
                className={
                  light
                    ? "hover:text-white transition-colors"
                    : "hover:text-primary transition-colors"
                }
              >
                {crumb.label}
              </Link>
            ) : (
              <span
                className={
                  light
                    ? "text-white font-medium"
                    : "text-foreground font-medium"
                }
              >
                {crumb.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
