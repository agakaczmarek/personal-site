import { notFound } from "next/navigation";
import { getAllSlugs, getPostHtmlBySlug } from "@/lib/blog";

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export default async function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  let post;
  try {
    post = await getPostHtmlBySlug(params.slug);
  } catch {
    notFound();
  }

  return (
    <main className="min-h-screen max-w-[42rem] mx-auto px-6 sm:px-8 py-28 sm:py-32">
      <header>
        <h1 className="text-2xl font-medium tracking-tight text-neutral-900">
          {post.frontmatter.title}
        </h1>

        <div className="mt-3 flex items-center gap-3 text-xs text-neutral-500">
          <span>
            {new Date(post.frontmatter.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "2-digit",
            })}
          </span>
          <span aria-hidden="true">·</span>
          <span>{post.readingTime}</span>
        </div>

        {post.frontmatter.summary ? (
          <p className="mt-6 text-[15px] leading-relaxed text-neutral-600">
            {post.frontmatter.summary}
          </p>
        ) : null}
      </header>

      <article
        className="mt-10 prose prose-neutral max-w-none"
        dangerouslySetInnerHTML={{ __html: post.html }}
      />
    </main>
  );
}