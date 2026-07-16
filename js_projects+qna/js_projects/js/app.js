let value = document.querySelector("#value");
let text = document.querySelector("#text");
let saveBtn = document.querySelector("#btn");
let entriesDiv = document.querySelector("#entries");

// Load entries from localStorage on page load
let savedEntries = JSON.parse(localStorage.getItem("entries")) || [];
displayEntries();

// Save button click
saveBtn.addEventListener("click", function() {
  const email = value.value.trim();
  const content = text.value.trim();

  if (email === "" && content === "") {
    alert("Please enter email and text");
    return;
  } else if (email === "") {
    alert("Please enter an email id");
    return;
  } else if (content === "") {
    alert("Please enter text");
    return;
  }

  // Create entry object
  const entry = { email, content };
  savedEntries.push(entry);

  // Save to localStorage
  localStorage.setItem("entries", JSON.stringify(savedEntries));

  // Display updated entries
  displayEntries();

  // Clear inputs
  value.value = "";
  text.value = "";
});

// Function to display all saved entries
function displayEntries() {
  entriesDiv.innerHTML = ""; // Clear previous entries
  savedEntries.forEach((entry, index) => {
    const div = document.createElement("div");
    div.classList.add("entry");
    div.innerHTML = `<h3>Email: ${entry.email}</h3>
                     <p>Text: ${entry.content}</p>`;
    entriesDiv.appendChild(div);
  });
}
