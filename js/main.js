document.addEventListener('DOMContentLoaded', () => {

    // Header Scroll Effect
    const header = document.getElementById('main-header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // Mobile Menu Toggle
    const toggleBtn = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('nav ul');

    if (toggleBtn && navMenu) {
        toggleBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = toggleBtn.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Scroll Reveal Animation (Intersection Observer - Better Performance)
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // Form Submission (Simulated)
    const form = document.getElementById('lead-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button');
            const originalText = btn.innerText;

            btn.innerText = 'Sending...';
            btn.style.opacity = '0.7';

            setTimeout(() => {
                btn.innerText = 'Sent Successfully!';
                btn.style.backgroundColor = '#66FF00';
                btn.style.color = '#000';
                form.reset();

                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.style.backgroundColor = '';
                    btn.style.color = '';
                    btn.style.opacity = '1';
                }, 3000);
            }, 1500);
        });
    }

    // Tabbed Interface Logic
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    if (tabBtns.length > 0) {
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons and contents
                tabBtns.forEach(b => b.classList.remove('active'));
                tabContents.forEach(c => c.classList.remove('active'));

                // Add active class to clicked button
                btn.classList.add('active');

                // Show corresponding content
                const targetId = btn.getAttribute('data-target');
                const targetContent = document.getElementById(targetId);
                if (targetContent) {
                    targetContent.classList.add('active');
                }
            });
        });
    }

    // Case Study Filtering Logic
    const filterBtns = document.querySelectorAll('.filter-btn');
    const caseItems = document.querySelectorAll('.case-item');

    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                caseItems.forEach(item => {
                    const itemCategory = item.getAttribute('data-category');

                    if (filterValue === 'all' || itemCategory === filterValue) {
                        item.style.display = 'block';
                        // Re-trigger scroll reveal if needed, or simple fade in
                        item.animate([
                            { opacity: 0, transform: 'scale(0.9)' },
                            { opacity: 1, transform: 'scale(1)' }
                        ], {
                            duration: 300,
                            easing: 'ease-out'
                        });
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }

    // Testimonial Slider Logic
    const track = document.querySelector('.testimonial-track');

    if (track) {
        const slides = Array.from(track.children);
        const nextButton = document.querySelector('.next-btn');
        const prevButton = document.querySelector('.prev-btn');
        const dotsNav = document.querySelector('.slider-dots');
        const dots = Array.from(dotsNav.children);

        let currentSlide = 0;

        const updateSlider = (index) => {
            track.style.transform = `translateX(-${index * 100}%)`;

            // Update dots
            dots.forEach(dot => dot.classList.remove('active'));
            if (dots[index]) dots[index].classList.add('active');
        };

        if (nextButton) {
            nextButton.addEventListener('click', () => {
                currentSlide++;
                if (currentSlide >= slides.length) {
                    currentSlide = 0;
                }
                updateSlider(currentSlide);
            });
        }

        if (prevButton) {
            prevButton.addEventListener('click', () => {
                currentSlide--;
                if (currentSlide < 0) {
                    currentSlide = slides.length - 1;
                }
                updateSlider(currentSlide);
            });
        }

        if (dotsNav) {
            dots.forEach((dot, index) => {
                dot.addEventListener('click', () => {
                    currentSlide = index;
                    updateSlider(currentSlide);
                });
            });
        }

        // Auto Play
        let slideInterval = setInterval(() => {
            currentSlide++;
            if (currentSlide >= slides.length) {
                currentSlide = 0;
            }
            updateSlider(currentSlide);
        }, 5000);

        // Pause on hover
        const testimonialWrapper = document.querySelector('.testimonial-wrapper');
        if (testimonialWrapper) {
            testimonialWrapper.addEventListener('mouseenter', () => {
                clearInterval(slideInterval);
            });

            testimonialWrapper.addEventListener('mouseleave', () => {
                clearInterval(slideInterval); // Clear ensuring no duplicates
                slideInterval = setInterval(() => {
                    currentSlide++;
                    if (currentSlide >= slides.length) {
                        currentSlide = 0;
                    }
                    updateSlider(currentSlide);
                }, 5000);
            });
        }
    }

});
