// Toast notification functionality
document.addEventListener('DOMContentLoaded', function() {
    const toasts = document.querySelectorAll('.toast-notification');
    
    // Show each toast with delay
    toasts.forEach((toast, index) => {
        setTimeout(() => {
            toast.classList.add('show');
            
            // Auto remove after 5 seconds
            setTimeout(() => {
                removeToast(toast.dataset.id);
            }, 5000);
        }, index * 300); 
    });
    
    // Scroll behavior for top navbar
    let lastScrollTop = 0;
    const topNavbar = document.querySelector('.top-navbar');
    const mainNavbar = document.querySelector('.main-navbar');
    
    window.addEventListener('scroll', function() {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Hide/show top navbar on scroll
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling down - hide top navbar
            topNavbar.classList.remove('visible');
            topNavbar.classList.add('hidden');
        } else {
            // Scrolling up - show top navbar
            topNavbar.classList.remove('hidden');
            topNavbar.classList.add('visible');
        }
        
        // Adjust main navbar position based on top navbar visibility
        if (topNavbar.classList.contains('hidden')) {
            mainNavbar.style.top = '0';
        } else {
            mainNavbar.style.top = '40px';
        }
        
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    }, false);
    
    // Ensure top navbar is visible on page load
    topNavbar.classList.add('visible');
    topNavbar.classList.remove('hidden');
});

// Function to remove toast
function removeToast(toastId) {
    const toast = document.querySelector(`.toast-notification[data-id="${toastId}"]`);
    if (toast) {
        toast.classList.remove('show');
        toast.classList.add('hide');
        
        // Remove from DOM after animation
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 500);
    }
}

// Add click handler to all close buttons
document.addEventListener('click', function(e) {
    if (e.target.closest('.toast-close')) {
        const toast = e.target.closest('.toast-notification');
        if (toast) {
            removeToast(toast.dataset.id);
        }
    }
});

// ULTRA SIMPLE AND RELIABLE LOADER
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded - initializing portfolio');
    
    const pageLoader = document.getElementById('page-loader');
    
    function hideLoader() {
        console.log('Hiding loader');
        if (pageLoader) {
            pageLoader.style.opacity = '0';
            pageLoader.style.visibility = 'hidden';
            
            setTimeout(function() {
                pageLoader.style.display = 'none';
                console.log('Loader completely hidden');
            }, 500);
        }
    }
    
    setTimeout(hideLoader, 5000);
    
    window.addEventListener('load', function() {
        console.log('Window fully loaded');
        setTimeout(hideLoader, 1000); 
    });
    
    initializePortfolio();
});

// Initialize all portfolio functionalities
function initializePortfolio() {
    console.log('Initializing portfolio features');
    initScrollToTop();
    initTypeWriter();
    initSearch();
    initSmoothScroll();
    initContactForm();
}

// Scroll to top functionality 
function initScrollToTop() {
    const scrollButton = document.querySelector('.scroll-to-top');
    console.log('Scroll button found:', scrollButton);
    
    if (scrollButton) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                scrollButton.classList.add('show');
            } else {
                scrollButton.classList.remove('show');
            }
        });
        
        scrollButton.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Scroll to top clicked');
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        if (document.body.scrollHeight > window.innerHeight + 100) {
            scrollButton.classList.add('always-show-top');
        }
    }
}

// Typewriter effect
function initTypeWriter() {
    const heroElement = document.getElementById('hero-typewriter');
    if (heroElement) {
        new TypeWriter(heroElement, [
            "I'm Samson Samwel",
            "I'm a Software Developer.",
            "I'm IT Support.", 
            "Let's Build Something Amazing!"
        ]);
    }
}

// Hero Background Slider
document.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelectorAll('.hero-bg-slide');
    let currentSlide = 0;
    
    if (slides.length > 0) {

        slides[0].classList.add('active');
        
        function rotateSlides() {

            slides[currentSlide].classList.remove('active');
            
            currentSlide = (currentSlide + 1) % slides.length;
            
            slides[currentSlide].classList.add('active');
        }
        
        setInterval(rotateSlides, 5000);
    }
});
// Search functionality
function initSearch() {
    const searchForm = document.querySelector('.top-navbar form');
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const searchInput = this.querySelector('input[type="text"]');
            const searchTerm = searchInput.value.trim();
            
            if (searchTerm) {
                alert(`Searching for: ${searchTerm}`);
            }
            
            searchInput.value = '';
        });
    }
}

// Smooth scroll for navigation links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '#!') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// TypeWriter Class
class TypeWriter {
    constructor(element, texts, speed = 100, pause = 2000) {
        this.element = element;
        this.texts = texts;
        this.speed = speed;
        this.pause = pause;
        this.textIndex = 0;
        this.charIndex = 0;
        this.isDeleting = false;
        this.currentText = '';
        
        setTimeout(() => this.type(), 1000);
    }
    
    type() {
        const current = this.textIndex % this.texts.length;
        const fullText = this.texts[current];
        
        if (this.isDeleting) {
            this.currentText = fullText.substring(0, this.charIndex - 1);
            this.charIndex--;
        } else {
            this.currentText = fullText.substring(0, this.charIndex + 1);
            this.charIndex++;
        }
        
        this.element.innerHTML = '<span class="typewriter-text typing">' + this.currentText + '</span>';
        
        let typeSpeed = this.speed;
        
        if (this.isDeleting) {
            typeSpeed /= 2;
        }
        
        if (!this.isDeleting && this.charIndex === fullText.length) {
            typeSpeed = this.pause;
            this.isDeleting = true;
        } else if (this.isDeleting && this.charIndex === 0) {
            this.isDeleting = false;
            this.textIndex++;
            typeSpeed = 500;
        }
        
        setTimeout(() => this.type(), typeSpeed);
    }
}

