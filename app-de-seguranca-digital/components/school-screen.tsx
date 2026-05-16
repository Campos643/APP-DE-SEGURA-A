"use client"

import { motion } from "framer-motion"
import {
  GraduationCap, Users, Zap, BarChart3, BookOpen, Play,
  ArrowLeft, ChevronRight, WifiOff, Target, Trophy
} from "lucide-react"
import { useApp } from "@/lib/app-context"

const activities = [
  {
    id: 1, title: "Quiz: Seguranca nas Redes", type: "quiz",
    description: "Atividade para turma sobre comportamento seguro nas redes sociais.",
    participants: 32, duration: "15 min",
  },
  {
    id: 2, title: "Missao: Cacar Fake News", type: "missao",
    description: "Desafio coletivo para identificar noticias falsas em grupo.",
    participants: 28, duration: "20 min",
  },
  {
    id: 3, title: "Debate: Privacidade Digital", type: "debate",
    description: "Atividade de discussao sobre os limites da privacidade online.",
    participants: 25, duration: "30 min",
  },
  {
    id: 4, title: "Simulacao: Golpe por Mensagem", type: "simulacao",
    description: "Simule uma situacao real e aprenda a reagir corretamente.",
    participants: 30, duration: "10 min",
  },
]

const stats = [
  { label: "Alunos Ativos", value: "142", icon: Users },
  { label: "Atividades", value: "24", icon: Target },
  { label: "Quizzes", value: "18", icon: Zap },
  { label: "Media XP", value: "480", icon: Trophy },
]

export function SchoolScreen() {
  const { setScreen } = useApp()

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <div className="sticky top-0 z-40 glass border-b border-glass-border">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center gap-3">
          <button onClick={() => setScreen("home")} className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
            <ArrowLeft className="w-4 h-4 text-foreground" />
          </button>
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-primary" />
            <h1 className="text-base font-bold text-foreground">Area Escolar</h1>
          </div>
          <div className="ml-auto flex items-center gap-1 px-2 py-1 rounded-full bg-aqua/15">
            <WifiOff className="w-3 h-3 text-aqua" />
            <span className="text-[10px] text-aqua font-medium">Offline</span>
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-4 flex flex-col gap-5">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-2">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              className="flex flex-col items-center gap-1 p-3 rounded-2xl bg-card border border-border"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <stat.icon className="w-4 h-4 text-cyan-glow" />
              <span className="text-lg font-bold text-foreground">{stat.value}</span>
              <span className="text-[9px] text-muted-foreground text-center leading-tight">{stat.label}</span>
            </motion.div>
          ))}
        </div>

        {/* Quick start */}
        <motion.button
          className="p-4 rounded-2xl bg-gradient-to-r from-primary to-accent text-primary-foreground glow-cyan-sm"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-primary-foreground/20 flex items-center justify-center">
              <Play className="w-6 h-6" />
            </div>
            <div className="text-left flex-1">
              <h3 className="font-bold">Iniciar Atividade Rapida</h3>
              <p className="text-xs opacity-80">Comece um quiz coletivo com a turma</p>
            </div>
            <ChevronRight className="w-5 h-5" />
          </div>
        </motion.button>

        {/* Activities */}
        <div>
          <h2 className="text-base font-bold text-foreground mb-3 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-orange-soft" />
            Atividades Disponiveis
          </h2>
          <div className="flex flex-col gap-3">
            {activities.map((activity, i) => (
              <motion.div
                key={activity.id}
                className="p-4 rounded-2xl bg-card border border-border hover:border-primary/20 transition-all cursor-pointer"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    {activity.type === "quiz" ? <Zap className="w-5 h-5 text-primary" /> :
                     activity.type === "missao" ? <Target className="w-5 h-5 text-primary" /> :
                     activity.type === "debate" ? <Users className="w-5 h-5 text-primary" /> :
                     <Play className="w-5 h-5 text-primary" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-secondary text-muted-foreground capitalize">{activity.type}</span>
                      <span className="text-[10px] text-muted-foreground">{activity.duration}</span>
                    </div>
                    <h3 className="text-sm font-bold text-foreground">{activity.title}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">{activity.description}</p>
                    <div className="flex items-center gap-1 mt-2">
                      <Users className="w-3 h-3 text-muted-foreground" />
                      <span className="text-[10px] text-muted-foreground">{activity.participants} participantes</span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0 mt-2" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Reports */}
        <motion.div
          className="p-4 rounded-2xl bg-card border border-border"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-2 mb-3">
            <BarChart3 className="w-4 h-4 text-cyan-glow" />
            <h3 className="text-sm font-bold text-foreground">Relatorio Simples</h3>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center p-2 rounded-xl bg-aqua/10">
              <p className="text-lg font-bold text-aqua">87%</p>
              <p className="text-[9px] text-muted-foreground">Engajamento</p>
            </div>
            <div className="text-center p-2 rounded-xl bg-cyan-glow/10">
              <p className="text-lg font-bold text-cyan-glow">92%</p>
              <p className="text-[9px] text-muted-foreground">Aprovacao</p>
            </div>
            <div className="text-center p-2 rounded-xl bg-orange-soft/10">
              <p className="text-lg font-bold text-orange-soft">4.8</p>
              <p className="text-[9px] text-muted-foreground">Satisfacao</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
