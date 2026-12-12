/* =========================================================
   Contact 페이지
   1) 배너 영상 1회 재생 → 끝나면 SHINE MY WAY 화면으로 전환
   2) MY Next Step : 화면에 들어오면 빛의 선 → 진주 3개 순서대로 등장
   ========================================================= */
(() => {
  "use strict";
  const header = document.getElementById("siteHeader");

  /* ---------- 1. 배너 ---------- */
  const banner = document.getElementById("banner");
  const video = document.getElementById("bannerVideo");
  let done = false;
  const finish = () => {
    if (done) return; done = true;
    banner.classList.add("is-done");
    header.classList.remove("on-dark");
  };
  video.addEventListener("ended", finish);
  // 영상이 끝나기 조금 전부터 밝은 배경으로 겹치며 넘어가게
  video.addEventListener("timeupdate", () => {
    if (video.duration && video.currentTime > video.duration - 0.35) finish();
  });
  // 영상 중반(밝아지는 순간)부터 헤더 글씨를 남색으로
  video.addEventListener("timeupdate", () => {
    if (video.currentTime > 1.05) header.classList.remove("on-dark");
  });
  const tryPlay = () => { const p = video.play(); if (p && p.catch) p.catch(finish); };
  if (video.readyState >= 2) tryPlay(); else video.addEventListener("canplay", tryPlay, { once: true });
  video.addEventListener("error", finish);
  setTimeout(() => { if (video.paused && !done) finish(); }, 6000);   // 자동재생이 막힌 경우 대비

  /* ---------- 2. MY Next Step ---------- */
  const next = document.getElementById("nextStep");
  // 빛의 선이 각 진주 위치에 도착하는 시간을 실제 경로 길이로 계산해서 진주 등장 시간을 맞춤
  const LINE_TIME = 3.6;
  (function syncPearls() {
    const path = next.querySelector(".next-path:not(.next-path--glow)");
    if (!path || !path.getTotalLength) return;
    const total = path.getTotalLength();
    const lenAtX = (x) => {
      let lo = 0, hi = total;
      for (let i = 0; i < 30; i++) { const mid = (lo + hi) / 2; (path.getPointAtLength(mid).x < x ? (lo = mid) : (hi = mid)); }
      return lo / total;
    };
    next.querySelectorAll(".pearl-step").forEach((p, i) => {
      const cx = parseFloat(getComputedStyle(p).getPropertyValue("--cx"));
      const t = lenAtX(cx) * LINE_TIME;
      p.style.setProperty("--appear", (t - 0.12).toFixed(2) + "s");
      const step = next.querySelector(".s" + (i + 1));
      if (step) step.style.setProperty("--appear", (t + 0.25).toFixed(2) + "s");
    });
  })();
  const zone = document.querySelector(".p2");     // 섹션 가운데 진주가 보이면 시작
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      io.disconnect();
      next.classList.add("is-play");
      setTimeout(() => next.classList.add("is-idle"), 4600);
    }
  }, { rootMargin: "0px 0px -25% 0px" });
  io.observe(zone);

})();
