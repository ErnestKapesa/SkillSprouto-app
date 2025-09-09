import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { 
  ArrowLeft, 
  Heart, 
  MessageCircle, 
  Share2, 
  Camera, 
  Upload,
  Filter,
  Search,
  Star,
  Trophy,
  Users,
  Plus
} from 'lucide-react'
import { useVoice } from '../context/VoiceContext'

const Community = () => {
  const navigate = useNavigate()
  const { speak } = useVoice()
  const [activeTab, setActiveTab] = useState('gallery')
  const [showUpload, setShowUpload] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCategory, setFilterCategory] = useState('all')

  const communityPosts = [
    {
      id: 1,
      user: 'Aisha',
      avatar: '👧',
      skill: 'Simple Tote Bag',
      image: 'https://via.placeholder.com/300x200/4F46E5/FFFFFF?text=Beautiful+Tote+Bag',
      description: 'Made my first tote bag! It was so much fun! 🌟',
      likes: 24,
      comments: 8,
      timeAgo: '2 hours ago',
      category: 'bag_making',
      badges: ['First Steps', 'Bag Master']
    },
    {
      id: 2,
      user: 'Kwame',
      avatar: '👦',
      skill: 'Paper Flowers',
      image: 'https://via.placeholder.com/300x200/EC4899/FFFFFF?text=Colorful+Paper+Flowers',
      description: 'Created a whole bouquet of paper flowers for my mom! 💐',
      likes: 31,
      comments: 12,
      timeAgo: '4 hours ago',
      category: 'art_crafts',
      badges: ['Young Artist']
    },
    {
      id: 3,
      user: 'Fatima',
      avatar: '👧',
      skill: 'Drawstring Bag',
      image: 'https://via.placeholder.com/300x200/10B981/FFFFFF?text=Cute+Drawstring+Bag',
      description: 'Perfect for carrying my art supplies! 🎨',
      likes: 18,
      comments: 5,
      timeAgo: '6 hours ago',
      category: 'bag_making',
      badges: ['Bag Master']
    },
    {
      id: 4,
      user: 'David',
      avatar: '👦',
      skill: 'Healthy Sandwich',
      image: 'https://via.placeholder.com/300x200/F59E0B/FFFFFF?text=Delicious+Sandwich',
      description: 'Made this yummy sandwich all by myself! 🥪',
      likes: 15,
      comments: 7,
      timeAgo: '1 day ago',
      category: 'cooking',
      badges: ['First Steps']
    }
  ]

  const topLearners = [
    { name: 'Aisha', level: 5, points: 1250, avatar: '👧', badges: 8 },
    { name: 'Kwame', level: 4, points: 980, avatar: '👦', badges: 6 },
    { name: 'Fatima', level: 4, points: 920, avatar: '👧', badges: 5 },
    { name: 'David', level: 3, points: 750, avatar: '👦', badges: 4 },
    { name: 'Zara', level: 3, points: 680, avatar: '👧', badges: 3 }
  ]

  const categories = [
    { id: 'all', name: 'All', icon: '🌟' },
    { id: 'bag_making', name: 'Bag Making', icon: '🎒' },
    { id: 'art_crafts', name: 'Art & Crafts', icon: '🎨' },
    { id: 'cooking', name: 'Cooking', icon: '🍳' }
  ]

  useEffect(() => {
    speak("Welcome to the SkillSprouto community! Here you can share your creations and see what others are making!")
  }, [speak])

  const filteredPosts = communityPosts.filter(post => {
    const matchesSearch = post.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.skill.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = filterCategory === 'all' || post.category === filterCategory
    return matchesSearch && matchesCategory
  })

  const handleLike = (postId) => {
    speak("Great job showing support for your friend!")
  }

  const handleComment = (postId) => {
    speak("Leave an encouraging comment for your friend!")
  }

  const handleShare = (postId) => {
    speak("Sharing is caring! Spread the creativity!")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500">
      {/* Header */}
      <motion.div
        className="p-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="max-w-6xl mx-auto flex items-center gap-4">
          <motion.button
            onClick={() => navigate('/dashboard')}
            className="p-3 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowLeft size={24} className="text-white" />
          </motion.button>
          
          <div className="flex-1">
            <h1 className="text-2xl md:text-3xl font-bold text-white">Community</h1>
            <p className="text-white/80">Share your creations and inspire others!</p>
          </div>
          
          <motion.button
            onClick={() => setShowUpload(true)}
            className="p-3 rounded-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 transition-all"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Plus size={24} className="text-white" />
          </motion.button>
        </div>
      </motion.div>

      <div className="max-w-6xl mx-auto p-4">
        {/* Tabs */}
        <motion.div
          className="flex gap-2 mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {[
            { id: 'gallery', name: 'Gallery', icon: '🖼️' },
            { id: 'leaders', name: 'Top Learners', icon: '🏆' },
            { id: 'challenges', name: 'Challenges', icon: '🎯' }
          ].map(tab => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-xl font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-white text-purple-600 shadow-lg'
                  : 'bg-white/20 text-white hover:bg-white/30'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-center gap-2">
                <span>{tab.icon}</span>
                {tab.name}
              </div>
            </motion.button>
          ))}
        </motion.div>

        {/* Gallery Tab */}
        <AnimatePresence mode="wait">
          {activeTab === 'gallery' && (
            <motion.div
              key="gallery"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Search and Filter */}
              <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="flex-1 relative">
                  <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" />
                  <input
                    type="text"
                    placeholder="Search posts..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/50 focus:outline-none focus:border-white/60"
                  />
                </div>
                
                <div className="flex gap-2">
                  {categories.map(category => (
                    <button
                      key={category.id}
                      onClick={() => setFilterCategory(category.id)}
                      className={`px-4 py-3 rounded-xl transition-all ${
                        filterCategory === category.id
                          ? 'bg-white text-purple-600'
                          : 'bg-white/20 text-white hover:bg-white/30'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span>{category.icon}</span>
                        <span className="hidden md:inline">{category.name}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Posts Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPosts.map((post, index) => (
                  <motion.div
                    key={post.id}
                    className="glass rounded-2xl overflow-hidden"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -5 }}
                  >
                    {/* Post Image */}
                    <div className="relative">
                      <img
                        src={post.image}
                        alt={post.skill}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute top-3 left-3 bg-black/50 rounded-full px-3 py-1 text-white text-sm">
                        {post.skill}
                      </div>
                    </div>

                    {/* Post Content */}
                    <div className="p-4">
                      {/* User Info */}
                      <div className="flex items-center gap-3 mb-3">
                        <div className="text-2xl">{post.avatar}</div>
                        <div>
                          <div className="font-semibold text-white">{post.user}</div>
                          <div className="text-sm text-white/70">{post.timeAgo}</div>
                        </div>
                        <div className="flex gap-1 ml-auto">
                          {post.badges.slice(0, 2).map((badge, badgeIndex) => (
                            <div
                              key={badgeIndex}
                              className="bg-yellow-400/20 text-yellow-300 text-xs px-2 py-1 rounded-full"
                            >
                              {badge}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-white/90 mb-4">{post.description}</p>

                      {/* Actions */}
                      <div className="flex items-center justify-between">
                        <div className="flex gap-4">
                          <motion.button
                            onClick={() => handleLike(post.id)}
                            className="flex items-center gap-2 text-white/80 hover:text-red-400 transition-colors"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            <Heart size={18} />
                            <span>{post.likes}</span>
                          </motion.button>
                          
                          <motion.button
                            onClick={() => handleComment(post.id)}
                            className="flex items-center gap-2 text-white/80 hover:text-blue-400 transition-colors"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            <MessageCircle size={18} />
                            <span>{post.comments}</span>
                          </motion.button>
                        </div>

                        <motion.button
                          onClick={() => handleShare(post.id)}
                          className="text-white/80 hover:text-green-400 transition-colors"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Share2 size={18} />
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Top Learners Tab */}
          {activeTab === 'leaders' && (
            <motion.div
              key="leaders"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="glass rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-6">
                  <Trophy size={24} className="text-yellow-400" />
                  <h2 className="text-2xl font-bold text-white">Top Learners</h2>
                </div>

                <div className="space-y-4">
                  {topLearners.map((learner, index) => (
                    <motion.div
                      key={learner.name}
                      className="flex items-center gap-4 p-4 rounded-xl bg-white/10"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold">
                          {index + 1}
                        </div>
                        <div className="text-3xl">{learner.avatar}</div>
                      </div>
                      
                      <div className="flex-1">
                        <div className="font-semibold text-white">{learner.name}</div>
                        <div className="text-sm text-white/70">Level {learner.level}</div>
                      </div>
                      
                      <div className="text-right">
                        <div className="font-semibold text-white">{learner.points} pts</div>
                        <div className="text-sm text-white/70">{learner.badges} badges</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Challenges Tab */}
          {activeTab === 'challenges' && (
            <motion.div
              key="challenges"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    title: 'Weekly Creator',
                    description: 'Share 3 creations this week',
                    reward: 'Special Badge + 200 points',
                    progress: 2,
                    target: 3,
                    icon: '🎨'
                  },
                  {
                    title: 'Helper Hero',
                    description: 'Help 5 community members',
                    reward: 'Helper Badge + 150 points',
                    progress: 3,
                    target: 5,
                    icon: '🤝'
                  },
                  {
                    title: 'Skill Explorer',
                    description: 'Try skills from 3 categories',
                    reward: 'Explorer Badge + 100 points',
                    progress: 2,
                    target: 3,
                    icon: '🌟'
                  },
                  {
                    title: 'Inspiration Leader',
                    description: 'Get 50 likes on your posts',
                    reward: 'Influencer Badge + 300 points',
                    progress: 23,
                    target: 50,
                    icon: '💫'
                  }
                ].map((challenge, index) => (
                  <motion.div
                    key={challenge.title}
                    className="glass rounded-2xl p-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="text-3xl">{challenge.icon}</div>
                      <div>
                        <h3 className="text-lg font-semibold text-white">{challenge.title}</h3>
                        <p className="text-white/70 text-sm">{challenge.description}</p>
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <div className="flex justify-between text-sm text-white/70 mb-2">
                        <span>Progress</span>
                        <span>{challenge.progress}/{challenge.target}</span>
                      </div>
                      <div className="w-full bg-white/20 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all"
                          style={{ width: `${(challenge.progress / challenge.target) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div className="text-sm text-yellow-400 font-medium">
                      Reward: {challenge.reward}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Upload Modal */}
      <AnimatePresence>
        {showUpload && (
          <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="glass rounded-2xl p-8 max-w-md w-full"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
            >
              <h2 className="text-2xl font-bold text-white mb-6 text-center">
                Share Your Creation! 🌟
              </h2>
              
              <div className="space-y-4">
                <div className="border-2 border-dashed border-white/30 rounded-xl p-8 text-center">
                  <Camera size={48} className="text-white/50 mx-auto mb-4" />
                  <p className="text-white/70 mb-4">Take a photo of your creation</p>
                  <button className="px-6 py-2 bg-white/20 hover:bg-white/30 text-white rounded-xl transition-colors">
                    Choose Photo
                  </button>
                </div>
                
                <textarea
                  placeholder="Tell us about your creation..."
                  className="w-full p-4 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/50 focus:outline-none focus:border-white/60 resize-none"
                  rows={3}
                />
                
                <select className="w-full p-4 rounded-xl bg-white/20 border border-white/30 text-white focus:outline-none focus:border-white/60">
                  <option value="">Select skill category</option>
                  <option value="bag_making">Bag Making</option>
                  <option value="art_crafts">Art & Crafts</option>
                  <option value="cooking">Cooking</option>
                </select>
              </div>
              
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowUpload(false)}
                  className="flex-1 py-3 px-6 bg-white/20 hover:bg-white/30 text-white rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setShowUpload(false)
                    speak("Great! Your creation has been shared with the community!")
                  }}
                  className="flex-1 py-3 px-6 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-xl font-medium"
                >
                  Share
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Community
