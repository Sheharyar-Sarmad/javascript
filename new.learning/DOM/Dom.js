







// DOM consists of 4 pillars

// 1. selecting a element from html
// 2. changing html
// 3. changing css
// 4. event listener




// 1st pillar of DOM
let a =document.querySelector("h1");
console.log(a);

// 2nd pillar of DOM
 a.innerHTML = "hihihihhiihihi"

//  3rd pillar of DOM
a.style.color = "red";
a.style.backgroundColor = "black";

// 4th pillar of DOM
a.addEventListener("click",function(){
 a.style.color = "yellow";
a.style.backgroundColor = "black";
a.style.display = 'flex';
a.style.transform = 'translateY(50vh)'
a.innerHTML = "event listner chal rha hai"
});




// 4 pillars destroyed





// USAGE AND EXAMPLE OF DOM IN REAL LIFE PROJECTS 

let on = document.querySelector(".ON");
let bulb = document.querySelector(".bulb");
let off = document.querySelector(".OFF");


on.addEventListener("click",function(){
     bulb.style.backgroundColor = 'yellow';
     bulb.innerHTML = "BULB IS ON";
     });

     off.addEventListener("click",function(){
     bulb.style.backgroundColor = 'rgb(241, 237, 237)';
          bulb.innerHTML = "BULB IS OFF";
     });