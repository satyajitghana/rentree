"use client"

import * as React from "react"
import QRCode from "qrcode"

import { cn } from "@/lib/utils"
import { Skeleton } from "@/components/ui/skeleton"

export function QrCodeDisplay({
  value,
  size = 200,
  className,
}: {
  value: string
  size?: number
  className?: string
}) {
  const [dataUrl, setDataUrl] = React.useState<string | null>(null)

  React.useEffect(() => {
    let cancelled = false
    QRCode.toDataURL(value, {
      width: size,
      margin: 2,
      color: {
        dark: "#000000",
        light: "#ffffff",
      },
    }).then((url) => {
      if (!cancelled) setDataUrl(url)
    })
    return () => {
      cancelled = true
    }
  }, [value, size])

  if (!dataUrl) {
    return (
      <Skeleton
        className={cn("rounded-md", className)}
        style={{ width: size, height: size }}
      />
    )
  }

  return (
    <img
      src={dataUrl}
      alt="QR Code"
      width={size}
      height={size}
      className={cn("rounded-md", className)}
    />
  )
}
