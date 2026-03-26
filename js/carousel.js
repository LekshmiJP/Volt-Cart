class VoltCarousel {
    constructor(containerId, options = {}) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;

        this.slides = this.container.querySelectorAll('.carousel-slide, .deal-slide');
        this.dotsContainer = document.getElementById(options.dotsId);
        this.dots = this.dotsContainer ? this.dotsContainer.querySelectorAll('.carousel-dot, .deal-dot') : [];
        
        this.currentIndex = 0;
        this.interval = options.interval || 5000;
        this.timer = null;

        this.init();
    }

    init() {
        this.showSlide(0);
        this.startAutoPlay();

        // Pause on hover
        this.container.addEventListener('mouseenter', () => this.stopAutoPlay());
        this.container.addEventListener('mouseleave', () => this.startAutoPlay());
    }

    showSlide(index) {
        if (index >= this.slides.length) this.currentIndex = 0;
        else if (index < 0) this.currentIndex = this.slides.length - 1;
        else this.currentIndex = index;

        // Update slides
        this.slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === this.currentIndex);
        });

        // Update dots
        this.dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === this.currentIndex);
        });
    }

    nextSlide() {
        this.showSlide(this.currentIndex + 1);
    }

    prevSlide() {
        this.showSlide(this.currentIndex - 1);
    }

    startAutoPlay() {
        this.stopAutoPlay();
        this.timer = setInterval(() => this.nextSlide(), this.interval);
    }

    stopAutoPlay() {
        if (this.timer) clearInterval(this.timer);
    }
}

// Initialize Hero Carousel
document.addEventListener('DOMContentLoaded', () => {
    const heroCarousel = new VoltCarousel('hero-carousel', {
        dotsId: 'carousel-dots',
        interval: 5000
    });

    // Global navigation handlers for Hero
    window.moveSlide = (n) => heroCarousel.showSlide(heroCarousel.currentIndex + n);
    window.currentSlide = (n) => heroCarousel.showSlide(n);

    // Initialize Deals Carousel (to be called after index.html update)
    const dealsCarousel = new VoltCarousel('deals-slider', {
        dotsId: 'deals-dots',
        interval: 6000
    });
    
    // Global navigation handlers for Deals
    window.moveDeal = (n) => dealsCarousel.showSlide(dealsCarousel.currentIndex + n);
    window.currentDeal = (n) => dealsCarousel.showSlide(n);
});
