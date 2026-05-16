"use client"

import { motion } from "framer-motion"
import {
  Briefcase, Award, BookOpen, Clock, ChevronRight, ArrowLeft,
  Star, Users, Play, CheckCircle, Lock
} from "lucide-react"
import { useApp } from "@/lib/app-context"

const courses = [
  {
    id: 1, title: "Fundamentos de Seguranca Digital",
    description: "Aprenda os conceitos basicos de protecao online.",
    lessons: 12, duration: "4h", enrolled: 1240, level: "Iniciante",
    progress: 75, certified: false,
  },
  {
    id: 2, title: "Privacidade e Protecao de Dados",
    description: "Entenda seus direitos e como proteger seus dados pessoais.",
    lessons: 10, duration: "3h", enrolled: 890, level: "Intermediario",
    progress: 30, certified: false,
  },
  {
    id: 3, title: "Combate ao Cyberbullying",
    description: "Estrategias praticas para prevenir e combater bullying digital.",
    lessons: 8, duration: "2h30", enrolled: 2100, level: "Todos",
    progress: 100, certified: true,
  },
  {
    id: 4, title: "Educador Digital Certificado",
    description: "Formacao completa para educadores em seguranca digital.",
    lessons: 20, duration: "8h", enrolled: 560, level: "Avancado",
    progress: 0, certified: false,
  },
]

const certificates = [
  { title: "Combate ao Cyberbullying", date: "Jan 2025", badge: "gold" },
]

export function ProfessionalScreen() {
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
            <Briefcase className="w-5 h-5 text-primary" />
            <h1 className="text-base font-bold text-foreground">Cursos e Certificacoes</h1>
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-4 flex flex-col gap-5">
        {/* Certificates */}
        {certificates.length > 0 && (
          <div>
            <h2 className="text-base font-bold text-foreground mb-3 flex items-center gap-2">
              <Award className="w-4 h-4 text-orange-soft" />
              Suas Certificacoes
            </h2>
            {certificates.map((cert, i) => (
              <motion.div
                key={i}
                className="p-4 rounded-2xl bg-gradient-to-r from-orange-soft/15 to-destructive/10 border border-orange-soft/20"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-orange-soft/20 flex items-center justify-center">
                    <Award className="w-6 h-6 text-orange-soft" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-foreground">{cert.title}</p>
                    <p className="text-xs text-muted-foreground">Concluido em {cert.date}</p>
                  </div>
                  <CheckCircle className="w-5 h-5 text-aqua" />
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Courses */}
        <div>
          <h2 className="text-base font-bold text-foreground mb-3 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-cyan-glow" />
            Minicursos Disponiveis
          </h2>
          <div className="flex flex-col gap-3">
            {courses.map((course, i) => (
              <motion.div
                key={course.id}
                className="p-4 rounded-2xl bg-card border border-border hover:border-primary/20 transition-all cursor-pointer"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    course.certified ? "bg-aqua/15" : "bg-primary/10"
                  }`}>
                    {course.certified ? (
                      <CheckCircle className="w-5 h-5 text-aqua" />
                    ) : course.progress > 0 ? (
                      <Play className="w-5 h-5 text-primary" />
                    ) : (
                      <Lock className="w-5 h-5 text-muted-foreground" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-secondary text-muted-foreground">{course.level}</span>
                      <span className="text-[10px] text-muted-foreground flex items-center gap-0.5">
                        <Clock className="w-3 h-3" /> {course.duration}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-foreground">{course.title}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">{course.description}</p>

                    {course.progress > 0 && !course.certified && (
                      <div className="mt-2">
                        <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-primary to-cyan-glow"
                            style={{ width: `${course.progress}%` }}
                          />
                        </div>
                        <p className="text-[10px] text-muted-foreground mt-0.5">{course.progress}% concluido</p>
                      </div>
                    )}

                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center gap-1">
                        <Users className="w-3 h-3 text-muted-foreground" />
                        <span className="text-[10px] text-muted-foreground">{course.enrolled.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <BookOpen className="w-3 h-3 text-muted-foreground" />
                        <span className="text-[10px] text-muted-foreground">{course.lessons} licoes</span>
                      </div>
                      {course.certified && (
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 text-orange-soft" />
                          <span className="text-[10px] text-orange-soft font-semibold">Certificado</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0 mt-2" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
