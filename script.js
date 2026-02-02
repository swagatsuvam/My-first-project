// ===== DOM Elements =====
const loader = document.getElementById("loader");
const navbar = document.getElementById("navbar");
const navMenu = document.getElementById("nav-menu");
const navToggle = document.getElementById("nav-toggle");
const navClose = document.getElementById("nav-close");
const navLinks = document.querySelectorAll(".nav-link");
const typedText = document.getElementById("typed-text");
const particles = document.getElementById("particles");
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const projectModal = document.getElementById("project-modal");
const modalClose = document.getElementById("modal-close");
const projectModalBtns = document.querySelectorAll(".project-modal-btn");
const contactForm = document.getElementById("contact-form");
const successModal = document.getElementById("success-modal");
const successClose = document.getElementById("success-close");
const backToTop = document.getElementById("back-to-top");
const skillItems = document.querySelectorAll(".skill-item");

// ===== Project Data =====
const projectsData = {
  1: {
    title: "E-Commerce Platform",
    category: "Web Application",
    description:
      "A comprehensive e-commerce solution featuring a modern shopping experience with secure payment processing, inventory management, and order tracking. Built with scalability and performance in mind.",
    tech: ["React", "Node.js", "MongoDB", "Stripe", "Redux", "Express"],
    features: [
      "User authentication and authorization",
      "Product catalog with advanced filtering",
      "Shopping cart and wishlist functionality",
      "Secure payment integration with Stripe",
      "Order tracking and history",
      "Admin dashboard for inventory management",
    ],
    demo: "#",
    github: "#",
  },
  2: {
    title: "Fitness Tracker",
    category: "Mobile App",
    description:
      "A comprehensive fitness application that helps users track their workouts, monitor calorie intake, and achieve their health goals. Features personalized workout plans and progress visualization.",
    tech: ["React Native", "Firebase", "Redux", "Chart.js", "Expo"],
    features: [
      "Personalized workout plans",
      "Calorie and nutrition tracking",
      "Progress charts and statistics",
      "Exercise library with video guides",
      "Social features and challenges",
      "Apple Health / Google Fit integration",
    ],
    demo: "#",
    github: "#",
  },
  3: {
    title: "Dashboard Design",
    category: "UI/UX Design",
    description:
      "A modern analytics dashboard design with comprehensive data visualization components. Created with focus on usability, accessibility, and beautiful aesthetics.",
    tech: ["Figma", "Adobe XD", "Prototyping", "Design System", "Illustration"],
    features: [
      "Interactive data visualization",
      "Customizable widgets and layouts",
      "Dark and light theme support",
      "Responsive design for all devices",
      "Comprehensive design system",
      "Accessibility compliant (WCAG 2.1)",
    ],
    demo: "#",
    github: "#",
  },
  4: {
    title: "Real-time Chat App",
    category: "Web Application",
    description:
      "A feature-rich instant messaging platform with real-time communication, file sharing, and group chat capabilities. Built for seamless and secure communication.",
    tech: ["Vue.js", "Socket.io", "Express", "MongoDB", "Redis", "WebRTC"],
    features: [
      "Real-time messaging with typing indicators",
      "Group chats and channels",
      "File and media sharing",
      "Voice and video calls",
      "End-to-end encryption",
      "Message search and history",
    ],
    demo: "#",
    github: "#",
  },
  5: {
    title: "Task Management",
    category: "Web Application",
    description:
      "A collaborative project management tool featuring kanban boards, task tracking, and team collaboration features. Designed to boost productivity and streamline workflows.",
    tech: ["React", "TypeScript", "PostgreSQL", "GraphQL", "Docker", "AWS"],
    features: [
      "Kanban boards with drag-and-drop",
      "Task assignments and deadlines",
      "Team collaboration and comments",
      "Time tracking and reporting",
      "Integration with popular tools",
      "Custom workflows and automation",
    ],
    demo: "#",
    github: "#",
  },
  6: {
    title: "Travel Website",
    category: "UI/UX Design",
    description:
      "A stunning travel booking website design with immersive visuals and intuitive user experience. Focused on inspiring wanderlust and simplifying trip planning.",
    tech: ["HTML5", "CSS3", "JavaScript", "GSAP", "Swiper.js"],
    features: [
      "Immersive hero sections with parallax",
      "Interactive destination explorer",
      "Smooth animations and transitions",
      "Mobile-first responsive design",
      "Booking flow optimization",
      "User reviews and ratings",
    ],
    demo: "#",
    github: "#",
  },
};

// ===== Loader =====
window.addEventListener("load", () => {
  setTimeout(() => {
    loader.classList.add("hidden");
    document.body.style.overflow = "auto";
  }, 1500);
});

