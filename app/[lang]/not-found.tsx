import { NotFoundTerminal } from "@/components/not-found-terminal";
import { LIBS } from "@/data/libs";

export default function NotFound() {
  return <NotFoundTerminal libCount={LIBS.length} />;
}
