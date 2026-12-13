import { walkerDay } from "@/lib/demo";
import { LiveWalk } from "./live-walk";

export const metadata = { title: "Live walk" };

export default function WalkPage() {
  return <LiveWalk dog={walkerDay.next.dog} />;
}
