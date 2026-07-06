import Link from "next/link";
import { Waves } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-paper">
      <header className="flex h-16 items-center justify-center border-b border-border-warm/60">
        <Link href="/" className="flex items-center gap-2.5">
          <Waves className="h-6 w-6 text-brand-800" aria-hidden />
          <span className="font-display text-xl tracking-tight text-brand-900">
            QueueFlow AI
          </span>
        </Link>
      </header>
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-10">
        {children}
      </main>
    </div>
  );
}
