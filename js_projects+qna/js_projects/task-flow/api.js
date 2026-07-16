const API = {
  async getTopCoins(limit = 100) {
    const url = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${limit}&page=1&sparkline=false`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Network error");
    return res.json();
  },

  async getCoinDetails(id) {
    const url = `https://api.coingecko.com/api/v3/coins/${id}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed to load coin details");
    return res.json();
  }
};
