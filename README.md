# ♚ Chess Tic-Tac-Toe ♔

A beautiful, chess-themed tic-tac-toe game with AI opponents, sound effects, statistics tracking, and PWA support.

![Chess Tic-Tac-Toe](https://img.shields.io/badge/Game-Tic--Tac--Toe-gold?style=for-the-badge)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow?style=for-the-badge)
![PWA](https://img.shields.io/badge/PWA-Installable-blue?style=for-the-badge)

## 🎮 Features

### Game Modes
- **Player vs Player** - Classic two-player mode with custom names
- **vs AI (Easy)** - AI makes random moves
- **vs AI (Medium)** - Smart AI with strategic play
- **vs AI (Hard)** - Unbeatable AI using minimax algorithm

### Enhanced Gameplay
- 🎵 **Sound Effects** - Move, win, lose, and draw sounds with toggle
- 🎨 **Animations** - Smooth piece placement, win celebrations, and board shake effects
- 📊 **Statistics Tracking** - View wins, losses, and draws per game mode
- 👥 **Custom Player Names** - Enter names for PvP games (appears in win messages)
- 🎭 **Chess Theme** - Beautiful chess board pattern with king pieces

### Progressive Web App (PWA)
- ✅ **Installable** - Add to home screen on any device
- 📱 **Responsive** - Works perfectly on mobile, tablet, and desktop
- 🌐 **Offline Support** - Play offline with service worker caching
- 💾 **Local Storage** - Stats persist across sessions
- 🎯 **App Shortcuts** - Quick launch shortcuts for different game modes

## 🚀 How to Play

### Online
Visit the game at: [Your GitHub Pages URL]

### Local Setup
1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/chess-tic-tac-toe.git
   cd chess-tic-tac-toe
   ```

2. Open `index.html` in your browser

3. Or serve locally with Python:
   ```bash
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000`

### Installation
- **Desktop (Chrome/Edge)**: Click the install button in the address bar
- **Android**: Tap "Add to Home Screen" or use the install option
- **iOS**: Tap Share → Add to Home Screen
- **Windows/Mac**: Can be installed as a standalone app

## 🎯 Game Rules

1. Players take turns placing their piece on the board
2. First player to get 3 in a row (horizontal, vertical, or diagonal) wins
3. If the board fills up with no winner, it's a draw

## 📊 Statistics

The game automatically tracks:
- **PvP Mode**: Total wins and draws
- **AI Modes**: Wins and losses per difficulty level
- All data stored locally in your browser

View stats anytime by clicking the **📊 View Stats** button!

## 🎵 Sound Effects

Toggle sounds on/off with the **🔊** button during gameplay:
- 🔊 **Move**: Beep when placing a piece
- 🔊 **Win**: Double chime on victory
- 🔊 **Lose**: Low tone when AI wins
- 🔊 **Draw**: Two-note sound for draws

## 🎨 Customization

### For PvP Games
- Enter custom names for both players
- Names appear in turn indicators and win messages
- Example: "Alice Wins! ♔" instead of "White Wins!"

### Audio Context
The game uses Web Audio API for sound generation - no external audio files needed!

## 🛠️ Technical Details

### Technology Stack
- **HTML5** - Semantic markup and PWA manifest
- **CSS3** - Animations, gradients, and responsive design
- **JavaScript (ES6+)** - Game logic, AI, and audio synthesis
- **Service Worker** - Offline support and caching

### AI Algorithms
- **Easy**: Random move selection
- **Medium**: Strategic play with win/block detection
- **Hard**: Minimax algorithm for optimal play

### Storage
- localStorage API for persistent statistics
- No server required - works completely client-side

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎓 Learning Resources

Great for learning:
- Game development concepts
- Web Audio API
- Service Workers and PWA
- Minimax algorithm
- React-less interactive UI
- localStorage API

## 📝 License

MIT License - Feel free to use and modify!

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

## 🎉 Features Wishlist

Future enhancements:
- [ ] Multiplayer online (WebSocket)
- [ ] Different board sizes
- [ ] Game history/replay
- [ ] Leaderboard
- [ ] Theme customization
- [ ] Difficulty ratings

## 💬 Feedback

Have suggestions or found a bug? Feel free to open an issue!

---

**Made with ♥️ and chess pieces**

Enjoy the game! 🎮
