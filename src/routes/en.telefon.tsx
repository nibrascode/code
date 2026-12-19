import { createFileRoute } from "@tanstack/react-router";
import { PhoneLab } from "@/phone/phone-lab";
import { ThinPageInfo } from "@/components/seo-links-block";

export const Route = createFileRoute("/en/telefon")({
  component: Page,
});

function Page() {
  return (
    <>
      <PhoneLab />
      <ThinPageInfo lang="en" page="telefon" />
    </>
  );
}
