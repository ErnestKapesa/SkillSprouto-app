import React, { createContext, useContext, useState, useCallback } from 'react'

const VoiceContext = createContext()

export const useVoice = () => {
  const context = useContext(VoiceContext)
  if (!context) {
    throw new Error('useVoice must be used within a VoiceProvider')
  }
  return context
}

export const VoiceProvider = ({ children }) => {
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [currentLanguage, setCurrentLanguage] = useState('en')
  const [transcript, setTranscript] = useState('')

  const languages = {
    en: { name: 'English', code: 'en-US' },
    sw: { name: 'Swahili', code: 'sw-KE' },
    zu: { name: 'Zulu', code: 'zu-ZA' },
    fr: { name: 'French', code: 'fr-FR' },
    bem: { name: 'Bemba', code: 'bem-ZM' }
  }

  const speak = useCallback((text, language = currentLanguage) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = languages[language]?.code || 'en-US'
      utterance.rate = 0.8
      utterance.pitch = 1.2
      
      setIsSpeaking(true)
      utterance.onend = () => setIsSpeaking(false)
      utterance.onerror = () => setIsSpeaking(false)
      
      speechSynthesis.speak(utterance)
    }
  }, [currentLanguage, languages])

  const startListening = useCallback(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      const recognition = new SpeechRecognition()
      
      recognition.lang = languages[currentLanguage]?.code || 'en-US'
      recognition.continuous = false
      recognition.interimResults = false
      
      recognition.onstart = () => setIsListening(true)
      recognition.onend = () => setIsListening(false)
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript
        setTranscript(transcript)
      }
      
      recognition.start()
    }
  }, [currentLanguage, languages])

  const stopListening = useCallback(() => {
    setIsListening(false)
  }, [])

  const value = {
    isListening,
    isSpeaking,
    currentLanguage,
    transcript,
    languages,
    speak,
    startListening,
    stopListening,
    setCurrentLanguage
  }

  return (
    <VoiceContext.Provider value={value}>
      {children}
    </VoiceContext.Provider>
  )
}
