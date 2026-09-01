// ========================================
// PORTFOLIO JAVASCRIPT
// ========================================


// 1. NAVBAR ACTIVE LINK
// ========================================

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

    link.addEventListener("click", function () {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});


// 2. SCROLL REVEAL ANIMATION
// ========================================

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },
    {
        threshold: 0.15
    }
);


sections.forEach(section => {
    observer.observe(section);
});


// 3. SKILL ANIMATION
// ========================================

const skills = document.querySelectorAll(".skill");

skills.forEach((skill, index) => {

    skill.style.animationDelay = `${index * 0.1}s`;

});


// 4. PROJECT HOVER EFFECT
// ========================================

const project = document.querySelector(".project-card");

if (project) {

    project.addEventListener("mouseenter", () => {

        project.style.transform = "translateY(-5px)";

    });

    project.addEventListener("mouseleave", () => {

        project.style.transform = "translateY(0)";

    });

}


// 5. CURRENT YEAR IN FOOTER
// ========================================

const footerText = document.querySelector("footer p");

if (footerText) {

    const currentYear = new Date().getFullYear();

    footerText.innerHTML =
        `© ${currentYear} DHARSHAN.S | Frontend Developer`;

}


// 6. SCROLL TO TOP
// ========================================

const topButton = document.createElement("button");

topButton.innerHTML = "↑";

topButton.id = "topButton";

document.body.appendChild(topButton);


topButton.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        topButton.classList.add("show");

    } else {

        topButton.classList.remove("show");

    }

});


// 7. PAGE LOADING ANIMATION
// ========================================

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});