"use client"

import { AnimatePresence, motion } from "framer-motion"
import { AppProvider, useApp } from "@/lib/app-context"
import { SplashScreen } from "@/components/splash-screen"
import { OnboardingScreen } from "@/components/onboarding-screen"
import { HomeScreen } from "@/components/home-screen"
import { LearnScreen } from "@/components/learn-screen"
import { AssistantScreen } from "@/components/assistant-screen"
import { SupportScreen } from "@/components/support-screen"
import { CommunityScreen } from "@/components/community-screen"
import { SchoolScreen } from "@/components/school-screen"
import { ProfessionalScreen } from "@/components/professional-screen"
import { ProfileScreen } from "@/components/profile-screen"
import { BottomNav } from "@/components/bottom-nav"

function AppContent() {
  const { screen } = useApp()

  const showNav = !["splash", "onboarding", "assistant"].includes(screen)

  return (
    <div className="min-h-screen max-w-lg mx-auto relative bg-background">
      <AnimatePresence mode="wait">
        <motion.div
          key={screen}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {screen === "splash" && <SplashScreen />}
          {screen === "onboarding" && <OnboardingScreen />}
          {screen === "home" && <HomeScreen />}
          {screen === "learn" && <LearnScreen />}
          {screen === "assistant" && <AssistantScreen />}
          {screen === "support" && <SupportScreen />}
          {screen === "community" && <CommunityScreen />}
          {screen === "school" && <SchoolScreen />}
          {screen === "professional" && <ProfessionalScreen />}
          {screen === "profile" && <ProfileScreen />}
        </motion.div>
      </AnimatePresence>
      {showNav && <BottomNav />}
    </div>
  )
}

export default function SafeWayApp() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  )
}
