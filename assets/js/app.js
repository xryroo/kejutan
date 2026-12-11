/**
 * ============================================================================
 * Belated Anniversary Apology & Celebration Website
 * Centralized Configuration + State Machine + Interactive Modules
 * ============================================================================
 *
 * CARA KUSTOMISASI MUDAH:
 * 1. Ubah `partnerName`, `anniversaryDate`, dan `typewriterMessage` di objek `CONFIG`.
 * 2. Ganti file gambar di `assets/images/` dengan foto asli kalian (misal: `foto-1.jpg`),
 *    lalu sesuaikan path `image` di `CONFIG.bookPages` dan `CONFIG.mosaicPhotos`.
 * 3. Taruh lagu favorit kalian di `assets/audio/lagu-kita.mp3` (atau ganti `musicPath`).
 *    Jika belum ada file MP3, aplikasi otomatis memutar melodi lembut bawaan.
 */

const PARTNER_NAME = "LARA";

const CONFIG = {
  partnerName: "Lara",
  anniversaryDate: "Our Special Day ❤️",

  // Urutan kata morphing particle di Stage 1
  particleWords: [
    "3",
    "2",
    "1",
    "I'M SORRY 🥺",
    "ULUN TELAT...",
    `${PARTNER_NAME} ❤️`,
  ],

  // Pesan surat mesin ketik di Stage 3
  typewriterMessage:
    "Maaf ulun telat ngucapin kemarin... Terima kasih sudah selalu sabar dan jadi bagian terbaik di setiap hari ulun. Happy Anniversary, Sayang ulun! ❤️",

  // Audio latar belakang
  musicPath: "assets/audio/lagu-kita.mp3",
  musicLabel: "Our Favorite Song",

  // Teks ejekan tombol "Nggak Maafin" di Stage 2
  runawayTexts: [
    "Yakin nih? 🥺",
    "Jangan gitu dong...",
    "Tombolnya rusak 😜",
    "Eits, nggak kena! ✨",
    "Klik yang pink aja ya ❤️",
  ],

  // Link kustom untuk QR Code (kosongkan "" agar otomatis pakai URL browser saat ini)
  // Isi jika ingin QR mengarah ke link hosting (misal: "https://anniv-kita.netlify.app")
  shareUrl: "",

  // Halaman 3D Flipbook (minimal 4 spread / 8 halaman; ganti `image` dengan foto asli kalian)
  bookPages: [
    {
      image: "assets/images/memory-1.webp",
      caption: "First Date 🌸",
      date: "Bab 01",
      note: "Hari pertama yang bikin ulun sadar betapa serunya bersama pian.",
    },
    {
      image: "assets/images/memory-2.jpeg",
      caption: "Night Carnival & Painting Date 🎨🎡",
      date: "Bab 02",
      note: "Mewarnai lukisan kecil di tengah ramainya pasar malam—momen sederhana yang selalu bikin kangen.",
    },
    {
      image: "assets/images/memory-3.jpeg",
      caption: "Hilltop Date & Golden View ⛰️✨",
      date: "Bab 03",
      note: "Capeknya nanjak ke puncak bukit langsung terbayar lunas sama pemandangan indah dan senyum pian di samping ulun.",
    },
    {
      image: "assets/images/memory-4.jpeg",
      caption: "Cozy Room & Face Mask Date 🧴💖",
      date: "Bab 04",
      note: "Nggak perlu tempat mewah—di kamar kosan sambil maskeran berdua aja sudah jadi quality time paling seru.",
    },
    {
      image: "assets/images/memory-6.jpeg",
      caption: "Little Box of Memories 📸🤍",
      date: "Bab 05",
      note: "Dari pose manis sampai gaya paling absurd pas hitung mundur kamera, semuanya selalu seru kalau sama pian.",
    },
    {
      image: "assets/images/memory-7.jpeg",
      caption: "Our Graduation Memory 🎓🌸",
      date: "Bab 06",
      note: "Berdiri di samping pian di hari kelulusan dengan buket di tangan—momen yang nggak bakal pernah ulun lupa.",
    },
    {
      image: "assets/images/memory-8.svg",
      caption: "Bunga Untukmu 💐",
      date: "Bab 07",
      note: "Maaf ya kemarin sempat telat... Ini tanda sayang ulun yang nggak pernah telat.",
    },
    {
      image: "assets/images/memory-5.svg",
      caption: "Happy Anniversary 🎂",
      date: "Bab 08",
      note: "Selamat hari jadi untuk kita! Terima kasih sudah bertahan dan tumbuh bersama.",
    },
  ],

  // Foto untuk Heart Photo Mosaic di Stage 4 (18 titik membentuk kurva hati sempurna)
  mosaicPhotos: [
    {
      image: "assets/images/memory-1.webp",
      caption: "First Date 🌸",
      date: "Kenangan #01",
    },
    {
      image: "assets/images/memory-2.jpeg",
      caption: "Night Carnival & Painting Date 🎨🎡",
      date: "Kenangan #02",
    },
    {
      image: "assets/images/memory-3.jpeg",
      caption: "Hilltop Date & Golden View ⛰️✨",
      date: "Kenangan #03",
    },
    {
      image: "assets/images/memory-4.jpeg",
      caption: "Cozy Room & Face Mask Date 🧴💖",
      date: "Kenangan #04",
    },
    {
      image: "assets/images/memory-5.svg",
      caption: "Anniversary Cake 🎂",
      date: "Kenangan #05",
    },
    {
      image: "assets/images/memory-6.jpeg",
      caption: "Little Box of Memories 📸🤍",
      date: "Kenangan #06",
    },
    {
      image: "assets/images/memory-7.jpeg",
      caption: "Our Graduation Memory 🎓🌸",
      date: "Kenangan #07",
    },
    {
      image: "assets/images/memory-8.svg",
      caption: "Pink Roses For You 💐",
      date: "Kenangan #08",
    },
    {
      image: "assets/images/memory-9.svg",
      caption: "City Lights & Ferris Wheel 🎡",
      date: "Kenangan #09",
    },
    {
      image: "assets/images/memory-10.svg",
      caption: "Sunny Picnic Date 🧺",
      date: "Kenangan #10",
    },
    {
      image: "assets/images/memory-1.webp",
      caption: "Sweetest Smile 🌸",
      date: "Kenangan #11",
    },
    {
      image: "assets/images/memory-2.jpeg",
      caption: "Night Carnival & Painting Date 🎨🎡",
      date: "Kenangan #12",
    },
    {
      image: "assets/images/memory-3.jpeg",
      caption: "Hilltop Date & Golden View ⛰️✨",
      date: "Kenangan #13",
    },
    {
      image: "assets/images/memory-4.jpeg",
      caption: "Cozy Room & Face Mask Date 🧴💖",
      date: "Kenangan #14",
    },
    {
      image: "assets/images/memory-6.jpeg",
      caption: "Little Box of Memories 📸🤍",
      date: "Kenangan #15",
    },
    {
      image: "assets/images/memory-8.svg",
      caption: "Always & Forever ❤️",
      date: "Kenangan #16",
    },
    {
      image: "assets/images/memory-9.svg",
      caption: "Sparkling Nights ✨",
      date: "Kenangan #17",
    },
    {
      image: "assets/images/memory-10.svg",
      caption: "Happy Anniversary 💖",
      date: "Kenangan #18",
    },
  ],
};

