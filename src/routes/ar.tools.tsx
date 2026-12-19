import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { ToolsHub } from "@/components/tools-hub";

export const Route = createFileRoute("/ar/tools")({
  component: Page,
});

function Page() {
  const here = useRouterState({ select: (state) => state.location.pathname }).replace(/\/$/, "");
  if (here !== "/ar/tools") return <Outlet />;
  return <ToolsHub lang="ar" />;
}
