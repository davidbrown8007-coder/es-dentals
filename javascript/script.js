// ==========================================
// MOBILE MENU
// ==========================================

const menuBtn = document.getElementById("menuBtn");
const closeBtn = document.getElementById("closeBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", () => {
    mobileMenu.classList.add("active");
});

closeBtn.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
});

// Close menu when a link is clicked

document.querySelectorAll(".mobile-menu a").forEach(link => {

    link.addEventListener("click", () => {

        mobileMenu.classList.remove("active");

    });

});

// ==========================================
// STICKY NAVBAR
// ==========================================

const navbar = document.querySelector(".navbar");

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

// ==================================================
// WHY CHOOSE US SCROLL ANIMATION
// ==================================================

const whyCards = document.querySelectorAll(".why-card");
const whyContent = document.querySelector(".why-content");


const whyObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.2
});


// Observe text

if(whyContent){

    whyObserver.observe(whyContent);

}


// Observe cards

whyCards.forEach(card=>{

    whyObserver.observe(card);

});

// ==================================================
// TREATMENT PROCESS SCROLL ANIMATION
// ==================================================

const processCards = document.querySelectorAll(".process-card");


const processObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.2
});


processCards.forEach(card=>{

    processObserver.observe(card);

});


// ==================================================
// DENTISTS SECTION SCROLL ANIMATION
// ==================================================

const dentistCards = document.querySelectorAll(".dentist-card");


const dentistObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{

    threshold:0.2

});



dentistCards.forEach(card=>{

    dentistObserver.observe(card);

});


// ==================================================
// SMILE TRANSFORMATIONS SCROLL ANIMATION
// ==================================================

const transformationCards = document.querySelectorAll(".transformation-card");


const transformationObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{

    threshold:0.2

});



transformationCards.forEach(card=>{

    transformationObserver.observe(card);

});


// ==================================================
// TESTIMONIAL AUTO SLIDER
// ==================================================

const slides = document.querySelectorAll(".testimonial-slide");

const dots = document.querySelectorAll(".dot");


let currentSlide = 0;



function showSlide(index){


    slides.forEach((slide)=>{

        slide.classList.remove("active");

    });



    dots.forEach((dot)=>{

        dot.classList.remove("active");

    });



    slides[index].classList.add("active");

    dots[index].classList.add("active");


}




function nextSlide(){


    currentSlide++;


    if(currentSlide >= slides.length){

        currentSlide = 0;

    }


    showSlide(currentSlide);


}




let testimonialTimer = setInterval(nextSlide,4000);





// Dot Click Navigation


dots.forEach((dot,index)=>{


    dot.addEventListener("click",()=>{


        currentSlide = index;


        showSlide(currentSlide);



        clearInterval(testimonialTimer);



        testimonialTimer = setInterval(nextSlide,4000);


    });


});

// ==================================================
// BOOKING FORM VALIDATION
// ==================================================

const bookingForm = document.querySelector("#booking form");


if(bookingForm){

    bookingForm.addEventListener("submit",(e)=>{


        e.preventDefault();



        const inputs = bookingForm.querySelectorAll(
            "input, select"
        );


        let valid = true;



        inputs.forEach(input=>{


            if(input.value.trim() === ""){


                valid = false;


                input.style.border =
                "1px solid #ef4444";


            } else {


                input.style.border =
                "1px solid rgba(255,255,255,.2)";


            }


        });





        if(!valid){


            const button = bookingForm.querySelector("button");


            button.innerHTML =
            `
            Please fill all fields
            `;


            button.style.background =
            "linear-gradient(90deg,#ef4444,#dc2626)";



            setTimeout(()=>{


                button.innerHTML =
                `
                Book Consultation
                <i data-lucide="arrow-right"></i>
                `;


                button.style.background =
                "linear-gradient(90deg,#2563eb,#06b6d4)";


                lucide.createIcons();


            },2500);



            return;


        }






        // SUCCESS


        const button = bookingForm.querySelector("button");


        button.innerHTML =
        `
        Appointment Requested ✓
        `;



        button.style.background =
        "linear-gradient(90deg,#16a34a,#22c55e)";



        bookingForm.reset();




        setTimeout(()=>{


            button.innerHTML =
            `
            Book Consultation
            <i data-lucide="arrow-right"></i>
            `;


            button.style.background =
            "linear-gradient(90deg,#2563eb,#06b6d4)";


            lucide.createIcons();


        },4000);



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