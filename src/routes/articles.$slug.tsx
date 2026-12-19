import { createFileRoute, notFound } from "@tanstack/react-router";
import { ArticleView } from "@/components/articles-page";
import { findArticle } from "@/data/articles";

export const Route = createFileRoute("/articles/$slug")({
  loader: ({ params }) => {
    const article = findArticle(params.slug);
    if (!article) throw notFound();
    return { article };
  },
  component: function Page() {
    return <ArticleView article={Route.useLoaderData().article} />;
  },
});
