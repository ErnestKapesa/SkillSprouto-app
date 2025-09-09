import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { 
  BookOpen, 
  Trophy, 
  Star, 
  Users, 
  Target, 
  Award,
  Play,
  Clock,
  TrendingUp,
  Heart
} from 'lucide-react'
import { useGame } from '../context/GameContext'
import { useVoice } from '../context/VoiceContext'

const Dashboard = () => {
  const navigate = useNavigate()
  const { user, achievements } = useGame()
  const { speak } = useVoice()
  const [selectedCategory, setSelectedCategory] = useState('all')

  const skillCategories = [
    {
      id: 'bag_making',
      name: 'Bag Making',
      icon: '🎒',
      color: 'from-blue-500 to-cyan-500',
      skills: [
        { id: 'simple_tote', name: 'Simple Tote Bag', difficulty: 'Easy', duration: '30 min', completed: false },
        { id: 'drawstring_bag', name: 'Drawstring Bag', difficulty: 'Medium', duration: '45 min', completed: false },
        { id: 'backpack', name: 'Mini Backpack', difficulty: 'Hard', duration: '2 hours', completed: false }
      ]
    },
    {
      id: 'art_crafts',
      name: 'Art & Crafts',
      icon: '🎨',
      color: 'from-pink-500 to-rose-500',
      skills: [
        { id: 'paper_flowers', name: 'Paper Flowers', difficulty: 'Easy', duration: '20 min', completed: false },
        { id: 'origami_animals', name: 'Origami Animals', difficulty: 'Medium', duration: '40 min', completed: false },
        { id: 'clay_sculpture', name: 'Clay Sculpture', difficulty: 'Hard', duration: '1.5 hours', completed: false }
      ]
    },
    {
      id: 'cooking',
      name: 'Simple Cooking',
      icon: '🍳',
      color: 'from-orange-500 to-red-500',
      skills: [
        { id: 'sandwich', name: 'Healthy Sandwich', difficulty: 'Easy', duration: '15 min', completed: false },
        { id: 'smoothie', name: 'Fruit Smoothie', difficulty: 'Easy', duration: '10 min', completed: false },
        { id: 'pancakes', name: 'Mini Pancakes', difficulty: 'Medium', duration: '30 min', completed: false }
      ]
    }
  ]

  const recentActivities = [
    { skill: 'Simple Tote Bag', time: '2 hours ago', points: 50 },
    { skill: 'Paper Flowers', time: '1 day ago', points: 30 },
    { skill: 'Healthy Sandwich', time: '2 days ago', points: 25 }
  ]

  const challenges = [
    { id: 'weekly_learner', name: 'Weekly Learner', description: 'Complete 3 skills this week', progress: 2, target: 3, reward: '100 points' },
    { id: 'explorer', name: 'Skill Explorer', description: 'Try skills from 2 different categories', progress: 1, target: 2, reward: 'Badge' },
    { id: 'streak_master', name: 'Streak Master', description: 'Learn for 5 days in a row', progress: 3, target: 5, reward: 'Special Badge' }
  ]

  useEffect(() => {
    speak("Welcome to your learning dashboard! Choose a skill to start your creative journey!")
  }, [speak])

  const handleSkillClick = (skillId, categoryId) => {
    speak(`Great choice! Let's learn ${skillId.replace('_', ' ')} together!`)
    navigate(`/skill/${categoryId}/${skillId}`)
  }

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return 'text-green-400'
      case 'Medium': return 'text-yellow-400'
      case 'Hard': return 'text-red-400'
      default: return 'text-gray-400'
    }
  }

  const filteredCategories = selectedCategory === 'all' 
    ? skillCategories 
    : skillCategories.filter(cat => cat.id === selectedCategory)

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
            Welcome back! 👋
          </h1>
          <p className="text-xl text-white/90">
            Ready to learn something new today?
          </p>
        </motion.div>

        {/* User Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {[
            { icon: Star, label: 'Level', value: user.level, color: 'text-yellow-400' },
            { icon: Target, label: 'Points', value: user.totalPoints, color: 'text-blue-400' },
            { icon: Trophy, label: 'Badges', value: user.badges.length, color: 'text-purple-400' },
            { icon: Clock, label: 'Streak', value: `${user.currentStreak} days`, color: 'text-green-400' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="glass rounded-2xl p-4 text-center"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <stat.icon size={24} className={`mx-auto mb-2 ${stat.color}`} />
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-sm text-white/70">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap gap-2 mb-6 justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-full transition-all ${
              selectedCategory === 'all'
                ? 'bg-white text-purple-600 shadow-lg'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            All Skills
          </button>
          {skillCategories.map(category => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-full transition-all ${
                selectedCategory === category.id
                  ? 'bg-white text-purple-600 shadow-lg'
                  : 'bg-white/20 text-white hover:bg-white/30'
              }`}
            >
              {category.icon} {category.name}
            </button>
          ))}
        </motion.div>

        {/* Skill Categories */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <AnimatePresence>
            {filteredCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.id}
                className="glass rounded-2xl p-6"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ delay: categoryIndex * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-3xl">{category.icon}</div>
                  <h3 className="text-xl font-semibold text-white">{category.name}</h3>
                </div>
                
                <div className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.button
                      key={skill.id}
                      onClick={() => handleSkillClick(skill.id, category.id)}
                      className="w-full p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-all text-left group"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: (categoryIndex * 0.1) + (skillIndex * 0.05) }}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-white group-hover:text-yellow-300 transition-colors">
                            {skill.name}
                          </div>
                          <div className="text-sm text-white/70">
                            {skill.duration} • <span className={getDifficultyColor(skill.difficulty)}>
                              {skill.difficulty}
                            </span>
                          </div>
                        </div>
                        <Play size={16} className="text-white/50 group-hover:text-white transition-colors" />
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Challenges Section */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          {/* Active Challenges */}
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <Award size={24} className="text-yellow-400" />
              <h3 className="text-xl font-semibold text-white">Active Challenges</h3>
            </div>
            <div className="space-y-4">
              {challenges.map((challenge, index) => (
                <motion.div
                  key={challenge.id}
                  className="p-4 rounded-xl bg-white/10"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9 + (index * 0.1) }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-white">{challenge.name}</h4>
                    <span className="text-sm text-yellow-400">{challenge.reward}</span>
                  </div>
                  <p className="text-sm text-white/70 mb-3">{challenge.description}</p>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-white/20 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-yellow-400 to-orange-500 h-2 rounded-full transition-all"
                        style={{ width: `${(challenge.progress / challenge.target) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-xs text-white/70">
                      {challenge.progress}/{challenge.target}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp size={24} className="text-green-400" />
              <h3 className="text-xl font-semibold text-white">Recent Activity</h3>
            </div>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <motion.div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-xl bg-white/10"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1 + (index * 0.1) }}
                >
                  <div>
                    <div className="font-medium text-white">{activity.skill}</div>
                    <div className="text-sm text-white/70">{activity.time}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star size={16} className="text-yellow-400" />
                    <span className="text-sm text-white">{activity.points}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Community Button */}
        <motion.div
          className="text-center mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <motion.button
            onClick={() => navigate('/community')}
            className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-8 py-3 rounded-2xl font-semibold shadow-lg btn-hover"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="flex items-center gap-2">
              <Users size={20} />
              Join Community
            </div>
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}

export default Dashboard
