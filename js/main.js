document.addEventListener("DOMContentLoaded",function(){let t=document.getElementById("burger"),e=document.getElementById("menu");t&&e&&(t.addEventListener("click",function(){e.classList.toggle("hidden"),t.classList.toggle("active")}),document.addEventListener("click",function(n){t.contains(n.target)||e.contains(n.target)||(e.classList.add("hidden"),t.classList.remove("active"))}));let n=document.getElementById("searchButton"),s=document.getElementById("searchForm");n&&s&&(n.addEventListener("click",function(t){t.stopPropagation(),s.classList.toggle("hidden"),n.classList.toggle("active")}),document.addEventListener("click",function(t){n.contains(t.target)||s.contains(t.target)||(s.classList.add("hidden"),n.classList.remove("active"))}),s.addEventListener("click",function(t){t.stopPropagation()}));let i=document.getElementById("show-more"),a=document.querySelector("#synopsis p");i&&a&&(a.style.maxHeight="80px",a.style.overflow="hidden",i.addEventListener("click",function(){"80px"===a.style.maxHeight?(a.style.maxHeight="none",i.textContent="Show Less"):(a.style.maxHeight="80px",i.textContent="Show More")}))});

// Hero Slider JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Hero Slider
    const heroSliderElement = document.getElementById('hero-slider');
    if (heroSliderElement) {
        // Add loading class initially
        heroSliderElement.classList.add('loading');
        
        // Wait a bit for images to load
        setTimeout(() => {
            const heroSlider = new Swiper('#hero-slider .swiper', {
                loop: true,
                autoplay: {
                    delay: 5000,
                    disableOnInteraction: false,
                },
                effect: 'fade',
                fadeEffect: {
                    crossFade: true
                },
                pagination: {
                    el: '.swiper-pagination',
                    clickable: true,
                },
                on: {
                    init: function() {
                        // Add loaded class for smooth transition
                        heroSliderElement.classList.remove('loading');
                        heroSliderElement.classList.add('loaded');
                    }
                }
            });
        }, 100);
    }
});