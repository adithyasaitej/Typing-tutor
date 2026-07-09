# Typing Tutor Website

This project is a typing tutor made with **HTML, CSS, JavaScript, and C++**. It helps users improve typing speed, accuracy, punctuation practice, number typing, and beginner keyboard skills.

## Project Files

- `index.html` - Creates the structure of the website.
- `style.css` - Adds layout, colors, buttons, dark mode, keyboard design, and responsive UI.
- `script.js` - Handles typing logic, timer, WPM, accuracy, games, progress bar, result card, and saved best scores.
- `typing_stats.cpp` - A simple C++ console version that calculates mistakes, accuracy, and grade.

## Website Features

- Beginner key practice
- Words practice
- Sentences practice
- Story practice with punctuation
- Daily challenge
- Numbers practice
- Punctuation practice
- Word Rush game
- Letter Blast game
- Easy, Medium, and Hard difficulty levels
- Timer, WPM, accuracy, mistakes, and score
- Progress bar
- On-screen keyboard with next-key highlight
- Mistake review
- Result card with grade
- Best score saving using browser local storage
- Sound on/off option
- Light and dark mode

## How to Run the Website

1. Open the project folder.
2. Double-click `index.html`.
3. The typing tutor will open in the browser.

No internet connection or installation is needed for the website.

## How to Run the C++ Program

Compile:

```bash
g++ typing_stats.cpp -o typing_stats.exe
```

Run:

```bash
typing_stats.exe
```

## How It Works

The JavaScript file stores practice texts in arrays. When the user selects a mode, one text is shown on the screen. As the user types, each character is compared with the original text.

If the character is correct, it is marked green. If it is wrong, it is marked red. The program also calculates:

- WPM using correct characters divided by 5
- Accuracy using correct characters and total typed characters
- Mistakes by counting wrong characters
- Progress using typed length and total text length

## C++ Logic

The C++ program asks the user to choose a practice type and difficulty. It then compares the typed sentence with the original sentence character by character.

It calculates:

- Mistakes
- Accuracy percentage
- Grade

## Best Points for Explanation

- HTML is used for page structure.
- CSS is used for design and responsive layout.
- JavaScript is used for interactivity and calculations.
- C++ is used to show the same typing score logic in a console program.
- The project is useful because it improves speed, accuracy, and typing confidence.

## Future Improvements

- Add user login.
- Add a leaderboard.
- Add more stories and lessons.
- Add finger placement images.
- Add downloadable result reports.
