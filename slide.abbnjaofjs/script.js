
document.addEventListener('DOMContentLoaded', () => {
    const slidesContainer = document.querySelector('.slides');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const dots = document.querySelectorAll('.dot');
    const totalSlides = dots.length;
    let currentSlideIndex = 0;

    const updateSlider = () => {
        const slideWidth = slidesContainer.querySelector('.slide').clientWidth;
        slidesContainer.style.transform = `translateX(${-currentSlideIndex * slideWidth}px)`;

        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlideIndex);
        });
    };

    const nextSlide = () => {
        currentSlideIndex = (currentSlideIndex + 1) % totalSlides;
        updateSlider();
    };

    const prevSlide = () => {
        currentSlideIndex = (currentSlideIndex - 1 + totalSlides) % totalSlides;
        updateSlider();
    };

    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlideIndex = index;
            updateSlider();
        });
    });

    // Optional: Auto-play the slider
    // setInterval(nextSlide, 3000); 
});
















