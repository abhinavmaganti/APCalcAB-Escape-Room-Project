(function () {
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  document.querySelectorAll('a[href$=".html"]').forEach((link) => {
    link.addEventListener("click", () => {
      if (!link.target) {
        document.body.classList.add("is-leaving");
      }
    });
  });

  document.querySelectorAll("[data-text-animate]").forEach((element) => {
    const words = element.textContent.trim().split(/\s+/);
    element.textContent = "";
    words.forEach((word, index) => {
      const span = document.createElement("span");
      span.className = "word";
      span.style.setProperty("--word-index", index);
      span.textContent = word;
      element.appendChild(span);
      if (index < words.length - 1) {
        element.appendChild(document.createTextNode(" "));
      }
    });
  });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove("in-view");
          void entry.target.offsetWidth;
          entry.target.classList.add("in-view");
        } else {
          entry.target.classList.remove("in-view");
        }
      });
    },
    { threshold: 0.42 }
  );

  document.querySelectorAll("[data-text-animate]").forEach((element) => {
    revealObserver.observe(element);
  });

  const swipe = document.querySelector("[data-card-swipe]");
  const prev = document.querySelector("[data-swipe-prev]");
  const next = document.querySelector("[data-swipe-next]");
  const dots = document.querySelector("[data-swipe-dots]");

  if (swipe && dots) {
    const cards = Array.from(swipe.children);
    let activeIndex = 0;

    cards.forEach((_, index) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", `Show card ${index + 1}`);
      dot.addEventListener("click", () => setActiveCard(index));
      dots.appendChild(dot);
    });

    const dotButtons = Array.from(dots.children);

    function setActiveCard(index) {
      activeIndex = clamp(index, 0, cards.length - 1);
      cards.forEach((card, cardIndex) => {
        const active = cardIndex === activeIndex;
        card.classList.toggle("is-active", active);
        card.hidden = !active;
        card.setAttribute("aria-hidden", String(!active));
      });
      dotButtons.forEach((dot, dotIndex) => {
        const active = dotIndex === activeIndex;
        dot.classList.toggle("active", active);
        dot.setAttribute("aria-current", active ? "true" : "false");
      });
      if (prev) prev.disabled = activeIndex === 0;
      if (next) next.disabled = activeIndex === cards.length - 1;
    }

    prev?.addEventListener("click", () => setActiveCard(activeIndex - 1));
    next?.addEventListener("click", () => setActiveCard(activeIndex + 1));
    setActiveCard(0);
  }

  const codeForm = document.querySelector("[data-code-form]");
  const codeStatus = document.querySelector("[data-code-status]");
  const successPanel = document.querySelector("[data-success-panel]");
  const correctCode = "202667";

  function launchConfetti() {
    const colors = ["#00b7ff", "#65e7ff", "#ff4cc8", "#ffc76a", "#8affd2"];
    for (let i = 0; i < 42; i += 1) {
      const piece = document.createElement("span");
      piece.className = "confetti";
      piece.style.left = `${Math.random() * 100}vw`;
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = `${Math.random() * 280}ms`;
      piece.style.transform = `rotate(${Math.random() * 180}deg)`;
      document.body.appendChild(piece);
      window.setTimeout(() => piece.remove(), 1600);
    }
  }

  if (codeForm && codeStatus && successPanel) {
    codeForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const input = codeForm.querySelector("input");
      const attempt = input.value.trim();
      if (attempt === correctCode) {
        codeStatus.textContent = "Correct code. The escape boat is unlocked.";
        codeStatus.classList.add("success");
        successPanel.hidden = false;
        launchConfetti();
      } else {
        codeStatus.textContent = "Incorrect code. Check the six sector numbers and try again.";
        codeStatus.classList.remove("success");
        successPanel.hidden = true;
      }
    });
  }
})();
