import Link from "next/link";
import { getAllPosts } from "@/lib/blog";

export const metadata = { title: "Blog" };

export default function BlogIndex() {
  const posts = getAllPosts();

  return (
    <main className="min-h-screen max-w-[42rem] mx-auto px-6 sm:px-8 py-28 sm:py-32">
      <h1 className="text-2xl font-medium tracking-tight text-neutral-900">
        Blog
      </h1>

      <ul className="mt-10 space-y-8">
        {posts.map((p) => (
          <li key={p.slug}>
            <Link href={`/blog/${p.slug}`} className="group block">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-base font-medium text-neutral-900 group-hover:underline underline-offset-4">
                  {p.frontmatter.title}
                </h2>
                <div className="text-xs text-neutral-500 whitespace-nowrap">
                  {new Date(p.frontmatter.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "2-digit",
                  })}
                </div>
              </div>

              {p.frontmatter.summary ? (
                <p className="mt-2 text-[15px] leading-relaxed text-neutral-600">
                  {p.frontmatter.summary}
                </p>
              ) : null}

              <div className="mt-2 text-xs text-neutral-500">
                {p.readingTime}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}