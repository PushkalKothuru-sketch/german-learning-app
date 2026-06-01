// app.js - Main Application Controller for DeutschLernen

class App {
  constructor() {
    this.stats = {
      xp: 0,
      streak: 1,
      lastActive: new Date().toDateString(),
      unlockedBadges: [],
      sentencesBuilt: 0,
      noHintSpellings: 0,
      reviewedCount: 0
    };

    this.activeView = 'dashboard';
    this.activeCategory = 'essentials';
    this.deck = [];
    this.deckIndex = 0;
    this.germanVoice = null;
    this.activeScenario = 'restaurant';
    this.showTranslations = true;
    
    // Web Audio Context for synthesized sound FX
    this.audioCtx = null;

    // Load initial stats
    this.loadStats();

    // Initialize Game Engine
    this.games = new GameEngine(this);

    // Initialize Speech Synthesis
    this.initSpeech();

    // Bind DOM events
    this.bindEvents();

    // Set up Views
    this.navigate(this.stats.xp > 0 ? 'dashboard' : 'dashboard');
    this.updateUI();
    this.init3DModel();
  }

  // ==========================================
  // STATE MANAGEMENT
  // ==========================================
  loadStats() {
    const saved = localStorage.getItem('deutsch_learn_stats');
    if (saved) {
      try {
        this.stats = { ...this.stats, ...JSON.parse(saved) };
        
        // Calculate Streak: Check if last active day was yesterday or today
        const today = new Date().toDateString();
        const lastActiveDate = new Date(this.stats.lastActive);
        const todayDate = new Date(today);
        const diffTime = Math.abs(todayDate - lastActiveDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 1) {
          // Increment streak if active on consecutive day
          this.stats.streak += 1;
          this.stats.lastActive = today;
          this.saveStats();
        } else if (diffDays > 1) {
          // Reset streak if gap is larger than 1 day
          this.stats.streak = 1;
          this.stats.lastActive = today;
          this.saveStats();
        }
      } catch (e) {
        console.error("Error parsing stats, resetting", e);
      }
    }
  }

  saveStats() {
    this.stats.lastActive = new Date().toDateString();
    localStorage.setItem('deutsch_learn_stats', JSON.stringify(this.stats));
    this.updateUI();
    this.checkBadges();
  }

  awardXP(amount, reason = '') {
    this.stats.xp += amount;
    this.saveStats();
    this.playTone(523.25, 0.1, 'sine'); // C5
    setTimeout(() => this.playTone(659.25, 0.15, 'sine'), 100); // E5

    // Show floating XP notification
    this.showFloatingXP(amount, reason);
  }

  showFloatingXP(amount, reason) {
    const overlay = document.getElementById('modal-overlay');
    const content = document.getElementById('modal-content-area');
    
    // Inject success status modal
    content.innerHTML = `
      <div class="modal-icon success">✓</div>
      <h2>Awesome Job!</h2>
      <p class="xp-award">+${amount} XP Awarded</p>
      <p style="color: var(--text-secondary); margin-bottom: 1rem;">${reason}</p>
      <button class="control-btn btn-primary" onclick="app.closeModal()">Continue</button>
    `;
    
    overlay.classList.add('active');
  }

  closeModal() {
    document.getElementById('modal-overlay').classList.remove('active');
  }

  getLevel() {
    return Math.floor(this.stats.xp / 150) + 1;
  }

  // ==========================================
  // AUDIO SYNTHESIS (Web Audio API)
  // ==========================================
  playTone(frequency, duration, type = 'sine') {
    try {
      if (!this.audioCtx) {
        this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      
      osc.type = type;
      osc.frequency.setValueAtTime(frequency, this.audioCtx.currentTime);
      
      gain.gain.setValueAtTime(0.12, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.audioCtx.currentTime + duration);
      
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      
      osc.start();
      osc.stop(this.audioCtx.currentTime + duration);
    } catch (e) {
      console.warn("Audio Context not allowed or initialized", e);
    }
  }

  playErrorSound() {
    this.playTone(180, 0.15, 'triangle');
    setTimeout(() => this.playTone(130, 0.25, 'triangle'), 100);
  }

  // ==========================================
  // SPEECH SYNTHESIS
  // ==========================================
  initSpeech() {
    const findVoice = () => {
      const voices = window.speechSynthesis.getVoices();
      // Search for German voice
      this.germanVoice = voices.find(v => v.lang.startsWith('de')) || voices[0];
    };

    findVoice();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = findVoice;
    }
  }

