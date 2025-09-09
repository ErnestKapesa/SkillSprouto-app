import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useParams, useNavigate } from 'react-router-dom'
import { 
  ArrowLeft, 
  Play, 
  Pause, 
  CheckCircle, 
  Circle, 
  Star,
  Clock,
  Users,
  Volume2,
  Camera,
  Share2,
  Trophy
} from 'lucide-react'
import { useGame } from '../context/GameContext'
import { useVoice } from '../context/VoiceContext'

const SkillModule = () => {
  const { categoryId, skillId } = useParams()
  const navigate = useNavigate()
  const { completeSkill, addExperience } = useGame()
  const { speak, currentLanguage } = useVoice()
  
  const [currentStep, setCurrentStep] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [completedSteps, setCompletedSteps] = useState([])
  const [showCompletion, setShowCompletion] = useState(false)
  const [userPhoto, setUserPhoto] = useState(null)

  const skillData = {
    bag_making: {
      simple_tote: {
        title: 'Simple Tote Bag',
        description: 'Learn to make a beautiful and practical tote bag',
        duration: '30 minutes',
        difficulty: 'Easy',
        materials: ['Fabric (1 yard)', 'Scissors', 'Thread', 'Needle', 'Measuring tape'],
        steps: [
          {
            title: 'Cut the Fabric',
            description: 'Cut two rectangles of fabric, each 15 inches wide and 18 inches tall',
            videoUrl: 'https://example.com/video1',
            tips: 'Make sure to cut straight lines for a neat finish'
          },
          {
            title: 'Sew the Sides',
            description: 'Place the fabric pieces right sides together and sew the sides and bottom',
            videoUrl: 'https://example.com/video2',
            tips: 'Use a 1/2 inch seam allowance'
          },
          {
            title: 'Create the Handles',
            description: 'Cut two strips of fabric for handles, each 3 inches wide and 20 inches long',
            videoUrl: 'https://example.com/video3',
            tips: 'Fold and press the handles before sewing'
          },
          {
            title: 'Attach the Handles',
            description: 'Sew the handles to the top of the bag, making sure they are secure',
            videoUrl: 'https://example.com/video4',
            tips: 'Reinforce the handle attachment with extra stitches'
          },
          {
            title: 'Finish the Bag',
            description: 'Turn the bag right side out and press with an iron',
            videoUrl: 'https://example.com/video5',
            tips: 'Your tote bag is ready to use!'
          }
        ]
      },
      drawstring_bag: {
        title: 'Drawstring Bag',
        description: 'Create a cute drawstring bag perfect for small items',
        duration: '45 minutes',
        difficulty: 'Medium',
        materials: ['Fabric (1/2 yard)', 'Cord or ribbon', 'Scissors', 'Thread', 'Safety pin'],
        steps: [
          {
            title: 'Cut the Fabric',
            description: 'Cut a rectangle of fabric, 12 inches wide and 16 inches tall',
            videoUrl: 'https://example.com/video1',
            tips: 'Choose a fun pattern for your bag'
          },
          {
            title: 'Create the Casing',
            description: 'Fold the top edge down 2 inches and sew to create a casing for the drawstring',
            videoUrl: 'https://example.com/video2',
            tips: 'Leave a small opening to thread the cord through'
          },
          {
            title: 'Sew the Sides',
            description: 'Fold the fabric in half and sew the sides together',
            videoUrl: 'https://example.com/video3',
            tips: 'Make sure the casing is at the top'
          },
          {
            title: 'Thread the Cord',
            description: 'Use a safety pin to thread the cord through the casing',
            videoUrl: 'https://example.com/video4',
            tips: 'Tie the ends of the cord together'
          }
        ]
      }
    },
    art_crafts: {
      paper_flowers: {
        title: 'Paper Flowers',
        description: 'Create beautiful paper flowers that never wilt',
        duration: '20 minutes',
        difficulty: 'Easy',
        materials: ['Colored paper', 'Scissors', 'Glue', 'Pencil', 'Green pipe cleaners'],
        steps: [
          {
            title: 'Cut Petals',
            description: 'Cut 6-8 petal shapes from colored paper',
            videoUrl: 'https://example.com/video1',
            tips: 'Make each petal slightly different for a natural look'
          },
          {
            title: 'Shape the Petals',
            description: 'Gently curl the edges of each petal with your fingers',
            videoUrl: 'https://example.com/video2',
            tips: 'Be gentle to avoid tearing the paper'
          },
          {
            title: 'Create the Center',
            description: 'Cut a small circle for the flower center and glue it in place',
            videoUrl: 'https://example.com/video3',
            tips: 'Use a contrasting color for the center'
          },
          {
            title: 'Add the Stem',
            description: 'Glue a green pipe cleaner to the back of the flower',
            videoUrl: 'https://example.com/video4',
            tips: 'Your paper flower is complete!'
          }
        ]
      }
    }
  }

  const skill = skillData[categoryId]?.[skillId]

  useEffect(() => {
    if (skill) {
      speak(`Let's learn how to make ${skill.title}! This will take about ${skill.duration}.`)
    }
  }, [skill, speak])

  const handleStepComplete = (stepIndex) => {
    if (!completedSteps.includes(stepIndex)) {
      setCompletedSteps([...completedSteps, stepIndex])
      addExperience(20)
      
      if (stepIndex === skill.steps.length - 1) {
        setShowCompletion(true)
        completeSkill(`${categoryId}_${skillId}`)
        speak("Congratulations! You've completed this skill! You're amazing!")
      } else {
        speak("Great job! Let's move to the next step!")
      }
    }
  }

  const handleNextStep = () => {
    if (currentStep < skill.steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handlePhotoCapture = () => {
    // Simulate photo capture
    setUserPhoto('https://via.placeholder.com/300x200/4F46E5/FFFFFF?text=Your+Creation')
    speak("Great photo! You can share this with the community!")
  }

  if (!skill) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 flex items-center justify-center">
        <div className="text-center text-white">
          <h1 className="text-2xl font-bold mb-4">Skill not found</h1>
          <button
            onClick={() => navigate('/dashboard')}
            className="px-6 py-3 bg-white/20 rounded-xl hover:bg-white/30 transition-colors"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500">
      {/* Header */}
      <motion.div
        className="p-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <motion.button
            onClick={() => navigate('/dashboard')}
            className="p-3 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowLeft size={24} className="text-white" />
          </motion.button>
          
          <div className="flex-1">
            <h1 className="text-2xl md:text-3xl font-bold text-white">{skill.title}</h1>
            <p className="text-white/80">{skill.description}</p>
          </div>
          
          <div className="flex items-center gap-4 text-white/80">
            <div className="flex items-center gap-1">
              <Clock size={16} />
              <span>{skill.duration}</span>
            </div>
            <div className="flex items-center gap-1">
              <Star size={16} />
              <span>{skill.difficulty}</span>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="max-w-4xl mx-auto p-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Progress Bar */}
            <motion.div
              className="mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-white font-medium">Progress</span>
                <span className="text-white/80">{currentStep + 1} of {skill.steps.length}</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-3">
                <motion.div
                  className="bg-gradient-to-r from-yellow-400 to-orange-500 h-3 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentStep + 1) / skill.steps.length) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </motion.div>

            {/* Current Step */}
            <motion.div
              className="glass rounded-2xl p-6 mb-6"
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                  {currentStep + 1}
                </div>
                <h2 className="text-xl font-semibold text-white">
                  {skill.steps[currentStep].title}
                </h2>
              </div>
              
              <p className="text-white/90 mb-4 leading-relaxed">
                {skill.steps[currentStep].description}
              </p>
              
              <div className="bg-yellow-400/20 border border-yellow-400/30 rounded-xl p-4 mb-6">
                <div className="flex items-start gap-3">
                  <Star size={20} className="text-yellow-400 mt-0.5" />
                  <p className="text-white/90 text-sm">
                    <strong>Tip:</strong> {skill.steps[currentStep].tips}
                  </p>
                </div>
              </div>

              {/* Video Placeholder */}
              <div className="bg-black/20 rounded-xl p-8 text-center mb-6">
                <Play size={48} className="text-white/50 mx-auto mb-2" />
                <p className="text-white/70">Video tutorial will be here</p>
                <p className="text-white/50 text-sm">Step {currentStep + 1} video</p>
              </div>

              {/* Step Actions */}
              <div className="flex gap-3">
                <motion.button
                  onClick={() => handleStepComplete(currentStep)}
                  className={`flex-1 py-3 px-6 rounded-xl font-medium transition-all ${
                    completedSteps.includes(currentStep)
                      ? 'bg-green-500 text-white'
                      : 'bg-white/20 hover:bg-white/30 text-white'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center justify-center gap-2">
                    {completedSteps.includes(currentStep) ? (
                      <CheckCircle size={20} />
                    ) : (
                      <Circle size={20} />
                    )}
                    {completedSteps.includes(currentStep) ? 'Completed!' : 'Mark Complete'}
                  </div>
                </motion.button>

                <motion.button
                  onClick={() => speak(skill.steps[currentStep].description)}
                  className="px-4 py-3 rounded-xl bg-white/20 hover:bg-white/30 text-white transition-all"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Volume2 size={20} />
                </motion.button>
              </div>
            </motion.div>

            {/* Navigation */}
            <div className="flex justify-between">
              <motion.button
                onClick={handlePrevStep}
                disabled={currentStep === 0}
                className="px-6 py-3 rounded-xl bg-white/20 hover:bg-white/30 text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                whileHover={{ scale: currentStep === 0 ? 1 : 1.02 }}
                whileTap={{ scale: currentStep === 0 ? 1 : 0.98 }}
              >
                Previous
              </motion.button>

              <motion.button
                onClick={handleNextStep}
                disabled={currentStep === skill.steps.length - 1}
                className="px-6 py-3 rounded-xl bg-white/20 hover:bg-white/30 text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                whileHover={{ scale: currentStep === skill.steps.length - 1 ? 1 : 1.02 }}
                whileTap={{ scale: currentStep === skill.steps.length - 1 ? 1 : 0.98 }}
              >
                Next
              </motion.button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Materials */}
            <motion.div
              className="glass rounded-2xl p-6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h3 className="text-lg font-semibold text-white mb-4">Materials Needed</h3>
              <ul className="space-y-2">
                {skill.materials.map((material, index) => (
                  <motion.li
                    key={index}
                    className="flex items-center gap-2 text-white/90"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + (index * 0.1) }}
                  >
                    <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                    {material}
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Steps Overview */}
            <motion.div
              className="glass rounded-2xl p-6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h3 className="text-lg font-semibold text-white mb-4">Steps</h3>
              <div className="space-y-2">
                {skill.steps.map((step, index) => (
                  <motion.button
                    key={index}
                    onClick={() => setCurrentStep(index)}
                    className={`w-full p-3 rounded-xl text-left transition-all ${
                      index === currentStep
                        ? 'bg-white/30 text-white'
                        : completedSteps.includes(index)
                        ? 'bg-green-500/20 text-green-300'
                        : 'bg-white/10 hover:bg-white/20 text-white/80'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-center gap-3">
                      {completedSteps.includes(index) ? (
                        <CheckCircle size={16} className="text-green-400" />
                      ) : (
                        <Circle size={16} className="text-white/50" />
                      )}
                      <span className="text-sm font-medium">{step.title}</span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Completion Modal */}
      <AnimatePresence>
        {showCompletion && (
          <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="glass rounded-2xl p-8 max-w-md w-full text-center"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
            >
              <motion.div
                className="text-6xl mb-4"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 0.5 }}
              >
                🎉
              </motion.div>
              
              <h2 className="text-2xl font-bold text-white mb-2">Congratulations!</h2>
              <p className="text-white/80 mb-6">
                You've completed "{skill.title}"! You earned 100 points and a new badge!
              </p>

              {!userPhoto && (
                <motion.button
                  onClick={handlePhotoCapture}
                  className="w-full py-3 px-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-medium mb-4"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center justify-center gap-2">
                    <Camera size={20} />
                    Take a Photo of Your Creation
                  </div>
                </motion.button>
              )}

              {userPhoto && (
                <motion.div
                  className="mb-4"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <img src={userPhoto} alt="Your creation" className="w-full rounded-xl mb-4" />
                  <button
                    onClick={() => navigate('/community')}
                    className="w-full py-3 px-6 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-xl font-medium"
                  >
                    <div className="flex items-center justify-center gap-2">
                      <Share2 size={20} />
                      Share with Community
                    </div>
                  </button>
                </motion.div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={() => navigate('/dashboard')}
                  className="flex-1 py-3 px-6 bg-white/20 hover:bg-white/30 text-white rounded-xl transition-colors"
                >
                  Back to Dashboard
                </button>
                <button
                  onClick={() => setShowCompletion(false)}
                  className="flex-1 py-3 px-6 bg-white/20 hover:bg-white/30 text-white rounded-xl transition-colors"
                >
                  Continue Learning
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default SkillModule
