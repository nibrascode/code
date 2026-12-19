import { createFileRoute } from "@tanstack/react-router";
import { ArticlesIndexView } from "@/components/articles-page";

export const Route = createFileRoute("/articles/")({
  component: ArticlesIndexView,
});