// ===== Typing Effect =====
const titles = [
  "Full Stack Developer",
  "UI/UX Designer",
  "Problem Solver",
  "Tech Enthusiast",
];
let titleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 100;

function typeEffect() {
  const currentTitle = titles[titleIndex];

  if (isDeleting) {
    typedText.textContent = currentTitle.substring(0, charIndex - 1);
    charIndex--;
    typeSpeed = 50;
  } else {
    typedText.textContent = currentTitle.substring(0, charIndex + 1);
    charIndex++;
    typeSpeed = 100;
  }

  if (!isDeleting && charIndex === currentTitle.length) {
    isDeleting = true;
    typeSpeed = 2000; // Pause at end
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    titleIndex = (titleIndex + 1) % titles.length;
    typeSpeed = 500; // Pause before typing new word
  }

  setTimeout(typeEffect, typeSpeed);
}

// Start typing effect
setTimeout(typeEffect, 1000);

// ===== Particles Animation =====
function createParticles() {
  const particleCount = 50;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div");
    particle.classList.add("particle");

    // Random position and animation
    particle.style.left = Math.random() * 100 + "%";
    particle.style.animationDuration = Math.random() * 20 + 10 + "s";
    particle.style.animationDelay = Math.random() * 10 + "s";
    particle.style.width = Math.random() * 4 + 2 + "px";
    particle.style.height = particle.style.width;

    particles.appendChild(particle);
  }
}

createParticles();

// ===== Navbar Scroll Effect =====
let lastScrollY = window.scrollY;

window.addEventListener("scroll", () => {
  const currentScrollY = window.scrollY;

  // Add/remove scrolled class
  if (currentScrollY > 100) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  lastScrollY = currentScrollY;

  // Update active nav link based on scroll position
  updateActiveNavLink();

  // Show/hide back to top button
  if (currentScrollY > 500) {
    backToTop.classList.add("visible");
  } else {
    backToTop.classList.remove("visible");
  }

  // Animate skill bars on scroll
  animateSkillBars();
});

// ===== Mobile Navigation =====
navToggle.addEventListener("click", () => {
  navMenu.classList.add("active");
  document.body.style.overflow = "hidden";
});

navClose.addEventListener("click", () => {
  navMenu.classList.remove("active");
  document.body.style.overflow = "auto";
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    document.body.style.overflow = "auto";
  });
});

// Close menu when clicking outside
document.addEventListener("click", (e) => {
  if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
    navMenu.classList.remove("active");
    document.body.style.overflow = "auto";
  }
});

// ===== Active Navigation Link =====
function updateActiveNavLink() {
  const sections = document.querySelectorAll("section[id]");
  const scrollY = window.scrollY;

  sections.forEach((section) => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute("id");
    const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      navLinks.forEach((link) => link.classList.remove("active"));
      if (navLink) navLink.classList.add("active");
    }
  });
}

// ===== Smooth Scroll for Navigation Links =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      const offsetTop = target.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  });
});

// ===== Skill Bars Animation =====
function animateSkillBars() {
  skillItems.forEach((item) => {
    const rect = item.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight - 100;

    if (isVisible && !item.classList.contains("animate")) {
      item.classList.add("animate");
    }
  });
}

// Initial check for skill bars
setTimeout(animateSkillBars, 500);

// ===== Projects Filter =====
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Update active button
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;

    projectCards.forEach((card) => {
      const category = card.dataset.category;

      if (filter === "all" || category === filter) {
        card.classList.remove("hidden");
        card.style.animation = "fadeInUp 0.5s ease forwards";
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

// ===== Project Modal =====
projectModalBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const projectId = btn.dataset.project;
    const project = projectsData[projectId];

    if (project) {
      // Update modal content
      document.querySelector(".modal-category").textContent = project.category;
      document.querySelector(".modal-title").textContent = project.title;
      document.querySelector(".modal-description").textContent =
        project.description;

      // Update tech list
      const techList = document.querySelector(".modal-tech-list");
      techList.innerHTML = project.tech
        .map((tech) => `<span>${tech}</span>`)
        .join("");

      // Update features list
      const featuresList = document.querySelector(".modal-features-list");
      featuresList.innerHTML = project.features
        .map((feature) => `<li>${feature}</li>`)
        .join("");

      // Update buttons
      const modalBtns = document.querySelectorAll(".modal-buttons .btn");
      modalBtns[0].href = project.demo;
      modalBtns[1].href = project.github;

      // Show modal
      projectModal.classList.add("active");
      document.body.style.overflow = "hidden";
    }
  });
});

modalClose.addEventListener("click", () => {
  projectModal.classList.remove("active");
  document.body.style.overflow = "auto";
});