  speak(text) {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel(); // Cancel active speak
      
      // Clean up articles for pronunciation focus if needed, but speaking it naturally is better.
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.voice = this.germanVoice;
      utterance.lang = 'de-DE';
      utterance.rate = 0.85; // slightly slower for learners
      utterance.pitch = 1.0;
      
      window.speechSynthesis.speak(utterance);
    } else {
      console.warn("Speech synthesis not supported in this browser.");
    }
  }

  // ==========================================
  // NAVIGATION & UI
  // ==========================================
  navigate(viewId) {
    this.activeView = viewId;
    
    // Toggle active sidebar link
    document.querySelectorAll('.nav-item').forEach(item => {
      if (item.dataset.view === viewId) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    // Toggle active section
    document.querySelectorAll('.view-section').forEach(sec => {
      if (sec.id === `${viewId}-view`) {
        sec.classList.add('active');
      } else {
        sec.classList.remove('active');
      }
    });

    // Custom view setup on route entry
    if (viewId === 'learn') {
      this.initVocabDeck(this.activeCategory);
    } else if (viewId === 'play') {
      this.showGameSelection();
    } else if (viewId === 'achievements') {
      this.renderAchievements();
    } else if (viewId === 'scenarios') {
      this.initScenarios();
    }
  }

  updateUI() {
    // Top-level stats updates
    const xpElements = document.querySelectorAll('.stat-xp-val');
    const levelElements = document.querySelectorAll('.stat-level-val');
    const streakElements = document.querySelectorAll('.stat-streak-val');

    const curLevel = this.getLevel();
    const nextLevelXP = curLevel * 150;
    const prevLevelXP = (curLevel - 1) * 150;
    const progressPercent = ((this.stats.xp - prevLevelXP) / (nextLevelXP - prevLevelXP)) * 100;

    xpElements.forEach(el => el.textContent = `${this.stats.xp} XP`);
    levelElements.forEach(el => el.textContent = `Level ${curLevel}`);
    streakElements.forEach(el => el.textContent = `${this.stats.streak} Days`);

    // Dashboard progress bar
    const progressFill = document.getElementById('level-progress-fill');
    if (progressFill) {
      progressFill.style.width = `${Math.min(100, Math.max(0, progressPercent))}%`;
    }
  }

  startLevel(lvl) {
    const levelToCategoryMap = {
      'A1': 'essentials',
      'A2': 'food',
      'B1': 'travel',
      'B2': 'conversation'
    };
    this.activeCategory = levelToCategoryMap[lvl] || 'essentials';
    this.navigate('learn');
  }

  // ==========================================
  // SPATIAL 3D MODEL LOGIC (Three.js)
  // ==========================================
  init3DModel() {
    const container = document.getElementById('threejs-container');
    if (!container) return;

    // Create scene, camera, renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.z = 7;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Create 3D Dodecahedron geometry
    const geometry = new THREE.DodecahedronGeometry(2.0, 1);
    
    // Create dual materials: wireframe and glowing vertices
    const wireframeMaterial = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6, // neon violet
      wireframe: true,
      transparent: true,
      opacity: 0.65
    });
    const mesh = new THREE.Mesh(geometry, wireframeMaterial);
    scene.add(mesh);

    // Add glowing particle points
    const pointsMaterial = new THREE.PointsMaterial({
      color: 0x10b981, // neon emerald
      size: 0.15,
      transparent: true,
      opacity: 0.85
    });
    const points = new THREE.Points(geometry, pointsMaterial);
    scene.add(points);

    // Animation states
    let targetRotationX = 0;
    let targetRotationY = 0;
    let mouseX = 0;
    let mouseY = 0;
    const windowHalfX = container.clientWidth / 2;
    const windowHalfY = container.clientHeight / 2;

    // Listen to mousemove for interactive 3D rotation
    container.addEventListener('mousemove', (event) => {
      const rect = container.getBoundingClientRect();
      mouseX = (event.clientX - rect.left - windowHalfX) * 0.005;
      mouseY = (event.clientY - rect.top - windowHalfY) * 0.005;
    });

    container.addEventListener('mouseleave', () => {
      mouseX = 0;
      mouseY = 0;
    });

    const animate = () => {
      requestAnimationFrame(animate);

      // Auto rotation
      mesh.rotation.y += 0.005;
      mesh.rotation.x += 0.002;
      points.rotation.y += 0.005;
      points.rotation.x += 0.002;

      // Elastic mouse track
      targetRotationX = mouseY;
      targetRotationY = mouseX;

      mesh.rotation.x += (targetRotationX - mesh.rotation.x) * 0.08;
      mesh.rotation.y += (targetRotationY - mesh.rotation.y) * 0.08;
      points.rotation.x += (targetRotationX - points.rotation.x) * 0.08;
      points.rotation.y += (targetRotationY - points.rotation.y) * 0.08;

      renderer.render(scene, camera);
    };

    animate();

    // Responsive Canvas Resize
    const resizeObserver = new ResizeObserver(() => {
      if (container.clientWidth > 0 && container.clientHeight > 0) {
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
      }
    });
    resizeObserver.observe(container);
  }

  // ==========================================
  // VOCAB LEARNING DECK LOGIC
  // ==========================================
  initVocabDeck(category) {
    this.activeCategory = category;
    
    // Filter vocab by category
    if (category === 'all') {
      this.deck = [...vocabData];
    } else {
      this.deck = vocabData.filter(v => v.category === category);
    }

    // Shuffle deck
    this.deck.sort(() => 0.5 - Math.random());
    this.deckIndex = 0;

    this.renderVocabCard();
  }

  renderVocabCard() {
    if (this.deck.length === 0) return;

    const word = this.deck[this.deckIndex];
    const container = document.getElementById('vocab-card-container');
    
    // Clear flipped state
    container.classList.remove('flipped');

    // Noun gender tag
    let genderTag = '';
    if (word.pos === 'noun' && word.gender) {
      genderTag = `<span class="card-gender-badge ${word.gender}">${word.gender}</span>`;
    } else {
      genderTag = `<span class="card-pos-badge">${word.pos}</span>`;
    }

    // Front of card HTML
    const frontHTML = `
      <div class="card-category">${word.category}</div>
      <div class="word-display">
        ${word.german}
        <span class="phonetic-guide">/${word.pronunciation}/</span>
      </div>
      <div style="display: flex; gap: 10px; align-items: center;">
        ${genderTag}
        <button class="speech-btn" id="card-speech-btn" title="Listen Pronunciation">
          <svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>
        </button>
      </div>
    `;

    // Back of card HTML
    const backHTML = `
      <div class="card-category">${word.category} - Translation</div>
      <div class="word-display">
        ${word.english}
      </div>
      <div class="example-sentence">
        <strong>Beispiel:</strong> "${word.example}"
        <div class="example-sentence-english">"${word.exampleEnglish}"</div>
      </div>
    `;

    document.getElementById('card-front-face').innerHTML = frontHTML;
    document.getElementById('card-back-face').innerHTML = backHTML;

    // Card Progress string
    document.getElementById('card-progress-text').textContent = `Card ${this.deckIndex + 1} of ${this.deck.length}`;

    // Add speaker click handler (stop propagation so card doesn't flip when clicking speaker)
    document.getElementById('card-speech-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      this.speak(word.german);
    });

    // Auto voice output on word reveal
    setTimeout(() => this.speak(word.german), 300);
  }

  flipCard() {
    const container = document.getElementById('vocab-card-container');
    container.classList.toggle('flipped');
    this.playTone(350, 0.08, 'triangle');
  }

  rateWord(score) {
    // Rate current word: 1 = Hard (+5 XP), 2 = Medium (+10 XP), 3 = Easy (+15 XP)
    let xpGain = 5;
    let reason = 'Keep practicing!';
    
    if (score === 2) {
      xpGain = 10;
      reason = 'Good progress!';
    } else if (score === 3) {
      xpGain = 15;
      reason = 'Perfect recall!';
    }

    this.stats.reviewedCount++;
    this.awardXP(xpGain, reason);

    // Go to next card after XP presentation
    setTimeout(() => {
      this.closeModal();
      this.deckIndex++;
      
      if (this.deckIndex >= this.deck.length) {
        // Complete deck!
        this.triggerConfetti();
        const content = document.getElementById('modal-content-area');
        content.innerHTML = `
          <div class="modal-icon trophy">🏆</div>
          <h2>Deck Finished!</h2>
          <p>You reviewed all the vocabulary words in this category.</p>
          <button class="control-btn btn-primary" onclick="app.navigate('dashboard'); app.closeModal();">Return to Dashboard</button>
        `;
        document.getElementById('modal-overlay').classList.add('active');
      } else {
        this.renderVocabCard();
      }
    }, 600);
  }

  // ==========================================
  // SCENARIO PHRASES LOGIC
  // ==========================================
  initScenarios() {
    this.renderScenarios();
  }

  renderScenarios() {
    const titleEl = document.getElementById('scenario-active-title');
    const listEl = document.getElementById('scenario-phrases-list');
    const toggleBtn = document.getElementById('btn-toggle-translations');

    if (!titleEl || !listEl || !toggleBtn) return;

    // Set title translation text
    const scenarioTitles = {
      restaurant: "Im Restaurant (At the Restaurant)",
      supermarket: "Im Supermarkt (At the Supermarket)",
      directions: "Wegbeschreibung (Asking for Directions)",
      emergency: "Im Notfall (In an Emergency)",
      hotel: "Im Hotel (At the Hotel)",
      doctor: "Beim Arzt (At the Doctor)"
    };
    titleEl.textContent = scenarioTitles[this.activeScenario];

    // Toggle button text
    toggleBtn.textContent = this.showTranslations ? "👁️ Hide English" : "👁️ Show English";

    // Set active tab buttons styling
    document.querySelectorAll('#scenario-tabs button').forEach(btn => {
      if (btn.dataset.scenario === this.activeScenario) {
        btn.className = "control-btn btn-primary tab-btn";
      } else {
        btn.className = "control-btn btn-secondary tab-btn";
      }
    });

    // Render list
    listEl.innerHTML = '';
    const phrases = scenarioPhrases[this.activeScenario] || [];

    phrases.forEach(item => {
      const card = document.createElement('div');
      card.className = 'glass-card';
      card.style.display = 'flex';
      card.style.justifyContent = 'space-between';
      card.style.alignItems = 'center';
      card.style.padding = '1.2rem';
      card.style.gap = '1rem';

      const translationDisplay = this.showTranslations 
        ? `<div style="color: var(--text-secondary); margin-top: 4px; font-size: 0.95rem;">"${item.english}"</div>`
        : `<div style="color: var(--text-muted); margin-top: 4px; font-size: 0.95rem; font-style: italic;">[Translation hidden]</div>`;

      card.innerHTML = `
        <div style="flex: 1;">
          <div style="font-size: 1.15rem; font-weight: 700; color: var(--text-primary);">${item.german}</div>
          <div style="font-size: 0.85rem; color: var(--text-secondary); font-style: italic; margin-top: 2px;">/${item.pronunciation}/</div>
          ${translationDisplay}
        </div>
        <button class="speech-btn" style="flex-shrink: 0;" title="Speak Phrase">
          <svg viewBox="0 0 24 24" style="width: 20px; height: 20px; fill: currentColor;"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>
        </button>
      `;

      // Bind speaker button click
      card.querySelector('.speech-btn').addEventListener('click', () => {
        this.speak(item.german);
        // Add a micro-glow animation
        card.style.boxShadow = '0 0 15px rgba(139, 92, 246, 0.2)';
        setTimeout(() => card.style.boxShadow = '', 400);
      });

      listEl.appendChild(card);
    });
  }

  // ==========================================
  // GAME ROUTING & SHELL CONTROLLER
  // ==========================================
  showGameSelection() {
    document.getElementById('game-selection-panel').style.display = 'grid';
    document.querySelectorAll('.game-screen').forEach(scr => scr.classList.remove('active'));
  }

  launchGame(gameName) {
    document.getElementById('game-selection-panel').style.display = 'none';
    
    // Hide all screens
    document.querySelectorAll('.game-screen').forEach(scr => scr.classList.remove('active'));
    
    // Show selected game screen
    const screen = document.getElementById(`game-${gameName}-screen`);
    if (screen) screen.classList.add('active');

    // Run custom game setup
    if (gameName === 'matcher') {
      this.games.initMatcher('all');
    } else if (gameName === 'builder') {
      this.games.initSentenceBuilder();
    } else if (gameName === 'spell') {
      this.games.initListenSpell();
    }
  }

  // ==========================================
  // ACHIEVEMENTS
  // ==========================================
  checkBadges() {
    const badges = [
      {
        id: 'ach_1',
        title: 'Der Anfänger',
        desc: 'Unlock your first level by getting XP',
        check: () => this.stats.xp >= 150
      },
      {
        id: 'ach_2',
        title: 'Sprachkünstler',
        desc: 'Review 10 vocabulary words to build familiarity',
        check: () => this.stats.reviewedCount >= 10
      },
      {
        id: 'ach_3',
        title: 'Strikter Lerner',
        desc: 'Develop a learning habit (Streak size > 1)',
        check: () => this.stats.streak >= 2
      },
      {
        id: 'ach_4',
        title: 'Der Meister',
        desc: 'Achieve total level status 4 or higher (450+ XP)',
        check: () => this.getLevel() >= 4
      }
    ];

    badges.forEach(badge => {
      if (!this.stats.unlockedBadges.includes(badge.id) && badge.check()) {
        this.stats.unlockedBadges.push(badge.id);
        
        // Delay alert slightly to not interrupt game flow chimes
        setTimeout(() => {
          this.triggerConfetti();
          this.playTone(880, 0.15, 'sine');
          setTimeout(() => this.playTone(1320, 0.25, 'sine'), 120);
          
          const content = document.getElementById('modal-content-area');
          content.innerHTML = `
            <div class="modal-icon trophy">🏆</div>
            <h2>Badge Unlocked!</h2>
            <p style="font-weight:600; color:var(--accent-fuchsia);">${badge.title}</p>
            <p style="font-size:0.9rem; color:var(--text-secondary);">${badge.desc}</p>
            <button class="control-btn btn-primary" onclick="app.closeModal()">Awesome!</button>
          `;
          document.getElementById('modal-overlay').classList.add('active');
        }, 1500);
      }
    });

    localStorage.setItem('deutsch_learn_stats', JSON.stringify(this.stats));
  }

  renderAchievements() {
    const grid = document.getElementById('achievements-grid');
    grid.innerHTML = '';

    const badgeCatalog = [
      { id: 'ach_1', title: 'Der Anfänger', desc: 'Reach Level 2 (150 XP)', icon: '🌱' },
      { id: 'ach_2', title: 'Sprachkünstler', desc: 'Review 10 vocab cards', icon: '🗣️' },
      { id: 'ach_3', title: 'Strikter Lerner', desc: 'Achieve a 2+ day streak', icon: '🔥' },
      { id: 'ach_4', title: 'Der Meister', desc: 'Reach Level 4 (450 XP)', icon: '👑' }
    ];

    badgeCatalog.forEach(badge => {
      const unlocked = this.stats.unlockedBadges.includes(badge.id);
      
      const card = document.createElement('div');
      card.className = `glass-card achievement-card ${unlocked ? 'unlocked' : ''}`;
      
      card.innerHTML = `
        <div class="achievement-icon">${unlocked ? badge.icon : '🔒'}</div>
        <div class="achievement-details">
          <h4>${badge.title}</h4>
          <p>${badge.desc}</p>
        </div>
        <span class="achievement-status ${unlocked ? 'unlocked' : 'locked'}">
          ${unlocked ? 'Unlocked' : 'Locked'}
        </span>
      `;
      
      grid.appendChild(card);
    });
  }

  // ==========================================
  // CONFETTI LAUNCHER
  // ==========================================
  triggerConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#8b5cf6', '#d946ef', '#10b981', '#3b82f6', '#ec4899', '#f59e0b'];
    const particles = [];

    // Create 100 particles
    for (let i = 0; i < 120; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        r: Math.random() * 6 + 4,
        d: Math.random() * canvas.height,
        color: colors[Math.floor(Math.random() * colors.length)],
        tilt: Math.random() * 10 - 5,
        tiltAngleIncremental: Math.random() * 0.07 + 0.02,
        tiltAngle: 0
      });
    }

    let animationFrame;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, idx) => {
        p.tiltAngle += p.tiltAngleIncremental;
        p.y += (Math.cos(p.d) + 3 + p.r / 2) / 2;
        p.x += Math.sin(p.tiltAngle);
        p.tilt = Math.sin(p.tiltAngle - idx / 3) * 15;

        ctx.beginPath();
        ctx.lineWidth = p.r;
        ctx.strokeStyle = p.color;
        ctx.moveTo(p.x + p.tilt + p.r / 2, p.y);
        ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 2);
        ctx.stroke();
      });

      // Keep animation running for 3 seconds
      if (particles.some(p => p.y < canvas.height)) {
        animationFrame = requestAnimationFrame(draw);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        cancelAnimationFrame(animationFrame);
      }
    };

    draw();
  }

  // ==========================================
  // EVENT BINDINGS
  // ==========================================
  bindEvents() {
    // Routing links
    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        const view = item.dataset.view;
        if (view) this.navigate(view);
      });
    });

    // Vocab Deck level cards
    document.querySelectorAll('.category-card').forEach(card => {
      card.addEventListener('click', () => {
        const lvl = card.dataset.level;
        if (lvl) {
          this.startLevel(lvl);
        }
      });
    });

    // 3D Card flip trigger
    const deckWrapper = document.getElementById('vocab-card-container');
    if (deckWrapper) {
      deckWrapper.addEventListener('click', () => this.flipCard());
    }

    // Flashcard grading ratings buttons
    const btnEasy = document.getElementById('rate-easy');
    const btnMedium = document.getElementById('rate-medium');
    const btnHard = document.getElementById('rate-hard');

    if (btnEasy) btnEasy.addEventListener('click', () => this.rateWord(3));
    if (btnMedium) btnMedium.addEventListener('click', () => this.rateWord(2));
    if (btnHard) btnHard.addEventListener('click', () => this.rateWord(1));

    // Games Buttons
    document.getElementById('play-game-matcher').addEventListener('click', () => this.launchGame('matcher'));
    document.getElementById('play-game-builder').addEventListener('click', () => this.launchGame('builder'));
    document.getElementById('play-game-spell').addEventListener('click', () => this.launchGame('spell'));

    // Game Action Triggers
    document.getElementById('btn-check-sentence').addEventListener('click', () => this.games.checkSentence());
    document.getElementById('btn-reset-sentence').addEventListener('click', () => {
      this.games.builderPlacedWords = [];
      this.games.renderSentenceBuilder();
      this.playTone(300, 0.1, 'sawtooth');
    });

    document.getElementById('spell-audio-trigger').addEventListener('click', () => this.games.playSpellAudio());
    document.getElementById('btn-spell-hint').addEventListener('click', () => this.games.showSpellHint());
    document.getElementById('btn-spell-check').addEventListener('click', () => this.games.checkSpelling());

    // Enable enter key for spell check
    document.getElementById('spell-input').addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        this.games.checkSpelling();
      }
    });

    // Scenario phrases events
    const scenarioTabBtns = document.querySelectorAll('#scenario-tabs button');
    scenarioTabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const scenario = btn.dataset.scenario;
        if (scenario) {
          this.activeScenario = scenario;
          this.renderScenarios();
          this.playTone(400, 0.05, 'sine');
        }
      });
    });

    const toggleTranslationsBtn = document.getElementById('btn-toggle-translations');
    if (toggleTranslationsBtn) {
      toggleTranslationsBtn.addEventListener('click', () => {
        this.showTranslations = !this.showTranslations;
        this.renderScenarios();
        this.playTone(450, 0.05, 'sine');
      });
    }

    // Reset progress helper
    const resetBtn = document.getElementById('reset-stats-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (confirm("Are you sure you want to reset all your learning progress?")) {
          this.stats = {
            xp: 0,
            streak: 1,
            lastActive: new Date().toDateString(),
            unlockedBadges: [],
            sentencesBuilt: 0,
            noHintSpellings: 0,
            reviewedCount: 0
          };
          this.saveStats();
          this.navigate('dashboard');
          location.reload();
        }
      });
    }
  }
}
// Instantiate globally so callbacks work
var app;
window.addEventListener('DOMContentLoaded', () => {
  app = new App();
  window.app = app;
});
