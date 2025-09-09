import React, { createContext, useContext, useState, useCallback } from 'react'

const GameContext = createContext()

export const useGame = () => {
  const context = useContext(GameContext)
  if (!context) {
    throw new Error('useGame must be used within a GameProvider')
  }
  return context
}

export const GameProvider = ({ children }) => {
  const [user, setUser] = useState({
    name: '',
    level: 1,
    experience: 0,
    badges: [],
    completedSkills: [],
    currentStreak: 0,
    totalPoints: 0
  })

  const [achievements, setAchievements] = useState([
    { id: 'first_skill', name: 'First Steps', description: 'Complete your first skill', icon: '🌟', unlocked: false },
    { id: 'bag_master', name: 'Bag Master', description: 'Complete all bag making skills', icon: '🎒', unlocked: false },
    { id: 'artist', name: 'Young Artist', description: 'Complete all art and craft skills', icon: '🎨', unlocked: false },
    { id: 'streak_7', name: 'Week Warrior', description: 'Maintain a 7-day learning streak', icon: '🔥', unlocked: false },
    { id: 'community_help', name: 'Helper', description: 'Help 5 community members', icon: '🤝', unlocked: false }
  ])

  const addExperience = useCallback((points) => {
    setUser(prev => {
      const newExp = prev.experience + points
      const newLevel = Math.floor(newExp / 100) + 1
      const newTotalPoints = prev.totalPoints + points
      
      return {
        ...prev,
        experience: newExp,
        level: newLevel,
        totalPoints: newTotalPoints
      }
    })
  }, [])

  const completeSkill = useCallback((skillId) => {
    setUser(prev => ({
      ...prev,
      completedSkills: [...prev.completedSkills, skillId],
      currentStreak: prev.currentStreak + 1
    }))
    
    // Check for achievements
    checkAchievements(skillId)
  }, [])

  const checkAchievements = useCallback((skillId) => {
    setAchievements(prev => prev.map(achievement => {
      if (achievement.unlocked) return achievement
      
      let shouldUnlock = false
      
      switch (achievement.id) {
        case 'first_skill':
          shouldUnlock = user.completedSkills.length === 0
          break
        case 'bag_master':
          shouldUnlock = skillId.includes('bag') && user.completedSkills.filter(s => s.includes('bag')).length >= 3
          break
        case 'artist':
          shouldUnlock = skillId.includes('art') && user.completedSkills.filter(s => s.includes('art')).length >= 3
          break
        case 'streak_7':
          shouldUnlock = user.currentStreak >= 7
          break
        default:
          break
      }
      
      if (shouldUnlock) {
        setUser(prevUser => ({
          ...prevUser,
          badges: [...prevUser.badges, achievement.id]
        }))
      }
      
      return { ...achievement, unlocked: shouldUnlock || achievement.unlocked }
    }))
  }, [user.completedSkills, user.currentStreak])

  const resetStreak = useCallback(() => {
    setUser(prev => ({ ...prev, currentStreak: 0 }))
  }, [])

  const value = {
    user,
    achievements,
    addExperience,
    completeSkill,
    resetStreak,
    setUser
  }

  return (
    <GameContext.Provider value={value}>
      {children}
    </GameContext.Provider>
  )
}
