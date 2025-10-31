document.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelectorAll('.slides img');
    let currentSlide = 0;


    if (slides.length > 0) {
        slides[0].classList.add('active');
    }

    function showSlide(index) {
     
        slides.forEach(slide => slide.classList.remove('active'));
        
    
        if (slides[index]) {
            slides[index].classList.add('active');
        }
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }




    setInterval(nextSlide, 3000);

   
});