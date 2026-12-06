/* =========================================================================
   QUIZ COMPETITION 2027 — AUDIO ENGINE
   Developers: Rudra Kumar & Kumar Prakriti
   ========================================================================= */

const AUDIO_BASE = "";

const AUDIO_LIBRARY = {
  music: [
    { id: "onepiece", label: "One Piece Theme", icon: "🏴‍☠️", src: "one_piece.mp3" },
    { id: "battle", label: "One Piece Battle", icon: "⚔️", src: "one_piece_battle.mp3" },
    { id: "binks", label: "Binks' Sake", icon: "🎻", src: "binks.mp3" }
  ],
  sfx: {
    tick: { label: "Tick-Tock Timer", src: "mixkit-tick-tock-clock-timer-1045.wav" },
    fairy: { label: "Fairy Win", src: "mixkit-ethereal-fairy-win-sound-2019.wav" },
    chimes: { label: "Winning Chimes", src: "mixkit-winning-chimes-2015.wav" },
    cheer: { label: "Crowd Cheering", src: "mixkit-huge-crowd-cheering-victory-462.wav" },
    lose: { label: "Player Losing", src: "mixkit-player-losing-or-failing-2042.wav" }
  }
};

const SFX_EVENTS = [
  { id: "correct", label: "✅ Correct answer", def: "chimes" },
  { id: "streak", label: "🔥 Streak (3+ correct in a row)", def: "fairy" },
  { id: "wrong", label: "❌ Wrong answer", def: "lose" },
  { id: "timeout", label: "⌛ Time is up", def: "lose" },
  { id: "tick", label: "⏱ Last-seconds countdown", def: "tick" },
  { id: "perfect", label: "🏆 Perfect round (100%)", def: "cheer" },
  { id: "good", label: "🎉 Good round (60%+)", def: "fairy" },
  { id: "low", label: "💫 Round under 60%", def: "lose" }
];

const AUDIO_STORAGE_KEY = "qc2027_audio_v1";

