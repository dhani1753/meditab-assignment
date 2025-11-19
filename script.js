window.addEventListener('DOMContentLoaded', () => {

    const stickySection = document.getElementById('sticky-section');
    const slides = document.querySelectorAll('.slide');
    const slideCount = slides.length;

    // Start with the first slide (0) visible to match typical reading flow
    let currentSlide = 0; 
    slides[currentSlide].classList.add('active');

    let isAnimating = false;

    // Function to set up the three-card stack visually
    function updateStackingClasses(activeSlideIndex) {
        slides.forEach(s => s.classList.remove('above', 'underneath'));
        
        let nextIndex = (activeSlideIndex + 1) % slideCount;
        let thirdIndex = (activeSlideIndex + 2) % slideCount;

        // Apply the stacking classes underneath the active card
        slides[nextIndex].classList.add('above');
        slides[thirdIndex].classList.add('underneath');
    }

    function showNextSlide() {
        if (isAnimating) return;
        isAnimating = true;

        let oldSlide = slides[currentSlide];
        oldSlide.classList.remove('active');
        oldSlide.classList.add('out');

        // Move to the next slide (loops back to 0 when at the last index)
        currentSlide = (currentSlide + 1) % slideCount; 
        let newSlide = slides[currentSlide];

        newSlide.classList.remove('out');
        newSlide.classList.add('active');

        // Update the visual stack immediately
        updateStackingClasses(currentSlide);

        // IMPORTANT: The timeout must match the CSS transition time (0.5s for .out)
        setTimeout(() => {
            isAnimating = false;
            // Clean up the 'out' class *after* the animation finishes
            oldSlide.classList.remove('out'); 
            // Reset z-index after exit animation
            oldSlide.style.zIndex = 1;

        }, 500); // Set to 500ms (0.5s) to match the faster exit transition
    }

    // Initialize the stack on load
    updateStackingClasses(currentSlide);
    
    // Attach click listener to the entire sticky section
    stickySection.addEventListener('click', showNextSlide);

});