const lines = [
  "Desh ke rang me rang ja,",
  "Naya savera leke aa,",
  "Ekta ka geet hum gaaye,",
  "Bharat ujala ban jaaye.",
  "Har kone me ho khushi ka ujaala,",
  "Milo sabko, bano pyar ka paala,",
  "Sapno ka desh hum sajein mil ke,",
  "Aage badhe hum, haath mila ke."
];

let current = 0;

function speakLine(line, callback) {
  const utter = new SpeechSynthesisUtterance(line);
  utter.lang = "hi-IN";
  utter.rate = 0.85;   
  utter.pitch = 1.1;   
  utter.volume = 1.0;

  const voices = speechSynthesis.getVoices();
  const clearVoice = voices.find(v => v.lang === "hi-IN"); // remove 'male' restriction
  if (clearVoice) utter.voice = clearVoice;

  utter.onend = callback;
  speechSynthesis.speak(utter);
}

document.getElementById("playBtn").addEventListener("click", () => {
  current = 0;
  document.getElementById("lyrics").textContent = "";
  speechSynthesis.cancel();
  playNextLine();
});

function playNextLine() {
  if (current >= lines.length) return;
  const display = document.getElementById("lyrics");
  display.style.opacity = 0;
  setTimeout(() => {
    display.textContent = lines[current];
    display.style.opacity = 1;
    speakLine(lines[current], () => {
      current++;
      setTimeout(playNextLine, 800); 
    });
  }, 300);
}