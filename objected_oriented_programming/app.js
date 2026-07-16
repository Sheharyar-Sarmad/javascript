function makeChocolate(cName, cPrice, cQuantity, cCategory, cCompany) {
    this.name = cName;
    this.price = cPrice;
    this.quantity = cQuantity;
    this.category = cCategory;
    this.company = cCompany;
}

// 1. Array to store all chocolate objects
let allChocolates = [];
let displayElement = document.querySelector("h1");
displayElement.style.color = 'white'; // Note: you need a dark background to see white text

// 2. Function to render all chocolates in the array to the DOM
function renderChocolates() {
    // Clear the current content first (or keep a header and append to a separate div)
    displayElement.innerHTML = 'Current Chocolates:<br>';

    allChocolates.forEach(chocolate => {
        const chocolateString = `${chocolate.name} (${chocolate.price} ${chocolate.quantity} ${chocolate.category} ${chocolate.company})`;
        // Use += to append new content with a line break
        displayElement.innerHTML += chocolateString + '<br>';
    });
}

// 3. A helper function to add a new chocolate and trigger the render
function addChocolate(name, price, quantity, category, company) {
    const newChocolate = new makeChocolate(name, price, quantity, category, company);
    allChocolates.push(newChocolate); // Add to the array
    renderChocolates(); // Update the HTML display
}

// --- Usage ---

// Add initial items

// Add a new one later, and it updates automatically:
setTimeout(() => {
    addChocolate("KitKat", 30, 25, "Regular", "Nestle");
}, 3000); // Adds KitKat after 2 seconds

setTimeout(() => {
     addChocolate("Fantacy", 50, 100, "Premium", "Cadbury");
}, 4000);

setTimeout(() => {
     addChocolate("Oreo", 40, 10, "Regular", "Cadbury");
}, 5000);