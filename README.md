# PoderTimer - Faculty Timer Application

A professional timer application designed specifically for faculty use, featuring additive quick timers, enhanced meeting management, and productivity tools.

## ✨ Key Features

### ⏱️ Additive Quick Timers
- **+1 Min**: Add one minute to current timer
- **+5 Min**: Add five minutes to current timer  
- **+10 Min**: Add ten minutes to current timer
- Perfect for extending meetings or focus sessions on the fly

### 📋 Enhanced Meeting Timers
- **Meeting (1 hr)**: Full-width button with dropdown time selection (45/50/55/60 min)
- **Meeting (30 min)**: Full-width button with dropdown time selection (15/20/25/30 min)
- **Custom Alarm Options**: Choose from Beep Once, Beep 3x, Continuous, Chime, Bell
- **Hover-activated dropdowns** for quick customization
- **Persistent settings** remember your preferences

### 🍅 Advanced Pomodoro System
- Complete Pomodoro cycle management with visual progress indicators
- Customizable work and break durations
- Automatic progression through work/break cycles
- Visual cycle tracking with emoji indicators

### ✅ P Tasks Management
- Add, edit, and delete tasks with full CRUD operations
- Mark tasks complete/incomplete with visual feedback
- Task creation timestamps and persistent storage
- Professional task list interface

### 🕐 Professional Clock Display
- Real-time local time and date display
- Multi-timezone support for international collaboration
- 12/24 hour format options

### ⚙️ Comprehensive Settings
- **Always on Top**: Stay visible during presentations and video calls
- **Sound Controls**: Multiple alarm types and volume settings
- **Timer Customization**: Adjust all durations and alert messages
- **Persistent Storage**: All preferences saved automatically

## 🚀 Installation & Setup

### Prerequisites
- Node.js (version 14 or higher)
- npm (comes with Node.js)

### Setup
1. Clone or download this repository
2. Navigate to the project directory
3. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application
```bash
npm start
```

### Building for Distribution

#### Build for current platform:
```bash
npm run build
```

#### Build for Mac:
```bash
npm run build:mac
```

#### Build for Windows:
```bash
npm run build:win
```

#### Build for all platforms:
```bash
npm run build:all
```

The built applications will be available in the `dist` folder.

## Usage

### Timer Controls
- Use the hour/minute/second inputs to set a custom timer
- Click Start/Pause/Reset to control the timer
- The timer display shows the remaining time

### Preset Buttons
- **Meeting (1 hr)**: Sets a 50-minute timer by default with meeting action reminder
- **Meeting (30 min)**: Sets a 25-minute timer by default with meeting action reminder  
- **Tomato**: Starts a Pomodoro cycle with work and break periods

### Always on Top Feature
The "Always on Top" setting ensures PoderTimer stays visible above all other windows, including:
- PowerPoint presentations in full-screen mode
- Video calls and screen sharing
- Any other full-screen applications

Enable this feature through:
1. Settings menu → Always on Top checkbox, OR
2. View menu → Always on Top

### Settings
Access settings to customize:
- Always on Top behavior
- Second timezone display
- Meeting timer durations and alert messages
- Pomodoro work/break durations and cycle counts
- Sound notifications

### Pomodoro (Tomato Timer)
The Pomodoro timer includes:
- Customizable work periods (default: 25 minutes)
- Short breaks between work sessions (default: 5 minutes)
- Long breaks after completing all cycles (default: 15 minutes)
- Visual cycle indicators
- Automatic progression through work and break periods

## Technical Details

Built with:
- Electron for cross-platform desktop application
- HTML/CSS/JavaScript for the user interface
- Native notifications and system integration

## License

MIT License - feel free to modify and distribute as needed.

## Troubleshooting

### Buttons Not Working
If the application buttons are not responding:

1. **Restart the Application**: Close and reopen PoderTimer
2. **Check Console**: If running from terminal, look for JavaScript errors
3. **Clear Settings**: Delete stored settings by going to Settings → Reset to Defaults
4. **Reinstall**: 
   ```bash
   rm -rf node_modules
   npm install
   npm start
   ```

### Common Issues

**Timer Not Starting**: 
- Ensure you have set a time value or selected a preset
- Check that the Start button is visible (not replaced by Pause)

**Meeting Buttons**: 
- Click the meeting button to open dropdown menu
- Select desired time and alarm type
- Timer will auto-start when time is selected

**Always on Top Not Working**: 
- Check Settings → Display Options → Always on Top
- Restart the application after changing this setting

**Sound Not Playing**: 
- Check Settings → Sound → Enable timer sounds
- Test different alarm types using the Test Sound button
- Ensure system volume is not muted

### Known Limitations
- Some audio features require user interaction before first use (browser security)
- Always on Top may not work with all window managers on Linux
- Very large numbers in time inputs may cause display issues
