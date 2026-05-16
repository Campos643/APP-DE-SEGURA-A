"use client"

import { motion } from "framer-motion"
import {
  Shield, Zap, Trophy, Flame, ChevronRight, AlertTriangle,
  BookOpen, Play, Target, Star, Clock, Heart, TrendingUp,
  GraduationCap, Briefcase
} from "lucide-react"
import { useApp } from "@/lib/app-context"
import { useState } from "react"

const dailyMissions = [
  { id: "quiz1", title: "Quiz: Senhas Seguras", xp: 30, icon: Shield, done: false, tag: "Seguranca" },
  { id: "video1", title: "Golpes no WhatsApp", xp: 20, icon: Play, done: true, tag: "Video" },
  { id: "challenge1", title: "Desafio: Fake News", xp: 50, icon: Target, done: false, tag: "Desafio" },
]

const feedItems = [
  {
    id: 1, type: "tip",
    title: "5 sinais de que uma mensagem e golpe",
    description: "Aprenda a identificar mensagens suspeitas em poucos segundos.",
    tag: "Dica Rapida", icon: AlertTriangle, color: "from-orange-soft/20 to-destructive/10",
  },
  {
    id: 2, type: "quiz",
    title: "Voce sabe proteger suas senhas?",
    description: "Teste seus conhecimentos sobre seguranca de contas.",
    tag: "Quiz", icon: Zap, color: "from-cyan-glow/20 to-primary/10",
  },
  {
    id: 3, type: "story",
    title: "A historia da Ana: cyberbullying",
    description: "Uma historia interativa sobre como lidar com bullying online.",
    tag: "Historia", icon: Heart, color: "from-aqua/20 to-accent/10",
  },
  {
    id: 4, type: "video",
    title: "Como configurar privacidade no Instagram",
    description: "Tutorial rapido de 2 minutos sobre configuracoes de privacidade.",
    tag: "Tutorial", icon: Play, color: "from-primary/20 to-cyan-glow/10",
  },
]

