/* -------------------------------------------------------------
   JAVASCRIPT LOGIC FOR ALEX RIVERA PORTFOLIO
   Features: Theme Switcher, Custom Cursor, Dynamic Typing,
             IntersectionObservers, Stats Counter, Form Validation,
             Project Filter & Dynamic Details Modal.
   ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
    // Re-initialize Lucide icons
    lucide.createIcons();

    // ==========================================
    // 1. DYNAMIC THEME SWITCHER
    // ==========================================
    const body = document.body;
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    
    // Check saved theme or system preference
    const savedTheme = localStorage.getItem('portfolio-theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'light' || (!savedTheme && !systemPrefersDark)) {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
    } else {
        body.classList.remove('light-theme');
        body.classList.add('dark-theme');
    }

    themeToggleBtn.addEventListener('click', () => {
        if (body.classList.contains('dark-theme')) {
            body.classList.replace('dark-theme', 'light-theme');
            localStorage.setItem('portfolio-theme', 'light');
        } else {
            body.classList.replace('light-theme', 'dark-theme');
            localStorage.setItem('portfolio-theme', 'dark');
        }
    });

    // ==========================================
    // 2. CUSTOM CURSOR & GLOW TRACKING
    // ==========================================
    const cursorOuter = document.getElementById('customCursor');
    const cursorInner = document.getElementById('customCursorDot');
    const glowBlobs = document.querySelectorAll('.bg-gradient-glow');

    let mouseX = 0, mouseY = 0;
    let outerX = 0, outerY = 0;
    let isMoving = false;

    // Follow mouse coordinates
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Show cursor elements on first movement
        if (!isMoving) {
            cursorOuter.style.opacity = '1';
            cursorInner.style.opacity = '1';
            isMoving = true;
        }

        // Fast tracking for inner dot
        cursorInner.style.left = `${mouseX}px`;
        cursorInner.style.top = `${mouseY}px`;

        // Subtle interactive movement of the background glow blobs
        glowBlobs.forEach((blob, index) => {
            const speed = (index + 1) * 0.015;
            const xOffset = (window.innerWidth / 2 - mouseX) * speed;
            const yOffset = (window.innerHeight / 2 - mouseY) * speed;
            blob.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
        });
    });

    // Inertial lag rendering for outer cursor circle
    function updateCursor() {
        const easing = 0.15;
        outerX += (mouseX - outerX) * easing;
        outerY += (mouseY - outerY) * easing;

        cursorOuter.style.left = `${outerX}px`;
        cursorOuter.style.top = `${outerY}px`;

        requestAnimationFrame(updateCursor);
    }
    updateCursor();

    // Hover states for links and buttons
    const interactiveElements = document.querySelectorAll('a, button, input, textarea, .project-card, .tab-btn, .skill-badge');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorOuter.classList.add('hovered');
            cursorInner.classList.add('hovered');
        });
        el.addEventListener('mouseleave', () => {
            cursorOuter.classList.remove('hovered');
            cursorInner.classList.remove('hovered');
        });
    });

    // Hidden cursor when mouse leaves window
    document.addEventListener('mouseleave', () => {
        cursorOuter.style.opacity = '0';
        cursorInner.style.opacity = '0';
        isMoving = false;
    });

    // ==========================================
    // 3. HEADER NAV COLLAPSE & SCROLL
    // ==========================================
    const header = document.getElementById('header');
    const backToTopBtn = document.getElementById('backToTopBtn');

    window.addEventListener('scroll', () => {
        const scrollPos = window.scrollY;
        
        // Shrink Nav bar
        if (scrollPos > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Show back to top button
        if (scrollPos > 500) {
            backToTopBtn.classList.add('active');
        } else {
            backToTopBtn.classList.remove('active');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ==========================================
    // 4. MOBILE DRAWER NAVIGATION
    // ==========================================
    const mobileToggleBtn = document.getElementById('mobileToggleBtn');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const drawerOverlay = document.getElementById('drawerOverlay');
    const closeDrawerItems = document.querySelectorAll('.close-drawer');

    function openMobileMenu() {
        mobileDrawer.classList.add('open');
        drawerOverlay.classList.add('active');
        body.style.overflow = 'hidden'; // Lock scrolling
    }

    function closeMobileMenu() {
        mobileDrawer.classList.remove('open');
        drawerOverlay.classList.add('active'); // Transition out
        setTimeout(() => drawerOverlay.classList.remove('active'), 300);
        body.style.overflow = 'auto'; // Restore scrolling
    }

    mobileToggleBtn.addEventListener('click', openMobileMenu);
    drawerOverlay.addEventListener('click', closeMobileMenu);
    closeDrawerItems.forEach(item => item.addEventListener('click', closeMobileMenu));

    // ==========================================
    // 5. HERO TYPING TEXT EFFECT
    // ==========================================
    const typingSpan = document.getElementById('typingEffect');
    const roles = ["modern websites.", "interactive dashboards.", "mobile interfaces.", "delightful UX designs."];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeEffect() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            charIndex--;
            typingSpeed = 50; // Deleting speed is faster
        } else {
            charIndex++;
            typingSpeed = 100;
        }

        typingSpan.textContent = currentRole.substring(0, charIndex);

        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            typingSpeed = 2000; // Pause at full word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500; // Pause before typing next word
        }

        setTimeout(typeEffect, typingSpeed);
    }
    setTimeout(typeEffect, 1000);

    // ==========================================
    // 6. SCROLL SPY ACTIVE NAV LINK
    // ==========================================
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    const drawerLinks = document.querySelectorAll('.drawer-link');

    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px', // Trigger when section occupies core viewport area
        threshold: 0
    };

    const spyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                
                // Update Desktop Links
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });

                // Update Drawer Links
                drawerLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => spyObserver.observe(section));

    // ==========================================
    // 7. ABOUT TABS INTERACTION
    // ==========================================
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');

            tabButtons.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));

            btn.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });

    // ==========================================
    // 8. INTERACTIVE STATS & SKILLS PROGRESS ANIMATIONS
    // ==========================================
    const statsSection = document.querySelector('.about-section');
    const statNumbers = document.querySelectorAll('.stat-number');
    let statsAnimated = false;

    const skillsSection = document.querySelector('.skills-section');
    const progressFills = document.querySelectorAll('.progress-bar-fill');
    let skillsAnimated = false;

    // Counter animation for stats
    function animateStats() {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            let current = 0;
            const duration = 1500; // 1.5s
            const increment = target / (duration / 16); // ~60fps
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    stat.textContent = target + (target === 99 || target === 25 || target === 15 ? '+' : '');
                    clearInterval(timer);
                } else {
                    stat.textContent = Math.floor(current);
                }
            }, 16);
        });
    }

    // Trigger skills bar filling
    function animateSkills() {
        progressFills.forEach(fill => {
            const targetPercent = fill.getAttribute('data-progress');
            fill.style.width = targetPercent;
        });
    }

    // Single scroll listener for elements entering view
    const triggerObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target === statsSection && !statsAnimated) {
                    animateStats();
                    statsAnimated = true;
                }
                if (entry.target === skillsSection && !skillsAnimated) {
                    animateSkills();
                    skillsAnimated = true;
                }
            }
        });
    }, { threshold: 0.2 });

    if (statsSection) triggerObserver.observe(statsSection);
    if (skillsSection) triggerObserver.observe(skillsSection);

    // ==========================================
    // 9. PORTFOLIO FILTERING
    // ==========================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                // Dynamic animation transitions
                card.style.transform = 'scale(0.85)';
                card.style.opacity = '0';
                
                setTimeout(() => {
                    if (filterValue === 'all' || category === filterValue) {
                        card.style.display = 'flex';
                        setTimeout(() => {
                            card.style.transform = 'scale(1)';
                            card.style.opacity = '1';
                        }, 50);
                    } else {
                        card.style.display = 'none';
                    }
                }, 300);
            });
        });
    });

    // ==========================================
    // 10. PROJECTS DETAIL MODAL
    // ==========================================
    const projectModal = document.getElementById('projectModal');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalOverlay = document.getElementById('modalOverlay');
    const modalBody = document.getElementById('modalBody');

    // Portfolio details database
    const projectsData = {
        proj1: {
            title: "ApexAnalytics SaaS Dashboard",
            category: "Frontend Web Application",
            image: "assets/project1.jpg",
            client: "PixelCraft Internal Project",
            duration: "2 Months",
            techStack: ["HTML5", "Vanilla CSS", "JavaScript ES6+", "Chart.js Library", "GitHub pages"],
            description: "ApexAnalytics is a full-featured premium SaaS dashboard layout created with CSS flex grids, animations, and fully customizable parameters. It delivers lightweight data rendering models and implements visual responsiveness.",
            features: [
                "Full Dark/Light theme switching capabilities.",
                "Custom chart renders tracking live sales, transactions, and site conversions.",
                "Glassmorphism container designs styled specifically for web performance metrics.",
                "Fully interactive navigation layouts with sliding animations."
            ],
            demoUrl: "#",
            repoUrl: "#"
        },
        proj2: {
            title: "VigorTrack Fitness App",
            category: "Mobile Design Presentation",
            image: "assets/project2.jpg",
            client: "TechFlow Labs Research",
            duration: "1.5 Months",
            techStack: ["Figma", "UI/UX Architecture", "Asset Management", "Motion Prototyping"],
            description: "VigorTrack represents a highly curated fitness visual system. It targets modern mobile users who need zero friction to view calorie metrics, step progressions, cardiovascular updates, and custom physical workout templates.",
            features: [
                "Radial gauges visual representation for step targets.",
                "Neomorphic cards reflecting calorie logs.",
                "Interactive user flow maps that make editing metrics quick and clean.",
                "Optimized high-density mobile presentation viewports."
            ],
            demoUrl: "#",
            repoUrl: "#"
        },
        proj3: {
            title: "OmniMind Intelligent Agent",
            category: "AI Chat / Full-Stack Integration",
            image: "assets/project3.jpg",
            client: "Personal Project",
            duration: "3 Months",
            techStack: ["React", "Next.js Framework", "Node.js", "Express API Router", "OpenAI APIs"],
            description: "OmniMind is a highly modern AI chatbot application. It offers conversational layout states, custom system-level developer prompts, syntax highlighting, markdown rendering, and local thread history caching.",
            features: [
                "Realtime stream decoding of API replies.",
                "Full code editor formatting inside bubble grids.",
                "Thread history sidebar with dynamic search filters.",
                "Voice-to-text input modes using browser audio engines."
            ],
            demoUrl: "#",
            repoUrl: "#"
        }
    };

    function openModal(projectId) {
        const data = projectsData[projectId];
        if (!data) return;

        // Construct HTML content
        let techHTML = '';
        data.techStack.forEach(tech => {
            techHTML += `<span class="tag">${tech}</span>`;
        });

        let featuresHTML = '';
        data.features.forEach(feat => {
            featuresHTML += `<li>${feat}</li>`;
        });

        modalBody.innerHTML = `
            <img src="${data.image}" alt="${data.title}" class="modal-detail-img">
            <h3 class="modal-detail-title">${data.title}</h3>
            <div class="modal-detail-meta">
                <span class="meta-item"><strong>Category:</strong> ${data.category}</span>
                <span class="meta-item"><strong>Duration:</strong> ${data.duration}</span>
                <span class="meta-item"><strong>Client:</strong> ${data.client}</span>
            </div>
            <p class="modal-detail-desc">${data.description}</p>
            <div class="modal-detail-features">
                <h4>Key Implementations</h4>
                <ul class="bullet-list">${featuresHTML}</ul>
            </div>
            <div class="modal-detail-features" style="margin-top: 20px; margin-bottom: 30px;">
                <h4>Technologies Employed</h4>
                <div class="project-tags">${techHTML}</div>
            </div>
            <div class="modal-cta-group">
                <a href="${data.demoUrl}" class="btn btn-primary btn-sm">
                    <span>Live Demonstration</span>
                    <i data-lucide="external-link"></i>
                </a>
                <a href="${data.repoUrl}" class="btn btn-secondary btn-sm">
                    <span>Source Repository</span>
                    <i data-lucide="github"></i>
                </a>
            </div>
        `;

        projectModal.classList.add('open');
        body.style.overflow = 'hidden';
        lucide.createIcons(); // Instantiates icons in modal
    }

    function closeModal() {
        projectModal.classList.remove('open');
        body.style.overflow = 'auto';
    }

    // Attach listeners to all "Explore Details" buttons
    projectCards.forEach(card => {
        const detailsBtn = card.querySelector('.view-details-btn');
        const projId = card.getAttribute('data-project-id');
        
        detailsBtn.addEventListener('click', () => {
            openModal(projId);
        });
    });

    modalCloseBtn.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);

    // ==========================================
    // 11. DYNAMIC CONTACT FORM VALIDATION
    // ==========================================
    const contactForm = document.getElementById('contactForm');
    const contactName = document.getElementById('contactName');
    const contactEmail = document.getElementById('contactEmail');
    const contactSubject = document.getElementById('contactSubject');
    const contactMessage = document.getElementById('contactMessage');
    const formSubmitBtn = document.getElementById('formSubmitBtn');

    // Error components
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const subjectError = document.getElementById('subjectError');
    const messageError = document.getElementById('messageError');

    // Success Modal elements
    const successModal = document.getElementById('successModal');
    const successCloseBtn = document.getElementById('successCloseBtn');
    const successModalOverlay = document.getElementById('successModalOverlay');
    const successUser = document.getElementById('successUser');

    function validateEmail(email) {
        const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }

    function checkInputs() {
        let isValid = true;

        // Check Name
        if (contactName.value.trim() === '') {
            contactName.closest('.form-group').classList.add('error');
            isValid = false;
        } else {
            contactName.closest('.form-group').classList.remove('error');
        }

        // Check Email
        if (contactEmail.value.trim() === '') {
            contactEmail.closest('.form-group').classList.add('error');
            emailError.textContent = "Email is required";
            isValid = false;
        } else if (!validateEmail(contactEmail.value.trim())) {
            contactEmail.closest('.form-group').classList.add('error');
            emailError.textContent = "Enter a valid email address";
            isValid = false;
        } else {
            contactEmail.closest('.form-group').classList.remove('error');
        }

        // Check Subject
        if (contactSubject.value.trim() === '') {
            contactSubject.closest('.form-group').classList.add('error');
            isValid = false;
        } else {
            contactSubject.closest('.form-group').classList.remove('error');
        }

        // Check Message
        if (contactMessage.value.trim() === '') {
            contactMessage.closest('.form-group').classList.add('error');
            isValid = false;
        } else {
            contactMessage.closest('.form-group').classList.remove('error');
        }

        return isValid;
    }

    // Input monitoring to clear errors when user types
    [contactName, contactEmail, contactSubject, contactMessage].forEach(input => {
        input.addEventListener('input', () => {
            if (input.value.trim() !== '') {
                input.closest('.form-group').classList.remove('error');
            }
        });
    });

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        if (checkInputs()) {
            // Show loading state
            formSubmitBtn.classList.add('loading');
            formSubmitBtn.disabled = true;

            // Mocking asynchronous API call
            setTimeout(() => {
                // Update success modal with user's name
                successUser.textContent = contactName.value.trim();
                
                // Show Success Popup
                successModal.classList.add('open');
                body.style.overflow = 'hidden';

                // Reset form states
                contactForm.reset();
                formSubmitBtn.classList.remove('loading');
                formSubmitBtn.disabled = false;
            }, 1800);
        }
    });

    function closeSuccessModal() {
        successModal.classList.remove('open');
        body.style.overflow = 'auto';
    }

    successCloseBtn.addEventListener('click', closeSuccessModal);
    successModalOverlay.addEventListener('click', closeSuccessModal);
});
