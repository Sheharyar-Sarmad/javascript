const songs = [
  { title: "Things we can't ignore", singer: "John Worthy", url: "john.mp3", img: "https://usercontent.jamendo.com/?type=album&id=616419&width=50&trackid=2281909" },
  { title: "Roses", singer: "JekK", url: "roses.mp3", img: "https://usercontent.jamendo.com/?type=album&id=159568&width=300&trackid=1353512" },
  { title: "Walk Tonight", singer: "Charlie Mosbrook", url: "walk.mp3", img: "https://usercontent.jamendo.com/?type=album&id=468522&width=300&trackid=1914107" },
  { title: "WALK THRU MY DOOR", singer: "GK Menage", url: "gk.mp3", img: "https://usercontent.jamendo.com/?type=album&id=581848&width=300&trackid=2206420" },
  { title: "In Your Arms", singer: "Bessonn&sa", url: "besson.mp3", img: "https://usercontent.jamendo.com/?type=album&id=494555&width=300&trackid=1970788" }
];

let current = 0;
const audio = new Audio();
const cover = document.getElementById("cover");
const titleEl = document.getElementById("title");
const singerEl = document.getElementById("singer");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progress = document.getElementById("progress");
const heart = document.getElementById("heart");
const addPlaylistBtn = document.getElementById("addPlaylist");
const wishlistPanel = document.getElementById("wishlistPanel");
const playlistPanel = document.getElementById("playlistPanel");
const wishlistDiv = document.getElementById("wishlist");
const playlistDiv = document.getElementById("playlist");
const search = document.getElementById("search");
const wishlistBtn = document.getElementById("wishlistBtn");
const playlistBtn = document.getElementById("playlistBtn");

let wishlist = [];
let playlist = [];

function loadSong(index) {
  current = index;
  const song = songs[index];
  audio.src = song.url;
  cover.src = song.img;
  titleEl.textContent = song.title;
  singerEl.textContent = song.singer;
  heart.classList.toggle("active", wishlist.some(s => s.title === song.title));
  audio.load();
}

function playSong() { audio.play(); playBtn.textContent = "⏸️"; }
function pauseSong() { audio.pause(); playBtn.textContent = "▶️"; }

playBtn.addEventListener("click", () => { audio.paused ? playSong() : pauseSong(); });
prevBtn.addEventListener("click", () => { loadSong((current - 1 + songs.length) % songs.length); playSong(); });
nextBtn.addEventListener("click", () => { loadSong((current + 1) % songs.length); playSong(); });

audio.addEventListener("timeupdate", () => {
  if (audio.duration) progress.value = (audio.currentTime / audio.duration) * 100;
});
progress.addEventListener("input", () => {
  if (audio.duration) audio.currentTime = (progress.value / 100) * audio.duration;
});

heart.addEventListener("click", () => {
  const song = songs[current];
  const exists = wishlist.find(s => s.title === song.title);
  if (exists) {
    wishlist = wishlist.filter(s => s.title !== song.title);
    heart.classList.remove("active");
    alert(`Removed from wishlist: ${song.title}`);
  } else {
    wishlist.push(song);
    heart.classList.add("active");
    alert(`Added to wishlist: ${song.title}`);
  }
  renderList(wishlistDiv, wishlist);
});

addPlaylistBtn.addEventListener("click", () => {
  const song = songs[current];
  if (!playlist.find(s => s.title === song.title)) {
    playlist.push(song);
    alert(`Added to playlist: ${song.title}`);
  } else {
    alert("Already in playlist!");
  }
  renderList(playlistDiv, playlist);
});

function renderList(container, list) {
  container.innerHTML = "";
  list.forEach((song, idx) => {
    const div = document.createElement("div");
    div.className = "song-item";
    div.innerHTML = `
      <img src="${song.img}">
      <div class="song-info">
        <b>${song.title}</b><br><small>${song.singer}</small>
      </div>
      <span class="remove-btn">✖</span>`;
    div.querySelector(".song-info").addEventListener("click", () => {
      const songIndex = songs.findIndex(s => s.title === song.title);
      if (songIndex !== -1) {
        loadSong(songIndex);
        playSong();
      }
    });
    div.querySelector(".remove-btn").addEventListener("click", () => {
      list.splice(idx, 1);
      alert(`Removed: ${song.title}`);
      renderList(container, list);
    });
    container.appendChild(div);
  });
}

wishlistBtn.addEventListener("click", () => {
  wishlistPanel.style.display = wishlistPanel.style.display === "block" ? "none" : "block";
  playlistPanel.style.display = "none";
});

playlistBtn.addEventListener("click", () => {
  playlistPanel.style.display = playlistPanel.style.display === "block" ? "none" : "block";
  wishlistPanel.style.display = "none";
});

search.addEventListener("input", () => {
  const term = search.value.toLowerCase();
  const found = songs.findIndex(s => s.title.toLowerCase().includes(term));
  if (found !== -1) loadSong(found);
});

loadSong(current);