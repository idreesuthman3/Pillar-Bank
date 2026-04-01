/**
 * Pillarbank Mobile App Core Script
 * Phase 1: Initial Setup
 */

document.addEventListener("DOMContentLoaded", () => {
    console.log("Pillarbank App Shell Initialized successfully.");
    
    // Phase 2: Splash Screen Timer
    const splash = document.getElementById('splashScreen');
    const onboarding = document.getElementById('onboardingSection');
    const getStarted = document.getElementById('getStartedSection');
    
    if (splash) {
        setTimeout(() => {
            splash.classList.add('hide');
        }, 3000); 
    }

    // Phase 3 & 4: Onboarding & Get Started Logic
    const skipBtn = document.querySelector('.onboarding-footer a'); // Skip link
    const nextBtn = document.querySelector('.onboarding-footer .btn-primary-custom');
    const onboardingCarouselEl = document.getElementById('onboardingCarousel');
    const onboardingCarousel = new bootstrap.Carousel(onboardingCarouselEl);

    // Skip to Phase 4
    if (skipBtn) {
        skipBtn.addEventListener('click', () => {
            onboarding.classList.add('d-none');
            getStarted.classList.remove('d-none');
        });
    }

    // Indicator Control (Allow direct jumping)
    const indicators = onboardingCarouselEl.querySelectorAll('.carousel-indicators button');
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            onboardingCarousel.to(index);
        });
    });

    // Next / Finish Control
    if (nextBtn) {
        nextBtn.addEventListener('click', (e) => {
            const activeSlide = onboardingCarouselEl.querySelector('.carousel-item.active');
            const items = onboardingCarouselEl.querySelectorAll('.carousel-item');
            const currentIndex = Array.from(items).indexOf(activeSlide);

            if (currentIndex === items.length - 1) {
                // On last slide, click reveals Phase 4
                onboarding.classList.add('d-none');
                getStarted.classList.remove('d-none');
            } else {
                onboardingCarousel.next();
            }
        });
    }

    // Phase 4 to Phase 5 transition
    const goToLoginBtn = document.getElementById('goToLogin');
    const loginSection = document.getElementById('loginSection');

    if (goToLoginBtn && loginSection) {
        goToLoginBtn.addEventListener('click', () => {
            getStarted.classList.add('d-none');
            loginSection.classList.remove('d-none');
        });
    }

    // Phase 5: Password Toggle Logic
    const passInput = document.querySelector('input[type="password"]');
    const togglePass = document.querySelector('.pass-toggle');

    if (togglePass && passInput) {
        togglePass.addEventListener('click', () => {
            const type = passInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passInput.setAttribute('type', type);
            // Toggle icon visual feedback
            const eyeIcon = togglePass.querySelector('svg');
            if (type === 'text') {
                eyeIcon.style.stroke = 'var(--secondary-color)';
            } else {
                eyeIcon.style.stroke = 'currentColor';
            }
        });
    }

    // Phase 6: Splash End Logic (Simulated Login Success)
    const loginForm = document.getElementById('appLoginForm');
    const splashEnd = document.getElementById('splashEnd');

    if (loginForm && splashEnd) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            loginSection.classList.add('d-none');
            splashEnd.classList.remove('d-none');
        });
    }
});