export function HomeScreen() {
  const { userName, userLevel, userXP, streak, setScreen, completedMissions, completeMission, addBadge } = useApp()
  const [missions, setMissions] = useState(dailyMissions)
  const xpInLevel = userXP % 200
  const xpToNext = 200

  const handleCompleteMission = (id: string) => {
    if (completedMissions.includes(id)) return
    completeMission(id)
    setMissions(prev => prev.map(m => m.id === id ? { ...m, done: true } : m))
    if (completedMissions.length + 1 >= 3) {
      addBadge("Missoes Cumpridas")
    }
  }

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <div className="sticky top-0 z-40 glass border-b border-glass-border">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center glow-cyan-sm">
              <Shield className="w-5 h-5 text-primary-foreground" strokeWidth={1.5} />
            </div>
            <div>
              <h1 className="text-sm font-bold text-foreground">
                {"Ola, "}{userName}
              </h1>
              <p className="text-[11px] text-muted-foreground">
                {"Nivel "}{userLevel} {" \u2022 "}{userXP}{" XP"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-orange-soft/15 text-orange-soft">
              <Flame className="w-3.5 h-3.5" />
              <span className="text-xs font-bold">{streak}</span>
            </div>
            <button
              onClick={() => setScreen("profile")}
              className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center"
            >
              <Star className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-4 flex flex-col gap-5">
        {/* XP Progress */}
        <motion.div
          className="p-4 rounded-2xl bg-card border border-border"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-cyan-glow" />
              <span className="text-sm font-semibold text-foreground">{"Seu Progresso"}</span>
            </div>
            <span className="text-xs text-muted-foreground">{xpInLevel}/{xpToNext} XP</span>
          </div>
          <div className="h-2 rounded-full bg-secondary overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-primary to-cyan-glow"
              initial={{ width: 0 }}
              animate={{ width: `${(xpInLevel / xpToNext) * 100}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </div>
          <p className="text-[11px] text-muted-foreground mt-1.5">
            {xpToNext - xpInLevel}{" XP para o nivel "}{userLevel + 1}
          </p>
        </motion.div>

        {/* Quick Actions */}
        <div className="grid grid-cols-4 gap-2">
          {[
            { icon: AlertTriangle, label: "Preciso de Ajuda", color: "from-destructive/20 to-orange-soft/10", action: () => setScreen("support") },
            { icon: GraduationCap, label: "Escola", color: "from-primary/20 to-accent/10", action: () => setScreen("school") },
            { icon: Briefcase, label: "Cursos", color: "from-aqua/20 to-cyan-glow/10", action: () => setScreen("professional") },
            { icon: BookOpen, label: "Aprender", color: "from-cyan-glow/20 to-primary/10", action: () => setScreen("learn") },
          ].map((item, i) => (
            <motion.button
              key={i}
              onClick={item.action}
              className={`flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-gradient-to-br ${item.color} border border-border/50 hover:border-primary/30 transition-all`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <item.icon className="w-5 h-5 text-foreground" strokeWidth={1.5} />
              <span className="text-[10px] font-medium text-foreground leading-tight text-center">{item.label}</span>
            </motion.button>
          ))}
        </div>

        {/* Daily Missions */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-foreground flex items-center gap-2">
              <Target className="w-4 h-4 text-cyan-glow" />
              {"Missoes do Dia"}
            </h2>
            <span className="text-xs text-muted-foreground">
              {missions.filter(m => m.done || completedMissions.includes(m.id)).length}/{missions.length}
            </span>
          </div>
          <div className="flex flex-col gap-2">
            {missions.map((mission, i) => {
              const isDone = mission.done || completedMissions.includes(mission.id)
              return (
                <motion.button
                  key={mission.id}
                  onClick={() => !isDone && handleCompleteMission(mission.id)}
                  className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${
                    isDone
                      ? "bg-aqua/10 border-aqua/20"
                      : "bg-card border-border hover:border-primary/30"
                  }`}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                    isDone ? "bg-aqua/20" : "bg-secondary"
                  }`}>
                    <mission.icon className={`w-4 h-4 ${isDone ? "text-aqua" : "text-foreground"}`} strokeWidth={1.5} />
                  </div>
                  <div className="flex-1 text-left">
                    <p className={`text-sm font-medium ${isDone ? "text-aqua line-through" : "text-foreground"}`}>
                      {mission.title}
                    </p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-secondary text-muted-foreground">{mission.tag}</span>
                      <span className="text-[10px] text-cyan-glow font-semibold">+{mission.xp} XP</span>
                    </div>
                  </div>
                  {isDone ? (
                    <div className="w-6 h-6 rounded-full bg-aqua/20 flex items-center justify-center">
                      <Trophy className="w-3 h-3 text-aqua" />
                    </div>
                  ) : (
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  )}
                </motion.button>
              )
            })}
          </div>
        </div>

        {/* Feed */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-foreground flex items-center gap-2">
              <Zap className="w-4 h-4 text-orange-soft" />
              {"Para Voce"}
            </h2>
            <button className="text-xs text-primary font-medium flex items-center gap-0.5">
              {"Ver tudo"} <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <div className="flex flex-col gap-3">
            {feedItems.map((item, i) => (
              <motion.div
                key={item.id}
                className={`p-4 rounded-2xl bg-gradient-to-br ${item.color} border border-border/50 hover:border-primary/20 transition-all cursor-pointer`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-card/80 flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-foreground" strokeWidth={1.5} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-card/60 text-muted-foreground font-medium">{item.tag}</span>
                      <Clock className="w-3 h-3 text-muted-foreground" />
                      <span className="text-[10px] text-muted-foreground">2 min</span>
                    </div>
                    <h3 className="text-sm font-semibold text-foreground text-pretty">{item.title}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5 text-pretty">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
