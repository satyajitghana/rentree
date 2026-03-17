import { fontSans, fontMono, fontDisplay } from "@/lib/fonts"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/sonner"
import { cn } from "@/lib/utils"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "rentree — From soil to your doorstep",
  description:
    "Rent a plot. Rent a tree. Watch it grow. Get organic produce delivered fresh from the farm, at fair prices.",
  openGraph: {
    title: "rentree — From soil to your doorstep",
    description:
      "Rent a farm plot or a tree. Watch your crops grow with real-time updates. Get organic produce delivered fresh — at prices fair for everyone.",
    siteName: "rentree",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&h=630&q=80&fit=crop",
        width: 1200,
        height: 630,
        alt: "rentree — Farm-fresh organic produce, from soil to your doorstep",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "rentree — From soil to your doorstep",
    description:
      "Rent a farm plot or a tree. Watch your crops grow. Get organic produce delivered fresh.",
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&h=630&q=80&fit=crop",
    ],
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
