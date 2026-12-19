import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { ToolsHub } from "@/components/tools-hub";

export const Route = createFileRoute("/en/tools")({
  component: Page,
});

function Page() {
  const here = useRouterState({ select: (state) => state.location.pathname }).replace(/\/$/, "");
  if (here !== "/en/tools") return <Outlet />;
  return <ToolsHub lang="en" />;
}
