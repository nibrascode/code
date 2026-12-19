import { createFileRoute } from "@tanstack/react-router";
import { PaketTool } from "@/components/paket-tool";
import { ThinPageInfo } from "@/components/seo-links-block";

export const Route = createFileRoute("/ru/paket")({
  component: Page,
});

function Page() {
  return (
    <>
      <PaketTool lang="ru" />
      <ThinPageInfo lang="ru" page="paket" />
    </>
  );
}
