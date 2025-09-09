import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mic, MicOff, Volume2, VolumeX, Settings, X } from 'lucide-react'
import { useVoice } from '../context/VoiceContext'

const VoiceAssistant = () => {
  const { 
    isListening, 
    isSpeaking, 
    currentLanguage, 
    languages, 
    speak, 
    startListening, 
    stopListening,
    setCurrentLanguage 
  } = useVoice()
  
  const [isOpen, setIsOpen] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [assistantMessage, setAssistantMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  const assistantPersonality = {
    en: {
      greetings: ["Hello! I'm here to help!", "Hi there! Ready to learn?", "Hey! Let's create something amazing!"],
      encouragements: ["Great job!", "You're doing amazing!", "Keep it up!", "Fantastic work!"],
      help: ["I can help you with that!", "Let me guide you through this!", "I'm here to assist you!"]
    },
    sw: {
      greetings: ["Hujambo! Niko hapa kukusaidia!", "Salama! Tuko tayari kujifunza?", "Halo! Tuunde kitu kizuri!"],
      encouragements: ["Kazi nzuri!", "Unafanya vizuri sana!", "Endelea hivyo!", "Kazi ya ajabu!"],
      help: ["Naweza kukusaidia!", "Ngoja nikuelekeze!", "Niko hapa kukusaidia!"]
    },
    zu: {
      greetings: ["Sawubona! Ngilapha ukusiza!", "Sawubona! Silungele ukufunda?", "Sawubona! Masakhe into enhle!"],
      encouragements: ["Umsebenzi omuhle!", "Wenza kahle kakhulu!", "Qhubeka!", "Umsebenzi omangalisayo!"],
      help: ["Ngingakusiza!", "Ake ngikuholele!", "Ngilapha ukusiza!"]
    },
    fr: {
      greetings: ["Bonjour! Je suis là pour vous aider!", "Salut! Prêt à apprendre?", "Coucou! Créons quelque chose d'incroyable!"],
      encouragements: ["Excellent travail!", "Vous faites du super travail!", "Continuez!", "Travail fantastique!"],
      help: ["Je peux vous aider!", "Laissez-moi vous guider!", "Je suis là pour vous aider!"]
    },
    bem: {
      greetings: ["Mwashibukeni! Ndi muno ukusakamya!", "Mwashibukeni! Twaba tayari ukulanda?", "Mwashibukeni! Tulekeni ukucita icintu cakusuma!"],
      encouragements: ["Umulimo uwabika!", "Ulecita bwino sana!", "Kontinua!", "Umulimo uwabika!"],
      help: ["Nshingakusakamya!", "Leka nshingule!", "Ndi muno ukusakamya!"]
    }
  }

  const getRandomMessage = (type) => {
    const messages = assistantPersonality[currentLanguage]?.[type] || assistantPersonality.en[type]
    return messages[Math.floor(Math.random() * messages.length)]
  }

  const handleMicClick = () => {
    if (isListening) {
      stopListening()
    } else {
      startListening()
      setAssistantMessage(getRandomMessage('help'))
      setIsTyping(true)
      setTimeout(() => setIsTyping(false), 2000)
    }
  }

  const speakWelcome = () => {
    const message = getRandomMessage('greetings')
    setAssistantMessage(message)
    speak(message)
  }

  useEffect(() => {
    if (isSpeaking) {
      setAssistantMessage("I'm speaking...")
    }
  }, [isSpeaking])

  return (
    <>
      {/* Floating Assistant Button */}
      <motion.button
        className={`fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full shadow-2xl flex items-center justify-center transition-all ${
          isListening 
            ? 'bg-red-500 animate-pulse' 
            : isSpeaking 
            ? 'bg-green-500 animate-bounce' 
            : 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600'
        }`}
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 2, type: "spring", stiffness: 200 }}
      >
        <motion.div
          animate={isListening ? { rotate: 360 } : { rotate: 0 }}
          transition={{ duration: 2, repeat: isListening ? Infinity : 0 }}
        >
          <Mic size={24} className="text-white" />
        </motion.div>
      </motion.button>

      {/* Assistant Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-24 right-6 z-40 w-80 max-w-sm"
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <div className="glass rounded-2xl p-6 shadow-2xl">
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                    <Volume2 size={20} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">SkillSprouto Assistant</h3>
                    <p className="text-xs text-white/70">{languages[currentLanguage]?.name}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowSettings(!showSettings)}
                    className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                  >
                    <Settings size={16} className="text-white" />
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                  >
                    <X size={16} className="text-white" />
                  </button>
                </div>
              </div>

              {/* Settings Panel */}
              <AnimatePresence>
                {showSettings && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mb-4 p-3 bg-white/10 rounded-xl"
                  >
                    <h4 className="text-sm font-medium text-white mb-2">Choose Language:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {Object.entries(languages).map(([code, lang]) => (
                        <button
                          key={code}
                          onClick={() => setCurrentLanguage(code)}
                          className={`px-3 py-1 rounded-lg text-xs transition-all ${
                            currentLanguage === code
                              ? 'bg-white text-purple-600'
                              : 'bg-white/20 text-white hover:bg-white/30'
                          }`}
                        >
                          {lang.name}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Message Display */}
              <div className="mb-4 min-h-[60px] flex items-center">
                <AnimatePresence mode="wait">
                  {assistantMessage && (
                    <motion.div
                      key={assistantMessage}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="text-white text-sm leading-relaxed"
                    >
                      {isTyping ? (
                        <div className="flex items-center gap-2">
                          <span>{assistantMessage}</span>
                          <motion.div
                            className="flex gap-1"
                            animate={{ opacity: [0, 1, 0] }}
                            transition={{ duration: 1, repeat: Infinity }}
                          >
                            <div className="w-1 h-1 bg-white rounded-full"></div>
                            <div className="w-1 h-1 bg-white rounded-full"></div>
                            <div className="w-1 h-1 bg-white rounded-full"></div>
                          </motion.div>
                        </div>
                      ) : (
                        assistantMessage
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Controls */}
              <div className="flex gap-3">
                <motion.button
                  onClick={handleMicClick}
                  className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all ${
                    isListening
                      ? 'bg-red-500 hover:bg-red-600 text-white'
                      : 'bg-white/20 hover:bg-white/30 text-white'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center justify-center gap-2">
                    {isListening ? <MicOff size={18} /> : <Mic size={18} />}
                    {isListening ? 'Stop' : 'Listen'}
                  </div>
                </motion.button>

                <motion.button
                  onClick={speakWelcome}
                  className="px-4 py-3 rounded-xl bg-white/20 hover:bg-white/30 text-white transition-all"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Volume2 size={18} />
                </motion.button>
              </div>

              {/* Status Indicator */}
              <div className="mt-3 flex items-center justify-center gap-2 text-xs text-white/70">
                <div className={`w-2 h-2 rounded-full ${
                  isListening ? 'bg-red-400 animate-pulse' : 
                  isSpeaking ? 'bg-green-400 animate-pulse' : 
                  'bg-white/40'
                }`}></div>
                <span>
                  {isListening ? 'Listening...' : 
                   isSpeaking ? 'Speaking...' : 
                   'Ready to help!'}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default VoiceAssistant
