# 🎈 Balloon Boss

A fun React + Vite web application that tracks your pucker using MediaPipe FaceMesh and grows a balloon based on your lip movements!

## ✨ Features

- **Real-time Face Tracking**: Uses MediaPipe FaceMesh to detect mouth landmarks
- **Pucker Score Calculation**: Computes score based on inner lip distance vs mouth width
- **Smooth Scoring**: Exponential moving average for smooth, responsive tracking
- **Interactive Balloon**: SVG balloon that grows and changes color with your score
- **Confetti Animation**: Celebratory confetti when the balloon pops!
- **Beautiful UI**: Sky gradient background with animated floating clouds
- **Webcam View**: Small rounded card showing your camera feed
- **Score Tracking**: Live score and session best score display
- **Responsive Design**: Works on desktop and mobile devices

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- Modern web browser with camera access
- Webcam for face tracking

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd balloon-boss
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

5. Click "Start Camera" and allow camera permissions

6. Pucker your lips to grow the balloon!

## 🎯 How It Works

### Face Tracking
- Uses MediaPipe FaceMesh to detect 468 facial landmarks
- Focuses on mouth landmarks (upper/lower inner lip, mouth corners)
- Calculates pucker score as: `1 - (innerLipDistance / mouthWidth)`

### Scoring System
- Score ranges from 0-100
- Higher pucker = higher score
- Exponential moving average smoothing for responsive tracking
- Balloon pops at score 80+

### Balloon Mechanics
- Starts small (100px) and grows to maximum (300px)
- Color changes from blue → pink → salmon → red as it grows
- Pops with confetti animation when threshold is reached
- Resets size but keeps best score

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite
- **Face Tracking**: MediaPipe FaceMesh
- **Camera**: MediaPipe Camera Utils
- **Animations**: CSS animations + Canvas Confetti
- **Styling**: CSS with backdrop filters and gradients

## 📱 Browser Compatibility

- Chrome/Edge (recommended for best MediaPipe performance)
- Firefox
- Safari (may have limited MediaPipe support)

## 🔧 Configuration

### MediaPipe Options
- `maxNumFaces`: 1 (single face tracking)
- `refineLandmarks`: true (higher precision)
- `minDetectionConfidence`: 0.5
- `minTrackingConfidence`: 0.5

### Scoring Parameters
- `alpha`: 0.1 (smoothing factor)
- `popThreshold`: 80 (score to trigger pop)

## 🎨 Customization

### Colors
- Sky gradient colors in `src/index.css`
- Balloon color progression in `src/components/Balloon.jsx`
- UI element colors in component files

### Animations
- Cloud animation timing in `src/index.css`
- Balloon growth animation in `src/components/Balloon.jsx`
- Confetti settings in `src/components/Balloon.jsx`

## 🚧 Future Enhancements

- [ ] Backend integration with Supabase
- [ ] User authentication and score persistence
- [ ] Leaderboards and social features
- [ ] Multiple balloon types and themes
- [ ] Sound effects and music
- [ ] Mobile app version
- [ ] Advanced face filters and effects

## 🐛 Troubleshooting

### Camera Issues
- Ensure camera permissions are granted
- Check if another app is using the camera
- Try refreshing the page

### Face Tracking Issues
- Ensure good lighting conditions
- Face should be clearly visible to camera
- Check browser console for MediaPipe errors

### Performance Issues
- Close other browser tabs
- Ensure hardware acceleration is enabled
- Check if device meets MediaPipe requirements

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you encounter any issues or have questions, please open an issue on GitHub.

---

**Happy Pucking! 🎈💋**
