import { UserProfile } from "@clerk/nextjs";
import { PageHeader } from "@/components/page-header";
import { ThemeToggle } from "@/components/theme";
import { Card } from "@/components/ui/card";
import { FeedbackForm } from "./feedback-form";

export const metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Your account" title="Settings" />
      <div className="flex flex-wrap gap-5">
        <Card className="min-w-0 flex-[1_1_320px] space-y-6 self-start p-6">
          <div className="flex items-center justify-between">
            <div><h2 className="text-xl font-semibold">Appearance</h2><p className="text-sm text-muted">Dark or light mode</p></div>
            <ThemeToggle />
          </div>
          <div>
            <h2 className="text-xl font-semibold">Send feedback</h2>
            <p className="mb-3 text-sm text-muted">Tell us what to improve.</p>
            <FeedbackForm />
          </div>
        </Card>
        <div className="min-w-0 flex-[2_1_560px]"><UserProfile routing="hash" /></div>
      </div>
    </div>
  );
}