const AudioManager = (() => {
  function defaults() {
    return {
      autoplay: true,
      loop: true,
      shuffle: false,
      musicVolume: 0.45,
      sfxVolume: 0.85,
      tickSeconds: 3,
      order: AUDIO_LIBRARY.music.map((t) => t.id),
      tracks: Object.fromEntries(AUDIO_LIBRARY.music.map((t) => [t.id, { muted: false, volume: 1 }])),
      sfxMap: Object.fromEntries(SFX_EVENTS.map((e) => [e.id, e.def]))
    };
  }

  const clamp = (n, lo, hi, fb) => {
    n = Number(n);
    return Number.isFinite(n) ? Math.max(lo, Math.min(hi, n)) : fb;
  };

  function load() {
    const base = defaults();
    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(AUDIO_STORAGE_KEY) || "{}") || {};
    } catch (_) {}
    base.autoplay = typeof saved.autoplay === "boolean" ? saved.autoplay : base.autoplay;
    base.loop = typeof saved.loop === "boolean" ? saved.loop : base.loop;
    base.shuffle = typeof saved.shuffle === "boolean" ? saved.shuffle : base.shuffle;
    base.musicVolume = clamp(saved.musicVolume, 0, 1, base.musicVolume);
    base.sfxVolume = clamp(saved.sfxVolume, 0, 1, base.sfxVolume);
    base.tickSeconds = Math.round(clamp(saved.tickSeconds, 1, 10, base.tickSeconds));
    if (Array.isArray(saved.order)) {
      const ids = base.order;
      const kept = saved.order.filter((id) => ids.includes(id));
      ids.forEach((id) => {
        if (!kept.includes(id)) kept.push(id);
      });
      base.order = kept;
    }
    if (saved.tracks && typeof saved.tracks === "object") {
      Object.keys(base.tracks).forEach((id) => {
        const s = saved.tracks[id];
        if (s) {
          base.tracks[id].muted = Boolean(s.muted);
          base.tracks[id].volume = clamp(s.volume, 0, 1, 1);
        }
      });
    }
    if (saved.sfxMap && typeof saved.sfxMap === "object") {
      SFX_EVENTS.forEach((e) => {
        const v = saved.sfxMap[e.id];
        if (v === "none" || (typeof v === "string" && AUDIO_LIBRARY.sfx[v])) base.sfxMap[e.id] = v;
      });
    }
    return base;
  }

  let settings = load();
  const trackEls = {};
  const trackOK = {};
  const sfxEls = {};
  const listeners = [];

  let masterOn = true;
  let currentId = null;
  let unlocked = false;
  let blocked = false;
  let duck = 1;
  let duckTimer = null;
  let tickEl = null;
  let wasPlayingBeforeHide = false;

  const log = (type, msg) => {
    try {
      if (typeof DevLog !== "undefined") DevLog.log(type, msg);
    } catch (_) {}
  };

  function save() {
    try {
      localStorage.setItem(AUDIO_STORAGE_KEY, JSON.stringify(settings));
    } catch (_) {}
  }

  function notify() {
    const snap = getState();
    listeners.forEach((fn) => {
      try {
        fn(snap);
      } catch (_) {}
    });
  }

  function getState() {
    return {
      currentId,
      masterOn,
      blocked,
      muted: Object.fromEntries(Object.keys(settings.tracks).map((id) => [id, settings.tracks[id].muted]))
    };
  }

  function trackMeta(id) {
    return AUDIO_LIBRARY.music.find((t) => t.id === id);
  }

  function applyVolumes() {
    Object.keys(trackEls).forEach((id) => {
      const v = settings.musicVolume * settings.tracks[id].volume * duck;
      trackEls[id].volume = Math.max(0, Math.min(1, v));
    });
  }

  function stopAllTracks(exceptId) {
    Object.keys(trackEls).forEach((id) => {
      if (id === exceptId) return;
      trackEls[id].pause();
      try {
        trackEls[id].currentTime = 0;
      } catch (_) {}
    });
  }

  function availableIds() {
    return settings.order.filter((id) => !settings.tracks[id].muted && trackOK[id] !== false);
  }

  function pickNext(afterId) {
    const avail = availableIds();
    if (!avail.length) return null;
    if (afterId == null) return avail[0];
    if (settings.shuffle) {
      const pool = avail.filter((id) => id !== afterId);
      return pool.length ? pool[Math.floor(Math.random() * pool.length)] : settings.loop ? avail[0] : null;
    }
    const order = settings.order;
    const idx = order.indexOf(afterId);
    for (let step = 1; step <= order.length; step++) {
      const pos = idx + step;
      const id = order[pos % order.length];
      if (avail.includes(id)) {
        if (!settings.loop && pos >= order.length) return null;
        return id;
      }
    }
    return null;
  }

  function attemptPlay(el, id) {
    let p;
    try {
      p = el.play();
    } catch (_) {
      return;
    }
    if (p && typeof p.then === "function") {
      p.then(() => {
        unlocked = true;
        if (blocked) {
          blocked = false;
          notify();
        }
      }).catch((err) => {
        if (err && err.name === "NotAllowedError") {
          if (!blocked) {
            blocked = true;
            showToast("🎵 Tap anywhere to start the music");
            notify();
          }
        } else if (err && err.name !== "AbortError") {
          log("audio", `Could not play ${id}: ${err.message || err}`);
        }
      });
    }
  }

  function playId(id, fromStart = true) {
    const el = trackEls[id];
    if (!el) return;
    stopAllTracks(id);
    currentId = id;
    if (fromStart) {
      try {
        el.currentTime = 0;
      } catch (_) {}
    }
    applyVolumes();
    if (masterOn) attemptPlay(el, id);
    log("music", `Now playing: ${trackMeta(id).label}`);
    notify();
  }

  function onEnded(id) {
    if (id !== currentId) return;
    const nxt = pickNext(id);
    if (nxt) playId(nxt);
    else {
      currentId = null;
      notify();
    }
  }

  function startPlaylist() {
    const first = pickNext(null);
    if (first) playId(first);
    else {
      currentId = null;
      notify();
    }
  }

  function toggleMute(id) {
    if (!settings.tracks[id]) return;
    gestureUnlock();
    const nowMuted = !settings.tracks[id].muted;
    settings.tracks[id].muted = nowMuted;
    save();
    if (nowMuted) {
      if (id === currentId) {
        trackEls[id].pause();
        try {
          trackEls[id].currentTime = 0;
        } catch (_) {}
        const nxt = pickNext(id);
        if (nxt && nxt !== id) playId(nxt);
        else currentId = null;
      }
    } else if (currentId == null && masterOn) {
      playId(id);
    }
    notify();
  }

  function next() {
    gestureUnlock();
    const nxt = pickNext(currentId);
    if (nxt) playId(nxt);
  }

  function playTrackNow(id) {
    gestureUnlock();
    if (settings.tracks[id].muted) {
      settings.tracks[id].muted = false;
      save();
    }
    playId(id);
  }

  function setMaster(on) {
    masterOn = Boolean(on);
    if (!masterOn) {
      Object.values(trackEls).forEach((el) => el.pause());
      stopTick();
      Object.values(sfxEls).forEach((el) => el.pause());
    } else if (currentId) {
      attemptPlay(trackEls[currentId], currentId);
    } else if (settings.autoplay || unlocked) {
      startPlaylist();
    }
    notify();
  }

  function duckMusic(ms) {
    duck = 0.3;
    applyVolumes();
    clearTimeout(duckTimer);
    duckTimer = setTimeout(() => {
      duck = 1;
      applyVolumes();
    }, ms);
  }

  function playSfx(key, opts = {}) {
    const el = sfxEls[key];
    if (!el) return false;
    el.volume = Math.max(0, Math.min(1, settings.sfxVolume));
    try {
      el.currentTime = 0;
    } catch (_) {}
    attemptPlay(el, key);
    if (opts.duck !== false) {
      const len = Number.isFinite(el.duration) && el.duration > 0 ? el.duration * 1000 : 2500;
      duckMusic(Math.min(3200, len));
    }
    return true;
  }

  function playEvent(evId) {
    if (!masterOn) return true;
    const key = settings.sfxMap[evId];
    if (!key || key === "none") return true;
    if (!sfxEls[key] || sfxEls[key]._failed) return false;
    log("sfx", `${evId} -> ${AUDIO_LIBRARY.sfx[key].label}`);
    return playSfx(key);
  }

  function testSfx(key) {
    gestureUnlock();
    if (key && sfxEls[key]) playSfx(key);
  }

  function startTick() {
    const key = settings.sfxMap.tick;
    if (!key || key === "none" || !AUDIO_LIBRARY.sfx[key]) return;
    stopTick();
    tickEl = new Audio(AUDIO_BASE + AUDIO_LIBRARY.sfx[key].src);
    tickEl.loop = true;
    tickEl.volume = Math.max(0, Math.min(1, settings.sfxVolume * 0.6));
    attemptPlay(tickEl, "tick");
  }

  function stopTick() {
    if (tickEl) {
      tickEl.pause();
      tickEl.loop = false;
      tickEl = null;
    }
  }

  function tickForTime(sec) {
    if (!masterOn) {
      stopTick();
      return;
    }
    if (sec > 0 && sec <= settings.tickSeconds) {
      if (!tickEl) startTick();
    } else {
      stopTick();
    }
  }

  function getSettings() {
    return JSON.parse(JSON.stringify(settings));
  }

  function setSetting(key, value) {
    if (key === "autoplay" || key === "loop" || key === "shuffle") settings[key] = Boolean(value);
    else if (key === "musicVolume" || key === "sfxVolume") settings[key] = clamp(value, 0, 1, settings[key]);
    else if (key === "tickSeconds") settings.tickSeconds = Math.round(clamp(value, 1, 10, 3));
    else return;
    if (key === "musicVolume") applyVolumes();
    save();
    notify();
  }

  function setTrackVolume(id, vol) {
    if (!settings.tracks[id]) return;
    settings.tracks[id].volume = clamp(vol, 0, 1, 1);
    applyVolumes();
    save();
  }

  function moveTrack(id, dir) {
    const i = settings.order.indexOf(id);
    const j = i + dir;
    if (i < 0 || j < 0 || j >= settings.order.length) return;
    [settings.order[i], settings.order[j]] = [settings.order[j], settings.order[i]];
    save();
    notify();
  }

  function setSfxMap(evId, key) {
    if (!SFX_EVENTS.some((e) => e.id === evId)) return;
    if (key !== "none" && !AUDIO_LIBRARY.sfx[key]) return;
    settings.sfxMap[evId] = key;
    save();
    notify();
  }

  function resetSettings() {
    settings = defaults();
    save();
    applyVolumes();
    notify();
  }

  function replaceSettings(obj) {
    try {
      localStorage.setItem(AUDIO_STORAGE_KEY, JSON.stringify(obj || {}));
    } catch (_) {}
    settings = load();
    applyVolumes();
    notify();
  }

  function getProgress() {
    if (!currentId) return null;
    const el = trackEls[currentId];
    return { id: currentId, t: el.currentTime || 0, d: Number.isFinite(el.duration) ? el.duration : 0 };
  }

  function getDuration(id) {
    const el = trackEls[id];
    return el && Number.isFinite(el.duration) ? el.duration : 0;
  }

  function isTrackAvailable(id) {
    return trackOK[id] !== false;
  }

  function gestureUnlock() {
    unlocked = true;
    if (blocked || (currentId && trackEls[currentId] && trackEls[currentId].paused && masterOn)) {
      blocked = false;
      if (currentId && masterOn) attemptPlay(trackEls[currentId], currentId);
      else if (masterOn && settings.autoplay) startPlaylist();
      notify();
    } else if (!currentId && masterOn && settings.autoplay) {
      startPlaylist();
    }
  }

  function showToast(text) {
    let t = document.getElementById("qcToast");
    if (!t) {
      t = document.createElement("div");
      t.id = "qcToast";
      t.className = "qc-toast";
      t.setAttribute("role", "status");
      document.body.appendChild(t);
    }
    t.textContent = text;
    t.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => t.classList.remove("show"), 3200);
  }

  function init() {
    AUDIO_LIBRARY.music.forEach((t) => {
      const el = new Audio(AUDIO_BASE + t.src);
      el.preload = "auto";
      el.addEventListener("ended", () => onEnded(t.id));
      el.addEventListener("loadedmetadata", notify);
      el.addEventListener("error", () => {
        trackOK[t.id] = false;
        log("error", `Missing song file: ${t.src}`);
        if (currentId === t.id) {
          const nxt = pickNext(t.id);
          if (nxt && nxt !== t.id) playId(nxt);
          else currentId = null;
        }
        notify();
      });
      trackEls[t.id] = el;
    });

    Object.entries(AUDIO_LIBRARY.sfx).forEach(([key, s]) => {
      const el = new Audio(AUDIO_BASE + s.src);
      el.preload = "auto";
      el.addEventListener("error", () => {
        el._failed = true;
        log("error", `Missing sound file: ${s.src}`);
      });
      sfxEls[key] = el;
    });

    applyVolumes();
    buildDeck();

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        wasPlayingBeforeHide = Boolean(currentId && trackEls[currentId] && !trackEls[currentId].paused);
        if (wasPlayingBeforeHide) trackEls[currentId].pause();
        stopTick();
      } else if (wasPlayingBeforeHide && masterOn && currentId) {
        attemptPlay(trackEls[currentId], currentId);
      }
    });

    const firstGesture = () => {
      ["pointerdown", "keydown", "touchstart"].forEach((ev) => window.removeEventListener(ev, firstGesture, true));
      unlocked = true;
      if (!masterOn) return;
      if (currentId && trackEls[currentId] && trackEls[currentId].paused) {
        blocked = false;
        attemptPlay(trackEls[currentId], currentId);
        notify();
      } else if (!currentId && settings.autoplay) {
        startPlaylist();
      }
    };
    ["pointerdown", "keydown", "touchstart"].forEach((ev) => window.addEventListener(ev, firstGesture, true));

    if (settings.autoplay) startPlaylist();
    notify();
  }

  function buildDeck() {
    const deck = document.getElementById("musicDeck");
    if (!deck) return;
    deck.innerHTML = "";
    AUDIO_LIBRARY.music.forEach((t) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "deck-btn";
      b.dataset.track = t.id;
      b.innerHTML = `<span class="deck-ico" aria-hidden="true">${t.icon}</span><span class="deck-state" aria-hidden="true">🔊</span>`;
      b.addEventListener("click", () => toggleMute(t.id));
      deck.appendChild(b);
    });
    const nx = document.createElement("button");
    nx.type = "button";
    nx.className = "deck-btn deck-next";
    nx.title = "Next song";
    nx.setAttribute("aria-label", "Next song");
    nx.innerHTML = `<span class="deck-ico" aria-hidden="true">⏭️</span>`;
    nx.addEventListener("click", next);
    deck.appendChild(nx);

    subscribe(syncDeck);
    syncDeck(getState());
  }

  function syncDeck(state) {
    const deck = document.getElementById("musicDeck");
    if (!deck) return;
    deck.classList.toggle("is-master-off", !state.masterOn);
    deck.querySelectorAll(".deck-btn[data-track]").forEach((b) => {
      const id = b.dataset.track;
      const meta = trackMeta(id);
      const muted = state.muted[id];
      const missing = trackOK[id] === false;
      b.classList.toggle("is-muted", muted);
      b.classList.toggle("is-playing", state.currentId === id && state.masterOn && !muted);
      b.classList.toggle("is-missing", missing);
      b.setAttribute("aria-pressed", muted ? "true" : "false");
      b.title = missing
        ? `${meta.label} — file not found`
        : `${meta.label} — click to ${muted ? "unmute" : "mute"}`;
      b.setAttribute("aria-label", b.title);
      const st = b.querySelector(".deck-state");
      if (st) st.textContent = muted ? "🔇" : "🔊";
    });
  }

  function subscribe(fn) {
    listeners.push(fn);
  }

  document.addEventListener("DOMContentLoaded", init);

  return {
    toggleMute,
    next,
    playTrackNow,
    setMaster,
    playEvent,
    testSfx,
    tickForTime,
    stopTick,
    getSettings,
    setSetting,
    setTrackVolume,
    moveTrack,
    setSfxMap,
    resetSettings,
    replaceSettings,
    getProgress,
    getDuration,
    getState,
    isTrackAvailable,
    subscribe
  };
})();