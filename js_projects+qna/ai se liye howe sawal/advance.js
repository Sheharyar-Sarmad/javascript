
// // 1 (two simple error but it is ok)
// let userInput = document.getElementById('userInput');
// let userPassword = document.getElementById('userPassword');
// let storedInput = fetch();    // just pretending it
// let stordPassword = fetch(); // just pretending 

// if(userInput === storedInput && userPassword === stordPassword){
//     console.log("Login Successful");
// }

// else if(userInput != storedInput){
//    console.log("Username incorrect");
// }
// else if(userPassword != stordPassword){
//     console.log("Password incorrect");
// }
// else{
//   alert("Please enter your credentials")
// }

// // 2 (math.random ka issue tha its resolved now)

// let ismember = document.getElementById('member').checked;
// let cart = 10000;

// if(ismember && cart > 10000){
//     console.log("→ 25% off");
// }
// else if(ismember && cart < 10000){
//     console.log("→ 15% off");
// }
// else if(!ismember && cart > 10000){
//     console.log("→ 10% off")
// }
// else{
//     console.log("→ 5% off");
// }

// // 3

// let obtainedNumbers = 90;
// let cheated = false;
// if(cheated){
//     console.log('Disqualified');
// }
// else if(obtainedNumbers >= 90){
//     console.log('Grade A');
// }
// else if(marks > 75){
//     console.log('Grade B');
// }
// else if(marks > 50){
//     console.log('Grade C');  
// }
// else{
//     console.log('Fail');
// }


// //(4)
 
// let orderAmount = 7000;
// let isPrimeMember = true; 

// if(isPrimeMember){
//     console.log('Free delivery');
// }
// else if(orderAmount > 5000){
//     console.log('Free Delivery');
// }
// else if(orderAmount >= 2000 && orderAmount <= 5000){
//     console.log('Delivery charge: Rs. 200');
// }
// else{
//     console.log('Delivery charge: Rs. 500');
// }


// // (5)

// let qualification = "Bachelors";
// let experience =  3;
// let age = 19;
// if(qualification === "Masters" && experience > 5){
//     console.log("Eligible for Senior Role");
// }
// else if(qualification === "Bachelors" && experience > 2){
//     console.log("Eligible for Junior Role");
// }
// else if(qualification === "Intermediate" && age < 25){
//     console.log("Eligible for Internship");
// }
// else{
//     console.log("Not Eligible");
// }



// // (6)

// let marks = 85;
// let attendance = 80;
// if(marks > 90){
//     console.log('Grade A+');
// }
// else if(marks > 80 && attendance > 75){
//     console.log('Grade A');
// }
// else if(marks > 70 && attendance > 75){
//     console.log('Grade B');
// }
// else if(marks > 60 && attendance > 75){
//    console.log('Grade C');
// }
// else if(attendance < 75 && attendance > 75){
//   console.log('Fail');
// }
// else{
//     console.log('Enter a number');
// }



// // (7)

// let temperature = 33;
// let AC = false;
// let heater = false;
// let nobodyHome = false;
// let powerMode = "saving";

// if(temperature > 30 && !AC){
//     console.log('Turn on AC');
// }
// else if(temperature < 18 && !heater){
//    console.log('Turn on heater');
// }
// else if(nobodyHome){
//    console.log('Turn on heater');
// //    console.log('Off Lights');
// }
// else if((AC === true || heater === true) && powerMode === "saving"){
//     console.log('Reduce temperature target by 2°C');
// }
// else{
//     console.error('error');
// }

// // (8)
// // let emergencyVehicle = false;   // Is there an ambulance or fire truck nearby?
// // let timeOfDay = "day";          // Can be "day" or "night"
// // let vehiclesDetected = true;    // Sensors detect cars waiting?
// // let trafficDensity = 65;        // Percentage (0–100) how crowded the road is

// // if(emergencyVehicle === true){
// //     console.log('turn light to green');
// // }
// // else if(timeOfDay === night && vehiclesDetected === false){
// //     console.log('keep it flashing yellow.');
// // }
// // else if(trafficDensity > 80){
// //   console.log('keep it green longer');
// // }
// // else if(trafficDensity < 20){
// //   console.log('reduce green time');
// // }
// // else{
// //     console.log('Keep Normal cycle');
// // }



// // (10)   next lvl logical full traffic system

// let emergencyVehicle = false;
// let timeOfDay = "night";
// let vehiclesDetected = false;
// let trafficDensity = 15;
// let pedestrianWaiting = true;
// let weather = "fog";

// if(emergencyVehicle === true){
//   console.log('turn light GREEN immediately');
// }
// else if(timeOfDay === 'night' && vehiclesDetected === false){
//     console.log('keep flashing yellow');
// }
// else if(trafficDensity){
//     if(trafficDensity > 80){
//         console.log('keep green longer');
//     }
//     else if(trafficDensity < 20){
//         console.log('reduce green time');
//     }
//     else if(trafficDensity > 80 && emergencyVehicle === true){
//     console.log('urn light GREEN immediately');
//     }
// }
// else if(pedestrianWaiting === true && trafficDensity < 50){
//     console.log('turn light RED briefly for 10 seconds');
// }
// else if(weather === 'fog' || weather === 'rain'){
//     console.log('increase yellow time by 5 seconds');
// }


// // (11)
// let milkDaysLeft = 1;
// let eggs = 4;
// let vegetablesFresh = 5;

// if(milkDaysLeft < 2){
//     console.log("Milk is about to expire!");
// }
// else if(eggs < 6 && milkDaysLeft >= 2){
//     alert("Milk is about to expire!")
// }
// else if(vegetablesFresh < 3){
//     alert("Vegetables running low")
// }
// else if(milkDaysLeft >= 2 && eggs >= 6 && vegetablesFresh >=3){
//     console.log("All items sufficient");
// }
// else{
//     alert("All things needed")
// }