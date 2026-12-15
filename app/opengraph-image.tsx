import { ogImage } from "@/lib/og";
import { OG_SIZE } from "@/lib/share";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Escape the Slop";

export default function Image() {
  return ogImage("pt-br");
}
