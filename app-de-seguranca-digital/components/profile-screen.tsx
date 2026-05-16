"use client"

import { motion } from "framer-motion"
import {
  User, Shield, Trophy, Star, Flame, Medal, Target, Zap,
  ChevronRight, Settings, BookOpen, Award, TrendingUp, Crown
} from "lucide-react"
import { useApp } from "@/lib/app-context"

const allBadges = [
  { name: "Primeiro Acesso", icon: Star, description: "Fez login pela primeira vez", earned: true },
  { name: "Curioso Digital", icon: Zap, description: "Explorou todas as areas do app", earned: true },
  { name: "Missoes Cumpridas", icon: Target, description: "Completou 3 missoes diarias", earned: false },
  { name: "Mestre dos Quizzes", icon: Trophy, description: "Acertou tudo no quiz", earned: false },
  { name: "Protetor de Senhas", icon: Shield, description: "Completou modulo de senhas", earned: false },
  { name: "Anti-Fake News", icon: BookOpen, description: "Modulo de desinformacao", earned: false },
  { name: "Guardiao Digital", icon: Crown, description: "Atingiu nivel 10", earned: false },
  { name: "Educador Certificado", icon: Award, description: "Concluiu um minicurso", earned: false },
]

const missionHistory = [
  { title: "Quiz: Senhas Seguras", xp: 30, date: "Hoje" },
  { title: "Video: Golpes no WhatsApp", xp: 20, date: "Hoje" },
  { title: "Desafio: Privacidade", xp: 50, date: "Ontem" },
  { title: "Licao: Cyberbullying", xp: 40, date: "Ontem" },
  { title: "Quiz: Fake News", xp: 30, date: "2 dias atras" },
]

export function ProfileScreen() {
  const { userName, userLevel, userXP, streak, badges } = useApp()
  const xpInLevel = userXP % 200
  const xpToNext = 200

  const earnedBadges = allBadges.map(b => ({
    ...b,
    earned: badges.includes(b.name) || b.earned
  }))

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <div className="sticky top-0 z-40 glass border-b border-glass-border">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-base font-bold text-foreground">Meu Perfil</h1>
          <button className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
            <Settings className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-4 flex flex-col gap-5">
        {/* Profile card */}
        <motion.div
          className="p-5 rounded-2xl bg-gradient-to-br from-primary/15 to-accent/10 border border-primary/20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-4">
            {/* Avatar */}
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center glow-cyan">
                <User className="w-8 h-8 text-primary-foreground" strokeWidth={1.5} />
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-orange-soft flex items-center justify-center text-[10px] font-bold text-primary-foreground">
                {userLevel}
              </div>
            </div>

            <div className="flex-1">
              <h2 className="text-lg font-bold text-foreground">{userName}</h2>
              <p className="text-xs text-muted-foreground">{"Nivel "}{userLevel}{" \u2022 Explorador Digital"}</p>

              {/* XP Bar */}
              <div className="mt-2">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] text-cyan-glow font-semibold">{userXP} XP</span>
                  <span className="text-[10px] text-muted-foreground">{xpInLevel}/{xpToNext}</span>
                </div>
                <div className="h-2 rounded-full bg-secondary/50 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-cyan-glow"
                    initial={{ width: 0 }}
                    animate={{ width: `${(xpInLevel / xpToNext) * 100}%` }}
                    transition={{ duration: 1 }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-primary/20">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1">
                <Flame className="w-3.5 h-3.5 text-orange-soft" />
                <span className="text-base font-bold text-foreground">{streak}</span>
              </div>
              <p className="text-[10px] text-muted-foreground">Sequencia</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1">
                <Medal className="w-3.5 h-3.5 text-cyan-glow" />
                <span className="text-base font-bold text-foreground">{earnedBadges.filter(b => b.earned).length}</span>
              </div>
              <p className="text-[10px] text-muted-foreground">Badges</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1">
                <Target className="w-3.5 h-3.5 text-aqua" />
                <span className="text-base font-bold text-foreground">{missionHistory.length}</span>
              </div>
              <p className="text-[10px] text-muted-foreground">Missoes</p>
            </div>
          </div>
        </motion.div>

        {/* Badges */}
        <div>
          <h2 className="text-base font-bold text-foreground mb-3 flex items-center gap-2">
            <Trophy className="w-4 h-4 text-orange-soft" />
            Conquistas
          </h2>
          <div className="grid grid-cols-4 gap-2">
            {earnedBadges.map((badge, i) => (
              <motion.div
                key={badge.name}
                className={`flex flex-col items-center gap-1.5 p-3 rounded-2xl border transition-all ${
                  badge.earned
                    ? "bg-card border-primary/20"
                    : "bg-secondary/50 border-border opacity-40"
                }`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: badge.earned ? 1 : 0.4, scale: 1 }}
                transition={{ delay: i * 0.04 }}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  badge.earned ? "bg-gradient-to-br from-primary to-accent glow-cyan-sm" : "bg-secondary"
                }`}>
                  <badge.icon className={`w-5 h-5 ${badge.earned ? "text-primary-foreground" : "text-muted-foreground"}`} strokeWidth={1.5} />
                </div>
                <span className="text-[9px] font-medium text-center text-foreground leading-tight">{badge.name}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mission History */}
        <div>
          <h2 className="text-base font-bold text-foreground mb-3 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-cyan-glow" />
            Historico de Missoes
          </h2>
          <div className="flex flex-col gap-2">
            {missionHistory.map((mission, i) => (
              <motion.div
                key={i}
                className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Zap className="w-4 h-4 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{mission.title}</p>
                  <p className="text-[10px] text-muted-foreground">{mission.date}</p>
                </div>
                <span className="text-xs font-bold text-cyan-glow">+{mission.xp} XP</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
