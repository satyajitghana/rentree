import { cn } from "@/lib/utils"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Trace by rentree",
  description: "Verify the provenance of your produce — from seed to doorstep.",
}

export default function TraceLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50/60 to-background dark:from-green-950/20">
      {/* Minimal header */}
      <header className="border-b bg-background/80 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-3xl items-center px-4">
          <a href="/" className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10">
              <svg
                viewBox="0 0 24 24"
                className="size-5 text-primary"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 22V8" />
                <path d="M5 12H2a10 10 0 0 0 20 0h-3" />
                <path d="M8 5.2C9.2 3.8 10.5 3 12 3s2.8.8 4 2.2" />
                <path d="M6 8c1.7-2 3.5-3 6-3s4.3 1 6 3" />
              </svg>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-display text-base font-semibold">
                Trace
              </span>
              <span className="text-xs text-muted-foreground">by rentree</span>
            </div>
          </a>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-3xl px-4 py-8">{children}</main>

      {/* Minimal footer */}
      <footer className="border-t py-6 text-center text-xs text-muted-foreground">
        <p>
          Powered by{" "}
          <a
            href="/"
            className="font-medium text-foreground underline-offset-4 hover:underline"
          >
            rentree
          </a>{" "}
          &mdash; From soil to your doorstep
        </p>
      </footer>
    </div>
  )
}
