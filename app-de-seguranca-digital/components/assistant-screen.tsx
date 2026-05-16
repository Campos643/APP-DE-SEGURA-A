"use client"

import { motion } from "framer-motion"
import { Bot, Send, Shield, Sparkles, ArrowLeft } from "lucide-react"
import { useState, useRef, useEffect } from "react"
import { useApp } from "@/lib/app-context"

interface Message {
  id: number
  text: string
  isBot: boolean
  timestamp: string
}

const initialMessages: Message[] = [
  {
    id: 1,
    text: "Ola! Eu sou a SafeBot, sua assistente de seguranca digital. Posso ajudar com duvidas sobre privacidade, golpes, cyberbullying e muito mais. Como posso te ajudar hoje?",
    isBot: true,
    timestamp: "agora",
  },
]

const botResponses: Record<string, string> = {
  golpe: "Golpes online sao tentativas de enganar voce para roubar dados ou dinheiro. Nunca compartilhe senhas, dados bancarios ou informacoes pessoais com desconhecidos. Se algo parece bom demais para ser verdade, provavelmente e um golpe!",
  senha: "Uma senha segura deve ter pelo menos 12 caracteres, com letras maiusculas e minusculas, numeros e simbolos. Nunca use a mesma senha em varios sites. Use um gerenciador de senhas para facilitar!",
  bullying: "Se voce esta sofrendo cyberbullying, lembre-se: nao e sua culpa. Nao responda as provocacoes, salve as provas (prints), bloqueie a pessoa e conte para alguem de confianca. Voce nao esta sozinho!",
  privacidade: "Proteger sua privacidade online e essencial. Revise as configuracoes de privacidade das suas redes sociais, evite compartilhar localizacao em tempo real e pense duas vezes antes de postar fotos pessoais.",
  ajuda: "Se voce precisa de ajuda urgente, use o botao de emergencia na area de Rede de Apoio. La voce pode contatar pessoas confiaveis e servicos de protecao. Lembre-se: pedir ajuda e um ato de coragem!",
  fake: "Para identificar fake news: verifique a fonte, procure em outros veiculos confiaveis, leia alem do titulo, desconfie de conteudos muito emocionais e use sites de verificacao como agencias de checagem.",
}

export function AssistantScreen() {
  const { setScreen } = useApp()
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" })
  }, [messages])

  const suggestedTopics = [
    "Como identificar golpes?",
    "Dicas de senha segura",
    "O que e cyberbullying?",
    "Proteger privacidade",
    "Preciso de ajuda",
    "O que sao fake news?",
  ]

  const handleSend = (text?: string) => {
    const msg = text || input.trim()
    if (!msg) return

    const userMsg: Message = {
      id: Date.now(),
      text: msg,
      isBot: false,
      timestamp: "agora",
    }
    setMessages(prev => [...prev, userMsg])
    setInput("")
    setIsTyping(true)

    setTimeout(() => {
      const lower = msg.toLowerCase()
      let response = "Boa pergunta! Posso te ajudar com temas como golpes online, senhas seguras, cyberbullying, privacidade e fake news. Sobre qual desses voce gostaria de saber mais?"

      for (const [key, value] of Object.entries(botResponses)) {
        if (lower.includes(key)) {
          response = value
          break
        }
      }

      const botMsg: Message = {
        id: Date.now() + 1,
        text: response,
        isBot: true,
        timestamp: "agora",
      }
      setMessages(prev => [...prev, botMsg])
      setIsTyping(false)
    }, 1200)
  }

  return (
    <div className="fixed inset-0 flex flex-col bg-background">
      {/* Header */}
      <div className="glass border-b border-glass-border z-10">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center gap-3">
          <button onClick={() => setScreen("home")} className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
            <ArrowLeft className="w-4 h-4 text-foreground" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center glow-cyan-sm">
              <Bot className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-foreground">SafeBot</h1>
              <div className="flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-aqua animate-pulse" />
                <span className="text-[10px] text-muted-foreground">Online</span>
              </div>
            </div>
          </div>
          <div className="ml-auto">
            <Sparkles className="w-4 h-4 text-cyan-glow" />
          </div>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4">
        <div className="max-w-lg mx-auto flex flex-col gap-3">
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              className={`flex ${msg.isBot ? "justify-start" : "justify-end"}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {msg.isBot && (
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center shrink-0 mr-2 mt-1">
                  <Shield className="w-3.5 h-3.5 text-primary-foreground" />
                </div>
              )}
              <div className={`max-w-[80%] px-4 py-3 rounded-2xl ${
                msg.isBot
                  ? "bg-card border border-border rounded-bl-md"
                  : "bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-br-md"
              }`}>
                <p className={`text-sm leading-relaxed ${msg.isBot ? "text-foreground" : ""}`}>{msg.text}</p>
              </div>
            </motion.div>
          ))}

          {isTyping && (
            <motion.div
              className="flex justify-start"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center shrink-0 mr-2 mt-1">
                <Shield className="w-3.5 h-3.5 text-primary-foreground" />
              </div>
              <div className="px-4 py-3 rounded-2xl bg-card border border-border rounded-bl-md">
                <div className="flex gap-1">
                  {[0, 1, 2].map(i => (
                    <motion.div
                      key={i}
                      className="w-2 h-2 rounded-full bg-muted-foreground"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Suggested topics */}
          {messages.length <= 1 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {suggestedTopics.map((topic, i) => (
                <motion.button
                  key={i}
                  onClick={() => handleSend(topic)}
                  className="px-3 py-1.5 rounded-full bg-secondary text-sm text-foreground hover:bg-primary/10 hover:text-primary transition-colors border border-border"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {topic}
                </motion.button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Input */}
      <div className="glass border-t border-glass-border">
        <div className="max-w-lg mx-auto px-4 py-3">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleSend()}
              placeholder="Pergunte algo sobre seguranca digital..."
              className="flex-1 bg-secondary rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/30"
            />
            <motion.button
              onClick={() => handleSend()}
              className="w-10 h-10 rounded-xl bg-gradient-to-r from-primary to-accent flex items-center justify-center glow-cyan-sm"
              whileTap={{ scale: 0.9 }}
            >
              <Send className="w-4 h-4 text-primary-foreground" />
            </motion.button>
          </div>
        </div>
        <div className="h-[env(safe-area-inset-bottom)]" />
      </div>
    </div>
  )
}
