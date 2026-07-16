

const celsiusInput = document.getElementById('celsius');
const fahrenheitResult = document.getElementById('fahrenheit-result');

celsiusInput.addEventListener('input', () => {
    const celsiusValue = parseFloat(celsiusInput.value);
    if (!isNaN(celsiusValue)) {
        const fahrenheitValue = (celsiusValue * 9/5) + 32;
        fahrenheitResult.textContent = fahrenheitValue.toFixed(2);
    } else {
        fahrenheitResult.textContent = '';
    }
});


const kmInput = document.getElementById('km');
const metersResult = document.getElementById('meters-result');

kmInput.addEventListener('input', () => {
    const kmValue = parseFloat(kmInput.value);
    if (!isNaN(kmValue)) {
        const metersValue = kmValue * 1000;
        metersResult.textContent = metersValue.toFixed(2);
    } else {
        metersResult.textContent = '';
    }
});

const hoursInput = document.getElementById('hours');
const minutesResult = document.getElementById('minutes-result');

hoursInput.addEventListener('input', () => {
    const hoursValue = parseFloat(hoursInput.value);
    if (!isNaN(hoursValue)) {
        const minutesValue = hoursValue * 60;
        minutesResult.textContent = minutesValue.toFixed(2);
    } else {
        minutesResult.textContent = '';
    }
});