"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Shield } from "lucide-react"
import { useApp } from "@/lib/app-context"

export function SplashScreen() {
  const { setScreen } = useApp()
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 400)
    const t2 = setTimeout(() => setPhase(2), 1200)
    const t3 = setTimeout(() => setScreen("onboarding"), 2800)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [setScreen])

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-navy-deep overflow-hidden">
      {/* Background grid lines */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(oklch(0.75 0.15 195 / 0.2) 1px, transparent 1px),
            linear-gradient(90deg, oklch(0.75 0.15 195 / 0.2) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }} />
      </div>

      {/* Glow orbs */}
      <motion.div
        className="absolute w-64 h-64 rounded-full"
        style={{ background: 'radial-gradient(circle, oklch(0.75 0.15 195 / 0.15), transparent 70%)' }}
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
      <motion.div
        className="absolute w-48 h-48 rounded-full -top-10 -right-10"
        style={{ background: 'radial-gradient(circle, oklch(0.72 0.17 165 / 0.2), transparent 70%)' }}
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
      />

      <AnimatePresence mode="wait">
        {phase >= 0 && (
          <motion.div
            className="flex flex-col items-center gap-6 z-10"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {/* Shield icon with glow */}
            <motion.div
              className="relative"
              animate={phase >= 1 ? { y: [0, -8, 0] } : {}}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="absolute inset-0 blur-xl bg-cyan-glow/30 rounded-full scale-150" />
              <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center glow-cyan">
                <Shield className="w-10 h-10 text-primary-foreground" strokeWidth={1.5} />
              </div>
            </motion.div>

            {/* Title */}
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: phase >= 1 ? 1 : 0, y: phase >= 1 ? 0 : 20 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h1 className="text-4xl font-bold tracking-tight text-foreground">
                Safe<span className="text-cyan-glow text-glow-cyan">Way</span>
              </h1>
              <motion.p
                className="text-muted-foreground text-sm mt-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: phase >= 2 ? 1 : 0 }}
                transition={{ duration: 0.5 }}
              >
                Sua internet mais segura
              </motion.p>
            </motion.div>

            {/* Loading indicator */}
            <motion.div
              className="flex gap-1.5 mt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: phase >= 2 ? 1 : 0 }}
            >
              {[0, 1, 2].map(i => (
                <motion.div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-cyan-glow"
                  animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                />
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
