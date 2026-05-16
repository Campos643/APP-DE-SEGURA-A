"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Shield, Eye, MessageCircle, Zap, ArrowRight, ChevronRight } from "lucide-react"
import { useApp } from "@/lib/app-context"

const slides = [
  {
    icon: Shield,
    title: "Aprenda Seguranca Digital",
    description: "Descubra como se proteger online com missoes interativas e conteudos feitos para voce.",
    color: "from-primary to-accent",
    glow: "glow-cyan",
  },
  {
    icon: Eye,
    title: "Identifique Riscos Online",
    description: "Saiba reconhecer golpes, cyberbullying e manipulacao digital antes que acontecam.",
    color: "from-accent to-aqua",
    glow: "glow-aqua",
  },
  {
    icon: MessageCircle,
    title: "Busque Ajuda Segura",
    description: "Tenha sempre ao seu lado pessoas confiaveis e uma assistente digital pronta para ajudar.",
    color: "from-aqua to-primary",
    glow: "glow-cyan",
  },
  {
    icon: Zap,
    title: "Explore Missoes Educativas",
    description: "Complete desafios, ganhe badges e suba de nivel enquanto aprende cidadania digital.",
    color: "from-orange-soft to-destructive",
    glow: "glow-orange",
  },
]

export function OnboardingScreen() {
  const { setScreen } = useApp()
  const [current, setCurrent] = useState(0)

  const next = () => {
    if (current < slides.length - 1) {
      setCurrent(current + 1)
    } else {
      setScreen("home")
    }
  }

  const slide = slides[current]

  return (
    <div className="fixed inset-0 bg-background flex flex-col overflow-hidden">
      {/* Skip */}
      <div className="flex justify-end p-4">
        <button
          onClick={() => setScreen("home")}
          className="text-sm text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5 rounded-full hover:bg-secondary"
        >
          Pular
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -60 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col items-center text-center gap-8 max-w-sm"
          >
            {/* Icon */}
            <motion.div
              className="relative"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className={`absolute inset-0 blur-2xl bg-gradient-to-br ${slide.color} opacity-30 rounded-full scale-150`} />
              <div className={`relative w-24 h-24 rounded-3xl bg-gradient-to-br ${slide.color} flex items-center justify-center ${slide.glow}`}>
                <slide.icon className="w-12 h-12 text-primary-foreground" strokeWidth={1.5} />
              </div>
            </motion.div>

            {/* Text */}
            <div className="flex flex-col gap-3">
              <h2 className="text-2xl font-bold text-foreground text-balance">{slide.title}</h2>
              <p className="text-muted-foreground leading-relaxed text-balance">{slide.description}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom controls */}
      <div className="px-8 pb-10 flex flex-col items-center gap-6">
        {/* Dots */}
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <motion.div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === current ? "bg-cyan-glow w-8" : "bg-muted w-1.5"
              }`}
              layout
            />
          ))}
        </div>

        {/* Button */}
        <motion.button
          onClick={next}
          className="w-full max-w-xs py-3.5 px-6 rounded-2xl bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold flex items-center justify-center gap-2 glow-cyan-sm"
          whileTap={{ scale: 0.97 }}
        >
          {current === slides.length - 1 ? (
            <>
              {"Comecar"} <ArrowRight className="w-4 h-4" />
            </>
          ) : (
            <>
              {"Proximo"} <ChevronRight className="w-4 h-4" />
            </>
          )}
        </motion.button>
      </div>
    </div>
  )
}
