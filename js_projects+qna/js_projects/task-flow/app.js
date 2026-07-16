const App = {
  data: [],

  async init() {
    UI.loadSavedTheme();
    this.bindEvents();
    await this.loadData();
  },

  bindEvents() {
    document.querySelector("#themeToggle").addEventListener("click", () => UI.toggleTheme());
    document.querySelector("#searchInput").addEventListener("input", e => this.search(e.target.value));
  },

  async loadData() {
    try {
      this.data = await API.getTopCoins(100);
      UI.renderCoins(this.data);
    } catch (e) {
      UI.list.innerHTML = `<p style="text-align:center;">⚠️ Failed to load data.</p>`;
    }
  },

  async showCoinDetails(id) {
    const coin = await API.getCoinDetails(id);
    const desc = coin.description.en ? coin.description.en.split(". ")[0] + "." : "No description available.";
    UI.showModal(`
      <h2>${coin.name} (${coin.symbol.toUpperCase()})</h2>
      <img src="${coin.image.large}" style="width:80px;height:80px;">
      <p><strong>Current Price:</strong> $${coin.market_data.current_price.usd.toLocaleString()}</p>
      <p><strong>Market Cap:</strong> $${coin.market_data.market_cap.usd.toLocaleString()}</p>
      <p><strong>Description:</strong> ${desc}</p>
    `);
  },

  search(query) {
    query = query.toLowerCase();
    const filtered = this.data.filter(c =>
      c.name.toLowerCase().includes(query) || c.symbol.toLowerCase().includes(query)
    );
    UI.renderCoins(filtered);
  }
};

document.addEventListener("DOMContentLoaded", () => App.init());