(function () {
  "use strict";

  /* ========================================================================
     DOM References
     ======================================================================== */
  const stages = {
    0: document.getElementById("stage-0"),
    1: document.getElementById("stage-1"),
    2: document.getElementById("stage-2"),
    3: document.getElementById("stage-3"),
    4: document.getElementById("stage-4"),
  };

  const qrCodeBox = document.getElementById("qr-code-box");
  const qrCaption = document.getElementById("qr-caption");
  const downloadQrBtn = document.getElementById("download-qr-btn");
  const startSurpriseBtn = document.getElementById("start-surprise-btn");

  const matrixCanvas = document.getElementById("matrix-canvas");
  const matrixStepLabel = document.getElementById("matrix-step-label");
  const skipMatrixBtn = document.getElementById("skip-matrix-btn");

  const forgiveBtn = document.getElementById("forgive-btn");
  const refuseBtn = document.getElementById("refuse-btn");
  const runawayTease = document.getElementById("runaway-tease");

  const letterPartnerName = document.getElementById("letter-partner-name");
  const letterDateBadge = document.getElementById("letter-date-badge");
  const typewriterTextEl = document.getElementById("typewriter-text");
  const typewriterCursor = document.querySelector(".typewriter-cursor");

  const flipbookStage = document.getElementById("flipbook-stage");
  const flipbookEl = document.getElementById("flipbook");
  const bookPrevBtn = document.getElementById("book-prev-btn");
  const bookNextBtn = document.getElementById("book-next-btn");
  const bookPageIndicator = document.getElementById("book-page-indicator");

  const finalePartnerName = document.getElementById("finale-partner-name");
  const finaleDateEl = document.getElementById("finale-date");
  const heartMosaicStage = document.getElementById("heart-mosaic-stage");
  const heartMosaicGrid = document.getElementById("heart-mosaic-grid");
  const heartSparkles = document.getElementById("heart-sparkles");
  const backToBookBtn = document.getElementById("back-to-book-btn");
  const replayAllBtn = document.getElementById("replay-all-btn");

  const lightbox = document.getElementById("photo-lightbox");
  const lightboxBackdrop = document.getElementById("lightbox-backdrop");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxDate = document.getElementById("lightbox-date");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  const lightboxCounter = document.getElementById("lightbox-counter");

  const audioEl = document.getElementById("bg-audio");
  const audioWidget = document.getElementById("audio-widget");
  const audioStatusText = document.getElementById("audio-status-text");

  /* ========================================================================
     Application State
     ======================================================================== */
  const isDirectStartMode =
    new URLSearchParams(window.location.search).get("start") === "1" ||
    new URLSearchParams(window.location.search).get("mode") === "play";

  const state = {
    currentStage: isDirectStartMode ? 1 : 0,
    isDirectStart: isDirectStartMode,
    matrixEngine: null,
    runawayCount: 0,
    typewriterTimer: null,
    bookMode: "desktop", // 'desktop' | 'mobile'
    bookIndex: 0,
    bookTotalSteps: 0,
    lightboxIndex: 0,
  };

  /* ========================================================================
     1. Starry Sky & Fairy Lights Initialization
     ======================================================================== */
  function initBackdrop() {
    const starsLayer = document.getElementById("stars-layer");
    const fairyLights = document.getElementById("fairy-lights");

    if (starsLayer) {
      const starCount = window.innerWidth < 600 ? 55 : 95;
      const frag = document.createDocumentFragment();
      for (let i = 0; i < starCount; i++) {
        const star = document.createElement("span");
        star.className = "star-dot";
        const size = (1 + Math.random() * 2.4).toFixed(1);
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.left = `${(Math.random() * 100).toFixed(2)}%`;
        star.style.top = `${(Math.random() * 88).toFixed(2)}%`;
        star.style.setProperty(
          "--twinkle-dur",
          `${(2 + Math.random() * 3.5).toFixed(2)}s`,
        );
        star.style.setProperty(
          "--twinkle-delay",
          `${(Math.random() * 3).toFixed(2)}s`,
        );
        frag.appendChild(star);
      }
      starsLayer.appendChild(frag);
    }

    if (fairyLights) {
      const bulbCount = window.innerWidth < 600 ? 12 : 20;
      const frag = document.createDocumentFragment();
      for (let i = 0; i < bulbCount; i++) {
        const bulb = document.createElement("span");
        bulb.className = "fairy-bulb";
        const isPink = i % 3 === 1;
        const drop = 10 + Math.sin((i / (bulbCount - 1)) * Math.PI) * 18;
        bulb.style.setProperty("--bulb-drop", `${drop.toFixed(1)}px`);
        bulb.style.setProperty("--bulb-color", isPink ? "#ff9ec7" : "#ffe394");
        bulb.style.setProperty(
          "--bulb-glow",
          isPink ? "rgba(255, 110, 175, 0.78)" : "rgba(255, 217, 125, 0.78)",
        );
        bulb.style.setProperty(
          "--bulb-dur",
          `${(1.9 + Math.random() * 1.6).toFixed(2)}s`,
        );
        bulb.style.setProperty("--bulb-delay", `${(i * 0.16).toFixed(2)}s`);
        frag.appendChild(bulb);
      }
      fairyLights.appendChild(frag);
    }
  }

  /* ========================================================================
     2. Audio Controller (MP3 + Graceful Web Audio API Music-Box Fallback)
     ======================================================================== */
  class RomanticAudioController {
    constructor(audioElement, widgetBtn, statusLabel) {
      this.audio = audioElement;
      this.widgetBtn = widgetBtn;
      this.statusLabel = statusLabel;
      this.isPlaying = false;
      this.mode = "none"; // 'mp3' | 'synth' | 'none'
      this.audioChecked = false;
      this.synthCtx = null;
      this.synthTimer = null;
      this.noteStep = 0;
    }

    revealWidget() {
      if (this.widgetBtn) {
        this.widgetBtn.classList.remove("is-hidden");
      }
    }

    updateUI() {
      if (!this.widgetBtn || !this.statusLabel) return;
      if (this.isPlaying) {
        this.widgetBtn.classList.remove("is-paused");
        const label =
          this.mode === "synth"
            ? `🎵 Playing: ${CONFIG.musicLabel} (Chime)`
            : `🎵 Playing: ${CONFIG.musicLabel}`;
        this.statusLabel.textContent = label;
      } else {
        this.widgetBtn.classList.add("is-paused");
        this.statusLabel.textContent = "🔇 Tap to Unmute";
      }
    }

    async unlockAndPlay() {
      this.revealWidget();
      if (this.isPlaying) return;

      if (!this.audioChecked && CONFIG.musicPath) {
        this.audioChecked = true;
        if (window.location.protocol.startsWith("http")) {
          try {
            const resp = await fetch(CONFIG.musicPath, { method: "HEAD" });
            if (resp.ok) {
              this.audio.src = CONFIG.musicPath;
              this.audio.volume = 0.6;
              this.mode = "mp3";
            }
          } catch (_) {
            // Fall through gracefully to Web Audio music-box synth
          }
        } else {
          try {
            await new Promise((resolve, reject) => {
              const onCanPlay = () => {
                cleanup();
                resolve();
              };
              const onError = () => {
                cleanup();
                reject(new Error("Audio file not found"));
              };
              const cleanup = () => {
                this.audio.removeEventListener("canplaythrough", onCanPlay);
                this.audio.removeEventListener("error", onError);
              };
              this.audio.addEventListener("canplaythrough", onCanPlay, {
                once: true,
              });
              this.audio.addEventListener("error", onError, { once: true });
              this.audio.src = CONFIG.musicPath;
              this.audio.load();
            });
            this.audio.volume = 0.6;
            this.mode = "mp3";
          } catch (_) {
            this.audio.removeAttribute("src");
            this.audio.load();
          }
        }
      }

      if (this.mode === "mp3" && this.audio.src) {
        try {
          await this.audio.play();
          this.isPlaying = true;
          this.updateUI();
        } catch (_) {
          // Autoplay blocked until first user tap; keep mode = 'mp3'
          this.isPlaying = false;
          this.updateUI();
        }
        return;
      }

      await this.startSynthMusicBox();
    }

    async startSynthMusicBox() {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;

        if (!this.synthCtx) {
          this.synthCtx = new AudioCtx();
        }
        if (this.synthCtx.state === "suspended") {
          try {
            await this.synthCtx.resume();
          } catch (_) {
            // Autoplay blocked until user interaction
          }
        }
        if (this.synthCtx.state !== "running") {
          this.mode = "synth";
          this.isPlaying = false;
          this.updateUI();
          return;
        }

        // Gentle romantic music-box arpeggio (C - G/B - Am - Fmaj7)
        const melodyHz = [
          523.25,
          659.25,
          783.99,
          987.77, // Cmaj7
          493.88,
          659.25,
          783.99,
          987.77, // G/B
          440.0,
          523.25,
          659.25,
          783.99, // Am7
          349.23,
          440.0,
          523.25,
          659.25, // Fmaj7
        ];

        this.stopSynthTimer();
        const playNextNote = () => {
          if (!this.isPlaying || !this.synthCtx) return;
          const now = this.synthCtx.currentTime;
          const freq = melodyHz[this.noteStep % melodyHz.length];
          this.noteStep += 1;

          const osc = this.synthCtx.createOscillator();
          const gain = this.synthCtx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now);

          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.exponentialRampToValueAtTime(0.055, now + 0.04);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);

          osc.connect(gain);
          gain.connect(this.synthCtx.destination);

          osc.start(now);
          osc.stop(now + 1.2);
        };

        this.mode = "synth";
        this.isPlaying = true;
        this.updateUI();
        playNextNote();
        this.synthTimer = setInterval(playNextNote, 680);
      } catch (_) {
        this.isPlaying = false;
        this.updateUI();
      }
    }

    stopSynthTimer() {
      if (this.synthTimer) {
        clearInterval(this.synthTimer);
        this.synthTimer = null;
      }
    }

    toggle() {
      if (this.isPlaying) {
        this.isPlaying = false;
        if (this.mode === "mp3") {
          this.audio.pause();
        } else if (this.mode === "synth") {
          this.stopSynthTimer();
        }
        this.updateUI();
      } else {
        this.unlockAndPlay();
      }
    }
  }

  const audioController = new RomanticAudioController(
    audioEl,
    audioWidget,
    audioStatusText,
  );

  /* ========================================================================
     3. Stage Transitions
     ======================================================================== */
  function goToStage(targetStage) {
    state.currentStage = targetStage;
    document.body.className = `stage-${targetStage}-active`;

    Object.keys(stages).forEach((key) => {
      const stageNum = Number(key);
      const el = stages[stageNum];
      if (!el) return;
      const isActive = stageNum === targetStage;
      el.classList.toggle("stage-active", isActive);
      el.setAttribute("aria-hidden", String(!isActive));
      if (isActive) {
        el.scrollTop = 0;
      }
    });

    // Reset runaway button if leaving stage 2
    if (targetStage !== 2) {
      resetRunawayButton();
    }

    // Lifecycle hooks per stage
    if (targetStage === 1) {
      startMatrixStage();
    } else if (state.matrixEngine) {
      state.matrixEngine.stop();
    }

    if (targetStage === 3) {
      startTypewriter();
      initOrSyncFlipbook(true);
    } else {
      stopTypewriter();
    }

    if (targetStage === 4) {
      buildHeartMosaic();
    }
  }

  /* ========================================================================
     4. Stage 0: Scannable Pink/White QR Code Generator
     ======================================================================== */
  function buildDirectStartUrl() {
    const rawBase =
      (CONFIG.shareUrl && CONFIG.shareUrl.trim()) || window.location.href;
    try {
      const urlObj = new URL(rawBase, window.location.href);
      urlObj.searchParams.set("start", "1");
      return urlObj.toString();
    } catch (_) {
      const sep = rawBase.includes("?") ? "&" : "?";
      return `${rawBase}${sep}start=1`;
    }
  }

  function initQRCode() {
    if (!qrCodeBox) return;
    qrCodeBox.innerHTML = "";

    const targetUrl = buildDirectStartUrl();
    const isLocalOnly =
      !CONFIG.shareUrl &&
      (window.location.protocol === "file:" ||
        window.location.hostname === "localhost" ||
        window.location.hostname === "127.0.0.1");

    if (isLocalOnly && qrCaption) {
      qrCaption.textContent =
        "Info: Link lokal hanya terbuka di perangkat ini. Buka via link GitHub Pages/hosting agar bisa di-scan HP pacar.";
    }

    if (typeof window.QRCode === "function") {
      try {
        new window.QRCode(qrCodeBox, {
          text: targetUrl,
          width: 164,
          height: 164,
          colorDark: "#b81d65",
          colorLight: "#fff5fa",
          correctLevel: window.QRCode.CorrectLevel.M,
        });
        return;
      } catch (_) {
        // Fallback rendered below
      }
    }

    // Offline graceful placeholder if CDN script did not load
    qrCodeBox.innerHTML =
      '<div style="padding:14px;font-size:12px;color:#b81d65;font-weight:700;text-align:center;">QR Siap<br/>Klik Tombol Di Bawah ❤️</div>';
  }

  function downloadQRImage() {
    if (!qrCodeBox) return;
    const qrCanvas = qrCodeBox.querySelector("canvas");
    const qrImg = qrCodeBox.querySelector("img");
    const source = qrCanvas || qrImg;
    if (!source) return;

    const out = document.createElement("canvas");
    const size = 440;
    const pad = 42;
    out.width = size;
    out.height = size + 64;
    const ctx = out.getContext("2d");
    if (!ctx) return;

    // Soft pink card background
    ctx.fillStyle = "#fff5fa";
    ctx.fillRect(0, 0, out.width, out.height);

    ctx.strokeStyle = "#ff85b3";
    ctx.lineWidth = 6;
    ctx.strokeRect(10, 10, out.width - 20, out.height - 20);

    ctx.drawImage(source, pad, pad, size - pad * 2, size - pad * 2);

    ctx.fillStyle = "#b81d65";
    ctx.font = 'bold 20px "Quicksand", sans-serif';
    ctx.textAlign = "center";
    ctx.fillText("Scan Aku ❤️ Ada Kejutan Untukmu", out.width / 2, size + 24);

    const link = document.createElement("a");
    link.download = "qr-kejutan-anniversary.png";
    link.href = out.toDataURL("image/png");
    link.click();
  }

  /* ========================================================================
     5. Stage 1: Pink Matrix Rain & Particle Countdown
     ======================================================================== */
  function startMatrixStage() {
    if (!matrixCanvas || typeof window.MatrixParticleEngine !== "function") {
      goToStage(2);
      return;
    }

    if (!state.matrixEngine) {
      state.matrixEngine = new window.MatrixParticleEngine(matrixCanvas);
    }

    if (matrixStepLabel) {
      matrixStepLabel.textContent = "Mengirim pesan spesial...";
    }

    state.matrixEngine.start(
      CONFIG.particleWords,
      (idx, total) => {
        if (!matrixStepLabel) return;
        if (idx >= total) {
          matrixStepLabel.textContent = "Membuka kejutan... ✨";
        } else {
          matrixStepLabel.textContent = `Pesan ${idx + 1} dari ${total}`;
        }
      },
      () => {
        goToStage(2);
      },
    );
  }

  /* ========================================================================
     6. Stage 2: Runaway "Nggak Maafin" Button & Heart Confetti
     ======================================================================== */
  function resetRunawayButton() {
    if (!refuseBtn) return;
    state.runawayCount = 0;
    refuseBtn.classList.remove("is-escaping");
    refuseBtn.style.left = "";
    refuseBtn.style.top = "";
    refuseBtn.style.transform = "";
    refuseBtn.textContent = "Nggak Maafin";
    if (runawayTease) runawayTease.textContent = "";
  }

  function evadeRefuseButton(event) {
    if (state.currentStage !== 2 || !refuseBtn) return;
    if (event && event.type === "touchstart") {
      event.preventDefault();
    }

    state.runawayCount += 1;
    const phrases = CONFIG.runawayTexts;
    const phrase = phrases[(state.runawayCount - 1) % phrases.length];
    refuseBtn.textContent = phrase;

    if (runawayTease) {
      runawayTease.textContent =
        state.runawayCount >= 3
          ? "Hehe nggak bisa diklik kan? Maafin aja yaa 🥺❤️"
          : "Eits, tombolnya kabur! 😜";
    }

    // Compute safe viewport bounds
    const btnRect = refuseBtn.getBoundingClientRect();
    const pad = 18;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const maxLeft = Math.max(pad, vw - btnRect.width - pad);
    const maxTop = Math.max(pad + 50, vh - btnRect.height - pad);

    const forgiveRect = forgiveBtn ? forgiveBtn.getBoundingClientRect() : null;

    let nextLeft = pad;
    let nextTop = pad + 56;

    // Try a few positions to avoid overlapping the primary "Maafin" button
    for (let attempt = 0; attempt < 10; attempt++) {
      const candLeft = pad + Math.random() * (maxLeft - pad);
      const candTop =
        pad + 52 + Math.random() * Math.max(20, maxTop - (pad + 52));
      if (!forgiveRect) {
        nextLeft = candLeft;
        nextTop = candTop;
        break;
      }
      const overlaps =
        candLeft < forgiveRect.right + 16 &&
        candLeft + btnRect.width > forgiveRect.left - 16 &&
        candTop < forgiveRect.bottom + 16 &&
        candTop + btnRect.height > forgiveRect.top - 16;

      nextLeft = candLeft;
      nextTop = candTop;
      if (!overlaps) break;
    }

    const scale = Math.max(0.76, 1 - state.runawayCount * 0.045);
    refuseBtn.classList.add("is-escaping");
    refuseBtn.style.left = `${Math.round(nextLeft)}px`;
    refuseBtn.style.top = `${Math.round(nextTop)}px`;
    refuseBtn.style.transform = `scale(${scale.toFixed(2)})`;
  }

  function fireHeartConfetti() {
    if (typeof window.confetti !== "function") return;

    const palette = ["#ff4d94", "#ff85b3", "#ffc2dc", "#ffd97d", "#ffffff"];
    let heartShape = null;

    try {
      if (typeof window.confetti.shapeFromText === "function") {
        heartShape = window.confetti.shapeFromText({ text: "❤️", scalar: 2 });
      }
    } catch (_) {
      heartShape = null;
    }

    const baseOpts = {
      particleCount: 55,
      spread: 80,
      origin: { y: 0.6 },
      colors: palette,
    };

    window.confetti(baseOpts);
    if (heartShape) {
      window.confetti({
        particleCount: 28,
        spread: 100,
        scalar: 1.8,
        shapes: [heartShape],
        origin: { y: 0.55 },
      });
    }

    setTimeout(() => {
      window.confetti({
        particleCount: 40,
        angle: 60,
        spread: 60,
        origin: { x: 0, y: 0.65 },
        colors: palette,
      });
      window.confetti({
        particleCount: 40,
        angle: 120,
        spread: 60,
        origin: { x: 1, y: 0.65 },
        colors: palette,
      });
    }, 240);
  }

  /* ========================================================================
     7. Stage 3: Typewriter Letter & Interactive 3D Flipbook
     ======================================================================== */
  function stopTypewriter() {
    if (state.typewriterTimer) {
      clearTimeout(state.typewriterTimer);
      state.typewriterTimer = null;
    }
  }

  function startTypewriter() {
    stopTypewriter();
    if (!typewriterTextEl) return;

    if (letterPartnerName) letterPartnerName.textContent = CONFIG.partnerName;
    if (letterDateBadge) letterDateBadge.textContent = CONFIG.anniversaryDate;

    typewriterTextEl.textContent = "";
    if (typewriterCursor) typewriterCursor.classList.remove("is-done");

    const fullMessage = CONFIG.typewriterMessage;
    let index = 0;

    const typeChar = () => {
      if (state.currentStage !== 3) return;
      if (index < fullMessage.length) {
        // Handle surrogate-pair emojis cleanly using Array.from
        const chars = Array.from(fullMessage);
        if (index < chars.length) {
          typewriterTextEl.textContent += chars[index];
          index += 1;
          const charDelay =
            chars[index - 1] === "." || chars[index - 1] === "," ? 95 : 36;
          state.typewriterTimer = setTimeout(typeChar, charDelay);
        } else {
          if (typewriterCursor) typewriterCursor.classList.add("is-done");
        }
      } else {
        if (typewriterCursor) typewriterCursor.classList.add("is-done");
      }
    };

    state.typewriterTimer = setTimeout(typeChar, 320);
  }

  function createPolaroidHTML(page, pageNum, isFinalPage) {
    const tilt = pageNum % 2 === 0 ? "1.4deg" : "-1.4deg";
    const ctaMarkup = isFinalPage
      ? `<div class="final-page-cta-wrap">
           <button type="button" class="btn-glow-pink btn-finale-cta" data-action="goto-finale">
             Lihat Kejutan Terakhir ➔
           </button>
         </div>`
      : "";

    return `
      <div class="polaroid-card" style="--polaroid-tilt: ${tilt}">
        <span class="washi-tape" aria-hidden="true"></span>
        <div class="polaroid-photo-wrap">
          <img src="${page.image}" alt="${page.caption}" loading="eager" decoding="async" />
        </div>
        <h4 class="polaroid-caption">${page.caption}</h4>
        <p class="polaroid-note">${page.note || ""}</p>
      </div>
      ${ctaMarkup}
      <div class="page-footer">
        <span class="page-date-stamp">${page.date}</span>
        <span>Hal. ${pageNum}</span>
      </div>
    `;
  }

  function createCoverHTML() {
    return `
      <div class="cover-ornament">
        <div class="cover-heart" aria-hidden="true">💖</div>
        <h4 class="cover-title">Our Story</h4>
        <p class="cover-subtitle">${CONFIG.partnerName} &amp; Aku • ${CONFIG.anniversaryDate}</p>
        <span class="cover-tap-pill">Ketuk Untuk Membuka ✨</span>
      </div>
    `;
  }

  function createBackCoverHTML() {
    return `
      <div class="cover-ornament">
        <div class="cover-heart" aria-hidden="true">✨❤️✨</div>
        <h4 class="cover-title">Masih Ada Satu Lagi...</h4>
        <p class="cover-subtitle">Semua foto kita berkumpul menjadi satu bentuk hati.</p>
        <button type="button" class="btn-glow-pink btn-finale-cta" data-action="goto-finale">
          Lihat Kejutan Terakhir ➔
        </button>
      </div>
    `;
  }

  function buildFlipbook() {
    if (!flipbookEl) return;
    flipbookEl.innerHTML = "";

    const isMobile = window.innerWidth < 720;
    state.bookMode = isMobile ? "mobile" : "desktop";

    flipbookEl.classList.remove("mobile-book", "desktop-book", "is-closed");
    flipbookEl.classList.add(isMobile ? "mobile-book" : "desktop-book");

    const pages = CONFIG.bookPages;

    if (isMobile) {
      // Mobile: Cover + each page is its own full-width 3D page
      const totalSheets = 1 + pages.length;
      state.bookTotalSteps = totalSheets - 1;

      for (let i = 0; i < totalSheets; i++) {
        const sheet = document.createElement("div");
        sheet.className = "book-sheet";
        sheet.dataset.sheetIndex = String(i);

        const front = document.createElement("div");
        if (i === 0) {
          front.className = "page-face page-front page-cover";
          front.innerHTML = createCoverHTML();
        } else {
          const p = pages[i - 1];
          const isLast = i === totalSheets - 1;
          front.className = "page-face page-front";
          front.innerHTML = createPolaroidHTML(p, i, isLast);
        }

        sheet.appendChild(front);
        flipbookEl.appendChild(sheet);
      }
    } else {
      // Desktop: Realistic 2-sided sheets (Cover -> Spreads -> Back Cover)
      const sheetsData = [];

      // Sheet 0: Front = Cover, Back = Page 1 (or dedication if odd)
      sheetsData.push({
        frontType: "cover",
        backPage: pages[0]
          ? { data: pages[0], num: 1, isLast: pages.length === 1 }
          : null,
      });

      // Remaining pages paired into front/back of subsequent sheets
      for (let idx = 1; idx < pages.length; idx += 2) {
        const frontItem = pages[idx];
        const backItem = pages[idx + 1] || null;
        sheetsData.push({
          frontPage: {
            data: frontItem,
            num: idx + 1,
            isLast: idx === pages.length - 1,
          },
          backPage: backItem
            ? {
                data: backItem,
                num: idx + 2,
                isLast: idx + 1 === pages.length - 1,
              }
            : null,
        });
      }

      // If last page landed on backPage of last sheet, add a final back-cover sheet
      state.bookTotalSteps = sheetsData.length;

      sheetsData.forEach((item, sIdx) => {
        const sheet = document.createElement("div");
        sheet.className = "book-sheet";
        sheet.dataset.sheetIndex = String(sIdx);

        const front = document.createElement("div");
        if (item.frontType === "cover") {
          front.className = "page-face page-front page-cover";
          front.innerHTML = createCoverHTML();
        } else if (item.frontPage) {
          front.className = "page-face page-front";
          front.innerHTML = createPolaroidHTML(
            item.frontPage.data,
            item.frontPage.num,
            item.frontPage.isLast,
          );
        }

        const back = document.createElement("div");
        if (item.backPage) {
          back.className = "page-face page-back";
          back.innerHTML = createPolaroidHTML(
            item.backPage.data,
            item.backPage.num,
            item.backPage.isLast,
          );
        } else {
          back.className = "page-face page-back page-cover";
          back.innerHTML = createBackCoverHTML();
        }

        sheet.appendChild(front);
        sheet.appendChild(back);
        flipbookEl.appendChild(sheet);
      });
    }

    updateFlipbookVisuals();
  }

  function updateFlipbookVisuals() {
    if (!flipbookEl) return;
    const sheets = Array.from(flipbookEl.querySelectorAll(".book-sheet"));
    const idx = Math.max(0, Math.min(state.bookIndex, state.bookTotalSteps));
    state.bookIndex = idx;

    if (state.bookMode === "desktop") {
      flipbookEl.classList.toggle("is-closed", idx === 0);
    }

    sheets.forEach((sheet, i) => {
      const isFlipped = i < idx;
      sheet.classList.toggle("is-flipped", isFlipped);

      if (state.bookMode === "mobile") {
        // Mobile: keep top-to-bottom order (sheet 0 highest) so flipping away
        // stays ABOVE the next sheet while swinging open, and returning stays on top.
        sheet.style.zIndex = String(sheets.length + 20 - i);
      } else {
        // Desktop: flipped sheets stack on left, unflipped stack on right
        sheet.style.zIndex = isFlipped
          ? String(10 + i)
          : String(sheets.length + 20 - i);
      }
    });

    if (bookPrevBtn) bookPrevBtn.disabled = idx === 0;
    if (bookNextBtn) bookNextBtn.disabled = idx >= state.bookTotalSteps;

    if (bookPageIndicator) {
      if (idx === 0) {
        bookPageIndicator.textContent = "Sampul";
      } else if (state.bookMode === "mobile") {
        bookPageIndicator.textContent = `Hal. ${idx} / ${state.bookTotalSteps}`;
      } else {
        bookPageIndicator.textContent = `Spread ${idx} / ${state.bookTotalSteps}`;
      }
    }
  }

  function initOrSyncFlipbook(resetToCover = false) {
    if (resetToCover) {
      state.bookIndex = 0;
    }
    buildFlipbook();
  }

  function turnBookNext() {
    if (state.bookIndex < state.bookTotalSteps) {
      state.bookIndex += 1;
      updateFlipbookVisuals();
    }
  }

  function turnBookPrev() {
    if (state.bookIndex > 0) {
      state.bookIndex -= 1;
      updateFlipbookVisuals();
    }
  }

  /* ========================================================================
     8. Stage 4: Glowing Mathematical Parametric Heart Photo Mosaic
     ======================================================================== */
  function buildHeartMosaic() {
    if (!heartMosaicGrid || !heartMosaicStage) return;

    if (finalePartnerName) finalePartnerName.textContent = CONFIG.partnerName;
    if (finaleDateEl) finaleDateEl.textContent = CONFIG.anniversaryDate;

    heartMosaicGrid.innerHTML = "";

    // Ambient sparkles around the heart
    if (heartSparkles) {
      heartSparkles.innerHTML = "";
      for (let s = 0; s < 14; s++) {
        const sp = document.createElement("span");
        sp.className = "heart-sparkle-dot";
        sp.textContent = s % 2 === 0 ? "✦" : "♥";
        sp.style.left = `${(10 + Math.random() * 80).toFixed(1)}%`;
        sp.style.top = `${(10 + Math.random() * 80).toFixed(1)}%`;
        sp.style.setProperty(
          "--sp-dur",
          `${(2.8 + Math.random() * 2.5).toFixed(2)}s`,
        );
        sp.style.setProperty(
          "--sp-delay",
          `${(Math.random() * 2.5).toFixed(2)}s`,
        );
        heartSparkles.appendChild(sp);
      }
    }

    const photos = CONFIG.mosaicPhotos;
    const count = photos.length;

    const stageRect = heartMosaicStage.getBoundingClientRect();
    const boxSize = Math.min(stageRect.width || 360, stageRect.height || 360);
    const tileSize = Math.max(38, Math.min(58, Math.round(boxSize * 0.115)));
    const scale = (boxSize * 0.39) / 17; // Fit parametric heart cleanly inside stage

    const tiles = [];

    photos.forEach((item, i) => {
      // Parametric Heart Curve:
      // x = 16 sin^3(t)
      // y = -(13 cos(t) - 5 cos(2t) - 2 cos(3t) - cos(4t))
      const t = (i / count) * Math.PI * 2;
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = -(
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t)
      );

      // Slight vertical shift (+0.05 * boxSize) so the top lobes & bottom tip stay centered
      const endX = hx * scale;
      const endY = hy * scale - boxSize * 0.03;

      // Random fly-in origin around outer perimeter
      const flyAngle = Math.random() * Math.PI * 2;
      const flyDist = boxSize * (0.65 + Math.random() * 0.45);
      const startX = Math.cos(flyAngle) * flyDist;
      const startY = Math.sin(flyAngle) * flyDist;

      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = "mosaic-tile";
      tile.setAttribute("aria-label", `Lihat foto: ${item.caption}`);
      tile.style.setProperty("--tile-size", `${tileSize}px`);
      tile.style.setProperty("--start-x", `${startX.toFixed(1)}px`);
      tile.style.setProperty("--start-y", `${startY.toFixed(1)}px`);
      tile.style.setProperty(
        "--start-rot",
        `${((Math.random() - 0.5) * 65).toFixed(1)}deg`,
      );
      tile.style.setProperty("--end-x", `${endX.toFixed(1)}px`);
      tile.style.setProperty("--end-y", `${endY.toFixed(1)}px`);
      tile.style.setProperty(
        "--end-rot",
        `${((Math.random() - 0.5) * 10).toFixed(1)}deg`,
      );
      tile.style.setProperty("--tile-delay", `${i * 55}ms`);
      tile.style.zIndex = String(5 + (i % 10));

      const img = document.createElement("img");
      img.src = item.image;
      img.alt = item.caption;
      tile.appendChild(img);

      tile.addEventListener("click", () => openLightbox(i));
      heartMosaicGrid.appendChild(tile);
      tiles.push(tile);
    });

    // Trigger fly-in animation on next frame
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        tiles.forEach((tile) => tile.classList.add("is-landed"));
      });
    });
  }

  /* ========================================================================
     9. Photo Lightbox Modal
     ======================================================================== */
  function renderLightbox() {
    const photos = CONFIG.mosaicPhotos;
    if (!photos.length) return;
    const item = photos[state.lightboxIndex];
    if (lightboxImg) {
      lightboxImg.src = item.image;
      lightboxImg.alt = item.caption;
    }
    if (lightboxDate) lightboxDate.textContent = item.date;
    if (lightboxCaption) lightboxCaption.textContent = item.caption;
    if (lightboxCounter) {
      lightboxCounter.textContent = `${state.lightboxIndex + 1} / ${photos.length}`;
    }
  }

  function openLightbox(index) {
    if (!lightbox) return;
    state.lightboxIndex = index;
    renderLightbox();
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
  }

  /* ========================================================================
     10. Event Bindings
     ======================================================================== */
  function bindEvents() {
    if (downloadQrBtn) {
      downloadQrBtn.addEventListener("click", downloadQRImage);
    }

    // Stage 0 -> Stage 1 (unlocks audio)
    if (startSurpriseBtn) {
      startSurpriseBtn.addEventListener("click", () => {
        audioController.unlockAndPlay();
        goToStage(1);
      });
    }

    // Audio toggle
    if (audioWidget) {
      audioWidget.addEventListener("click", () => {
        audioController.toggle();
      });
    }

    // Stage 1 skip button
    if (skipMatrixBtn) {
      skipMatrixBtn.addEventListener("click", () => {
        if (state.matrixEngine) state.matrixEngine.stop();
        goToStage(2);
      });
    }

    // Stage 2 buttons
    if (forgiveBtn) {
      forgiveBtn.addEventListener("click", () => {
        audioController.unlockAndPlay();
        fireHeartConfetti();
        setTimeout(() => goToStage(3), 420);
      });
    }

    if (refuseBtn) {
      refuseBtn.addEventListener("mouseenter", evadeRefuseButton);
      refuseBtn.addEventListener("touchstart", evadeRefuseButton, {
        passive: false,
      });
      refuseBtn.addEventListener("click", (e) => {
        e.preventDefault();
        evadeRefuseButton(e);
      });
    }

    // Stage 3 flipbook navigation (buttons, click on pages, CTA delegation, swipe)
    if (bookPrevBtn) bookPrevBtn.addEventListener("click", turnBookPrev);
    if (bookNextBtn) bookNextBtn.addEventListener("click", turnBookNext);

    if (flipbookEl) {
      flipbookEl.addEventListener("click", (e) => {
        const finaleTrigger = e.target.closest('[data-action="goto-finale"]');
        if (finaleTrigger) {
          e.stopPropagation();
          fireHeartConfetti();
          goToStage(4);
          return;
        }

        const sheet = e.target.closest(".book-sheet");
        if (!sheet) return;
        const sheetIdx = Number(sheet.dataset.sheetIndex);

        if (state.bookMode === "mobile") {
          turnBookNext();
        } else {
          // Desktop: clicking right unflipped sheet goes next, left flipped sheet goes prev
          if (sheetIdx >= state.bookIndex) {
            turnBookNext();
          } else {
            turnBookPrev();
          }
        }
      });
    }

    // Touch swipe on flipbook
    if (flipbookStage) {
      let touchStartX = 0;
      let touchStartY = 0;
      flipbookStage.addEventListener(
        "touchstart",
        (e) => {
          if (!e.changedTouches || !e.changedTouches.length) return;
          touchStartX = e.changedTouches[0].clientX;
          touchStartY = e.changedTouches[0].clientY;
        },
        { passive: true },
      );
      flipbookStage.addEventListener(
        "touchend",
        (e) => {
          if (!e.changedTouches || !e.changedTouches.length) return;
          const dx = e.changedTouches[0].clientX - touchStartX;
          const dy = e.changedTouches[0].clientY - touchStartY;
          if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
            if (dx < 0) turnBookNext();
            else turnBookPrev();
          }
        },
        { passive: true },
      );
    }

    // Stage 4 navigation
    if (backToBookBtn) {
      backToBookBtn.addEventListener("click", () => goToStage(3));
    }

    if (replayAllBtn) {
      replayAllBtn.addEventListener("click", () => {
        goToStage(state.isDirectStart ? 1 : 0);
      });
    }

    // Lightbox events
    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    if (lightboxBackdrop)
      lightboxBackdrop.addEventListener("click", closeLightbox);
    if (lightboxPrev) {
      lightboxPrev.addEventListener("click", () => {
        const len = CONFIG.mosaicPhotos.length;
        state.lightboxIndex = (state.lightboxIndex - 1 + len) % len;
        renderLightbox();
      });
    }
    if (lightboxNext) {
      lightboxNext.addEventListener("click", () => {
        const len = CONFIG.mosaicPhotos.length;
        state.lightboxIndex = (state.lightboxIndex + 1) % len;
        renderLightbox();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (!lightbox || !lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft" && lightboxPrev) lightboxPrev.click();
      if (e.key === "ArrowRight" && lightboxNext) lightboxNext.click();
    });

    // Responsive re-sync for flipbook mode & heart mosaic
    let resizeDebounce = null;
    window.addEventListener("resize", () => {
      clearTimeout(resizeDebounce);
      resizeDebounce = setTimeout(() => {
        if (state.currentStage === 3) {
          const nextMode = window.innerWidth < 720 ? "mobile" : "desktop";
          if (nextMode !== state.bookMode) {
            initOrSyncFlipbook(true);
          }
        } else if (state.currentStage === 4) {
          buildHeartMosaic();
        }
      }, 220);
    });
  }

  /* ========================================================================
     11. Boot Application
     ======================================================================== */
  document.addEventListener("DOMContentLoaded", () => {
    initBackdrop();
    bindEvents();

    if (state.isDirectStart) {
      // Partner scanned the QR code (?start=1): skip QR screen & launch Stage 1 directly
      goToStage(1);
      audioController.unlockAndPlay();

      // Mobile browsers require a tap to unlock audio; unlock on first tap anywhere
      const unlockOnFirstTap = () => {
        if (!audioController.isPlaying) {
          audioController.unlockAndPlay();
        }
      };
      document.addEventListener("pointerdown", unlockOnFirstTap, { once: true });
      document.addEventListener("touchstart", unlockOnFirstTap, {
        once: true,
        passive: true,
      });
    } else {
      initQRCode();
    }
  });
})();
