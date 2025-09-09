# SkillSprouto 🌟

A virtual assistant web app for teaching creative skills to underprivileged kids, featuring multilingual support and engaging gamification elements.

## Features

### 🎯 Core Features
- **Multilingual Voice Assistant**: Supports Swahili, Zulu, French, Bemba, and English
- **Interactive Skill Modules**: Step-by-step tutorials for various creative skills
- **Gamification System**: Badges, levels, points, and challenges to keep kids engaged
- **Community Platform**: Share creations and get feedback from peers
- **Child-Friendly Design**: Colorful, intuitive interface with smooth animations

### 🎨 Skill Categories
- **Bag Making**: Simple tote bags, drawstring bags, mini backpacks
- **Art & Crafts**: Paper flowers, origami animals, clay sculptures
- **Simple Cooking**: Healthy sandwiches, fruit smoothies, mini pancakes

### 🌍 Language Support
- English (en)
- Swahili (sw)
- Zulu (zu)
- French (fr)
- Bemba (bem)

### 🏆 Gamification Elements
- **Level System**: Progress through levels by earning experience points
- **Badges**: Unlock achievements for completing skills and challenges
- **Streaks**: Maintain daily learning streaks
- **Challenges**: Weekly and special challenges with rewards
- **Leaderboard**: See top learners in the community

## Technology Stack

- **Frontend**: React 18 with Vite
- **Styling**: Tailwind CSS with custom animations
- **Animations**: Framer Motion for smooth, engaging animations
- **Voice**: Web Speech API for text-to-speech and speech recognition
- **Icons**: Lucide React for consistent iconography
- **Routing**: React Router DOM for navigation

## Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd SkillSprouto-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/
│   ├── WelcomePage.jsx      # Landing page with animations
│   ├── Dashboard.jsx        # Main learning dashboard
│   ├── SkillModule.jsx      # Individual skill tutorials
│   ├── Community.jsx        # Community features
│   └── VoiceAssistant.jsx   # Voice interaction component
├── context/
│   ├── VoiceContext.jsx     # Voice assistant state management
│   └── GameContext.jsx      # Gamification state management
├── App.jsx                  # Main app component
├── main.jsx                 # App entry point
└── index.css                # Global styles
```

## Key Components

### Voice Assistant
- Real-time speech recognition and synthesis
- Multilingual support with cultural context
- Friendly personality that adapts to different languages
- Visual feedback for listening and speaking states

### Skill Modules
- Interactive step-by-step tutorials
- Progress tracking and completion rewards
- Material lists and helpful tips
- Photo capture for sharing creations

### Community Features
- Gallery of user creations
- Like, comment, and share functionality
- Top learners leaderboard
- Community challenges and rewards

### Gamification System
- Experience points and level progression
- Achievement badges for various milestones
- Learning streaks to encourage daily engagement
- Weekly challenges with special rewards

## Design Philosophy

### Child-Friendly Design
- Large, colorful buttons and clear typography
- Smooth animations that delight without overwhelming
- Intuitive navigation with visual cues
- Accessibility considerations for different abilities

### Cultural Sensitivity
- Local language support with appropriate greetings and encouragement
- Culturally relevant skill modules
- Community features that promote positive interaction

### Educational Value
- Structured learning progression
- Clear instructions with visual aids
- Encouragement and positive reinforcement
- Peer learning through community features

## Browser Support

- Chrome (recommended for best voice features)
- Firefox
- Safari
- Edge

Note: Voice features require HTTPS in production environments.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Designed for underprivileged children to learn valuable creative skills
- Inspired by the need for accessible, culturally relevant educational tools
- Built with love for the global community of young learners

---

**SkillSprouto** - Empowering children through creativity, one skill at a time! 🌟
