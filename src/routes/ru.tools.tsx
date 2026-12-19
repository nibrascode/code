import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { ToolsHub } from "@/components/tools-hub";

export const Route = createFileRoute("/ru/tools")({
  component: Page,
});

function Page() {
  const here = useRouterState({ select: (state) => state.location.pathname }).replace(/\/$/, "");
  if (here !== "/ru/tools") return <Outlet />;
  return <ToolsHub lang="ru" />;
}