// Contact form handling with loader
function initContactForm() {
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            // Show loading state
            submitBtn.innerHTML = `
                <div class="dot-wave-spinner small" style="display: flex; height: 20px;">
                    <div style="width: 6px; height: 6px;"></div>
                    <div style="width: 6px; height: 6px;"></div>
                    <div style="width: 6px; height: 6px;"></div>
                </div>
            `;
            submitBtn.disabled = true;
            
            // Simulate form submission
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                alert('Message sent successfully!');
                contactForm.reset();
            }, 2000);
        });
    }
}
// Form validation
(function() {
    'use strict';
    window.addEventListener('load', function() {
        var forms = document.getElementsByClassName('needs-validation');
        var validation = Array.prototype.filter.call(forms, function(form) {
            form.addEventListener('submit', function(event) {
                if (form.checkValidity() === false) {
                    event.preventDefault();
                    event.stopPropagation();
                }
                form.classList.add('was-validated');
            }, false);
        });
    }, false);
})();

// Enhanced fade animations for background sections
function initBackgroundFadeAnimations() {
    const sections = document.querySelectorAll('section');
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                const contentElements = entry.target.querySelectorAll('.content-fade-in, .stagger-fade-in');
                contentElements.forEach((element, index) => {
                    setTimeout(() => {
                        element.classList.add('visible');
                    }, index * 200);
                });
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    sections.forEach(section => {
        section.classList.add('section-fade-in');
        
        if (section.id === 'about') {
            const aboutContent = section.querySelector('.about-content');
            if (aboutContent) {
                aboutContent.classList.add('content-fade-in');
            }
        }
        
        const cards = section.querySelectorAll('.card');
        cards.forEach(card => {
            card.classList.add('stagger-fade-in');
        });
        
        sectionObserver.observe(section);
    });
    
    const bgSections = document.querySelectorAll('.about-section-with-bg, #services, #projects, #contact, #skills');
    bgSections.forEach(section => {
        section.classList.add('bg-loading');
        setTimeout(() => {
            section.classList.remove('bg-loading');
        }, 1000);
    });
}

document.addEventListener('DOMContentLoaded', function() {
    initBackgroundFadeAnimations();
});

// Initialize navbar toggler with close icon
function initNavbarToggler() {
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    if (navbarToggler && navbarCollapse) {
        navbarCollapse.addEventListener('show.bs.collapse', function() {
            navbarToggler.setAttribute('aria-expanded', 'true');
            console.log('Navbar expanded');
        });
        
        navbarCollapse.addEventListener('hide.bs.collapse', function() {
            navbarToggler.setAttribute('aria-expanded', 'false');
            console.log('Navbar collapsed');
        });
        
        // Close navbar when clicking on nav links (mobile)
        const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                    bsCollapse.hide();
                }
            });
        });
    }
}

// Update your initializePortfolio function to include navbar toggler
function initializePortfolio() {
    console.log('Initializing portfolio features');
    initNavbarToggler();
    initScrollToTop();
    initTypeWriter();
    initSearch();
    initSmoothScroll();
    initContactForm();
}

// Auto-rotate testimonials carousel
document.addEventListener('DOMContentLoaded', function() {
    const testimonialsCarousel = document.getElementById('testimonialsCarousel');
    if (testimonialsCarousel) {
        const carousel = new bootstrap.Carousel(testimonialsCarousel, {
            interval: 5000,
            ride: 'carousel',
            wrap: true
        });
        
        testimonialsCarousel.addEventListener('mouseenter', function() {
            carousel.pause();
        });
        
        testimonialsCarousel.addEventListener('mouseleave', function() {
            carousel.cycle();
        });
    }
    
    const carouselItems = document.querySelectorAll('.carousel-item');
    carouselItems.forEach(item => {
        item.style.transition = 'transform 0.6s ease-in-out';
    });
});


// Marquee speed control on window resize
function adjustMarqueeSpeed() {
    const marqueeContent = document.querySelector('.marquee-content');
    if (marqueeContent) {
        const screenWidth = window.innerWidth;
        let animationDuration = '30s';
        
        if (screenWidth < 576) {
            animationDuration = '15s';
        } else if (screenWidth < 768) {
            animationDuration = '20s';
        } else if (screenWidth < 992) {
            animationDuration = '25s';
        }
        
        marqueeContent.style.animation = `marquee ${animationDuration} linear infinite`;
    }
}

// Pause marquee when user interacts with it
document.addEventListener('DOMContentLoaded', function() {
    const marqueeContent = document.querySelector('.marquee-content');
    
    if (marqueeContent) {
        marqueeContent.addEventListener('mouseenter', function() {
            this.style.animationPlayState = 'paused';
        });
        
        marqueeContent.addEventListener('mouseleave', function() {
            this.style.animationPlayState = 'running';
        });
        
        // Adjust speed on resize
        window.addEventListener('resize', adjustMarqueeSpeed);
        adjustMarqueeSpeed();
    }
});