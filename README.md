# Simon Game Project

A web-based Simon memory game with user authentication and audio effects.

## Project Structure

```
ProjctJSLeah/
├── audio/          # Sound effects for the game
├── css/            # Stylesheets
│   ├── game.css
│   ├── loby.css
│   ├── login.css
│   └── register.css
├── html/           # HTML pages
│   ├── game.html
│   ├── loby.html
│   ├── login.html
│   └── register.html
├── image/          # Game images and backgrounds
├── js/             # JavaScript files
│   ├── game.js
│   ├── loby.js
│   ├── login.js
│   └── register.js
└── README.md
```

## Features

- User registration and login system
- Simon memory game with increasing difficulty
- Audio feedback for button presses
- Win/lose tracking
- Game lobby

## Setup

1. Add audio files to the `audio/` folder:
   - sound1.mp3, sound2.mp3, sound3.mp3, sound4.mp3
   - gameover.mp3, win.mp3, start.mp3

2. Open `html/login.html` in a web browser to start

## How to Play

1. Register or login
2. Click "Start game" to begin
3. Watch the sequence of colored buttons
4. Repeat the sequence by clicking the buttons
5. Each round adds one more step to the sequence
6. Win by completing 8 rounds

## Technologies

- HTML5
- CSS3
- JavaScript (Vanilla)
- LocalStorage for user data
