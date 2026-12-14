(function initRuxzyIntro() {
  const overlay = document.getElementById("intro-overlay");
  const appShell = document.getElementById("app-shell");
  const ringStage = overlay ? overlay.querySelector(".intro-ring-stage") : null;
  const ringBox = overlay ? overlay.querySelector(".intro-ring-box") : null;
  const ringCopy = overlay ? overlay.querySelector(".intro-ring-copy") : null;
  const ringProgress = document.getElementById("intro-ring-progress");
  const ringPctEl = document.getElementById("intro-ring-pct");
  const skipBtn = document.getElementById("intro-skip-btn");

  if (!overlay || !appShell) return;

  const urlParams = new URLSearchParams(window.location.search);
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (urlParams.has("item") || urlParams.has("drink") || prefersReduced) {
    overlay.remove();
    return;
  }

  const CIRCUMFERENCE = 2 * Math.PI * 50; // 314.16
  let isFinished = false;
  let timers = [];
  let rafId = null;

  appShell.classList.add("intro-waiting");

  // Measure exact transform-invariant offset so Ring starts dead-center, then glides to leave [Ring + Text] dead-center!
  function computeExactRingCenterOffset() {
    if (!ringStage || !ringBox) return;
    const stageCenter = ringStage.offsetWidth / 2;
    const boxCenter = ringBox.offsetLeft + ringBox.offsetWidth / 2;
    const offset = Math.round(stageCenter - boxCenter);
    ringBox.style.setProperty("--ring-center-offset", `${offset}px`);
  }

  // Wait one frame (and fonts ready if supported) so exact text width is measured cleanly
  computeExactRingCenterOffset();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(computeExactRingCenterOffset);
  }
  window.addEventListener("resize", computeExactRingCenterOffset, { passive: true });

  function schedule(fn, delay) {
    const id = setTimeout(fn, delay);
    timers.push(id);
    return id;
  }

  function setRingPercent(pct) {
    const clamped = Math.max(0, Math.min(100, pct));
    if (ringPctEl) ringPctEl.textContent = `${Math.round(clamped)}%`;
    if (ringProgress) {
      ringProgress.style.strokeDashoffset = String(CIRCUMFERENCE * (1 - clamped / 100));
    }
  }

  function animateRingValue(fromPct, toPct, durationMs) {
    const start = performance.now();
    function step(now) {
      if (isFinished) return;
      const t = Math.min(1, (now - start) / durationMs);
      // Smooth ease-out quintic for silky velocity
      const eased = 1 - Math.pow(1 - t, 3.2);
      setRingPercent(fromPct + (toPct - fromPct) * eased);
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      }
    }
    cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(step);
  }

  function finishIntro(instant = false) {
    if (isFinished) return;
    isFinished = true;
    timers.forEach((id) => clearTimeout(id));
    cancelAnimationFrame(rafId);
    window.removeEventListener("resize", computeExactRingCenterOffset);

    appShell.classList.add("intro-entering");
    requestAnimationFrame(() => {
      appShell.classList.remove("intro-waiting");
    });

    if (instant) {
      overlay.remove();
      setTimeout(() => appShell.classList.remove("intro-entering"), 950);
      return;
    }

    overlay.classList.add("is-hidden");
    setTimeout(() => {
      overlay.remove();
      appShell.classList.remove("intro-entering");
    }, 700);
  }

  if (skipBtn) {
    skipBtn.addEventListener("click", () => finishIntro(true));
  }

  // ===== SILKY CONTINUOUS TIMELINE (NO AWKWARD PAUSES) =====
  // 0.08s: Phase 1 — Centered label + progress line smoothly fills
  schedule(() => {
    overlay.classList.add("phase-init");
  }, 80);

  // 0.85s: Phase 2a — GPU scaleY expands line into liquid caramel wave
  schedule(() => {
    overlay.classList.add("phase-expand");
  }, 850);

  // 1.30s: Phase 2b — Diagonal caramel ribbons sweep smoothly across screen
  schedule(() => {
    overlay.classList.add("phase-sweep");
  }, 1300);

  // 1.72s: Phase 2c — Ribbons expand seamlessly to flood full screen
  schedule(() => {
    overlay.classList.add("phase-flood");
  }, 1720);

  // 2.02s: Phase 3a — Ring appears dead-center & smoothly sweeps 0% -> 70%
  schedule(() => {
    computeExactRingCenterOffset();
    overlay.classList.add("phase-ring");
    animateRingValue(0, 70, 780);
  }, 2020);

  // 2.82s: Phase 3b — Ring glides smoothly left while text wipes open -> [Ring + Text] dead-center, 70% -> 100%
  schedule(() => {
    overlay.classList.add("phase-ring-text");
    animateRingValue(70, 100, 820);
  }, 2820);

  // 3.85s: Phase 4 — Single continuous fluid tilted pill wipe (espresso -> crisp white)
  schedule(() => {
    overlay.classList.add("phase-reveal");
  }, 3850);

  // 4.82s: Reveal Ruxzy Cafe stage seamlessly while white pill covers screen
  schedule(() => {
    finishIntro(false);
  }, 4820);
})();
