(function () {
  const PHONE = "5516997169413";

  function buildWaUrl(areaNome) {
    const msg = areaNome
      ? `Olá Dra. Dayane, tudo bem? Gostaria de uma orientação jurídica sobre ${areaNome}.`
      : "Olá Dra. Dayane, tudo bem? Vim pelo seu site e gostaria de agendar um atendimento.";
    return `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;
  }

  // 1. Mobile Navigation Drawer
  const hamb = document.querySelector(".hamb");
  const menuMovel = document.querySelector(".menu-movel");
  if (hamb && menuMovel) {
    hamb.addEventListener("click", () => {
      const open = menuMovel.classList.toggle("aberto");
      hamb.setAttribute("aria-expanded", String(open));
    });
    menuMovel.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuMovel.classList.remove("aberto");
        hamb.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Desktop Dropdown Toggle for touch/click accessibility
  const dropBtn = document.querySelector(".nav-drop-btn");
  const dropWrap = document.querySelector(".nav-drop");
  if (dropBtn && dropWrap) {
    dropBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = dropWrap.classList.toggle("aberto");
      dropBtn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", (e) => {
      if (!dropWrap.contains(e.target)) {
        dropWrap.classList.remove("aberto");
        dropBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  // 3. Accordion das 7 Áreas de Atuação (.slats)
  const slats = Array.from(document.querySelectorAll(".slat"));
  function setSlat(target, shouldOpen) {
    slats.forEach((s) => {
      const isTarget = s === target && shouldOpen;
      s.classList.toggle("aberto", isTarget);
      const btn = s.querySelector(".slat-btn");
      if (btn) btn.setAttribute("aria-expanded", String(isTarget));
    });
  }

  slats.forEach((slat) => {
    const btn = slat.querySelector(".slat-btn");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const willOpen = !slat.classList.contains("aberto");
      setSlat(slat, willOpen);
    });
  });

  // Conecta links do menu dropdown diretamente à abertura da respectiva área
  document.querySelectorAll("[data-open-area]").forEach((anchor) => {
    anchor.addEventListener("click", () => {
      const key = anchor.getAttribute("data-open-area");
      const target = document.getElementById(`area-${key}`);
      if (target) setSlat(target, true);
      if (dropWrap) dropWrap.classList.remove("aberto");
    });
  });

  // 4. Accordion FAQ (.faq-item)
  const faqs = Array.from(document.querySelectorAll(".faq-item"));
  faqs.forEach((item) => {
    const btn = item.querySelector(".faq-q");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const willOpen = !item.classList.contains("aberto");
      faqs.forEach((f) => {
        const active = f === item && willOpen;
        f.classList.toggle("aberto", active);
        const q = f.querySelector(".faq-q");
        if (q) q.setAttribute("aria-expanded", String(active));
      });
    });
  });

  // 5. Frase Manifesto com Iluminação Palavra-a-Palavra ao Scroll (.frase-luz)
  const luz = document.querySelector(".frase-luz");
  if (luz) {
    const text = luz.textContent.trim();
    const words = text.split(/\s+/);
    luz.innerHTML = words.map((w) => `<span class="w">${w}</span>`).join(" ");
    const wordSpans = Array.from(luz.querySelectorAll(".w"));

    function updateLuz() {
      const rect = luz.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.88;
      const end = vh * 0.25;
      const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
      const litCount = Math.round(progress * wordSpans.length);
      wordSpans.forEach((span, idx) => {
        span.classList.toggle("on", idx < litCount);
      });
    }

    window.addEventListener("scroll", updateLuz, { passive: true });
    updateLuz();
  }

  // 6. Revelação Suave ao Entrar na Tela (.rv)
  const reveals = Array.from(document.querySelectorAll(".rv"));
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }

  // 7. Seletor Interativo de Assunto na Chamada Final
  const pills = Array.from(document.querySelectorAll(".assunto-pill"));
  const finalCta = document.getElementById("cta-final-wa");
  const finalHint = document.getElementById("cta-final-hint");
  if (pills.length && finalCta) {
    pills.forEach((pill) => {
      pill.addEventListener("click", () => {
        pills.forEach((p) => p.classList.remove("ativo"));
        pill.classList.add("ativo");
        const assunto = pill.getAttribute("data-assunto") || "";
        finalCta.href = buildWaUrl(assunto);
        if (finalHint) {
          finalHint.textContent = assunto
            ? `Mensagem pré-preenchida com o assunto: ${assunto}.`
            : "Mensagem direta pronta para abrir no seu WhatsApp.";
        }
      });
    });
  }
})();

