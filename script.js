// ================= SAFE HELPERS =================
const hasGSAP = typeof gsap !== "undefined";

// ================= LOADER =================
function hideLoader() {
    const loader = document.getElementById("loader");
    if (!loader) return;
    if (hasGSAP) {
        gsap.to(loader, {
            opacity: 0,
            duration: 1,
            delay: 1,
            onComplete: () => (loader.style.display = "none")
        });
    } else {
        loader.style.display = "none";
    }
}
window.addEventListener("load", hideLoader);
// Fallback: never let the loader block the page
setTimeout(() => {
    const loader = document.getElementById("loader");
    if (loader) loader.style.display = "none";
}, 5000);

// ================= TYPING EFFECT =================
if (typeof Typed !== "undefined") {
    new Typed(".typing-text", {
        strings: ["Game Developer", "UI/UX Enthusiast", "Creative Technologist"],
        typeSpeed: 70,
        backSpeed: 40,
        loop: true
    });
}

// ================= MOBILE MENU =================
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Close menu when a link is clicked
navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("active"));
});

// Close menu when clicking outside
document.addEventListener("click", (e) => {
    if (!navLinks.contains(e.target) && !menuBtn.contains(e.target)) {
        navLinks.classList.remove("active");
    }
});

// ================= HERO ANIMATION =================
if (hasGSAP) {
    gsap.from(".hero-left", { y: 80, opacity: 0, duration: 1.2, delay: 1.2 });
    gsap.from(".hero-right", { x: 100, opacity: 0, duration: 1.2, delay: 1.5 });
}

// ================= 3D TILT (desktop only) =================
const heroImg = document.querySelector(".hero-right img");
if (typeof VanillaTilt !== "undefined" && heroImg && window.innerWidth > 900) {
    VanillaTilt.init(heroImg, { max: 15, speed: 400, glare: true, "max-glare": 0.3 });
}

// ================= SMOOTH SCROLL =================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function(e) {
        const target = document.querySelector(this.getAttribute("href"));
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
    });
});

// ================= SECTION FADE-IN =================
if (hasGSAP && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray(".section, .experience").forEach((sec) => {
        gsap.fromTo(
            sec, { opacity: 0, y: 60 }, {
                opacity: 1,
                y: 0,
                duration: 0.9,
                scrollTrigger: {
                    trigger: sec,
                    start: "top 85%",
                    once: true
                }
            }
        );
    });
}

// ================= ACTIVE NAV LINK (scrollspy) =================
const spySections = document.querySelectorAll("section[id]");
const spyLinks = document.querySelectorAll('.nav-links a[href^="#"]');

const spyObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                spyLinks.forEach((l) =>
                    l.classList.toggle("active-link", l.getAttribute("href") === "#" + entry.target.id)
                );
            }
        });
    }, { rootMargin: "-40% 0px -55% 0px" }
);
spySections.forEach((s) => spyObserver.observe(s));

// ================= CONTACT FORM =================
const contactForm = document.getElementById("contact-form");
const contactStatus = document.getElementById("contact-status");
const contactSubmit = document.getElementById("contact-submit");

contactForm.addEventListener("submit", async(event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const originalButton = contactSubmit.innerHTML;
    contactSubmit.disabled = true;
    contactSubmit.innerHTML = '<span>Sending...</span><i class="ri-loader-4-line"></i>';
    contactStatus.className = "contact-status";
    contactStatus.textContent = "";

    try {
        const formData = Object.fromEntries(new FormData(contactForm).entries());

        const response = await fetch("https://formsubmit.co/ajax/sankasithum24@gmail.com", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(formData)
        });

        const result = await response.json();
        if (!response.ok || result.success === "false" || result.success === false) {
            throw new Error("The email service could not accept your message.");
        }

        contactStatus.textContent = "Your message has been submitted successfully! Thank you for contacting me.";
        contactStatus.className = "contact-status success";
        contactForm.reset();
    } catch (error) {
        contactStatus.textContent =
            "Sorry, your message could not be submitted. Please try again later or contact me through LinkedIn.";
        contactStatus.className = "contact-status error";
        console.error("Contact form submission failed:", error);
    } finally {
        contactSubmit.disabled = false;
        contactSubmit.innerHTML = originalButton;
    }
});

// ================= PROJECT VIDEO MODAL =================
const videoModal = document.getElementById("project-video-modal");
const demoVideo = document.getElementById("project-demo-video");
const closeVideoButton = document.getElementById("video-modal-close");
const projectVideoButtons = document.querySelectorAll(".view-project-btn");
let lastVideoButton = null;

function openProjectVideo(videoPath) {
    demoVideo.src = videoPath;
    videoModal.classList.add("active");
    videoModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    const p = demoVideo.play();
    if (p !== undefined) p.catch(() => {});
    closeVideoButton.focus();
}

function closeProjectVideo() {
    demoVideo.pause();
    demoVideo.removeAttribute("src");
    demoVideo.load();
    videoModal.classList.remove("active");
    videoModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastVideoButton) lastVideoButton.focus();
}

projectVideoButtons.forEach((button) => {
    button.addEventListener("click", () => {
        lastVideoButton = button;
        openProjectVideo(button.dataset.video);
    });
});

// Image links that should open a video instead of a page
document.querySelectorAll("a.project-image[data-video]").forEach((link) => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        lastVideoButton = link;
        openProjectVideo(link.dataset.video);
    });
});

closeVideoButton.addEventListener("click", closeProjectVideo);
videoModal.addEventListener("click", (e) => {
    if (e.target === videoModal) closeProjectVideo();
});
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && videoModal.classList.contains("active")) closeProjectVideo();
});