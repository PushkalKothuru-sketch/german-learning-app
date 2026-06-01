# DeutschLernen - German Language Learning Web App

An interactive, premium, single-page web application designed to make learning German engaging, visually stunning, and highly intuitive. 

Features state-of-the-art **glassmorphism** design systems, custom synthesized sound effects, dynamic Web Speech voice outputs, and multiple interactive mini-games.

## 🚀 Key Features

* **CEFR-Aligned Curriculum Levels**:
  * **A1 - Beginner**: Foundation greetings, base pronouns, numbers.
  * **A2 - Elementary**: Practical needs (shopping dialogue, food & drink, dining).
  * **B1 - Intermediate**: Travel situations (transit hubs, hotel booking, directions).
  * **B2 - Upper Intermediate**: Social dialogue (opinions, medical descriptions, emergency alerts).
* **Interactive 3D Spatial Crystals**: Features an interactive 3D rotating polyhedron (using **Three.js**) representing spatial vocabulary grids. Hovering tilts the model dynamically.
* **3D Flashcards Deck**: Double-sided review cards equipped with German voice synthesis. Grade card recall confidence to earn XP.
* **Conversational Scenario Phrases**: Study cards covering 6 distinct real-life situations (Restaurant, Supermarket, Directions, Emergencies, Hotel, Doctor) with toggleable English translations.
* **Three Interactive Mini-Games**:
  * *Word Matcher*: Connecting pairs of German/English vocabulary words.
  * *Sentence Builder*: Assembling scrambled word blocks into correct syntax.
  * *Listen & Spell*: Spelling spoken cues with multiple hint triggers.
* **Interactive Grammar Cheatsheet**: Quick references covering noun genders/articles, case declensions (Nominative, Accusative, Dative), modal verbs sentence structure, and conjugations for *sein* & *haben*.
* **confetti Achievements**: Badge milestones tracking Streaks and Level-ups.

---

## 🛠️ Tech Stack & Design

- **Core**: Vanilla HTML5 & ES6 JavaScript.
- **Styling**: Vanilla CSS3 (dynamic HSL tailormade palettes, neon glows, glassmorphism card styling, responsive layouts).
- **Libraries**: Three.js (WebGL rendering for interactive 3D).
- **APIs**: Web Speech API (`speechSynthesis`) and Web Audio API (tone generation chimes).

---

## 💻 Running Locally

Disables server-side browser caching for clean instant updates:

```bash
# Install dependencies
npm install

# Run the dev static server on port 3000
npm run dev
```

Open **[http://127.0.0.1:3000](http://127.0.0.1:3000)** in your browser.
