// games.js - Mini-games engine for German Learning App

class GameEngine {
  constructor(appInstance) {
    this.app = appInstance; // Reference to main app to add XP, trigger speak, etc.
    
    // Game 1 state: Matcher
    this.matcherSelected = null;
    this.matcherPairsCount = 0;
    this.matcherActiveCategory = 'all';

    // Game 2 state: Sentence Builder
    this.currentSentenceChallenge = null;
    this.builderPlacedWords = [];
    
    // Game 3 state: Listen & Spell
    this.currentSpellWord = null;
    this.spellHintsUsed = 0;
  }

  // ==========================================
  // GAME 1: WORD MATCHER LOGIC
  // ==========================================
  initMatcher(category = 'all') {
    this.matcherActiveCategory = category;
    this.matcherSelected = null;
    this.matcherPairsCount = 0;

    const grid = document.getElementById('matcher-grid');
    grid.innerHTML = '';

    // Filter vocab words that are single words or short nouns
    let pool = vocabData;
    if (category !== 'all') {
      pool = vocabData.filter(v => v.category === category);
    }
    
    // Select 4 random words
    if (pool.length < 4) pool = vocabData; // fallback
    const selectedWords = [...pool].sort(() => 0.5 - Math.random()).slice(0, 4);
    this.matcherPairsCount = selectedWords.length;

    // Create 8 items (4 German, 4 English)
    const items = [];
    selectedWords.forEach(word => {
      // German term
      items.push({
        id: word.id,
        text: word.german,
        lang: 'de',
        matchId: word.id
      });
      // English term
      items.push({
        id: word.id + '_en',
        text: word.english,
        lang: 'en',
        matchId: word.id
      });
    });

    // Shuffle the items
    items.sort(() => 0.5 - Math.random());

    // Render items in grid
    items.forEach(item => {
      const card = document.createElement('div');
      card.className = 'matcher-item';
      card.textContent = item.text;
      card.dataset.id = item.id;
      card.dataset.matchId = item.matchId;
      card.dataset.lang = item.lang;

      card.addEventListener('click', () => this.handleMatcherClick(card));
      grid.appendChild(card);
    });
  }

  handleMatcherClick(card) {
    if (card.classList.contains('matched') || card.classList.contains('selected')) {
      return;
    }

    // Play visual select
    card.classList.add('selected');

    if (!this.matcherSelected) {
      // First selection
      this.matcherSelected = card;
    } else {
      // Second selection
      const card1 = this.matcherSelected;
      const card2 = card;
      this.matcherSelected = null;

      // Check if they are of different languages and have matching matchId
      const isMatch = (card1.dataset.matchId === card2.dataset.matchId) && 
                      (card1.dataset.lang !== card2.dataset.lang);

      if (isMatch) {
        // Success match
        card1.className = 'matcher-item matched';
        card2.className = 'matcher-item matched';
        
        // Speak the German word if one of them is German
        const germanWord = card1.dataset.lang === 'de' ? card1.textContent : card2.textContent;
        this.app.speak(germanWord);

        // Check if all matched
        const matchedItems = document.querySelectorAll('.matcher-item.matched');
        if (matchedItems.length === this.matcherPairsCount * 2) {
          // Completed Game!
          setTimeout(() => {
            this.app.awardXP(20, 'Word Matcher Completed!');
            this.app.triggerConfetti();
            this.initMatcher(this.matcherActiveCategory); // reset game automatically
          }, 800);
        }
      } else {
        // Fail match
        card1.classList.remove('selected');
        card2.classList.remove('selected');
        card1.classList.add('incorrect');
        card2.classList.add('incorrect');

        setTimeout(() => {
          card1.classList.remove('incorrect');
          card2.classList.remove('incorrect');
        }, 500);
      }
    }
  }

  // ==========================================
  // GAME 2: SENTENCE BUILDER LOGIC
  // ==========================================
  initSentenceBuilder() {
    this.builderPlacedWords = [];
    
    // Choose a random sentence challenge
    const index = Math.floor(Math.random() * sentenceChallenges.length);
    this.currentSentenceChallenge = sentenceChallenges[index];

    // Set translation display
    document.getElementById('sentence-translation').textContent = `"${this.currentSentenceChallenge.english}"`;
    document.getElementById('builder-hint').textContent = `Hint: ${this.currentSentenceChallenge.hint}`;

    this.renderSentenceBuilder();
  }

  renderSentenceBuilder() {
    const dropArea = document.getElementById('builder-drop-area');
    const wordBank = document.getElementById('word-bank');

    dropArea.innerHTML = '';
    wordBank.innerHTML = '';

    // Render placed words in the drop area
    this.builderPlacedWords.forEach((word, index) => {
      const token = document.createElement('div');
      token.className = 'word-token';
      token.textContent = word;
      token.addEventListener('click', () => this.removeWordFromSentence(index));
      dropArea.appendChild(token);
    });

    // If drop area is empty, show visual placeholder
    if (this.builderPlacedWords.length === 0) {
      const placeholder = document.createElement('span');
      placeholder.style.color = 'var(--text-muted)';
      placeholder.style.fontSize = '0.95rem';
      placeholder.textContent = 'Click words below to build the sentence...';
      dropArea.appendChild(placeholder);
    }

    // Scramble the original words that have NOT been placed yet
    // Since duplicates might exist, we track which ones have been placed.
    // Let's copy the words array
    const originalWords = [...this.currentSentenceChallenge.words];
    
    // We want to list all words in the bank. If a word is already placed, we dim it.
    // First, let's keep track of occurrences.
    const placedCounts = {};
    this.builderPlacedWords.forEach(w => {
      placedCounts[w] = (placedCounts[w] || 0) + 1;
    });

    originalWords.forEach((word) => {
      const token = document.createElement('div');
      token.className = 'word-token';
      token.textContent = word;

      // Determine if this instance is already placed
      if (placedCounts[word] > 0) {
        token.classList.add('placed');
        placedCounts[word]--;
      } else {
        token.addEventListener('click', () => this.placeWordInSentence(word));
      }

      wordBank.appendChild(token);
    });
  }

