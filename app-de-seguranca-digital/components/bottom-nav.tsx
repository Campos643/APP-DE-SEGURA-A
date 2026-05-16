"use client"

import { Home, BookOpen, MessageCircle, Users, User } from "lucide-react"
import { useApp } from "@/lib/app-context"
import { motion } from "framer-motion"

const tabs = [
  { id: "home" as const, icon: Home, label: "Inicio" },
  { id: "learn" as const, icon: BookOpen, label: "Aprender" },
  { id: "assistant" as const, icon: MessageCircle, label: "Ajuda" },
  { id: "community" as const, icon: Users, label: "Comunidade" },
  { id: "profile" as const, icon: User, label: "Perfil" },
]

export function BottomNav() {
  const { screen, setScreen } = useApp()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 glass border-t border-glass-border">
      <div className="max-w-lg mx-auto flex items-center justify-around py-2 px-2">
        {tabs.map(tab => {
          const isActive = screen === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => setScreen(tab.id)}
              className="relative flex flex-col items-center gap-0.5 py-1.5 px-3 rounded-xl transition-colors"
            >
              {isActive && (
                <motion.div
                  layoutId="nav-active"
                  className="absolute inset-0 bg-primary/10 rounded-xl"
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
              <tab.icon
                className={`w-5 h-5 transition-colors relative z-10 ${
                  isActive ? "text-primary" : "text-muted-foreground"
                }`}
                strokeWidth={isActive ? 2 : 1.5}
              />
              <span
                className={`text-[10px] font-medium transition-colors relative z-10 ${
                  isActive ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {tab.label}
              </span>
            </button>
          )
        })}
      </div>
      {/* Safe area padding */}
      <div className="h-[env(safe-area-inset-bottom)]" />
    </nav>
  )
}
