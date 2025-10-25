document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.navigation a');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - document.querySelector('.navigation').offsetHeight,
                    behavior: 'smooth'
                });
            }
        });
    });
});






let currentReview = 0;
const reviews = document.querySelectorAll('.review');

function showReview(index) {
    reviews.forEach((review, i) => {
        review.style.display = i === index ? 'block' : 'none';
    });
}

function showNextReview() {
    currentReview = (currentReview + 1) % reviews.length;
    showReview(currentReview);
}

function showPreviousReview() {
    currentReview = (currentReview - 1 + reviews.length) % reviews.length;
    showReview(currentReview);
}
// Показываем первый отзыв при загрузке страницы
showReview(currentReview);




        let currentSlide = 0;
        const slides = document.querySelectorAll('.slide');
        const totalSlides = slides.length;
  
        function showSlide(index) {
            if (index < 0) {
                currentSlide = totalSlides - 1;
            } else if (index >= totalSlides) {
                currentSlide = 0;
            } else {
                currentSlide = index;
            }
  
            const translateValue = -currentSlide * 100 + '%';
            document.querySelector('.slider').style.transform = 'translateX(' + translateValue + ')';
        }
  
        function nextSlide() {
            showSlide(currentSlide + 1);
        }
  
        function prevSlide() {
            showSlide(currentSlide - 1);
        }