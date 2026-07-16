





document.getElementById('resultForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the form from submitting normally

    // Get input values
    const studentName = document.getElementById('studentName').value;
    const rollNumber = document.getElementById('rollNumber').value;
    const mathsMarks = parseInt(document.getElementById('maths').value);
    const scienceMarks = parseInt(document.getElementById('science').value);
    const englishMarks = parseInt(document.getElementById('english').value);
    const physicsMarks = parseInt(document.getElementById('physics').value);

    // Validate inputs
    if (isNaN(mathsMarks) || isNaN(scienceMarks) || isNaN(englishMarks) || isNaN(physicsMarks)) {
        alert('Please enter valid marks for all subjects.');
        return;
    }

    // Calculate total marks and percentage
    const totalMarks = mathsMarks + scienceMarks + englishMarks + physicsMarks;
    const percentage = (totalMarks / 400) * 100;
    const passThreshold = 40; // 40% is the passing percentage
    const isPassed = percentage >= passThreshold;

    // Update the result card with the new data
    document.getElementById('display-name').textContent = studentName;
    document.getElementById('display-roll').textContent = rollNumber;
    document.getElementById('mark-maths').textContent = mathsMarks;
    document.getElementById('mark-science').textContent = scienceMarks;
    document.getElementById('mark-english').textContent = englishMarks;
    document.getElementById('mark-physics').textContent = physicsMarks;
    document.getElementById('total-marks').textContent = totalMarks;
    document.getElementById('percentage').textContent = percentage.toFixed(2); // Display percentage with 2 decimal places

    const finalResultElement = document.getElementById('final-result');
    if (isPassed) {
        finalResultElement.textContent = 'Pass';
        finalResultElement.className = 'pass'; // Apply pass styling
    } else {
        finalResultElement.textContent = 'Fail';
        finalResultElement.className = 'fail'; // Apply fail styling
    }

    // Display the result card
    document.getElementById('resultCard').classList.remove('hidden');
});

{ 

    
const totalnumber = 540;
const obtainednumber =1;
const percentage = (totalnumber / obtainednumber) * 100;
console.log(percentage);


if(percentage >= 90){
    console.log("A+")
}

else if(percentage >=80){
    console.log("A")
}

else if(percentage >=70){
    console.log("B+")
}

else if(percentage >=65){
    console.log("B")
}

else if(percentage >=60){
    console.log("B")
}

else if(percentage >=55){
    console.log("C")
}

else if(percentage >=50){
    console.log("D")
}

else if(percentage >=45){
    console.log("E")
}
else if(percentage >=40){
    console.log("")
}


}