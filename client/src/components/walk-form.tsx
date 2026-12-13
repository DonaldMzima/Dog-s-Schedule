import { Button } from "./ui/button";

const field = "w-full rounded-lg border border-line bg-surface px-2.5 py-2 text-sm text-ink outline-none focus:border-brand";

type Walk = { person: string; dog: string; date: string };

/** Walker, dog(s) and date. Used to add and to edit a walk; works without client JS. */
export function WalkForm({ action, walk, submit }: { action: (form: FormData) => Promise<void>; walk?: Walk; submit: string }) {
  return (
    <form action={action} className="space-y-2">
      <label className="block text-xs text-muted">Walker<input name="person" required maxLength={60} defaultValue={walk?.person} className={field} /></label>
      <label className="block text-xs text-muted">Dog(s)<input name="dog" required maxLength={80} defaultValue={walk?.dog} className={field} /></label>
      <label className="block text-xs text-muted">Date<input name="date" type="date" required defaultValue={walk?.date} className={field} /></label>
      <Button size="sm" className="w-full">{submit}</Button>
    </form>
  );
}
