import { Link } from "@tanstack/react-router";
import type { Article } from "@/lib/articles";

/** A titled list of internal links to guides or fabric pages. Renders nothing when empty. */
export function RelatedLinks({ title, items, kind }: { title: string; items: Article[]; kind: "guides" | "fabrics" }) {
  if (!items.length) return null;
  return (
    <nav className="mx-auto my-10 w-full max-w-6xl px-5" aria-label={title}>
      <h2 className="text-xl font-semibold">{title}</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((a) => (
          <li key={a.slug}>
            <Link
              to={kind === "guides" ? "/guides/$slug" : "/fabrics/$slug"}
              params={{ slug: a.slug }}
              className="block h-full rounded-xl border border-border p-4 transition hover:border-primary"
            >
              <span className="block font-semibold">{a.title}</span>
              <span className="mt-1 block text-sm text-muted-foreground line-clamp-2">{a.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
