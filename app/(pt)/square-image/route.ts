import { ogImage } from "@/lib/og";
import { SQUARE_SIZE } from "@/lib/share";

export function GET() {
  return ogImage("pt-br", SQUARE_SIZE);
}
