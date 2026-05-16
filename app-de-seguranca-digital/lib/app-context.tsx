"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

type Screen =
  | "splash"
  | "onboarding"
  | "home"
  | "learn"
  | "assistant"
  | "support"
  | "community"
  | "school"
  | "professional"
  | "profile"

interface AppContextType {
  screen: Screen
  setScreen: (s: Screen) => void
  userName: string
  setUserName: (n: string) => void
  userLevel: number
  userXP: number
  addXP: (amount: number) => void
  badges: string[]
  addBadge: (badge: string) => void
  completedMissions: string[]
  completeMission: (mission: string) => void
  streak: number
}

const AppContext = createContext<AppContextType | null>(null)

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error("useApp must be used within AppProvider")
  return ctx
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [screen, setScreen] = useState<Screen>("splash")
  const [userName, setUserName] = useState("Explorador")
  const [userXP, setUserXP] = useState(350)
  const [badges, setBadges] = useState<string[]>(["Primeiro Acesso", "Curioso Digital"])
  const [completedMissions, setCompletedMissions] = useState<string[]>([])
  const [streak] = useState(7)

  const userLevel = Math.floor(userXP / 200) + 1

  const addXP = (amount: number) => {
    setUserXP(prev => prev + amount)
  }

  const addBadge = (badge: string) => {
    setBadges(prev => prev.includes(badge) ? prev : [...prev, badge])
  }

  const completeMission = (mission: string) => {
    setCompletedMissions(prev => prev.includes(mission) ? prev : [...prev, mission])
    addXP(50)
  }

  return (
    <AppContext.Provider
      value={{
        screen, setScreen,
        userName, setUserName,
        userLevel, userXP, addXP,
        badges, addBadge,
        completedMissions, completeMission,
        streak,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}
