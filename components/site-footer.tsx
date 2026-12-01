import { FitText } from "@/components/fit-text";
import { SITE_NAME } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="hub-footer" aria-label={SITE_NAME}>
      <FitText text={SITE_NAME} className="hub-wordmark" />
    </footer>
  );
}
