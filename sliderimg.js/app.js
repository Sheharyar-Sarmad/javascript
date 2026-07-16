











const sliderWrapper = document.querySelector('.slider-wrapper');
const cardList = document.querySelector('.card-list');
const prevButton = document.getElementById('prev-slide');
const nextButton = document.getElementById('next-slide');

const handleSlideButtons = () => {
    // Hide or show previous button based on scroll position
    prevButton.style.display = cardList.scrollLeft <= 0 ? 'none' : 'block';
    
    // Hide or show next button based on scroll position
    const maxScrollLeft = cardList.scrollWidth - cardList.clientWidth;
    nextButton.style.display = cardList.scrollLeft >= maxScrollLeft ? 'none' : 'block';
};

nextButton.addEventListener('click', () => {
    const cardWidth = cardList.querySelector('.card-item').offsetWidth;
    cardList.scrollLeft += cardWidth + 18; // 18 is the gap size
    setTimeout(handleSlideButtons, 50); // Delay button check
});

prevButton.addEventListener('click', () => {
    const cardWidth = cardList.querySelector('.card-item').offsetWidth;
    cardList.scrollLeft -= cardWidth + 18;
    setTimeout(handleSlideButtons, 50);
});

// Initial button state on page load
window.addEventListener('load', handleSlideButtons);

// Update button state when scrolling with mouse/touch
cardList.addEventListener('scroll', handleSlideButtons);