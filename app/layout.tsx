import { fontSans, fontMono, fontDisplay } from "@/lib/fonts"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/sonner"
import { cn } from "@/lib/utils"
import type { Metadata } from "next"

export const metadata: Metadata = {
  metadataBase: new URL("https://rentree-now.vercel.app"),
  title: "rentree — From soil to your doorstep",
  description:
    "Rent a plot. Rent a tree. Watch it grow. Get organic produce delivered fresh from the farm, at fair prices.",
  openGraph: {
    title: "rentree — From soil to your doorstep",
    description:
      "Rent a farm plot or a tree. Watch your crops grow with real-time updates. Get organic produce delivered fresh — at prices fair for everyone.",
    siteName: "rentree",
    type: "website",
    url: "https://rentree-now.vercel.app",
  },
  twitter: {
    card: "summary_large_image",
    title: "rentree — From soil to your doorstep",
    description:
      "Rent a farm plot or a tree. Watch your crops grow. Get organic produce delivered fresh.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontSans.variable,
        fontMono.variable,
        fontDisplay.variable,
        "font-sans"
      )}
    >
      <body>
        <ThemeProvider>
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
