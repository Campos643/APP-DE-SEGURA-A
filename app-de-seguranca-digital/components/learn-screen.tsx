"use client"

import { motion, AnimatePresence } from "framer-motion"
import {
  Shield, Eye, MessageCircle, Lock, Users, Globe, ChevronRight,
  Star, Trophy, Zap, CheckCircle, Play, ArrowLeft, BookOpen
} from "lucide-react"
import { useApp } from "@/lib/app-context"
import { useState } from "react"

const modules = [
  {
    id: "cyberbullying", title: "Cyberbullying", description: "Identifique e combata o bullying digital",
    icon: MessageCircle, color: "from-destructive/20 to-orange-soft/10", progress: 60, lessons: 6, completed: 3,
  },
  {
    id: "golpes", title: "Golpes Online", description: "Reconheca fraudes e proteja-se",
    icon: Eye, color: "from-orange-soft/20 to-destructive/10", progress: 30, lessons: 8, completed: 2,
  },
  {
    id: "privacidade", title: "Privacidade", description: "Controle suas informacoes na internet",
    icon: Lock, color: "from-cyan-glow/20 to-primary/10", progress: 80, lessons: 5, completed: 4,
  },
  {
    id: "manipulacao", title: "Manipulacao Digital", description: "Fake news, deepfakes e desinformacao",
    icon: Globe, color: "from-primary/20 to-cyan-glow/10", progress: 0, lessons: 7, completed: 0,
  },
  {
    id: "redes", title: "Redes Sociais", description: "Navegue com seguranca nas redes",
    icon: Users, color: "from-aqua/20 to-accent/10", progress: 45, lessons: 6, completed: 3,
  },
  {
    id: "cidadania", title: "Cidadania Digital", description: "Direitos e deveres no mundo online",
    icon: Shield, color: "from-accent/20 to-primary/10", progress: 10, lessons: 5, completed: 1,
  },
]

const quizQuestions = [
  {
    question: "Voce recebe uma mensagem de um desconhecido pedindo seus dados. O que faz?",
    options: [
      { text: "Ignoro e bloqueio", correct: true },
      { text: "Envio meus dados", correct: false },
      { text: "Compartilho com amigos", correct: false },
      { text: "Respondo com educacao", correct: false },
    ],
  },
  {
    question: "Qual a melhor pratica para criar uma senha segura?",
    options: [
      { text: "Usar data de nascimento", correct: false },
      { text: "Combinar letras, numeros e simbolos", correct: true },
      { text: "Usar o nome do pet", correct: false },
      { text: "Repetir a mesma senha em tudo", correct: false },
    ],
  },
  {
    question: "Alguem compartilha uma noticia chocante sem fonte. O que fazer?",
    options: [
      { text: "Compartilhar rapidamente", correct: false },
      { text: "Verificar a fonte antes", correct: true },
      { text: "Ignorar completamente", correct: false },
      { text: "Acreditar, se muitos compartilham", correct: false },
    ],
  },
]

