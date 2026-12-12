/* =========================================================
   Works 목록 / 작품 상세 공통 스크립트
   ========================================================= */
(() => {
  "use strict";
  const root = document.documentElement;
  const header = document.getElementById("siteHeader");
  let U = 1;

  /* 1920 기준 단위 */
  function setUnit() {
    U = (root.clientWidth || window.innerWidth) / 1920;
    root.style.setProperty("--u", U + "px");
  }
  setUnit();
  window.addEventListener("resize", setUnit);

  /* Apple Chancery 설치 여부 → 기울임 해제 */
  (function detectFont() {
    const c = document.createElement("canvas").getContext("2d");
    const t = "DISCOVER THE LIGHT Observation";
    c.font = "40px monospace"; const a = c.measureText(t).width;
    c.font = '40px "Apple Chancery", monospace'; const b = c.measureText(t).width;
    if (Math.abs(a - b) > 1) root.classList.add("has-chancery");
  })();

  /* 헤더 : 스크롤하면 반투명 배경 */
  const lightPage = document.querySelector(".molle, .memora");   // 히어로 아래가 흰 배경인 상세페이지
  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 60 * U);
    if (lightPage) {
      const hero = lightPage.querySelector(".d-hero");
      header.classList.toggle("on-light", window.scrollY > hero.offsetHeight - 90 * U);
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Contact → 페이지 맨 아래 푸터 */
  document.querySelectorAll('[data-to="contact"]').forEach((a) =>
    a.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" });
    })
  );

  /* 아직 상세페이지가 없는 작품 */
  const toast = document.createElement("div");
  toast.className = "toast"; toast.textContent = "상세 페이지 준비 중입니다";
  document.body.appendChild(toast);
  let tt;
  document.querySelectorAll(".project.is-soon").forEach((p) =>
    p.addEventListener("click", (e) => {
      e.preventDefault();
      toast.classList.add("is-show"); clearTimeout(tt);
      tt = setTimeout(() => toast.classList.remove("is-show"), 1800);
    })
  );

  /* 터치 기기 : 첫 탭에 조개가 열리고, 두 번째 탭에 이동 */
  if (window.matchMedia("(hover: none)").matches) {
    document.querySelectorAll(".project").forEach((p) =>
      p.addEventListener("click", (e) => {
        if (!p.classList.contains("is-open")) {
          e.preventDefault(); e.stopImmediatePropagation();
          document.querySelectorAll(".project.is-open").forEach((o) => o.classList.remove("is-open"));
          p.classList.add("is-open");
        }
      }, true)
    );
  }

  /* 스크롤 등장 */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
  }, { rootMargin: "0px 0px -10% 0px" });
  document.querySelectorAll(".rv, .rvo").forEach((el) => io.observe(el));

  /* 상세 영상 : 화면에 보이면 자동 재생(무음), 벗어나면 일시정지 (페이지에 여러 개 있어도 각각 동작) */
  document.querySelectorAll(".d-film").forEach((film) => {
    const video = film.querySelector("video");
    const sound = film.querySelector(".d-film-sound");
    if (!video) return;
    let userPaused = false;
    video.addEventListener("pause", () => { if (video.dataset.auto !== "1") userPaused = true; video.dataset.auto = ""; });
    video.addEventListener("play", () => { userPaused = false; });
    const vio = new IntersectionObserver(([en]) => {
      if (en.isIntersecting && en.intersectionRatio > 0.45) {
        if (!userPaused && video.paused) { video.preload = "auto"; const p = video.play(); if (p) p.catch(() => {}); }
      } else if (!video.paused) {
        video.dataset.auto = "1"; video.pause();
      }
    }, { threshold: [0, 0.45, 0.8] });
    vio.observe(film);
    if (sound) sound.addEventListener("click", () => {
      video.muted = false; video.volume = 1;
      film.classList.add("is-unmuted");
      const p = video.play(); if (p) p.catch(() => {});
    });
    video.addEventListener("volumechange", () => film.classList.toggle("is-unmuted", !video.muted));
  });
})();

/* MEMORA 워드마크: 시안과 같은 글자 폭이 되도록 자간 자동 맞춤 */
(function fitWords() {
  const els = document.querySelectorAll("[style*='--fw']");
  if (!els.length) return;
  const run = () => {
    const u = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--u")) ||
              document.documentElement.clientWidth / 1920;
    els.forEach((el) => {
      const k = u * 2.700422;
      const target = parseFloat(el.style.getPropertyValue("--fw")) * k;
      el.style.letterSpacing = "0px";
      const span = document.createElement("span"); span.textContent = el.textContent;
      span.style.cssText = "position:absolute;visibility:hidden;white-space:nowrap;letter-spacing:0;font:inherit";
      el.appendChild(span); const w = span.getBoundingClientRect().width; span.remove();
      const n = el.textContent.trim().length;
      el.style.letterSpacing = ((target - w) / (n - 1)) + "px";
      el.style.textIndent = ((target - w) / (n - 1)) + "px";  /* 가운데 정렬 보정 */
    });
  };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(run);
  addEventListener("resize", run);
})();
