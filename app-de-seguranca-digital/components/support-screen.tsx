"use client"

import { motion } from "framer-motion"
import {
  Shield, Phone, Plus, Heart, AlertTriangle, ArrowLeft,
  User, Star, MapPin, X
} from "lucide-react"
import { useApp } from "@/lib/app-context"
import { useState } from "react"

const defaultContacts = [
  { id: 1, name: "Mae", phone: "(11) 9****-1234", type: "familiar", trusted: true },
  { id: 2, name: "Professor Carlos", phone: "(11) 9****-5678", type: "educador", trusted: true },
  { id: 3, name: "CVV - Apoio Emocional", phone: "188", type: "servico", trusted: true },
  { id: 4, name: "Disque 100", phone: "100", type: "servico", trusted: true },
]

const emergencyServices = [
  { name: "CVV - Centro de Valorizacao da Vida", phone: "188", description: "Apoio emocional 24h por telefone" },
  { name: "Disque 100", phone: "100", description: "Denuncia de violacao de direitos humanos" },
  { name: "SaferNet", phone: "safernet.org.br", description: "Canal de ajuda contra crimes digitais" },
]

export function SupportScreen() {
  const { setScreen } = useApp()
  const [contacts, setContacts] = useState(defaultContacts)
  const [showAddForm, setShowAddForm] = useState(false)
  const [newName, setNewName] = useState("")
  const [newPhone, setNewPhone] = useState("")
  const [showEmergency, setShowEmergency] = useState(false)

  const addContact = () => {
    if (!newName || !newPhone) return
    setContacts(prev => [...prev, {
      id: Date.now(), name: newName, phone: newPhone, type: "pessoal", trusted: true
    }])
    setNewName("")
    setNewPhone("")
    setShowAddForm(false)
  }

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <div className="sticky top-0 z-40 glass border-b border-glass-border">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center gap-3">
          <button onClick={() => setScreen("home")} className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
            <ArrowLeft className="w-4 h-4 text-foreground" />
          </button>
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-aqua" />
            <h1 className="text-base font-bold text-foreground">Rede de Apoio</h1>
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-4 flex flex-col gap-5">
        {/* Emergency Button */}
        <motion.button
          onClick={() => setShowEmergency(!showEmergency)}
          className="p-4 rounded-2xl bg-gradient-to-r from-destructive/15 to-orange-soft/10 border border-destructive/20"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-destructive/20 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-destructive" />
            </div>
            <div className="text-left flex-1">
              <h3 className="text-sm font-bold text-foreground">Preciso de Ajuda Agora</h3>
              <p className="text-xs text-muted-foreground">Acesse servicos de emergencia e apoio</p>
            </div>
            <Shield className="w-5 h-5 text-destructive" />
          </div>
        </motion.button>

        {/* Emergency Services */}
        {showEmergency && (
          <motion.div
            className="flex flex-col gap-2"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
          >
            {emergencyServices.map((service, i) => (
              <motion.div
                key={i}
                className="p-3 rounded-xl bg-card border border-border"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center">
                    <Phone className="w-4 h-4 text-destructive" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-foreground">{service.name}</p>
                    <p className="text-xs text-muted-foreground">{service.description}</p>
                    <p className="text-xs text-cyan-glow font-bold mt-0.5">{service.phone}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Trusted Contacts */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-foreground flex items-center gap-2">
              <Star className="w-4 h-4 text-orange-soft" />
              {"Pessoas Confiaveis"}
            </h2>
            <motion.button
              onClick={() => setShowAddForm(true)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold"
              whileTap={{ scale: 0.95 }}
            >
              <Plus className="w-3 h-3" /> Adicionar
            </motion.button>
          </div>

          {/* Add form */}
          {showAddForm && (
            <motion.div
              className="p-4 rounded-2xl bg-card border border-border mb-3"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-foreground">Nova Pessoa Confiavel</h3>
                <button onClick={() => setShowAddForm(false)}>
                  <X className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>
              <div className="flex flex-col gap-2">
                <input
                  type="text"
                  value={newName}
                  onChange={e => setNewName(e.target.value)}
                  placeholder="Nome"
                  className="bg-secondary rounded-xl px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/30"
                />
                <input
                  type="text"
                  value={newPhone}
                  onChange={e => setNewPhone(e.target.value)}
                  placeholder="Telefone"
                  className="bg-secondary rounded-xl px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/30"
                />
                <motion.button
                  onClick={addContact}
                  className="py-2.5 rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground text-sm font-semibold"
                  whileTap={{ scale: 0.98 }}
                >
                  Salvar Contato
                </motion.button>
              </div>
            </motion.div>
          )}

          <div className="flex flex-col gap-2">
            {contacts.map((contact, i) => (
              <motion.div
                key={contact.id}
                className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <div className="w-10 h-10 rounded-xl bg-aqua/15 flex items-center justify-center">
                  {contact.type === "servico" ? (
                    <Phone className="w-4 h-4 text-aqua" />
                  ) : contact.type === "educador" ? (
                    <MapPin className="w-4 h-4 text-aqua" />
                  ) : (
                    <User className="w-4 h-4 text-aqua" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-1.5">
                    <p className="text-sm font-semibold text-foreground">{contact.name}</p>
                    {contact.trusted && (
                      <div className="w-4 h-4 rounded-full bg-aqua/20 flex items-center justify-center">
                        <Shield className="w-2.5 h-2.5 text-aqua" />
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">{contact.phone}</p>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-secondary text-muted-foreground capitalize">{contact.type}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Safe message */}
        <div className="p-4 rounded-2xl bg-aqua/10 border border-aqua/20">
          <p className="text-sm text-foreground text-center leading-relaxed">
            <Heart className="w-4 h-4 text-aqua inline mr-1" />
            {"Pedir ajuda e um ato de coragem. Voce nao esta sozinho."}
          </p>
        </div>
      </div>
    </div>
  )
}
