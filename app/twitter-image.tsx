import { ogImage } from "@/lib/og";
import { TWITTER_SIZE } from "@/lib/share";

export const size = TWITTER_SIZE;
export const contentType = "image/png";
export const alt = "Escape the Slop";

export default function Image() {
  return ogImage("pt-br", TWITTER_SIZE);
}