projectModal.addEventListener("click", (e) => {
  if (e.target === projectModal) {
    projectModal.classList.remove("active");
    document.body.style.overflow = "auto";
  }
});

// ===== Contact Form Validation =====
const validators = {
  name: (value) => {
    if (!value.trim()) return "Name is required";
    if (value.trim().length < 2) return "Name must be at least 2 characters";
    if (!/^[a-zA-Z\s]+$/.test(value)) return "Name can only contain letters";
    return "";
  },
  email: (value) => {
    if (!value.trim()) return "Email is required";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) return "Please enter a valid email address";
    return "";
  },
  subject: (value) => {
    if (!value.trim()) return "Subject is required";
    if (value.trim().length < 5) return "Subject must be at least 5 characters";
    return "";
  },
  message: (value) => {
    if (!value.trim()) return "Message is required";
    if (value.trim().length < 10)
      return "Message must be at least 10 characters";
    return "";
  },
};

// Real-time validation
const formInputs = contactForm.querySelectorAll("input, textarea");

formInputs.forEach((input) => {
  input.addEventListener("input", () => {
    validateField(input);
  });

  input.addEventListener("blur", () => {
    validateField(input);
  });
});

function validateField(input) {
  const name = input.name;
  const value = input.value;
  const errorElement = document.getElementById(`${name}-error`);
  const inputWrapper = input.closest(".input-wrapper");

  const error = validators[name](value);

  if (error) {
    errorElement.textContent = error;
    inputWrapper.classList.add("error");
    return false;
  } else {
    errorElement.textContent = "";
    inputWrapper.classList.remove("error");
    return true;
  }
}

function validateForm() {
  let isValid = true;

  formInputs.forEach((input) => {
    if (!validateField(input)) {
      isValid = false;
    }
  });

  return isValid;
}

// Form submission
contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!validateForm()) {
    // Shake animation for invalid form
    contactForm.classList.add("shake");
    setTimeout(() => contactForm.classList.remove("shake"), 500);
    return;
  }

  const submitBtn = contactForm.querySelector(".btn-submit");
  const originalText = submitBtn.innerHTML;

  // Show loading state
  submitBtn.innerHTML =
    '<span>Sending...</span><i class="fas fa-spinner fa-spin"></i>';
  submitBtn.disabled = true;

  // Simulate form submission (replace with actual API call)
  try {
    await simulateFormSubmission();

    // Show success modal
    successModal.classList.add("active");
    document.body.style.overflow = "hidden";

    // Reset form
    contactForm.reset();
    formInputs.forEach((input) => {
      const inputWrapper = input.closest(".input-wrapper");
      inputWrapper.classList.remove("error");
    });
  } catch (error) {
    alert("An error occurred. Please try again later.");
  } finally {
    // Reset button
    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;
  }
});

function simulateFormSubmission() {
  return new Promise((resolve) => {
    setTimeout(resolve, 2000);
  });
}

// Success modal close
successClose.addEventListener("click", () => {
  successModal.classList.remove("active");
  document.body.style.overflow = "auto";
});

successModal.addEventListener("click", (e) => {
  if (e.target === successModal) {
    successModal.classList.remove("active");
    document.body.style.overflow = "auto";
  }
});

// ===== Back to Top =====
backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// ===== Scroll Animations =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, observerOptions);

// Observe elements with fade-in class
document
  .querySelectorAll(".about-card, .skill-item, .project-card, .contact-card")
  .forEach((el) => {
    el.classList.add("fade-in");
    observer.observe(el);
  });

// ===== Keyboard Navigation =====
document.addEventListener("keydown", (e) => {
  // Close modals with Escape key
  if (e.key === "Escape") {
    if (projectModal.classList.contains("active")) {
      projectModal.classList.remove("active");
      document.body.style.overflow = "auto";
    }
    if (successModal.classList.contains("active")) {
      successModal.classList.remove("active");
      document.body.style.overflow = "auto";
    }
    if (navMenu.classList.contains("active")) {
      navMenu.classList.remove("active");
      document.body.style.overflow = "auto";
    }
  }
});

// ===== Prevent Flash of Unstyled Content =====
document.documentElement.classList.add("js-loaded");

// ===== Add CSS Animation for Form Shake =====
const style = document.createElement("style");
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
    
    .shake {
        animation: shake 0.5s ease-in-out;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// ===== Console Easter Egg =====
console.log(
  "%c Welcome to my Portfolio! 🚀",
  "font-size: 24px; font-weight: bold; color: #6c63ff;",
);
console.log(
  "%c Built with ❤️ using HTML, CSS & JavaScript",
  "font-size: 14px; color: #b4b4c4;",
);
console.log(
  "%c Feel free to explore the code!",
  "font-size: 14px; color: #4ecdc4;",
);