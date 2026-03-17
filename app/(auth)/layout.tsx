export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-svh items-center justify-center bg-gradient-to-br from-background via-accent/20 to-background p-4">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,oklch(0.72_0.10_150/0.12),transparent)]" />
      <div className="relative z-10 w-full max-w-2xl">{children}</div>
    </div>
  )
}
