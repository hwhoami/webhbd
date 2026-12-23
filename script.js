(() => {
  "use strict";

  const STORAGE_KEY = "hbd_orange_keepsake_v2";
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const DEFAULT_DATA = {
    recipient: "Kamu yang Istimewa",
    badge: "Edisi Spesial",
    date: "23 Desember 2026",
    sender: "Seseorang yang selalu menyemangatimu",
    message: [
      "Hari ini adalah pengingat paling hangat betapa berharganya kehadiranmu di dunia ini. Terima kasih sudah terus bertumbuh, bertahan melewati hari-hari yang tidak selalu mudah, dan tetap membawa senyum yang menenangkan bagi orang-orang di sekitarmu.",
      "Di usia yang baru, semoga kamu semakin mengenal betapa hebatnya dirimu sendiri. Tidak apa-apa jika beberapa hal masih butuh waktu — kamu tidak harus terburu-buru. Nikmati setiap proses, rayakan keberhasilan kecil, dan jangan lupa beristirahat saat lelah.",
      "Semoga warna orange yang hangat ini selalu mengingatkanmu bahwa di mana pun kamu melangkah, ada doa baik dan harapan cerah yang diam-diam menyertai perjalananmu. Selamat bertambah usia!"
    ].join("\n\n"),
    quote:
      "“Semoga setiap langkahmu di tahun yang baru selalu ditemani cahaya hangat, tawa yang tulus, dan alasan-alasan kecil untuk bersyukur.”",
    secretWish:
      "Semoga permohonan yang baru saja kamu simpan dalam hati perlahan menemukan jalannya menuju nyata.",
    captions: [
      "Senja yang selalu terasa hangat",
      "Tawa sederhana yang paling dirindukan",
      "Langkah baru menuju langit yang cerah"
    ],
    vouchers: [
      "Traktiran Kopi / Makan Favorit",
      "Satu Hari Sesuai Pilihanmu",
      "Pendengar Setia Tanpa Batas"
    ]
  };

  const OPEN_WHEN_NOTES = [
    {
      kicker: "Amplop 01 · Untuk Hari yang Berat",
      title: "Saat Sedang Merasa Lelah",
      body:
        "Tarik napas pelan-pelan, ya. Kamu tidak harus selalu kuat atau menyelesaikan semuanya hari ini. Istirahat sejenak bukan berarti menyerah — itu cara tubuh dan hatimu mengumpulkan cahaya untuk melangkah lagi besok. Kamu sudah melakukan yang terbaik sejauh ini."
    },
    {
      kicker: "Amplop 02 · Pengingat Kecil",
      title: "Saat Butuh Alasan Tersenyum",
      body:
        "Ingat betapa seringnya kehadiranmu membuat hari orang lain terasa lebih ringan? Bahkan hal-hal kecil seperti caramu tertawa atau perhatian sederhana darimu berarti lebih besar dari yang kamu kira. Jadi hari ini, beri dirimu satu hadiah kecil juga, ya!"
    },
    {
      kicker: "Amplop 03 · Doa Kepercayaan",
      title: "Saat Ragu Pada Dirimu",
      body:
        "Kalau suatu saat kamu merasa belum cukup, coba menoleh ke belakang sejenak. Lihat berapa banyak rintangan yang dulu terasa mustahil, tapi ternyata berhasil kamu lewati. Kamu jauh lebih tangguh, berharga, dan mampu daripada yang kadang kamu bayangkan."
    }
  ];

  let heartCount = 0;
  let claimedVouchers = new Set();
  let lanternWishes = [];
  let typewriterToken = 0;
  let isEditor = false;
  let letterData = loadData();

  /* Elements */
  const envelopeStage = document.getElementById("envelope-stage");
  const envelopeBtn = document.getElementById("envelope-btn");
  const tapHint = document.getElementById("tap-hint");
  const letterStage = document.getElementById("letter-stage");
  const chapterNav = document.getElementById("chapter-nav");

  const previewRecipientEl = document.getElementById("envelope-recipient-preview");
  const previewDateEl = document.getElementById("envelope-date-preview");
  const bannerRecipientEl = document.getElementById("banner-recipient");
  const badgeEl = document.getElementById("letter-age-badge");
  const dateEl = document.getElementById("letter-date");
  const postmarkYearEl = document.getElementById("postmark-year");
  const salutationEl = document.getElementById("letter-salutation");
  const paragraphsEl = document.getElementById("letter-paragraphs");
  const quoteEl = document.getElementById("letter-quote");
  const senderEl = document.getElementById("letter-sender");
  const secretWishEl = document.getElementById("secret-wish-text");

  const btnTypewriter = document.getElementById("btn-typewriter");
  const btnSendHeart = document.getElementById("btn-send-heart");
  const heartCounterEl = document.getElementById("heart-counter");
  const btnConfetti = document.getElementById("btn-confetti");
  const btnCloseLetter = document.getElementById("btn-close-letter");
  const btnMusic = document.getElementById("btn-music");
  const btnCandlelight = document.getElementById("btn-candlelight");

  /* Cake Elements */
  const candles = Array.from(document.querySelectorAll(".candle"));
  const candleHalo = document.getElementById("candle-halo");
  const cakeInstruction = document.getElementById("cake-instruction");
  const wishReveal = document.getElementById("wish-reveal");
  const btnBlowAll = document.getElementById("btn-blow-all");
  const btnMicBlow = document.getElementById("btn-mic-blow");
  const micBtnLabel = document.getElementById("mic-btn-label");
  const btnRelight = document.getElementById("btn-relight");
  const micStatus = document.getElementById("mic-status");

  /* Polaroid Upload */
  const photoPicker = document.getElementById("photo-picker");
  let activePhotoSlot = null;

  /* Mini Envelope Modal */
  const noteModal = document.getElementById("note-modal");
  const noteKickerEl = document.getElementById("note-modal-kicker");
  const noteTitleEl = document.getElementById("note-modal-title");
  const noteBodyEl = document.getElementById("note-modal-body");
  const btnCloseNote = document.getElementById("btn-close-note");
  const btnNoteOk = document.getElementById("btn-note-ok");

  /* Lantern Elements */
  const lanternLayer = document.getElementById("lantern-layer");
  const lanternForm = document.getElementById("lantern-form");
  const lanternInput = document.getElementById("lantern-input");
  const lanternLog = document.getElementById("lantern-log");
  const skyWishesList = document.getElementById("sky-wishes-list");

  /* Customize Modal Elements */
  const btnCustomize = document.getElementById("btn-customize");
  const customModal = document.getElementById("custom-modal");
  const btnCloseModal = document.getElementById("btn-close-modal");
  const customForm = document.getElementById("custom-form");
  const tabBtns = Array.from(document.querySelectorAll(".tab-btn"));
  const tabPanels = Array.from(document.querySelectorAll(".tab-panel"));
  const inputRecipient = document.getElementById("input-recipient");
  const inputBadge = document.getElementById("input-badge");
  const inputDate = document.getElementById("input-date");
  const inputSender = document.getElementById("input-sender");
  const inputMessage = document.getElementById("input-message");
  const inputQuote = document.getElementById("input-quote");
  const inputSecret = document.getElementById("input-secret");
  const btnResetHearts = document.getElementById("btn-reset-hearts");
  const btnResetDefault = document.getElementById("btn-reset-default");
  const btnPreviewRecipient = document.getElementById("btn-preview-recipient");
  const btnCopyLink = document.getElementById("btn-copy-link");
  const modalStatus = document.getElementById("modal-status");

  /* ===========================
     SAFE STORAGE & DATA
     =========================== */
  function safeReadStorage() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function safeWriteStorage(obj) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
    } catch {
      /* ignore quota / privacy mode */
    }
  }

  function loadData() {
    const stored = safeReadStorage();
    const params = new URLSearchParams(window.location.search);

    const merged = {
      ...DEFAULT_DATA,
      ...(stored && typeof stored === "object" ? stored : {}),
      captions: [...DEFAULT_DATA.captions],
      vouchers: [...DEFAULT_DATA.vouchers]
    };

    if (stored && Array.isArray(stored.captions)) {
      stored.captions.slice(0, 3).forEach((val, idx) => {
        if (typeof val === "string" && val.trim()) merged.captions[idx] = val.trim().slice(0, 60);
      });
    }

    if (stored && Array.isArray(stored.vouchers)) {
      stored.vouchers.slice(0, 3).forEach((val, idx) => {
        if (typeof val === "string" && val.trim()) merged.vouchers[idx] = val.trim().slice(0, 60);
      });
    }

    if (stored && typeof stored.heartCount === "number") {
      heartCount = stored.heartCount;
    }

    const urlMap = {
      to: "recipient",
      badge: "badge",
      date: "date",
      from: "sender",
      msg: "message",
      quote: "quote",
      wish: "secretWish"
    };

    Object.entries(urlMap).forEach(([paramKey, fieldKey]) => {
      const val = params.get(paramKey);
      if (val && val.trim()) {
        merged[fieldKey] = val.trim().slice(0, fieldKey === "message" ? 2000 : 300);
      }
    });

    for (let i = 0; i < 3; i++) {
      const cap = params.get(`c${i}`);
      if (cap && cap.trim()) merged.captions[i] = cap.trim().slice(0, 60);
      const vTitle = params.get(`v${i}`);
      if (vTitle && vTitle.trim()) merged.vouchers[i] = vTitle.trim().slice(0, 60);
    }

    return merged;
  }

  function persistState() {
    safeWriteStorage({ ...letterData, heartCount });
  }

  function getParagraphs() {
    const blocks = (letterData.message || DEFAULT_DATA.message)
      .split(/\n\s*\n/)
      .map((item) => item.trim())
      .filter(Boolean);
    return blocks.length ? blocks : [DEFAULT_DATA.message];
  }

  function renderLetter(useTypewriter = false) {
    const recipient = letterData.recipient.trim() || DEFAULT_DATA.recipient;
    const badge = letterData.badge.trim() || DEFAULT_DATA.badge;
    const date = letterData.date.trim() || DEFAULT_DATA.date;
    const sender = letterData.sender.trim() || DEFAULT_DATA.sender;
    const quote = letterData.quote.trim() || DEFAULT_DATA.quote;
    const secret = letterData.secretWish.trim() || DEFAULT_DATA.secretWish;

    const yearMatch = date.match(/\b(19|20)\d{2}\b/);
    postmarkYearEl.textContent = yearMatch ? yearMatch[0] : "2026";

    previewRecipientEl.textContent = `Untuk ${recipient}`;
    previewDateEl.textContent = date;
    bannerRecipientEl.textContent = recipient;
    badgeEl.textContent = badge;
    dateEl.textContent = date;
    salutationEl.textContent = `Untuk ${recipient},`;
    senderEl.textContent = sender;
    quoteEl.textContent = quote;
    secretWishEl.textContent = secret;
    heartCounterEl.textContent = `${heartCount} tanda hangat`;

    letterData.captions.forEach((cap, idx) => {
      const el = document.getElementById(`cap-${idx}`);
      if (el) el.textContent = cap || DEFAULT_DATA.captions[idx];
    });

    letterData.vouchers.forEach((title, idx) => {
      const el = document.getElementById(`voucher-title-${idx}`);
      if (el) el.textContent = title || DEFAULT_DATA.vouchers[idx];
    });

    document.title = `Selamat Ulang Tahun — ${recipient}`;

    typewriterToken += 1;
    const currentToken = typewriterToken;
    const blocks = getParagraphs();

    paragraphsEl.textContent = "";

    if (!useTypewriter || prefersReducedMotion) {
      blocks.forEach((text) => {
        const p = document.createElement("p");
        p.textContent = text;
        paragraphsEl.appendChild(p);
      });
      return;
    }

    const cursor = document.createElement("span");
    cursor.className = "type-cursor";
    let pIndex = 0;
    let cIndex = 0;
    let activeP = document.createElement("p");
    paragraphsEl.appendChild(activeP);
    activeP.appendChild(cursor);

    function stepType() {
      if (currentToken !== typewriterToken) return;
      const text = blocks[pIndex];
      if (cIndex < text.length) {
        cursor.before(text.slice(cIndex, cIndex + 2));
        cIndex += 2;
        setTimeout(stepType, 16);
      } else if (pIndex < blocks.length - 1) {
        pIndex += 1;
        cIndex = 0;
        activeP = document.createElement("p");
        paragraphsEl.appendChild(activeP);
        activeP.appendChild(cursor);
        setTimeout(stepType, 180);
      } else {
        cursor.remove();
      }
    }

    stepType();
  }

  /* ===========================
     CANDLELIGHT THEME TOGGLE
     =========================== */
  function toggleCandlelight() {
    const active = document.body.classList.toggle("mode-candlelight");
    btnCandlelight.setAttribute("aria-pressed", String(active));
    btnCandlelight.setAttribute(
      "aria-label",
      active ? "Kembali ke mode siang hangat" : "Aktifkan mode malam lilin"
    );
    playSparkleChime(active ? 523.25 : 659.25);
  }
  btnCandlelight.addEventListener("click", toggleCandlelight);

  /* ===========================
     ENVELOPE OPEN / CLOSE
     =========================== */
  let isOpening = false;
  let revealObserver = null;

  function setupScrollReveal() {
    const blocks = Array.from(document.querySelectorAll(".reveal-block"));
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      blocks.forEach((b) => b.classList.add("is-visible"));
      return;
    }
    if (revealObserver) revealObserver.disconnect();
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    blocks.forEach((b) => revealObserver.observe(b));
  }

  function openEnvelope() {
    if (isOpening) return;
    isOpening = true;
    envelopeBtn.classList.add("is-opening");
    tapHint.style.opacity = "0";
    playSparkleChime(587.33);

    setTimeout(() => {
      envelopeStage.classList.add("is-fading-out");
    }, 680);

    setTimeout(() => {
      envelopeStage.hidden = true;
      envelopeStage.classList.remove("is-fading-out");
      letterStage.hidden = false;
      chapterNav.hidden = false;
      window.scrollTo({ top: 0, behavior: "smooth" });
      setupScrollReveal();
      launchConfetti(125);
      isOpening = false;
    }, 1050);
  }

  function closeEnvelope() {
    letterStage.hidden = true;
    chapterNav.hidden = true;
    envelopeBtn.classList.remove("is-opening");
    tapHint.style.opacity = "1";
    envelopeStage.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  envelopeBtn.addEventListener("click", openEnvelope);
  tapHint.addEventListener("click", openEnvelope);
  btnCloseLetter.addEventListener("click", closeEnvelope);
  btnConfetti.addEventListener("click", () => {
    launchConfetti(140);
    playSparkleChime(659.25);
  });
  btnTypewriter.addEventListener("click", () => renderLetter(true));

  /* ===========================
     HEART STAMP INTERACTION
     =========================== */
  btnSendHeart.addEventListener("click", (event) => {
    heartCount += 1;
    heartCounterEl.textContent = `${heartCount} tanda hangat`;
    persistState();
    playSparkleChime(783.99);

    btnSendHeart.classList.add("is-pop");
    setTimeout(() => btnSendHeart.classList.remove("is-pop"), 160);

    if (!prefersReducedMotion) {
      const rect = event.currentTarget.getBoundingClientRect();
      for (let i = 0; i < 6; i++) {
        const heart = document.createElement("span");
        heart.className = "floating-heart";
        heart.textContent = i % 2 === 0 ? "❤" : "✦";
        heart.style.left = `${rect.left + rect.width / 2 + (Math.random() - 0.5) * 40}px`;
        heart.style.top = `${rect.top}px`;
        heart.style.fontSize = `${14 + Math.random() * 12}px`;
        heart.style.setProperty("--hx", `${(Math.random() - 0.5) * 80}px`);
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 1150);
      }
    }
  });

  /* ===========================
     POLAROID PHOTO REPLACEMENT
     =========================== */
  document.querySelectorAll(".polaroid").forEach((card) => {
    const slot = card.dataset.slot;
    const btn = card.querySelector(".polaroid-frame");
    btn.addEventListener("click", () => {
      if (!isEditor) return;
      activePhotoSlot = slot;
      photoPicker.value = "";
      photoPicker.click();
    });
  });

  photoPicker.addEventListener("change", () => {
    const file = photoPicker.files && photoPicker.files[0];
    if (!file || activePhotoSlot === null) return;
    if (!file.type.startsWith("image/")) return;

    const reader = new FileReader();
    reader.onload = () => {
      const card = document.querySelector(`.polaroid[data-slot="${activePhotoSlot}"]`);
      if (!card) return;
      const img = card.querySelector(".polaroid-photo");
      const art = card.querySelector(".polaroid-art");
      img.src = reader.result;
      img.hidden = false;
      art.hidden = true;
      playSparkleChime(659.25);
    };
    reader.readAsDataURL(file);
  });

  /* ===========================
     OPEN-WHEN MINI ENVELOPES
     =========================== */
  function openNoteModal(index) {
    const note = OPEN_WHEN_NOTES[index];
    if (!note) return;
    noteKickerEl.textContent = note.kicker;
    noteTitleEl.textContent = note.title;
    noteBodyEl.textContent = note.body;
    noteModal.hidden = false;
    playSparkleChime(523.25);
  }

  function closeNoteModal() {
    noteModal.hidden = true;
  }

  document.querySelectorAll(".mini-env-card").forEach((card) => {
    card.addEventListener("click", () => {
      openNoteModal(Number(card.dataset.note));
    });
  });

  btnCloseNote.addEventListener("click", closeNoteModal);
  btnNoteOk.addEventListener("click", closeNoteModal);
  noteModal.addEventListener("click", (event) => {
    if (event.target === noteModal) closeNoteModal();
  });

  /* ===========================
     BIRTHDAY VOUCHER TICKETS
     =========================== */
  document.querySelectorAll(".voucher-ticket").forEach((ticket) => {
    ticket.addEventListener("click", () => {
      const id = ticket.dataset.voucher;
      const nowClaimed = !claimedVouchers.has(id);
      if (nowClaimed) {
        claimedVouchers.add(id);
        ticket.classList.add("is-claimed");
        ticket.setAttribute("aria-pressed", "true");
        launchConfetti(60);
        playSparkleChime(783.99);
      } else {
        claimedVouchers.delete(id);
        ticket.classList.remove("is-claimed");
        ticket.setAttribute("aria-pressed", "false");
      }
    });
  });

  /* ===========================
     CAKE CANDLES & OPTIONAL MIC BLOW
     =========================== */
  let micStream = null;
  let micRaf = null;

  function stopMicBlow() {
    if (micRaf) {
      cancelAnimationFrame(micRaf);
      micRaf = null;
    }
    if (micStream) {
      micStream.getTracks().forEach((t) => t.stop());
      micStream = null;
    }
    micBtnLabel.textContent = "Tiup Pakai Mic";
  }

  function blowAllSequentially() {
    let delay = 0;
    const lit = candles.filter((c) => !c.classList.contains("is-out"));
    lit.forEach((candle, idx) => {
      setTimeout(() => {
        candle.classList.add("is-out");
        candle.setAttribute("aria-pressed", "true");
        playSoftPuff();
        if (idx === lit.length - 1) updateCakeState();
      }, delay);
      delay += 170;
    });
  }

  function updateCakeState() {
    const blownCount = candles.filter((c) => c.classList.contains("is-out")).length;
    const allOut = blownCount === candles.length;

    if (allOut) {
      stopMicBlow();
      candleHalo.classList.add("is-dim");
      cakeInstruction.textContent = "Semua lilin telah padam. Semoga doa baikmu terkabul!";
      wishReveal.hidden = false;
      btnBlowAll.hidden = true;
      btnMicBlow.hidden = true;
      btnRelight.hidden = false;
      micStatus.textContent = "";
      launchConfetti(160);
      spawnLantern("Semoga semua doamu terwujud");
    } else if (blownCount > 0) {
      candleHalo.classList.remove("is-dim");
      cakeInstruction.textContent = `Tinggal ${candles.length - blownCount} lilin lagi — teruskan tiupnya.`;
      wishReveal.hidden = true;
      btnBlowAll.hidden = false;
      btnMicBlow.hidden = false;
      btnRelight.hidden = true;
    } else {
      candleHalo.classList.remove("is-dim");
      cakeInstruction.textContent =
        "Klik setiap lilin, tekan tombol di bawah, atau coba tiup langsung lewat mikrofon.";
      wishReveal.hidden = true;
      btnBlowAll.hidden = false;
      btnMicBlow.hidden = false;
      btnRelight.hidden = true;
    }
  }

  candles.forEach((candle) => {
    candle.addEventListener("click", () => {
      if (candle.classList.contains("is-out")) return;
      candle.classList.add("is-out");
      candle.setAttribute("aria-pressed", "true");
      playSoftPuff();
      updateCakeState();
    });
  });

  btnBlowAll.addEventListener("click", blowAllSequentially);

  btnRelight.addEventListener("click", () => {
    candles.forEach((candle) => {
      candle.classList.remove("is-out");
      candle.setAttribute("aria-pressed", "false");
    });
    updateCakeState();
    playSparkleChime(523.25);
  });

  btnMicBlow.addEventListener("click", async () => {
    if (micStream) {
      stopMicBlow();
      micStatus.textContent = "Deteksi mikrofon dimatikan.";
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      micStatus.textContent = "Browser ini belum mendukung mikrofon — silakan klik lilinnya saja.";
      return;
    }

    try {
      const ctxAudio = ensureAudioContext();
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const source = ctxAudio.createMediaStreamSource(micStream);
      const analyser = ctxAudio.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      micBtnLabel.textContent = "Hentikan Mic";
      micStatus.textContent = "Silakan tiup lembut ke arah mikrofon...";

      const checkVolume = () => {
        if (!micStream) return;
        analyser.getByteFrequencyData(dataArray);
        let sum = 0;
        for (let i = 0; i < dataArray.length; i++) sum += dataArray[i];
        const avg = sum / dataArray.length;

        if (avg > 44) {
          blowAllSequentially();
          return;
        }
        micRaf = requestAnimationFrame(checkVolume);
      };

      checkVolume();
    } catch {
      micStatus.textContent = "Izin mikrofon ditolak — tidak apa-apa, klik lilin atau tombol tiup saja.";
      stopMicBlow();
    }
  });

  /* ===========================
     SKY LANTERN WISH LAUNCHER
     =========================== */
  function spawnLantern(text) {
    if (prefersReducedMotion) return;
    const lantern = document.createElement("div");
    lantern.className = "floating-lantern";
    lantern.style.left = `${14 + Math.random() * 72}%`;
    lantern.style.setProperty("--sway", `${(Math.random() - 0.5) * 110}px`);
    lantern.style.setProperty("--duration", `${9 + Math.random() * 5}s`);

    const body = document.createElement("div");
    body.className = "l-body";
    lantern.appendChild(body);

    if (text) {
      const label = document.createElement("span");
      label.className = "l-wish";
      label.textContent = text;
      lantern.appendChild(label);
    }

    lanternLayer.appendChild(lantern);
    setTimeout(() => lantern.remove(), 14500);
  }

  lanternForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const wish = lanternInput.value.trim() || "Semoga selalu bahagia & dikelilingi hal baik";
    lanternWishes.unshift(wish);
    lanternInput.value = "";

    spawnLantern(wish);
    setTimeout(() => spawnLantern(""), 450);
    playSparkleChime(659.25);

    lanternLog.textContent = `${lanternWishes.length} lampion harapan sudah terbang ke langit hangat!`;
    skyWishesList.textContent = "";
    lanternWishes.slice(0, 6).forEach((item) => {
      const chip = document.createElement("span");
      chip.className = "sky-wish-chip";
      chip.textContent = item;
      skyWishesList.appendChild(chip);
    });
  });

  /* ===========================
     AMBIENT BOKEH CANVAS
     =========================== */
  const ambientCanvas = document.getElementById("ambient-canvas");
  const ambCtx = ambientCanvas.getContext("2d");
  let bokehParticles = [];

  function resizeAmbient() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    ambientCanvas.width = window.innerWidth * dpr;
    ambientCanvas.height = window.innerHeight * dpr;
    ambCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initBokeh() {
    resizeAmbient();
    const count = Math.min(28, Math.max(14, Math.floor(window.innerWidth / 55)));
    bokehParticles = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 3 + Math.random() * 14,
      vy: 0.15 + Math.random() * 0.35,
      vx: (Math.random() - 0.5) * 0.25,
      alpha: 0.12 + Math.random() * 0.25,
      color: Math.random() > 0.45 ? "#fb923c" : "#fcd34d"
    }));
  }

  function drawAmbient() {
    ambCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    bokehParticles.forEach((p) => {
      p.y -= p.vy;
      p.x += p.vx;
      if (p.y + p.r < 0) {
        p.y = window.innerHeight + p.r;
        p.x = Math.random() * window.innerWidth;
      }
      if (p.x < -p.r) p.x = window.innerWidth + p.r;
      if (p.x > window.innerWidth + p.r) p.x = -p.r;

      ambCtx.save();
      ambCtx.globalAlpha = document.body.classList.contains("mode-candlelight")
        ? p.alpha * 1.35
        : p.alpha;
      ambCtx.fillStyle = p.color;
      ambCtx.beginPath();
      ambCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ambCtx.fill();
      ambCtx.restore();
    });
    if (!prefersReducedMotion) requestAnimationFrame(drawAmbient);
  }

  window.addEventListener("resize", () => {
    resizeAmbient();
    resizeConfettiCanvas();
  });
  initBokeh();
  if (!prefersReducedMotion) requestAnimationFrame(drawAmbient);

  /* ===========================
     CONFETTI ENGINE
     =========================== */
  const confettiCanvas = document.getElementById("confetti-canvas");
  const ctx = confettiCanvas.getContext("2d");
  const CONFETTI_COLORS = [
    "#f97316",
    "#ea580c",
    "#fb923c",
    "#fdba74",
    "#fbbf24",
    "#fff7ed",
    "#c2410c"
  ];
  let particles = [];
  let confettiRaf = null;

  function resizeConfettiCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    confettiCanvas.width = window.innerWidth * dpr;
    confettiCanvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeConfettiCanvas();

  function launchConfetti(count = 100) {
    if (prefersReducedMotion) return;
    const originX = window.innerWidth / 2;
    const originY = window.innerHeight * 0.28;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 4 + Math.random() * 9.5;
      particles.push({
        x: originX + (Math.random() - 0.5) * 160,
        y: originY + (Math.random() - 0.5) * 40,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 5.5,
        size: 6 + Math.random() * 6,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10,
        shape: Math.random() > 0.32 ? "rect" : "circle",
        alpha: 1,
        decay: 0.0055 + Math.random() * 0.0065
      });
    }

    if (!confettiRaf) confettiRaf = requestAnimationFrame(stepConfetti);
  }

  function stepConfetti() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    particles = particles.filter((p) => p.alpha > 0.02 && p.y < window.innerHeight + 30);

    particles.forEach((p) => {
      p.vy += 0.22;
      p.vx *= 0.99;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotationSpeed;
      p.alpha -= p.decay;

      ctx.save();
      ctx.globalAlpha = Math.max(p.alpha, 0);
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      if (p.shape === "rect") {
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.62);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });

    if (particles.length > 0) {
      confettiRaf = requestAnimationFrame(stepConfetti);
    } else {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      confettiRaf = null;
    }
  }

  /* ===========================
     WEB AUDIO MUSIC BOX & CHIMES
     =========================== */
  let audioCtx = null;
  let isMusicPlaying = false;
  let melodyTimer = null;

  const MELODY = [
    [261.63, 0.75], [261.63, 0.25], [293.66, 1], [261.63, 1], [349.23, 1], [329.63, 2],
    [261.63, 0.75], [261.63, 0.25], [293.66, 1], [261.63, 1], [392.0, 1], [349.23, 2],
    [261.63, 0.75], [261.63, 0.25], [523.25, 1], [440.0, 1], [349.23, 1], [329.63, 1], [293.66, 2],
    [466.16, 0.75], [466.16, 0.25], [440.0, 1], [349.23, 1], [392.0, 1], [349.23, 2.5]
  ];

  function ensureAudioContext() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playSparkleChime(freq = 659.25) {
    const context = audioCtx;
    if (!context || context.state !== "running") return;
    const now = context.currentTime;
    const osc = context.createOscillator();
    const gain = context.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.06, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
    osc.connect(gain);
    gain.connect(context.destination);
    osc.start(now);
    osc.stop(now + 0.45);
  }

  function playNote(freq, durationSec) {
    const context = ensureAudioContext();
    if (!context || !isMusicPlaying) return;
    const now = context.currentTime;
    const osc = context.createOscillator();
    const overtone = context.createOscillator();
    const gain = context.createGain();
    const overtoneGain = context.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    overtone.type = "triangle";
    overtone.frequency.setValueAtTime(freq * 2, now);
    overtoneGain.gain.setValueAtTime(0.08, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.1, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec * 1.15);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(context.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + durationSec * 1.2);
    overtone.stop(now + durationSec * 1.2);
  }

  function playSoftPuff() {
    const context = ensureAudioContext();
    if (!context) return;
    const now = context.currentTime;
    const bufferSize = context.sampleRate * 0.14;
    const buffer = context.createBuffer(1, bufferSize, context.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }
    const source = context.createBufferSource();
    source.buffer = buffer;
    const filter = context.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(750, now);
    const gain = context.createGain();
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    source.connect(filter);
    filter.connect(gain);
    gain.connect(context.destination);
    source.start(now);
  }

  function scheduleMelody(idx = 0) {
    if (!isMusicPlaying) return;
    const [freq, beats] = MELODY[idx];
    const durationMs = beats * 460;
    playNote(freq, durationMs / 1000);
    const nextIdx = (idx + 1) % MELODY.length;
    melodyTimer = setTimeout(() => scheduleMelody(nextIdx), durationMs + (nextIdx === 0 ? 900 : 0));
  }

  btnMusic.addEventListener("click", () => {
    isMusicPlaying = !isMusicPlaying;
    btnMusic.setAttribute("aria-pressed", String(isMusicPlaying));
    btnMusic.setAttribute(
      "aria-label",
      isMusicPlaying ? "Hentikan musik ulang tahun" : "Putar musik ulang tahun"
    );
    if (isMusicPlaying) {
      ensureAudioContext();
      scheduleMelody(0);
    } else if (melodyTimer) {
      clearTimeout(melodyTimer);
      melodyTimer = null;
    }
  });

  /* ===========================
     CUSTOMIZATION MODAL (TABBED)
     =========================== */
  function switchTab(target) {
    tabBtns.forEach((btn) => {
      const active = btn.dataset.tab === target;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    tabPanels.forEach((panel) => {
      panel.hidden = panel.dataset.panel !== target;
    });
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  function fillFormFromData() {
    inputRecipient.value = letterData.recipient;
    inputBadge.value = letterData.badge;
    inputDate.value = letterData.date;
    inputSender.value = letterData.sender;
    inputMessage.value = letterData.message;
    inputQuote.value = letterData.quote;
    inputSecret.value = letterData.secretWish;
    for (let i = 0; i < 3; i++) {
      document.getElementById(`input-cap-${i}`).value = letterData.captions[i];
      document.getElementById(`input-v-${i}`).value = letterData.vouchers[i];
    }
  }

  function setEditorMode(enabled) {
    isEditor = Boolean(enabled);
    document.body.classList.toggle("is-editor", isEditor);
    btnCustomize.hidden = !isEditor;
    if (!isEditor && !customModal.hidden) {
      customModal.hidden = true;
    }
  }

  function openCustomModal() {
    if (!isEditor) return;
    fillFormFromData();
    switchTab("letter");
    modalStatus.textContent = "";
    customModal.hidden = false;
    inputRecipient.focus();
  }

  function closeCustomModal() {
    customModal.hidden = true;
    if (!btnCustomize.hidden) btnCustomize.focus();
  }

  btnCustomize.addEventListener("click", openCustomModal);
  btnCloseModal.addEventListener("click", closeCustomModal);
  btnPreviewRecipient.addEventListener("click", () => {
    setEditorMode(false);
  });
  customModal.addEventListener("click", (event) => {
    if (event.target === customModal) closeCustomModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (!noteModal.hidden) closeNoteModal();
      if (!customModal.hidden) closeCustomModal();
    }
    if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key.toLowerCase() === "e") {
      event.preventDefault();
      if (!isEditor) {
        setEditorMode(true);
        openCustomModal();
      } else {
        setEditorMode(false);
      }
    }
  });

  customForm.addEventListener("submit", (event) => {
    event.preventDefault();
    letterData = {
      recipient: inputRecipient.value.trim() || DEFAULT_DATA.recipient,
      badge: inputBadge.value.trim() || DEFAULT_DATA.badge,
      date: inputDate.value.trim() || DEFAULT_DATA.date,
      sender: inputSender.value.trim() || DEFAULT_DATA.sender,
      message: inputMessage.value.trim() || DEFAULT_DATA.message,
      quote: inputQuote.value.trim() || DEFAULT_DATA.quote,
      secretWish: inputSecret.value.trim() || DEFAULT_DATA.secretWish,
      captions: [0, 1, 2].map(
        (i) => document.getElementById(`input-cap-${i}`).value.trim() || DEFAULT_DATA.captions[i]
      ),
      vouchers: [0, 1, 2].map(
        (i) => document.getElementById(`input-v-${i}`).value.trim() || DEFAULT_DATA.vouchers[i]
      )
    };
    persistState();
    renderLetter(false);
    modalStatus.textContent = "Perubahan surat & hadiah tersimpan!";
    setTimeout(closeCustomModal, 520);
  });

  btnResetHearts.addEventListener("click", () => {
    heartCount = 0;
    heartCounterEl.textContent = "0 tanda hangat";
    persistState();
    modalStatus.textContent = "Jumlah tanda hangat direset ke 0.";
  });

  btnResetDefault.addEventListener("click", () => {
    letterData = {
      ...DEFAULT_DATA,
      captions: [...DEFAULT_DATA.captions],
      vouchers: [...DEFAULT_DATA.vouchers]
    };
    heartCount = 0;
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    fillFormFromData();
    renderLetter(false);
    modalStatus.textContent = "Dikembalikan ke isi default.";
  });

  btnCopyLink.addEventListener("click", async () => {
    const params = new URLSearchParams();
    if (inputRecipient.value.trim()) params.set("to", inputRecipient.value.trim());
    if (inputBadge.value.trim()) params.set("badge", inputBadge.value.trim());
    if (inputDate.value.trim()) params.set("date", inputDate.value.trim());
    if (inputSender.value.trim()) params.set("from", inputSender.value.trim());
    if (inputMessage.value.trim() && inputMessage.value.trim() !== DEFAULT_DATA.message) {
      params.set("msg", inputMessage.value.trim());
    }
    if (inputQuote.value.trim() && inputQuote.value.trim() !== DEFAULT_DATA.quote) {
      params.set("quote", inputQuote.value.trim());
    }
    if (inputSecret.value.trim() && inputSecret.value.trim() !== DEFAULT_DATA.secretWish) {
      params.set("wish", inputSecret.value.trim());
    }
    for (let i = 0; i < 3; i++) {
      const capVal = document.getElementById(`input-cap-${i}`).value.trim();
      if (capVal && capVal !== DEFAULT_DATA.captions[i]) params.set(`c${i}`, capVal);
      const vVal = document.getElementById(`input-v-${i}`).value.trim();
      if (vVal && vVal !== DEFAULT_DATA.vouchers[i]) params.set(`v${i}`, vVal);
    }

    const baseUrl = window.location.href.split("?")[0];
    const shareUrl = params.toString() ? `${baseUrl}?${params.toString()}` : baseUrl;

    try {
      await navigator.clipboard.writeText(shareUrl);
      modalStatus.textContent = "Link penerima berhasil disalin (tanpa tombol Sesuaikan)!";
    } catch {
      window.prompt("Salin link penerima ini secara manual:", shareUrl);
    }
  });

  /* Initial Mode & Render */
  const initParams = new URLSearchParams(window.location.search);
  setEditorMode(initParams.get("edit") === "1" || initParams.get("admin") === "1");
  renderLetter(false);
})();
