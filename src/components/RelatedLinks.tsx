import { Link } from "@tanstack/react-router";
import type { ArticleCard } from "@/lib/articles";

/** A titled list of internal links to guides or fabric pages. Renders nothing when empty. */
export function RelatedLinks({ title, items, kind }: { title: string; items: Pick<ArticleCard, "slug" | "title">[]; kind: "guides" | "fabrics" }) {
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
              className="flex h-full min-h-11 items-center rounded-xl border border-border p-4 font-semibold transition hover:border-primary"
            >
              {a.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