export function LearnScreen() {
  const { addXP, addBadge } = useApp()
  const [selectedModule, setSelectedModule] = useState<string | null>(null)
  const [quizActive, setQuizActive] = useState(false)
  const [quizStep, setQuizStep] = useState(0)
  const [quizScore, setQuizScore] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [answered, setAnswered] = useState(false)

  const handleAnswer = (index: number, correct: boolean) => {
    if (answered) return
    setSelectedAnswer(index)
    setAnswered(true)
    if (correct) setQuizScore(s => s + 1)

    setTimeout(() => {
      if (quizStep < quizQuestions.length - 1) {
        setQuizStep(s => s + 1)
        setSelectedAnswer(null)
        setAnswered(false)
      } else {
        addXP(quizScore * 20 + 30)
        if (quizScore >= 2) addBadge("Mestre dos Quizzes")
      }
    }, 1200)
  }

  const resetQuiz = () => {
    setQuizActive(false)
    setQuizStep(0)
    setQuizScore(0)
    setSelectedAnswer(null)
    setAnswered(false)
  }

  // Quiz complete view
  if (quizActive && quizStep === quizQuestions.length - 1 && answered) {
    return (
      <div className="min-h-screen pb-24">
        <div className="sticky top-0 z-40 glass border-b border-glass-border">
          <div className="max-w-lg mx-auto px-4 py-3 flex items-center gap-3">
            <button onClick={resetQuiz} className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
              <ArrowLeft className="w-4 h-4 text-foreground" />
            </button>
            <h1 className="text-base font-bold text-foreground">Resultado do Quiz</h1>
          </div>
        </div>
        <div className="max-w-lg mx-auto px-4 py-8 flex flex-col items-center gap-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-24 h-24 rounded-full bg-gradient-to-br from-aqua to-cyan-glow flex items-center justify-center glow-cyan"
          >
            <Trophy className="w-12 h-12 text-primary-foreground" />
          </motion.div>
          <div className="text-center">
            <h2 className="text-2xl font-bold text-foreground">{quizScore >= 2 ? "Excelente!" : "Continue Praticando!"}</h2>
            <p className="text-muted-foreground mt-1">Voce acertou {quizScore} de {quizQuestions.length}</p>
          </div>
          <div className="flex gap-3">
            <motion.button
              onClick={resetQuiz}
              className="px-6 py-3 rounded-xl bg-secondary text-foreground font-semibold"
              whileTap={{ scale: 0.95 }}
            >
              Voltar
            </motion.button>
            <motion.button
              onClick={() => { resetQuiz(); setQuizActive(true) }}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold glow-cyan-sm"
              whileTap={{ scale: 0.95 }}
            >
              Tentar Novamente
            </motion.button>
          </div>
        </div>
      </div>
    )
  }

  // Quiz active view
  if (quizActive) {
    const q = quizQuestions[quizStep]
    return (
      <div className="min-h-screen pb-24">
        <div className="sticky top-0 z-40 glass border-b border-glass-border">
          <div className="max-w-lg mx-auto px-4 py-3 flex items-center gap-3">
            <button onClick={resetQuiz} className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
              <ArrowLeft className="w-4 h-4 text-foreground" />
            </button>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-semibold text-foreground">Pergunta {quizStep + 1}/{quizQuestions.length}</span>
                <span className="text-xs text-cyan-glow font-semibold">{quizScore} acertos</span>
              </div>
              <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-primary to-cyan-glow"
                  animate={{ width: `${((quizStep + 1) / quizQuestions.length) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-lg mx-auto px-4 py-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={quizStep}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              className="flex flex-col gap-4"
            >
              <div className="p-5 rounded-2xl bg-card border border-border">
                <p className="text-base font-semibold text-foreground leading-relaxed">{q.question}</p>
              </div>
              <div className="flex flex-col gap-2.5">
                {q.options.map((opt, i) => (
                  <motion.button
                    key={i}
                    onClick={() => handleAnswer(i, opt.correct)}
                    className={`p-4 rounded-xl border text-left transition-all ${
                      answered
                        ? opt.correct
                          ? "bg-aqua/15 border-aqua/30 text-foreground"
                          : selectedAnswer === i
                            ? "bg-destructive/15 border-destructive/30 text-foreground"
                            : "bg-card border-border text-muted-foreground"
                        : "bg-card border-border text-foreground hover:border-primary/30"
                    }`}
                    whileTap={!answered ? { scale: 0.98 } : {}}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold ${
                        answered && opt.correct ? "bg-aqua/20 text-aqua" :
                        answered && selectedAnswer === i ? "bg-destructive/20 text-destructive" :
                        "bg-secondary text-muted-foreground"
                      }`}>
                        {answered && opt.correct ? <CheckCircle className="w-4 h-4" /> : String.fromCharCode(65 + i)}
                      </div>
                      <span className="text-sm font-medium">{opt.text}</span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    )
  }

  // Module detail view
  if (selectedModule) {
    const mod = modules.find(m => m.id === selectedModule)!
    return (
      <div className="min-h-screen pb-24">
        <div className="sticky top-0 z-40 glass border-b border-glass-border">
          <div className="max-w-lg mx-auto px-4 py-3 flex items-center gap-3">
            <button onClick={() => setSelectedModule(null)} className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
              <ArrowLeft className="w-4 h-4 text-foreground" />
            </button>
            <h1 className="text-base font-bold text-foreground">{mod.title}</h1>
          </div>
        </div>
        <div className="max-w-lg mx-auto px-4 py-6 flex flex-col gap-4">
          <div className={`p-6 rounded-2xl bg-gradient-to-br ${mod.color} border border-border/50`}>
            <mod.icon className="w-10 h-10 text-foreground mb-3" strokeWidth={1.5} />
            <h2 className="text-xl font-bold text-foreground">{mod.title}</h2>
            <p className="text-sm text-muted-foreground mt-1">{mod.description}</p>
            <div className="mt-4 h-2 rounded-full bg-secondary/50 overflow-hidden">
              <div className="h-full rounded-full bg-gradient-to-r from-primary to-cyan-glow" style={{ width: `${mod.progress}%` }} />
            </div>
            <p className="text-xs text-muted-foreground mt-1">{mod.completed}/{mod.lessons} licoes completadas</p>
          </div>

          {Array.from({ length: mod.lessons }).map((_, i) => (
            <motion.div
              key={i}
              className={`flex items-center gap-3 p-3 rounded-xl border ${
                i < mod.completed ? "bg-aqua/10 border-aqua/20" : "bg-card border-border"
              }`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                i < mod.completed ? "bg-aqua/20" : "bg-secondary"
              }`}>
                {i < mod.completed ? (
                  <CheckCircle className="w-4 h-4 text-aqua" />
                ) : (
                  <span className="text-sm font-bold text-muted-foreground">{i + 1}</span>
                )}
              </div>
              <div className="flex-1">
                <p className={`text-sm font-medium ${i < mod.completed ? "text-aqua" : "text-foreground"}`}>
                  {"Licao "}{i + 1}{": "}{["Introducao", "Conceitos", "Pratica", "Simulacao", "Desafio", "Revisao", "Avancado", "Certificado"][i % 8]}
                </p>
                <p className="text-[10px] text-muted-foreground">
                  {i < mod.completed ? "Concluida" : i === mod.completed ? "Proxima" : "Bloqueada"}
                </p>
              </div>
              {i === mod.completed && (
                <div className="px-3 py-1 rounded-full bg-gradient-to-r from-primary to-accent">
                  <Play className="w-3 h-3 text-primary-foreground" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <div className="sticky top-0 z-40 glass border-b border-glass-border">
        <div className="max-w-lg mx-auto px-4 py-3">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary" />
            <h1 className="text-base font-bold text-foreground">Aprender</h1>
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-4 flex flex-col gap-5">
        {/* Start Quiz Banner */}
        <motion.button
          onClick={() => setQuizActive(true)}
          className="p-4 rounded-2xl bg-gradient-to-r from-primary to-accent text-primary-foreground glow-cyan-sm"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-primary-foreground/20 flex items-center justify-center">
              <Zap className="w-6 h-6" />
            </div>
            <div className="text-left flex-1">
              <h3 className="font-bold">Quiz Rapido</h3>
              <p className="text-xs opacity-80">Teste seus conhecimentos agora!</p>
            </div>
            <ChevronRight className="w-5 h-5" />
          </div>
        </motion.button>

        {/* Modules */}
        <div>
          <h2 className="text-base font-bold text-foreground mb-3 flex items-center gap-2">
            <Star className="w-4 h-4 text-orange-soft" />
            {"Modulos Educativos"}
          </h2>
          <div className="flex flex-col gap-3">
            {modules.map((mod, i) => (
              <motion.button
                key={mod.id}
                onClick={() => setSelectedModule(mod.id)}
                className={`p-4 rounded-2xl bg-gradient-to-br ${mod.color} border border-border/50 hover:border-primary/20 transition-all text-left`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-card/60 flex items-center justify-center shrink-0">
                    <mod.icon className="w-5 h-5 text-foreground" strokeWidth={1.5} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-bold text-foreground">{mod.title}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">{mod.description}</p>
                    <div className="mt-2 h-1.5 rounded-full bg-secondary/50 overflow-hidden">
                      <div className="h-full rounded-full bg-gradient-to-r from-primary to-cyan-glow" style={{ width: `${mod.progress}%` }} />
                    </div>
                    <p className="text-[10px] text-muted-foreground mt-1">{mod.completed}/{mod.lessons} licoes</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
