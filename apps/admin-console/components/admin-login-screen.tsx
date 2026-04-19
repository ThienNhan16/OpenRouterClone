import { Badge, Button, Card, Input } from "@openroute/ui";

type AdminLoginScreenProps = {
  action: (formData: FormData) => void | Promise<void>;
};

export function AdminLoginScreen({ action }: AdminLoginScreenProps) {
  return (
    <div className="page-shell grid min-h-screen items-center py-10 lg:grid-cols-[1fr_0.9fr]">
      <div className="rounded-[36px] border border-[color:var(--border-soft)] bg-[linear-gradient(160deg,rgba(14,165,233,0.18),rgba(10,18,30,0.92))] px-8 py-10 lg:px-12 lg:py-14">
        <Badge tone="danger">Internal only</Badge>
        <h1 className="mt-6 max-w-2xl text-5xl font-semibold leading-tight">Operate providers, pricing, incidents, and governance from one console.</h1>
        <p className="mt-4 max-w-xl text-sm text-[color:var(--muted-foreground)]">
          This mock login creates an admin session cookie and opens the protected console routes.
        </p>
      </div>

      <div className="mx-auto w-full max-w-md">
        <Card title="Admin login" description="Separate auth boundary from client-web, as required by the repo docs.">
          <form action={action} className="grid gap-4">
            <label className="grid gap-2 text-sm">
              <span>Email</span>
              <Input name="email" placeholder="ops@openroute.dev" required />
            </label>
            <label className="grid gap-2 text-sm">
              <span>Password</span>
              <Input name="password" type="password" placeholder="••••••••" required />
            </label>
            <Button type="submit">Enter console</Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
