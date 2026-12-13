import { MessageCircle, PawPrint } from "lucide-react";
import { ThemeToggle } from "@/components/theme";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/card";
import { WalkMap } from "@/components/walk-map";

export const metadata = { title: "Live walk" };

const pill = "rounded-full border border-line bg-bg/85 px-3.5 py-2 text-sm backdrop-blur";

export default function PortalHome() {
  return (
    <div>
      <div className="relative">
        <WalkMap className="h-[480px]" />
        <div className="absolute inset-x-5 top-5 flex items-center justify-between">
          <span className={`${pill} font-semibold`}><span className="mr-1.5 inline-block size-2 rounded-full bg-mint" />LIVE</span>
          <span className="flex items-center gap-1"><span className={pill}>34 min · 2.4 km</span><ThemeToggle /></span>
        </div>
      </div>
      <div className="relative -mt-7 space-y-4 rounded-t-3xl bg-bg p-5">
        <div className="mx-auto h-1 w-10 rounded bg-line" />
        <h1 className="text-2xl font-bold">Max is on his walk</h1>
        <div className="flex items-center gap-3">
          <Avatar name="Thandi" className="size-11" />
          <div className="flex-1"><p className="font-semibold">Thandi</p><p className="text-sm text-muted">Back home around 09:00</p></div>
          <Button variant="outline" size="icon" aria-label="Message Thandi"><MessageCircle className="size-5" /></Button>
        </div>
        <p className="text-sm text-muted">Photos so far</p>
        <div className="flex gap-2.5">
          {["bg-[#3a4a73]", "bg-[#2f5a4d]", "bg-[#6b4e2a]"].map((c) => (
            <div key={c} className={`grid size-16 place-items-center rounded-xl ${c}`}><PawPrint className="size-6 text-white/50" aria-hidden /></div>
          ))}
        </div>
      </div>
    </div>
  );
}
