import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Sparkles, Heart, Star, Users, BookOpen, Mic, Globe } from 'lucide-react'
import { useVoice } from '../context/VoiceContext'

const WelcomePage = () => {
  const navigate = useNavigate()
  const { speak, currentLanguage, setCurrentLanguage, languages } = useVoice()
  const [showWelcome, setShowWelcome] = useState(false)
  const [userName, setUserName] = useState('')
  const [showNameInput, setShowNameInput] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setShowWelcome(true), 1000)
    return () => clearTimeout(timer)
  }, [])

  const handleGetStarted = () => {
    if (userName.trim()) {
      speak(`Welcome to SkillSprouto, ${userName}! Let's start learning together!`)
      navigate('/dashboard')
    } else {
      setShowNameInput(true)
    }
  }

  const handleLanguageChange = (langCode) => {
    setCurrentLanguage(langCode)
    const welcomeText = {
      en: "Welcome to SkillSprouto! Let's learn together!",
      sw: "Karibu SkillSprouto! Tujifunze pamoja!",
      zu: "Siyakwamukela ku-SkillSprouto! Masifunde ndawonye!",
      fr: "Bienvenue à SkillSprouto! Apprenons ensemble!",
      bem: "Mwaiseni ku SkillSprouto! Tulekeni ukulanda!"
    }
    speak(welcomeText[langCode] || welcomeText.en)
  }

  const floatingElements = [
    { icon: Sparkles, delay: 0, x: 50, y: 100 },
    { icon: Heart, delay: 0.5, x: -30, y: 200 },
    { icon: Star, delay: 1, x: 80, y: 300 },
    { icon: BookOpen, delay: 1.5, x: -50, y: 150 },
    { icon: Users, delay: 2, x: 60, y: 250 }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 overflow-hidden relative">
      {/* Floating Background Elements */}
      {floatingElements.map((element, index) => (
        <motion.div
          key={index}
          className="absolute text-white/20"
          style={{ left: `${element.x}%`, top: `${element.y}px` }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: 0.3, 
            scale: 1,
            y: [-10, 10, -10],
            rotate: [0, 5, -5, 0]
          }}
          transition={{
            duration: 4,
            delay: element.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <element.icon size={40} />
        </motion.div>
      ))}

      {/* Language Selector */}
      <motion.div
        className="absolute top-4 right-4 z-10"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className="flex gap-2">
          {Object.entries(languages).map(([code, lang]) => (
            <motion.button
              key={code}
              onClick={() => handleLanguageChange(code)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${
                currentLanguage === code
                  ? 'bg-white text-purple-600 shadow-lg'
                  : 'bg-white/20 text-white hover:bg-white/30'
              }`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {lang.name}
            </motion.button>
          ))}
        </div>
      </motion.div>

      <div className="container mx-auto px-4 py-8 flex items-center justify-center min-h-screen">
        <div className="text-center max-w-4xl">
          {/* Main Logo/Title */}
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="mb-8"
          >
            <motion.h1
              className="text-6xl md:text-8xl font-bold text-white mb-4"
              animate={{ 
                textShadow: [
                  "0 0 20px rgba(255,255,255,0.5)",
                  "0 0 40px rgba(255,255,255,0.8)",
                  "0 0 20px rgba(255,255,255,0.5)"
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              SkillSprouto
            </motion.h1>
            <motion.div
              className="flex items-center justify-center gap-2 text-2xl text-white/90"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <Globe className="animate-spin" style={{ animationDuration: '3s' }} />
              <span>Learn • Create • Grow</span>
            </motion.div>
          </motion.div>

          {/* Welcome Message */}
          <AnimatePresence>
            {showWelcome && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="mb-12"
              >
                <motion.h2
                  className="text-3xl md:text-4xl font-semibold text-white mb-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  Welcome to Your Creative Journey! 🌟
                </motion.h2>
                <motion.p
                  className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  Join thousands of kids learning amazing skills like bag making, 
                  art & crafts, and more! Our friendly AI assistant will guide you 
                  in your own language.
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Name Input */}
          <AnimatePresence>
            {showNameInput && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="mb-8"
              >
                <div className="glass rounded-2xl p-6 max-w-md mx-auto">
                  <h3 className="text-2xl font-semibold text-white mb-4">
                    What's your name? 👋
                  </h3>
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 rounded-xl border-2 border-white/30 bg-white/20 text-white placeholder-white/70 focus:outline-none focus:border-white/60 text-lg"
                    onKeyPress={(e) => e.key === 'Enter' && handleGetStarted()}
                    autoFocus
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Features Preview */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            {[
              {
                icon: Mic,
                title: "Voice Assistant",
                description: "Learn in your language with our friendly AI guide"
              },
              {
                icon: BookOpen,
                title: "Step-by-Step",
                description: "Easy tutorials with videos and instructions"
              },
              {
                icon: Users,
                title: "Community",
                description: "Share your creations and help others learn"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="glass rounded-2xl p-6 text-white"
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <feature.icon size={48} className="mx-auto mb-4 text-yellow-300" />
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-white/80">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Get Started Button */}
          <motion.button
            onClick={handleGetStarted}
            className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-2xl font-bold px-12 py-4 rounded-2xl shadow-2xl btn-hover"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
          >
            {userName.trim() ? `Let's Go, ${userName}! 🚀` : "Get Started! 🚀"}
          </motion.button>

          {/* Fun Stats */}
          <motion.div
            className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            {[
              { number: "10K+", label: "Happy Kids" },
              { number: "50+", label: "Skills" },
              { number: "5", label: "Languages" },
              { number: "24/7", label: "Learning" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="text-center text-white"
                whileHover={{ scale: 1.1 }}
              >
                <div className="text-3xl font-bold text-yellow-300">{stat.number}</div>
                <div className="text-sm opacity-80">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default WelcomePage
