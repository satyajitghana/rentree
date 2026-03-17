"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { motion } from "motion/react"
import {
  PiShoppingBagFill,
  PiGrainsFill,
  PiLeafFill,
  PiShieldCheckFill,
  PiTruckFill,
} from "react-icons/pi"

import { useCurrentUser, type User } from "@/hooks/use-current-user"
import { Logo } from "@/components/shared/logo"

const consumerUser: User = {
  id: "consumer-1",
  name: "Priya Sharma",
  email: "priya.sharma@gmail.com",
  role: "consumer",
  avatar:
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=128&h=128&fit=crop&crop=face",
}

const farmerUser: User = {
  id: "farmer-1",
  name: "Rohan Patil",
  email: "rohan@greenvalley.in",
  role: "farmer",
  avatar:
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=128&h=128&fit=crop&crop=face",
}

export default function LoginPage() {
  const router = useRouter()
  const { setUser } = useCurrentUser()

  function loginAs(user: User) {
    setUser(user)
    // Set a cookie so server components can read the user ID
    document.cookie = `rentree-user-id=${user.id};path=/;max-age=${60 * 60 * 24 * 365}`
    router.push(user.role === "farmer" ? "/app/farmer" : "/app")
  }

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="flex flex-col items-center gap-3 text-center">
        <Logo variant="stacked" size="lg" />
        <p className="text-lg text-muted-foreground">
          From soil to your doorstep
        </p>
      </div>

      <div className="grid w-full gap-4 sm:grid-cols-2">
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          onClick={() => loginAs(consumerUser)}
          className="group flex cursor-pointer flex-col items-center gap-4 rounded-xl border border-primary/20 bg-card p-8 text-center ring-1 ring-foreground/5 transition-shadow hover:shadow-lg hover:shadow-primary/10"
        >
          <div className="flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
            <PiShoppingBagFill className="size-8" />
          </div>
          <div className="flex flex-col gap-1">
            <h2 className="text-xl font-semibold text-foreground">
              I&apos;m a Consumer
            </h2>
            <p className="text-sm text-muted-foreground">
              Browse farms, rent plots, and get fresh produce delivered
            </p>
          </div>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          onClick={() => loginAs(farmerUser)}
          className="group flex cursor-pointer flex-col items-center gap-4 rounded-xl border border-amber-500/20 bg-card p-8 text-center ring-1 ring-foreground/5 transition-shadow hover:shadow-lg hover:shadow-amber-500/10"
        >
          <div className="flex size-16 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600 transition-colors group-hover:bg-amber-500/20 dark:text-amber-400">
            <PiGrainsFill className="size-8" />
          </div>
          <div className="flex flex-col gap-1">
            <h2 className="text-xl font-semibold text-foreground">
              I&apos;m a Farmer
            </h2>
            <p className="text-sm text-muted-foreground">
              Manage your farms, crops, and connect with consumers
            </p>
          </div>
        </motion.button>
      </div>

      <p className="text-sm text-muted-foreground">
        Choose how you&apos;d like to explore Rentree
      </p>

      <div className="flex items-center justify-center gap-6 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <PiLeafFill className="size-3 text-emerald-500" />
          100% Organic
        </span>
        <span className="flex items-center gap-1">
          <PiShieldCheckFill className="size-3 text-primary" />
          QR Verified
        </span>
        <span className="flex items-center gap-1">
          <PiTruckFill className="size-3 text-amber-500" />
          Farm to Door
        </span>
      </div>
    </div>
  )
}
