
// ==========================================
// MOBILE MENU
// ==========================================

const menuBtn = document.getElementById("menuBtn");
const closeBtn = document.getElementById("closeBtn");
const mobileMenu = document.getElementById("mobileMenu");

if (menuBtn && closeBtn && mobileMenu) {

    menuBtn.addEventListener("click", () => {

        mobileMenu.classList.add("active");

        menuBtn.setAttribute("aria-expanded", "true");

    });

    closeBtn.addEventListener("click", () => {

        mobileMenu.classList.remove("active");

        menuBtn.setAttribute("aria-expanded", "false");

    });

    document.querySelectorAll(".mobile-menu a").forEach(link => {

        link.addEventListener("click", () => {

            mobileMenu.classList.remove("active");

            menuBtn.setAttribute("aria-expanded", "false");

        });

    });

}



// ==========================================
// STICKY NAVBAR
// ==========================================

const navbar = document.querySelector(".navbar");

if (navbar) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 50) {

            navbar.style.top = "10px";
            navbar.style.background = "rgba(255,255,255,.9)";
            navbar.style.boxShadow = "0 20px 45px rgba(15,23,42,.12)";

        } else {

            navbar.style.top = "20px";
            navbar.style.background = "rgba(255,255,255,.72)";
            navbar.style.boxShadow = "0 12px 35px rgba(15,23,42,.08)";

        }

    });

}


// ==========================================
// HERO FLOATING ANIMATION
// ==========================================

const floatingCards = document.querySelectorAll(".floating-card");

floatingCards.forEach((card, index) => {

    const duration = 3000 + index * 600;

    let direction = 1;

    setInterval(() => {

        direction *= -1;

        card.style.transform =
            `translateY(${direction * 12}px)`;

    }, duration);

});

// ==========================================
// HERO IMAGE HOVER
// ==========================================

const heroImage = document.querySelector(".hero-image-frame");

heroImage.addEventListener("mousemove", (e) => {

    const rect = heroImage.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * 8;
    const rotateX = (0.5 - y) * 8;

    heroImage.style.transform =
        `perspective(1000px)
         rotateX(${rotateX}deg)
         rotateY(${rotateY}deg)
         scale(1.02)`;

});

heroImage.addEventListener("mouseleave", () => {

    heroImage.style.transform =
        "perspective(1000px) rotateX(0) rotateY(0) scale(1)";

});


// ==========================================
// COMBINED SECTION SCROLL ANIMATIONS
// ==========================================

const animatedElements = document.querySelectorAll(
    ".why-card, .why-content, .process-card, .dentist-card, .transformation-card"
);

const sectionObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            sectionObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.2
});

animatedElements.forEach(element => {

    sectionObserver.observe(element);

});



 // ==========================================
 // TESTIMONIAL AUTO SLIDER
 // ==========================================

const slides = document.querySelectorAll(".testimonial-slide");
const dots = document.querySelectorAll(".dot");

let currentSlide = 0;
let testimonialTimer = null;

function showSlide(index) {

    if (!slides.length || !dots.length) return;

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    dots.forEach(dot => {
        dot.classList.remove("active");
    });

    slides[index].classList.add("active");

    if (dots[index]) {
        dots[index].classList.add("active");
    }

}

function nextSlide() {

    if (!slides.length) return;

    currentSlide = (currentSlide + 1) % slides.length;

    showSlide(currentSlide);

}

function startTestimonialTimer() {

    if (slides.length > 1) {
        testimonialTimer = setInterval(nextSlide, 4000);
    }

}

dots.forEach((dot, index) => {

    dot.addEventListener("click", () => {

        if (index >= slides.length) return;

        currentSlide = index;

        showSlide(currentSlide);

        clearInterval(testimonialTimer);

        startTestimonialTimer();

    });

});

if (slides.length) {
    showSlide(0);
    startTestimonialTimer();
}



// ==========================================
// BOOKING FORM VALIDATION
// ==========================================

const bookingForm = document.querySelector("#booking form");

if (bookingForm) {

    bookingForm.addEventListener("submit", (e) => {

        e.preventDefault();

        const nameInput = bookingForm.querySelector('input[type="text"]');
        const phoneInput = bookingForm.querySelector('input[type="tel"]');
        const emailInput = bookingForm.querySelector('input[type="email"]');
        const treatmentInput = bookingForm.querySelector("select");
        const dateInput = bookingForm.querySelector('input[type="date"]');
        const button = bookingForm.querySelector('button[type="submit"]');

        let valid = true;

        // Reset previous errors
        [nameInput, phoneInput, emailInput, treatmentInput, dateInput]
            .forEach(input => {
                input.style.border = "1px solid rgba(255,255,255,.2)";
            });

        // Check required fields
        const inputs = [
            nameInput,
            phoneInput,
            emailInput,
            treatmentInput,
            dateInput
        ];

        inputs.forEach(input => {

            if (!input.value.trim()) {
                valid = false;
                input.style.border = "1px solid #ef4444";
            }

        });

        // Validate email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (emailInput.value.trim() && !emailPattern.test(emailInput.value.trim())) {
            valid = false;
            emailInput.style.border = "1px solid #ef4444";
        }

        // Validate phone number
        const phoneDigits = phoneInput.value.replace(/\D/g, "");

        if (phoneInput.value.trim() && phoneDigits.length < 7) {
            valid = false;
            phoneInput.style.border = "1px solid #ef4444";
        }

        // Show validation error
        if (!valid) {

            button.innerHTML = "Please check your details";
            button.style.background = "linear-gradient(90deg,#ef4444,#dc2626)";

            setTimeout(() => {

                button.innerHTML = `
                    Book Consultation
                    <i data-lucide="arrow-right"></i>
                `;

                button.style.background = "linear-gradient(90deg,#2563eb,#06b6d4)";

                lucide.createIcons();

            }, 2500);

            return;

        }

        // Demo success message
        button.innerHTML = "Appointment Requested ✓";
        button.style.background = "linear-gradient(90deg,#16a34a,#22c55e)";

        bookingForm.reset();

        setTimeout(() => {

            button.innerHTML = `
                Book Consultation
                <i data-lucide="arrow-right"></i>
            `;

            button.style.background = "linear-gradient(90deg,#2563eb,#06b6d4)";

            lucide.createIcons();

        }, 4000);

    });

}


/* ==========================================
   PREMIUM SCROLL REVEAL
========================================== */

const reveals = document.querySelectorAll(
".reveal, .reveal-left, .reveal-right, .reveal-scale"
);

const revealOnScroll = () => {

    const trigger = window.innerHeight * 0.85;

    reveals.forEach(item => {

        const top = item.getBoundingClientRect().top;

        if(top < trigger){

            item.classList.add("active");

        }

    });

};

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();