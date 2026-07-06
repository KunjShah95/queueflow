export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-dvh flex-col bg-paper">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage: "radial-gradient(#d4cfc7 1.5px, transparent 1.5px)",
          backgroundSize: "20px 20px",
        }}
        aria-hidden
      />
      <main className="relative z-10 mx-auto flex w-full max-w-lg flex-1 flex-col px-4 py-6">
        {children}
      </main>
    </div>
  );
}
