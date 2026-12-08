import { createFileRoute } from "@tanstack/react-router";
import { NibrasTubePage } from "@/routes/NibrasTube";

export const Route = createFileRoute("/ar/NibrasTube")({
  component: NibrasTubePage,
});
