# ByteQuest

!\[ByteQuest robot in the mountains](world.webp)

A browser game for practicing Python, mathematics, machine learning and deep learning. Work through 14 levels with 42 challenges. Each correct first completion earns 20 XP. Missed questions stay in Review until you solve them there.

## Play locally

Open `index.html` in a browser or run the following command from this folder and visit http://localhost:8000.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Progress lives in browser local storage for each origin. Opening a different address starts a separate game. No API key, backend or package installation is needed.

## Learning path

* Levels 1–4 cover Python syntax, loops, data structures and functions.
* Levels 5–9 cover NumPy, Pandas, charts, linear algebra, probability and gradients.
* Levels 10–12 introduce regression, model evaluation and learning algorithms.
* Levels 13–14 introduce neural networks, convolution and attention.

## Source

* `index.html` contains the layout and responsive styles.
* `game.js` handles navigation, answer checking, streaks, badges and saving.
* `course.js` contains the lessons and exercises. For multiple choice, list the correct answer first and separate choices with a vertical bar. The game shuffles the choices. Short answers use exact text after trimming whitespace.
* `world.webp` provides the landscape and robot avatar.

The game checks answers to exercises. It does not execute Python code.

