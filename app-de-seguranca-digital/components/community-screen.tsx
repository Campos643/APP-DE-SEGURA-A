"use client"

import { motion } from "framer-motion"
import {
  Users, MessageSquare, ThumbsUp, Flag, Filter,
  TrendingUp, Shield, ChevronRight, ArrowLeft
} from "lucide-react"
import { useApp } from "@/lib/app-context"
import { useState } from "react"

const topics = [
  { id: "all", label: "Todos" },
  { id: "seguranca", label: "Seguranca" },
  { id: "experiencias", label: "Experiencias" },
  { id: "dicas", label: "Dicas" },
  { id: "duvidas", label: "Duvidas" },
]

const posts = [
  {
    id: 1, author: "NavegadorSeguro", avatar: "N", topic: "seguranca",
    title: "Como eu escapei de um golpe no Instagram",
    content: "Recebi uma mensagem pedindo para clicar num link. Algo parecia estranho e resolvi pesquisar antes...",
    likes: 42, comments: 12, time: "2h",
  },
  {
    id: 2, author: "ProtetorDigital", avatar: "P", topic: "dicas",
    title: "5 apps que ajudam a proteger sua privacidade",
    content: "Testei varios apps e separei os melhores para quem quer mais privacidade no celular...",
    likes: 67, comments: 23, time: "4h",
  },
  {
    id: 3, author: "CidadaoNet", avatar: "C", topic: "experiencias",
    title: "Minha experiencia com cyberbullying e como superei",
    content: "Quero compartilhar minha historia para ajudar outras pessoas que passam pela mesma situacao...",
    likes: 156, comments: 45, time: "6h",
  },
  {
    id: 4, author: "TechJovem", avatar: "T", topic: "duvidas",
    title: "Como saber se uma noticia e fake?",
    content: "Tenho dificuldade em identificar noticias falsas. Quais as melhores dicas de voces?",
    likes: 34, comments: 28, time: "8h",
  },
]

export function CommunityScreen() {
  const { setScreen } = useApp()
  const [activeTopic, setActiveTopic] = useState("all")
  const [likedPosts, setLikedPosts] = useState<number[]>([])

  const filteredPosts = activeTopic === "all"
    ? posts
    : posts.filter(p => p.topic === activeTopic)

  const toggleLike = (id: number) => {
    setLikedPosts(prev => prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id])
  }

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <div className="sticky top-0 z-40 glass border-b border-glass-border">
        <div className="max-w-lg mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              <h1 className="text-base font-bold text-foreground">Comunidade</h1>
            </div>
            <div className="flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-aqua" />
              <span className="text-[10px] text-aqua font-medium">Moderada</span>
            </div>
          </div>
          {/* Topic filters */}
          <div className="flex gap-2 mt-3 overflow-x-auto pb-1 no-scrollbar">
            {topics.map(topic => (
              <button
                key={topic.id}
                onClick={() => setActiveTopic(topic.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                  activeTopic === topic.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {topic.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-4 flex flex-col gap-3">
        {/* Community guidelines */}
        <div className="p-3 rounded-xl bg-primary/10 border border-primary/20">
          <p className="text-xs text-foreground text-center">
            <Shield className="w-3 h-3 text-primary inline mr-1" />
            {"Espaco seguro e moderado. Nicknames e avatares protegem sua identidade."}
          </p>
        </div>

        {/* Posts */}
        {filteredPosts.map((post, i) => (
          <motion.div
            key={post.id}
            className="p-4 rounded-2xl bg-card border border-border hover:border-primary/20 transition-all"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
          >
            {/* Author */}
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <span className="text-xs font-bold text-primary-foreground">{post.avatar}</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-foreground">{post.author}</p>
                <p className="text-[10px] text-muted-foreground">{post.time} atras</p>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-secondary text-muted-foreground capitalize">{post.topic}</span>
            </div>

            {/* Content */}
            <h3 className="text-sm font-bold text-foreground mb-1">{post.title}</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">{post.content}</p>

            {/* Actions */}
            <div className="flex items-center gap-4 mt-3 pt-3 border-t border-border">
              <button
                onClick={() => toggleLike(post.id)}
                className={`flex items-center gap-1 text-xs transition-colors ${
                  likedPosts.includes(post.id) ? "text-cyan-glow" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <ThumbsUp className="w-3.5 h-3.5" />
                {post.likes + (likedPosts.includes(post.id) ? 1 : 0)}
              </button>
              <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
                <MessageSquare className="w-3.5 h-3.5" />
                {post.comments}
              </button>
              <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive transition-colors ml-auto">
                <Flag className="w-3.5 h-3.5" />
                Denunciar
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
