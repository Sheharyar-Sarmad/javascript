




document.body.addEventListener('click', function(event) {
  
    if (event.target.classList.contains('btn')) {
      
        event.preventDefault(); 
        
        const section = event.target.closest('section');
        const colorName = section.querySelector('.color-name');
        
        let hexColor = generateHex();
        section.style.backgroundColor = hexColor;
        colorName.textContent = hexColor;
    }
});

const hex = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 'A', 'B', 'C', 'D', 'E', 'F'];

function generateHex() {
    let hexColor = '#';
    for (let i = 0; i < 6; i++) {
        hexColor += hex[getRandomNumber()];
    }
    return hexColor;
}


function getRandomNumber() {
    return Math.floor(Math.random() * hex.length);
}




document.getElementById('current-year-functional').textContent = new Date().getFullYear();


document.getElementById('cookie-settings-link').addEventListener('click', function(e) {
    e.preventDefault();
    alert('This would open a cookie settings dialog.');

});