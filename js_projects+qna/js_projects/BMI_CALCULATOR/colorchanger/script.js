


let greenbtn = document.querySelector(".green-btn");
let green = document.querySelector(".green");

greenbtn.addEventListener("click", function() {
    if (green.style.backgroundColor === 'yellow') {
        green.style.backgroundColor = 'transparent';
        greenbtn.innerHTML = "Make Yellow";
    } else {
        green.style.backgroundColor = 'Yellow';
        greenbtn.innerHTML = "Remove Yellow";
    }
});

