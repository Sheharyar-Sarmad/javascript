let form = document.querySelector('form');

form.addEventListener("submit", function(w){
  w.preventDefault();

  const height = parseInt(document.querySelector("#height").value);
  const weight = parseInt(document.querySelector("#weight").value);
  const results = document.querySelector(".results");

  if(isNaN(height) || height <= 0){
   results.innerHTML = `Please give me the valid height.`; 
  } 
  else if(isNaN(weight) || weight <= 0){
   results.innerHTML = `Please give me the valid weight.`; 
  } 
  else {
   const bmi = (weight / ((height*height)/10000)).toFixed(2);
   results.innerHTML = `<span>${bmi}</span>`;
  }
});
