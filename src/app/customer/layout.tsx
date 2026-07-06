import Link from "next/link";
import { Waves } from "lucide-react";
import { MobileNav } from "@/components/shell/mobile-nav";
import { CustomerDesktopNav } from "@/components/shell/customer-nav";

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-dvh flex-col bg-app-bg">
      <header className="sticky top-0 z-40 border-b border-app-border bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 lg:px-8">
          <Link href="/customer" className="flex items-center gap-2.5">
            <Waves className="h-6 w-6 text-brand-800" aria-hidden />
            <span className="font-display text-xl tracking-tight text-brand-900">
              QueueFlow
            </span>
          </Link>
          <CustomerDesktopNav />
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-24 pt-6 md:pb-10 lg:px-8">
        {children}
      </main>
      <MobileNav />
    </div>
  );
}