  placeWordInSentence(word) {
    this.builderPlacedWords.push(word);
    this.renderSentenceBuilder();
  }

  removeWordFromSentence(index) {
    this.builderPlacedWords.splice(index, 1);
    this.renderSentenceBuilder();
  }

  checkSentence() {
    if (!this.currentSentenceChallenge) return;

    const userSentence = this.builderPlacedWords.join(' ');
    const correctSentence = this.currentSentenceChallenge.german;

    if (userSentence === correctSentence) {
      // Correct!
      const dropArea = document.getElementById('builder-drop-area');
      dropArea.style.borderColor = 'var(--success)';
      dropArea.style.background = 'rgba(16, 185, 129, 0.1)';
      
      this.app.speak(correctSentence);
      
      setTimeout(() => {
        this.app.awardXP(25, 'Sentence Constructed Correctly!');
        this.app.triggerConfetti();
        this.initSentenceBuilder(); // Next sentence
      }, 1200);
    } else {
      // Incorrect order
      const dropArea = document.getElementById('builder-drop-area');
      dropArea.classList.add('active-hover'); // triggers border color
      dropArea.style.borderColor = 'var(--danger)';
      dropArea.style.background = 'rgba(239, 68, 68, 0.1)';
      
      // Shake animation
      dropArea.style.animation = 'shakeError 0.4s ease';

      setTimeout(() => {
        dropArea.style.borderColor = '';
        dropArea.style.background = '';
        dropArea.style.animation = '';
        // Clear placement so they can retry
        this.builderPlacedWords = [];
        this.renderSentenceBuilder();
      }, 1000);
    }
  }

  // ==========================================
  // GAME 3: LISTEN & SPELL LOGIC
  // ==========================================
  initListenSpell() {
    this.spellHintsUsed = 0;
    document.getElementById('spell-input').value = '';
    document.getElementById('spell-hint-display').textContent = 'Need a hint? Click the hint button below.';

    // Choose any vocabulary word or phrase
    const index = Math.floor(Math.random() * vocabData.length);
    this.currentSpellWord = vocabData[index];

    // Trigger initial play after a brief moment
    setTimeout(() => {
      this.playSpellAudio();
    }, 400);
  }

  playSpellAudio() {
    if (!this.currentSpellWord) return;
    
    // We speak the German text. If it is a noun, we might speak it with or without the article.
    // We will speak the exact German text stored.
    this.app.speak(this.currentSpellWord.german);
    
    // Pulse animation on play button wrapper
    const wrapper = document.querySelector('.audio-trigger-wrapper');
    wrapper.style.boxShadow = '0 0 30px rgba(139, 92, 246, 0.6)';
    setTimeout(() => {
      wrapper.style.boxShadow = '';
    }, 600);
  }

  showSpellHint() {
    if (!this.currentSpellWord) return;
    
    const word = this.currentSpellWord.german;
    this.spellHintsUsed++;

    const display = document.getElementById('spell-hint-display');

    if (this.spellHintsUsed === 1) {
      // Hint 1: Show character spaces/underscores
      const obscured = word.split('').map(char => {
        if (char === ' ') return '  ';
        return '_';
      }).join(' ');
      display.textContent = `Pattern: ${obscured} (${word.length} characters)`;
    } else if (this.spellHintsUsed === 2) {
      // Hint 2: Show first letter and final English meaning
      display.textContent = `Starts with "${word.charAt(0)}" — Meaning: "${this.currentSpellWord.english}"`;
    } else {
      // Hint 3: Show pronunciation guide
      display.textContent = `Pronounced like: [ ${this.currentSpellWord.pronunciation} ]`;
    }
  }

  checkSpelling() {
    if (!this.currentSpellWord) return;

    const inputVal = document.getElementById('spell-input').value.trim();
    
    // Standardize text comparison (ignore case, multiple spaces, and special symbols in punctuation)
    const normalize = (str) => {
      return str
        .toLowerCase()
        .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, "")
        .replace(/\s+/g, " ")
        .trim();
    };

    const isCorrect = normalize(inputVal) === normalize(this.currentSpellWord.german);

    const inputElement = document.getElementById('spell-input');

    if (isCorrect) {
      inputElement.style.borderColor = 'var(--success)';
      inputElement.style.boxShadow = 'var(--glow-success)';
      
      // Speak again to reinforce
      this.playSpellAudio();

      // Deduct points for hints used
      const xpReward = Math.max(10, 30 - (this.spellHintsUsed * 8));

      setTimeout(() => {
        this.app.awardXP(xpReward, `Spelled Correctly! (-${this.spellHintsUsed * 8} XP for hints)`);
        this.app.triggerConfetti();
        this.initListenSpell(); // Next word
      }, 1200);
    } else {
      inputElement.style.borderColor = 'var(--danger)';
      inputElement.style.boxShadow = 'var(--glow-danger)';
      inputElement.style.animation = 'shakeError 0.4s ease';

      setTimeout(() => {
        inputElement.style.borderColor = '';
        inputElement.style.boxShadow = '';
        inputElement.style.animation = '';
      }, 1000);
    }
  }
}

// Export for app.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = GameEngine;
}
