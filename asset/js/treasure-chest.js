/* ========================================
   THE ABYSS - TREASURE CHEST SYSTEM
   Split Project Detail / Reversible Parchment
======================================== */

(() => {
  "use strict";

  let activeCleanup = null;

  const PROJECTS = () => window.THE_ABYSS_PROJECTS || [];
  const RENDER_CARD = () => window.THE_ABYSS_RENDER_CARD;
  const RENDER_RESULTS = () => window.THE_ABYSS_RENDER_DETAIL;
  const RENDER_SIDE_INFO = () => window.THE_ABYSS_RENDER_SIDE_INFO;
  const SETUP_DESKTOP_FRAMES = () => window.THE_ABYSS_SETUP_DESKTOP_FRAMES;

  window.destroyTreasureChest = function () {
    if (!activeCleanup) return;
    activeCleanup();
    activeCleanup = null;
  };

  window.initTreasureChest = function (container) {
    if (!container) return;

    window.destroyTreasureChest();

    const projects = PROJECTS();
    const renderCard = RENDER_CARD();
    const renderResults = RENDER_RESULTS();
    const renderSideInfo = RENDER_SIDE_INFO();

    if (!projects.length || typeof renderCard !== "function") {
      console.error("[Treasure Chest] Project connection failed.");
      return;
    }

    if (typeof renderResults !== "function" || typeof renderSideInfo !== "function") {
      console.error("[Treasure Chest] Split detail renderer connection failed.");
      return;
    }

    const existingWorkList = container.querySelector(".work-list-single");
    if (!existingWorkList) {
      console.error("[Treasure Chest] Work list not found.");
      return;
    }

    const chestMarkup = `
      <section class="treasure-exploration">
        <div class="treasure-intro">
          <span>DEEP SEA ARCHIVE</span>
          <h2>DISCOVER THE HIDDEN TREASURES</h2>
          <p>심해에 잠들어 있는 여덟 개의 프로젝트를 발견하세요.</p>
        </div>

        <div class="treasure-grid">
          ${projects.map((project, index) => `
            <button class="treasure-chest" type="button"
              data-chest-index="${index}"
              aria-label="${index + 1}번 보물상자: ${project.title}">
              <span class="chest-number">${String(index + 1).padStart(2, "0")}</span>
              <span class="chest-visual">
                <span class="chest-lid"></span>
                <span class="chest-body"><span class="chest-lock"></span></span>
                <span class="chest-project-name">${project.chestLabel || "PROJECT"}</span>
              </span>
            </button>
          `).join("")}
        </div>

        <div class="treasure-reveal" hidden></div>
      </section>`;

    existingWorkList.insertAdjacentHTML("beforebegin", chestMarkup);
    existingWorkList.hidden = true;

    const exploration = container.querySelector(".treasure-exploration");
    const reveal = exploration.querySelector(".treasure-reveal");
    const chests = [...exploration.querySelectorAll(".treasure-chest")];

    let timers = [];
    let isTransitioning = false;
    let activeProjectIndex = -1;
    let closing = false;

    function addTimer(callback, delay) {
      const timer = window.setTimeout(() => {
        timers = timers.filter((entry) => entry !== timer);
        callback();
      }, delay);
      timers.push(timer);
      return timer;
    }

    function clearTimers() {
      timers.forEach((timer) => window.clearTimeout(timer));
      timers = [];
    }

    function createWaterParticles(chest) {
      if (chest.querySelector(".chest-water-particles")) return;

      const layer = document.createElement("span");
      layer.className = "chest-water-particles";
      layer.setAttribute("aria-hidden", "true");

      for (let i = 0; i < 26; i += 1) {
        const particle = document.createElement("span");
        particle.className = "chest-water-particle";
        const angle = Math.random() * Math.PI * 2;
        const distance = 28 + Math.random() * 76;
        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance - (10 + Math.random() * 32);
        const size = 3 + Math.random() * 7;

        particle.style.setProperty("--water-x", `${x}px`);
        particle.style.setProperty("--water-y", `${y}px`);
        particle.style.setProperty("--water-gather-x", `${x * 0.45}px`);
        particle.style.setProperty("--water-gather-y", `${y * 0.45}px`);
        particle.style.setProperty("--water-size", `${size}px`);
        particle.style.setProperty("--water-delay", `${Math.random() * 180}ms`);
        layer.appendChild(particle);
      }

      chest.appendChild(layer);
    }

    function resetChests() {
      chests.forEach((chest) => {
        chest.classList.remove("is-open", "is-illusion", "is-restoring");
        delete chest.dataset.waterDispersed;
      });
    }

    function renderActiveProject(index) {
      const project = projects[index];
      if (!project) return;

      activeProjectIndex = index;
      const thumbnail = reveal.querySelector(".relic-thumbnail");
      const sideInfo = reveal.querySelector(".relic-side-info");
      const resultContainer = reveal.querySelector(".relic-project-detail");

      if (thumbnail) {
        thumbnail.innerHTML = renderCard(project, index);
        // The thumbnail is a preview, not a route link while the archive is open.
        thumbnail.querySelectorAll("a.work-card").forEach((link) => {
          const preview = document.createElement("div");
          preview.className = link.className;
          preview.innerHTML = link.innerHTML;
          preview.setAttribute("aria-label", "프로젝트 미리보기");
          link.replaceWith(preview);
        });
      }

      if (sideInfo) sideInfo.innerHTML = renderSideInfo(project);
      if (resultContainer) {
        const cleanupFrames = window.THE_ABYSS_CLEANUP_DESKTOP_FRAMES;
        if (typeof cleanupFrames === "function") cleanupFrames(resultContainer);
        resultContainer.innerHTML = renderResults(project);
      }

      const scroll = reveal.querySelector(".relic-scroll-paper");
      if (scroll) scroll.scrollTop = 0;

      // The first render occurs while the reveal is hidden; size frames only
      // after it becomes visible. Project-to-project navigation is already visible.
      if (!reveal.hidden) {
        const setupFrames = SETUP_DESKTOP_FRAMES();
        if (typeof setupFrames === "function" && resultContainer) setupFrames(resultContainer);
      }
    }

    function openChest(index) {
      if (isTransitioning || !reveal.hidden) return;

      const project = projects[index];
      const selectedChest = chests[index];
      if (!project || !selectedChest) return;

      isTransitioning = true;
      closing = false;
      clearTimers();
      resetChests();
      activeProjectIndex = index;

      reveal.classList.remove(
        "is-awakening", "is-closing", "is-rolling-up", "has-scroll-open"
      );

      const chestRect = selectedChest.getBoundingClientRect();
      selectedChest.classList.add("is-open");

      reveal.innerHTML = `
        <div class="relic-stage">
          <div class="relic-left-column">
            <div class="relic-thumbnail"></div>
            <div class="relic-side-info"></div>
          </div>

          <section class="relic-scroll" aria-label="프로젝트 결과물">
            <div class="relic-scroll-top"></div>
            <div class="relic-scroll-paper">
              <button class="treasure-back" type="button" aria-label="Back to Work">
                BACK TO WORK <span aria-hidden="true">←</span>
              </button>
              <div class="relic-scroll-content">
                <div class="relic-project-detail" data-project-index="${index}"></div>
              </div>
            </div>
            <div class="relic-scroll-bottom"></div>
          </section>
        </div>`;

      reveal.style.setProperty(
        "--relic-origin-x",
        `${chestRect.left + chestRect.width / 2 - window.innerWidth / 2}px`
      );
      reveal.style.setProperty(
        "--relic-origin-y",
        `${chestRect.top + chestRect.height / 2 - window.innerHeight / 2}px`
      );

      renderActiveProject(index);
      reveal.hidden = false;
      void reveal.offsetWidth;

      window.requestAnimationFrame(() => {
        reveal.classList.add("is-awakening");
        const resultContainer = reveal.querySelector(".relic-project-detail");
        const setupFrames = SETUP_DESKTOP_FRAMES();
        if (typeof setupFrames === "function" && resultContainer) setupFrames(resultContainer);
      });

      addTimer(() => reveal.classList.add("has-scroll-open"), 1600);
      addTimer(() => {
        chests.forEach((chest, chestIndex) => {
          if (chestIndex === index) return;
          createWaterParticles(chest);
          chest.dataset.waterDispersed = "true";
          chest.classList.add("is-illusion");
        });
      }, 2700);
      addTimer(() => { isTransitioning = false; }, 3600);
    }

    function closeChest() {
      if (isTransitioning || reveal.hidden || closing) return;

      isTransitioning = true;
      closing = true;
      clearTimers();

      // Keep the parchment visible while it reverses the original unroll motion.
      reveal.classList.add("is-rolling-up");

      // Wait for the paper to roll completely into its rods before restoring chests.
      addTimer(() => {
        reveal.hidden = true;
        reveal.classList.remove(
          "is-awakening", "is-closing", "is-rolling-up", "has-scroll-open"
        );
        reveal.innerHTML = "";

        chests.forEach((chest) => {
          chest.classList.remove("is-open", "is-illusion");
          chest.classList.add("is-restoring");
        });
      }, 760);

      addTimer(() => {
        chests.forEach((chest) => {
          chest.classList.remove("is-restoring");
          delete chest.dataset.waterDispersed;
        });
        isTransitioning = false;
        closing = false;
      }, 1710);
    }

    function handleExplorationClick(event) {
      const backButton = event.target.closest(".treasure-back");
      if (backButton && reveal.contains(backButton)) {
        closeChest();
        return;
      }

      const navigationButton = event.target.closest("[data-treasure-project-index]");
      if (navigationButton && reveal.contains(navigationButton)) {
        if (isTransitioning || closing) return;
        const nextIndex = Number(navigationButton.dataset.treasureProjectIndex);
        if (Number.isInteger(nextIndex) && projects[nextIndex]) {
          renderActiveProject(nextIndex);
        }
        return;
      }

      const chest = event.target.closest("[data-chest-index]");
      if (!chest || !exploration.contains(chest)) return;
      openChest(Number(chest.dataset.chestIndex));
    }

    exploration.addEventListener("click", handleExplorationClick);

    activeCleanup = () => {
      clearTimers();
      exploration.removeEventListener("click", handleExplorationClick);
      const cleanupFrames = window.THE_ABYSS_CLEANUP_DESKTOP_FRAMES;
      if (typeof cleanupFrames === "function") cleanupFrames(reveal);
      existingWorkList.hidden = false;
      exploration.remove();
    };
  };
})();
