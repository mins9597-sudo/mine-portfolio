/* =========================================================
   MINE — 2026 Design Portfolio
   1) 스크롤에 맞춰 인트로 영상 재생 (앞/뒤 모두 부드럽게)
   2) 영상 끝 → 프로필 화면으로 자연스럽게 연결
   3) 고정 헤더 (로고 + 메뉴)
   4) 진주 클릭 → 층이 펼쳐지는 장점 모션
   ========================================================= */
(() => {
  "use strict";

  const root = document.documentElement;
  const header = document.getElementById("siteHeader");
  const intro = document.querySelector(".intro");
  const introVideo = document.getElementById("introVideo");
  const introType = document.getElementById("introType");
  const handoff = document.getElementById("introHandoff");
  const loader = document.getElementById("introLoader");
  const profile = document.getElementById("about");
  const navLinks = [...document.querySelectorAll(".nav-link")];

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const range = (v, a, b) => clamp((v - a) / (b - a));
  const ease = (t) => t * t * (3 - 2 * t);
  let U = 1; // 1 디자인 픽셀 = U 화면 픽셀

  /* ---------- 디자인 단위(--u) : 스크롤바를 뺀 실제 폭 기준 ---------- */
  function setUnit() {
    const w = root.clientWidth || window.innerWidth;
    U = w / 1920;
    root.style.setProperty("--u", U + "px");
  }
  setUnit();

  /* ---------- Apple Chancery가 설치돼 있으면 기울임 없이 그대로 사용 ---------- */
  (function detectFont() {
    const c = document.createElement("canvas").getContext("2d");
    const t = "DISCOVER THE LIGHT Observation";
    c.font = "40px monospace"; const base = c.measureText(t).width;
    c.font = "40px \"Apple Chancery\", monospace"; const test = c.measureText(t).width;
    if (Math.abs(base - test) > 1) root.classList.add("has-chancery");
  })();

  /* ---------- 영상 불러오기 : 전부 받아둔 뒤 재생해야 스크롤이 끊기지 않음 ---------- */
  function loadVideo(video, onProgress) {
    const url = video.dataset.src;
    return new Promise((resolve) => {
      const direct = () => {
        video.src = url;
        video.load();
        video.addEventListener("loadeddata", () => resolve(video), { once: true });
        onProgress && onProgress(1);
      };
      // file:// 로 열면 fetch가 막히므로 바로 연결
      if (location.protocol === "file:" || !window.fetch || !window.ReadableStream) return direct();

      fetch(url).then(async (res) => {
        if (!res.ok || !res.body) throw new Error("fetch failed");
        const total = +res.headers.get("Content-Length") || 0;
        const reader = res.body.getReader();
        const chunks = []; let got = 0;
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          chunks.push(value); got += value.length;
          if (total && onProgress) onProgress(got / total);
        }
        const blob = new Blob(chunks, { type: "video/mp4" });
        video.src = URL.createObjectURL(blob);
        video.load();
        video.addEventListener("loadeddata", () => resolve(video), { once: true });
        onProgress && onProgress(1);
      }).catch(direct);
    });
  }

  /* =========================================================
     1. 인트로
     ========================================================= */
  // 스크롤 구간 배분 (0~1)
  const VIDEO_END = 0.84;      // 이 지점에서 영상 마지막 프레임
  const TYPE_FADE = [0.06, 0.30]; // 하단 타이포가 사라지는 구간
  const HANDOFF = [0.80, 0.93];   // 프로필 화면이 스며드는 구간

  let introReady = false;
  let targetTime = 0, shownTime = 0, lastSeek = -1;
  let introProgress = 0;

  loadVideo(introVideo, (p) => { loader.firstElementChild.style.width = (p * 100).toFixed(1) + "%"; })
    .then(() => {
      introReady = true;
      introVideo.pause();
      introVideo.currentTime = shownTime;
      loader.classList.add("is-done");
    });

  // 프로필 상단(영상 마지막 화면 다음에 보일 부분)을 복제해 인트로 안에 겹쳐둠
  function buildHandoff() {
    const clone = profile.cloneNode(true);
    clone.removeAttribute("id");
    clone.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
    clone.querySelectorAll("video, .strengths, .site-footer, .anchor").forEach((el) => el.remove());
    clone.setAttribute("aria-hidden", "true");
    handoff.innerHTML = "";
    handoff.appendChild(clone);
  }
  buildHandoff();

  function introMetrics() {
    const top = intro.offsetTop;
    const len = intro.offsetHeight - window.innerHeight;
    return { top, len };
  }

  function updateIntro() {
    const { top, len } = introMetrics();
    const y = window.scrollY - top;
    const p = clamp(y / len);
    introProgress = p;

    // 영상 목표 시간
    if (introReady && introVideo.duration) {
      targetTime = range(p, 0, VIDEO_END) * (introVideo.duration - 0.04);
    }
    // 하단 타이포
    const tf = ease(range(p, TYPE_FADE[0], TYPE_FADE[1]));
    introType.style.opacity = (1 - tf).toFixed(3);
    introType.style.transform = `translateY(${(tf * 24 * U).toFixed(2)}px)`;
    // 프로필로 넘어가기
    const h = ease(range(p, HANDOFF[0], HANDOFF[1]));
    handoff.style.opacity = h.toFixed(3);

    // 헤더 상태 (영상 위: 흰 메뉴/로고 숨김, 프로필: 남색 메뉴 + 로고)
    const onIntro = p < 0.86 && window.scrollY < top + len + 1;
    header.classList.toggle("is-intro", onIntro);
    header.classList.toggle("is-scrolled", window.scrollY > top + len + 160 * U);

    // 밑줄은 프로필 화면부터 끝까지 항상 About Me에 고정
    navLinks.forEach((a) => a.classList.toggle("is-active", !onIntro && a.dataset.scroll === "about"));
  }

  // 영상 시간을 부드럽게 따라가게 (스크롤 휠의 계단 느낌 제거)
  function tick() {
    if (introReady) {
      shownTime += (targetTime - shownTime) * 0.18;
      if (Math.abs(targetTime - shownTime) < 0.002) shownTime = targetTime;
      if (Math.abs(shownTime - lastSeek) > 1 / 120 && !introVideo.seeking) {
        introVideo.currentTime = shownTime;
        lastSeek = shownTime;
      }
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  /* =========================================================
     2. 스크롤 등장 애니메이션
     ========================================================= */
  function setupReveal() {
    const visibleRows = window.innerHeight / U + 40; // 복제 레이어가 보여주는 영역은 제외
    const targets = profile.querySelectorAll(
      ".slogan, .rule, .profile-photo, .info, .hello, .mine-title, .body-copy, .motif-title, .dots"
    );
    targets.forEach((el) => {
      const topDesign = el.offsetTop / U;
      if (topDesign + el.offsetHeight / U > visibleRows) el.classList.add("reveal");
      else el.classList.remove("reveal");
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -12% 0px" });
    profile.querySelectorAll(".reveal").forEach((el, i) => {
      el.style.transitionDelay = (el.classList.contains("rule") ? 0.15 : 0) + "s";
      io.observe(el);
    });
  }

  /* =========================================================
     3. 메뉴 이동
     ========================================================= */
  document.querySelectorAll("[data-scroll]").forEach((a) => {
    a.addEventListener("click", (e) => {
      const key = a.dataset.scroll;
      const { top, len } = introMetrics();
      let y = null;
      if (key === "top") y = 0;
      if (key === "about") y = top + len;                       // 프로필 첫 화면
      if (key === "contact") y = document.documentElement.scrollHeight;
      if (y !== null) { e.preventDefault(); window.scrollTo({ top: y, behavior: "smooth" }); }
    });
  });

  /* =========================================================
     4. 진주 클릭 → 펼쳐지는 장점
     ========================================================= */
  const box = document.getElementById("strengths");
  const pv = document.getElementById("pearlVideo");
  const btnOpen = document.getElementById("pearlOpen");
  const btnClose = document.getElementById("pearlClose");
  const LABEL_AT = 2.3;   // 층이 거의 펼쳐진 순간 라벨 등장
  let pearlReady = false, rafId = 0, wantOpen = false;

  const setState = (s) => { box.dataset.state = s; };

  // 화면 가까이 오면 미리 불러오기
  const pio = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      pio.disconnect();
      loadVideo(pv).then(() => {
        pearlReady = true; pv.pause(); pv.currentTime = 0;
        if (wantOpen) open();
      });
    }
  }, { rootMargin: "150% 0px" });
  pio.observe(box);

  function stopLoop() { cancelAnimationFrame(rafId); rafId = 0; }

  function open() {
    wantOpen = true;
    if (!pearlReady) return;               // 다 불러오면 자동으로 열림
    if (box.dataset.state !== "idle") return;
    stopLoop();
    setState("opening");
    pv.playbackRate = 1;
    const p = pv.play();
    if (p && p.catch) p.catch(() => {});
    const watch = () => {
      if (pv.currentTime >= LABEL_AT) box.classList.add("show-labels");
      if (pv.ended || pv.currentTime >= pv.duration - 0.05) {
        pv.pause(); setState("open"); box.classList.add("show-labels"); rafId = 0; return;
      }
      rafId = requestAnimationFrame(watch);
    };
    rafId = requestAnimationFrame(watch);
  }

  function close() {
    wantOpen = false;
    if (box.dataset.state !== "open") return;
    stopLoop();
    setState("closing");
    box.classList.remove("show-labels");
    pv.pause();
    // 라벨이 먼저 사라진 뒤 영상을 거꾸로 되감음
    setTimeout(() => {
      let t = pv.currentTime, last = performance.now();
      const back = (now) => {
        const dt = Math.min(0.05, (now - last) / 1000); last = now;
        t = Math.max(0, t - dt * 1.35);
        if (!pv.seeking) pv.currentTime = t;
        if (t <= 0) { pv.currentTime = 0; setState("idle"); rafId = 0; return; }
        rafId = requestAnimationFrame(back);
      };
      rafId = requestAnimationFrame(back);
    }, 320);
  }

  btnOpen.addEventListener("click", open);
  btnClose.addEventListener("click", close);

  /* =========================================================
     공통 : 스크롤 / 리사이즈
     ========================================================= */
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; updateIntro(); });
  }, { passive: true });

  let rt;
  window.addEventListener("resize", () => {
    setUnit(); updateIntro();
    clearTimeout(rt); rt = setTimeout(() => { setUnit(); updateIntro(); }, 120);
  });

  setUnit();
  updateIntro();
  // 다른 페이지에서 About Me 로 들어온 경우 : 화면을 그리기 전에 프로필 위치로 바로 이동
  function jumpToAbout() {
    setUnit();
    const { top, len } = introMetrics();
    window.scrollTo(0, top + len);
    updateIntro();
  }
  if (location.hash === "#about-me") {
    jumpToAbout();
    requestAnimationFrame(() => {
      jumpToAbout();
      root.classList.add("jump-ready");
      root.classList.remove("jump-about");
      history.replaceState(null, "", location.pathname + location.search);
    });
  }

  window.addEventListener("load", () => {
    const m = introMetrics();
    const stillThere = root.classList.contains("jump-ready") && Math.abs(window.scrollY - (m.top + m.len)) < 4;
    setUnit(); setupReveal(); updateIntro();
    if (stillThere) jumpToAbout();
  });
})();
