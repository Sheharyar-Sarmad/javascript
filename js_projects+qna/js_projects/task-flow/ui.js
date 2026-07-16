const UI = {
  list: document.querySelector("#cryptoList"),
  modal: document.querySelector("#coinModal"),
  modalBody: document.querySelector("#modalBody"),
  closeBtn: document.querySelector(".close"),

  renderCoins(coins) {
    this.list.innerHTML = "";
    coins.forEach((coin, i) => {
      const card = document.createElement("div");
      card.className = "coin";
      card.innerHTML = `
        <img src="${coin.image}" alt="${coin.name}" />
        <h3>${coin.name}</h3>
        <div class="price">$<span class="num">${coin.current_price.toFixed(2)}</span></div>
        <div class="change ${coin.price_change_percentage_24h >= 0 ? "up" : "down"}">
          ${coin.price_change_percentage_24h.toFixed(2)}%
        </div>
      `;
      card.style.fontSize = '2rem';
      card.addEventListener("click", () => App.showCoinDetails(coin.id));
      this.list.appendChild(card);

      // Card appearance
      gsap.from(card, {
        y: 30, opacity: 0, delay: i * 0.01, duration: 0.3, ease: "power2.out"
      });

      // Number count animation when scrolling
      gsap.fromTo(
        card.querySelector(".num"),
        { textContent: 0 },
        {
          textContent: coin.current_price.toFixed(2),
          duration: 0.6,
          snap: { textContent: 0.01 },
          ease: "power1.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            once: true
          }
        }
      );
    });
  },

  showModal(content) {
    this.modalBody.innerHTML = content;
    this.modal.style.display = "block";
    gsap.fromTo(".modal-content", { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, fontSize:24, gap:16, duration: 0.4 });
  },

  hideModal() {
    this.modal.style.display = "none";
  },

  toggleTheme() {
    document.body.classList.toggle("dark");
    localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
    document.querySelector("#themeToggle").textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
  },

  loadSavedTheme() {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      document.body.classList.add("dark");
      document.querySelector("#themeToggle").textContent = "☀️";
    }
  }
};

UI.closeBtn.addEventListener("click", () => UI.hideModal());
window.onclick = e => { if (e.target == UI.modal) UI.hideModal(); };

