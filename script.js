document.addEventListener('DOMContentLoaded', () => {

    /* ----------------------------------------------------
       CUSTOM MOUSE CURSOR
    ------------------------------------------------------- */
    const cursor = document.getElementById('custom-cursor');
    const cursorDot = document.getElementById('custom-cursor-dot');
    
    // Only initialize custom cursor on devices that support hover (desktops)
    const initCustomCursor = () => {
        if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
            let mouseX = 0, mouseY = 0;
            let cursorX = 0, cursorY = 0;
            
            window.addEventListener('mousemove', (e) => {
                mouseX = e.clientX;
                mouseY = e.clientY;
                
                // Immediately update dot position
                cursorDot.style.left = mouseX + 'px';
                cursorDot.style.top = mouseY + 'px';
            });
            
            // Add smooth delay animation for the outer cursor ring
            const animateCursor = () => {
                const delay = 8; // Lower value = faster follow
                cursorX += (mouseX - cursorX) / delay;
                cursorY += (mouseY - cursorY) / delay;
                
                cursor.style.left = cursorX + 'px';
                cursor.style.top = cursorY + 'px';
                
                requestAnimationFrame(animateCursor);
            };
            animateCursor();
            
            // Add hover effects for interactive elements
            const hoverables = document.querySelectorAll('a, button, .portfolio-item, .social-icon, .skills-filter-btn, .portfolio-filter-btn, input, textarea');
            hoverables.forEach(item => {
                item.addEventListener('mouseenter', () => {
                    cursor.classList.add('hovered');
                });
                item.addEventListener('mouseleave', () => {
                    cursor.classList.remove('hovered');
                });
            });
        } else {
            // Hide custom cursor elements on mobile/tablet
            if (cursor) cursor.style.display = 'none';
            if (cursorDot) cursorDot.style.display = 'none';
        }
    };
    initCustomCursor();

    /* ----------------------------------------------------
       STICKY HEADER & NAV ACTIVE SECTION TRACKER
    ------------------------------------------------------- */
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        // Sticky Header toggle
        if (window.scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
        
        // Active link highlight depending on section in viewport
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 250)) {
                currentSectionId = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    /* ----------------------------------------------------
       MOBILE NAVIGATION MENU TOGGLE
    ------------------------------------------------------- */
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    /* ----------------------------------------------------
       AUTO TYPING ANIMATION (HERO SECTION)
    ------------------------------------------------------- */
    const typingText = document.getElementById('typing-text');
    const roles = ["Software Engineer", "Frontend Developer", "Fullstack Developer"];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeDelay = 100;
    
    const typeEffect = () => {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            // Delete characters
            typingText.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typeDelay = 50; // Delete faster
        } else {
            // Write characters
            typingText.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typeDelay = 120; // Write slower
        }
        
        // Word writing completed
        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            typeDelay = 2000; // Pause at full word
        } 
        // Word deleting completed
        else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length; // Move to next word
            typeDelay = 500; // Small delay before typing next word
        }
        
        setTimeout(typeEffect, typeDelay);
    };
    
    if (typingText) {
        setTimeout(typeEffect, 1000);
    }

    /* ----------------------------------------------------
       INTERACTIVE PARTICLE BACKGROUND (CANVAS)
    ------------------------------------------------------- */
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particlesArray = [];
        let numberOfParticles = 80;
        
        // Track mouse position to draw connecting lines to it
        let mouse = {
            x: null,
            y: null,
            radius: 120
        };
        
        window.addEventListener('mousemove', (event) => {
            mouse.x = event.clientX;
            mouse.y = event.clientY;
        });
        
        window.addEventListener('mouseout', () => {
            mouse.x = null;
            mouse.y = null;
        });
        
        // Handle responsive canvas size
        const setCanvasSize = () => {
            const parent = canvas.parentElement;
            canvas.width = parent.clientWidth;
            canvas.height = parent.clientHeight;
            
            // Adjust particle count depending on screen width
            if (canvas.width < 768) {
                numberOfParticles = 30;
            } else {
                numberOfParticles = 80;
            }
            initParticles();
        };
        
        class Particle {
            constructor(x, y, directionX, directionY, size, color) {
                this.x = x;
                this.y = y;
                this.directionX = directionX;
                this.directionY = directionY;
                this.size = size;
                this.color = color;
            }
            // Draw individual particle
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
                ctx.fillStyle = this.color;
                ctx.fill();
            }
            // Update particle position and bounce off edges
            update() {
                if (this.x > canvas.width || this.x < 0) {
                    this.directionX = -this.directionX;
                }
                if (this.y > canvas.height || this.y < 0) {
                    this.directionY = -this.directionY;
                }
                
                // Add velocity
                this.x += this.directionX;
                this.y += this.directionY;
                
                // Draw particle
                this.draw();
            }
        }
        
        const initParticles = () => {
            particlesArray = [];
            for (let i = 0; i < numberOfParticles; i++) {
                let size = (Math.random() * 2) + 1;
                let x = (Math.random() * ((canvas.width - size * 2) - (size * 2)) + size * 2);
                let y = (Math.random() * ((canvas.height - size * 2) - (size * 2)) + size * 2);
                // Random speeds
                let directionX = (Math.random() * 0.6) - 0.3;
                let directionY = (Math.random() * 0.6) - 0.3;
                let color = 'rgba(0, 245, 160, 0.4)';
                
                particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
            }
        };
        
        // Draw lines connecting particles that are close enough
        const connectParticles = () => {
            let opacityValue = 1;
            for (let a = 0; a < particlesArray.length; a++) {
                for (let b = a; b < particlesArray.length; b++) {
                    let dx = particlesArray[a].x - particlesArray[b].x;
                    let dy = particlesArray[a].y - particlesArray[b].y;
                    let distance = Math.sqrt(dx * dx + dy * dy);
                    
                    if (distance < 110) {
                        opacityValue = 1 - (distance / 110);
                        ctx.strokeStyle = `rgba(0, 245, 160, ${opacityValue * 0.12})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                        ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                        ctx.stroke();
                    }
                }
                
                // Optional: connect particles to mouse position
                if (mouse.x !== null && mouse.y !== null) {
                    // Adjust mouse position relative to canvas container
                    const rect = canvas.getBoundingClientRect();
                    const relativeMouseX = mouse.x - rect.left;
                    const relativeMouseY = mouse.y - rect.top;
                    
                    let dx = particlesArray[a].x - relativeMouseX;
                    let dy = particlesArray[a].y - relativeMouseY;
                    let distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance < mouse.radius) {
                        opacityValue = 1 - (distance / mouse.radius);
                        ctx.strokeStyle = `rgba(112, 0, 255, ${opacityValue * 0.25})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                        ctx.lineTo(relativeMouseX, relativeMouseY);
                        ctx.stroke();
                    }
                }
            }
        };
        
        // Animation Loop
        const animateParticles = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particlesArray.length; i++) {
                particlesArray[i].update();
            }
            connectParticles();
            requestAnimationFrame(animateParticles);
        };
        
        window.addEventListener('resize', setCanvasSize);
        setCanvasSize();
        animateParticles();
    }

    /* ----------------------------------------------------
       SCROLL REVEAL (INTERSECTION OBSERVER) & SKILL LOADER
    ------------------------------------------------------- */
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const skillCards = document.querySelectorAll('.skill-card');
    
    // Animate skill progress bars from 0 to target width
    const loadSkillBars = () => {
        skillCards.forEach(card => {
            const barFill = card.querySelector('.skill-bar-fill');
            if (barFill) {
                const targetWidth = barFill.style.width;
                barFill.style.width = '0%'; // Reset first
                setTimeout(() => {
                    barFill.style.width = targetWidth; // Animate
                }, 100);
            }
        });
    };
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                
                // If the skills section is entering viewport, animate progress bars
                if (entry.target.id === 'skills') {
                    loadSkillBars();
                }
                
                observer.unobserve(entry.target); // Trigger only once
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(el => revealObserver.observe(el));

    /* ----------------------------------------------------
       SKILLS CLASSIFICATION FILTER
    ------------------------------------------------------- */
    const skillFilters = document.querySelectorAll('.skills-filter-btn');
    const skillCardsList = document.querySelectorAll('.skill-card');
    
    skillFilters.forEach(filter => {
        filter.addEventListener('click', () => {
            // Update active filter button state
            skillFilters.forEach(btn => btn.classList.remove('active'));
            filter.classList.add('active');
            
            const cat = filter.getAttribute('data-skill-cat');
            
            skillCardsList.forEach(card => {
                const cardCat = card.getAttribute('data-cat');
                if (cat === 'all' || cardCat === cat) {
                    card.style.display = 'flex';
                    // Trigger tiny entry transition
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    /* ----------------------------------------------------
       PORTFOLIO FILTER
    ------------------------------------------------------- */
    const portfolioFilters = document.querySelectorAll('.portfolio-filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    portfolioFilters.forEach(filter => {
        filter.addEventListener('click', () => {
            // Update active filter button state
            portfolioFilters.forEach(btn => btn.classList.remove('active'));
            filter.classList.add('active');
            
            const group = filter.getAttribute('data-filter');
            
            portfolioItems.forEach(item => {
                const groups = JSON.parse(item.getAttribute('data-groups'));
                if (group === 'all' || groups.includes(group)) {
                    item.style.display = 'flex';
                    // Staggered fade in/scale animation
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(15px) scale(0.97)';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0) scale(1)';
                    }, 100);
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    /* ----------------------------------------------------
       PROJECT DETAIL DATA & MODAL LOGIC
    ------------------------------------------------------- */
    // Detailed description data mapping
    const projectsData = {
        omon: {
            title: "Omon Logistics Dashboard & Landing",
            subtitle: "Commercial Logistics System",
            tech: ["Next.js", "TypeScript", "Tailwind CSS", "REST API", "Zustand"],
            bgClass: "omon-bg",
            desc: "Omon Logistics is an international logistics platform. I designed the responsive landing site and engineered a robust ERP administration panel for tracking orders, managing clients, and updating cargo shipping statuses in real-time.",
            features: [
                "Real-time shipping tracking via customer tracking codes.",
                "Custom administration panel featuring sorting, filtering, and pagination.",
                "Responsive cargo weight and cost estimation calculators.",
                "Zustand state store for user authentication and session cookies."
            ],
            techDetails: [
                "Frontend: Next.js (React Framework), TypeScript, Tailwind CSS.",
                "State Management: Zustand.",
                "API Integrations: Cargo Tracking API, Custom Node.js Back-end APIs."
            ],
            github: "https://github.com/asliddinrashidovich",
            demo: "https://omonlogistics.uz"
        },
        monito: {
            title: "Monito Pet Store UI",
            subtitle: "Modern E-Commerce Portal",
            tech: ["React JS", "Zustand", "Tailwind CSS", "HTML5", "CSS Grid"],
            bgClass: "monito-bg",
            desc: "A highly responsive React application for animal adoption and pet products e-commerce. Focused on rendering responsive layouts, advanced category sorting, and multi-parameter filters (age, color, size, price range).",
            features: [
                "Complex grid layout responsive on all screen viewports.",
                "Instant catalog filtering without page reload using client-side caches.",
                "Detailed pet profile cards and shopping cart drawer module.",
                "Interactive hover animations and slide-in filters."
            ],
            techDetails: [
                "Framework: React JS.",
                "Styling: Tailwind CSS (Custom components).",
                "State Management: Zustand (Cart management & user preference preservation)."
            ],
            github: "https://github.com/asliddinrashidovich/Monito",
            demo: "https://monito-six.vercel.app"
        },
        greenshop: {
            title: "Greenshop Plant Store",
            subtitle: "Clean Plant E-Commerce MVP",
            tech: ["Next.js", "Material UI", "React Context", "CSS Variables"],
            bgClass: "greenshop-bg",
            desc: "Greenshop is a plant store platform developed during my time at NTD Group. It features a complete plant purchasing funnel, checkout gateways, review listings, and custom range sliders.",
            features: [
                "Plant catalog featuring category trees, price sliders, and size tabs.",
                "Full shopping cart state using React Context API.",
                "Dynamic checkout screen with client-side billing validation.",
                "Integration of responsive sliders and testimonial carousels."
            ],
            techDetails: [
                "Technologies: Next.js (Pages router), Material UI, Context API.",
                "Build Tool: Webpack (bundled via Next.js compiler)."
            ],
            github: "https://github.com/asliddinrashidovich/green-shop",
            demo: "https://green-shop-nine-iota.vercel.app"
        },
        telegram: {
            title: "Telegram Chat Web App",
            subtitle: "WebSocket Real-Time Chat Messenger",
            tech: ["React JS", "Node.js", "Express", "Socket.IO", "WebRTC"],
            bgClass: "telegram-bg",
            desc: "A fully working messaging application resembling Telegram. Enabled real-time private messages, group chats, message statuses (sent/read), and image/file attachments using Socket.IO server integrations.",
            features: [
                "Instant messaging with real-time feedback using WebSockets.",
                "Typing indicators ('Asliddin is typing...') and user online statuses.",
                "Room creation logic for custom private groups.",
                "Fully local database storage or Firebase integration for active sessions."
            ],
            techDetails: [
                "Frontend: React JS, Tailwind CSS.",
                "Backend: Node.js, Express, Socket.IO.",
                "Database: MongoDB (Storing message logs and channels)."
            ],
            github: "https://github.com/asliddinrashidovich/telegram",
            demo: "https://telegram-h22w-sepia.vercel.app"
        },
        salaam: {
            title: "Salaam Travel Reservation ERP",
            subtitle: "Commercial Tourism Operator CRM",
            tech: ["React JS", "TypeScript", "Shadcn UI", "TanStack Query", "i18next"],
            bgClass: "salaam-bg",
            desc: "Salaam Travel ERP is an enterprise management platform built at Ibrat Digital. Designed to handle flight reservations, hotel bookings, tour packages, client lists, and payments for tourism agents.",
            features: [
                "Comprehensive client lists with data sorting and custom filters.",
                "Multi-lingual interface supporting English, Uzbek, and Russian via i18next.",
                "Nuqs integration for keeping search filters persistent in URL parameters.",
                "Performance-optimized client data tables loading thousands of records smoothly."
            ],
            techDetails: [
                "Frontend Stack: React, TypeScript, Shadcn UI, Tailwind CSS.",
                "Data Fetching: TanStack Query (React Query) with active cache validation.",
                "Routing & State: Nuqs (URL search parameters State)."
            ],
            github: "https://github.com/asliddinrashidovich",
            demo: "https://github.com/asliddinrashidovich"
        },
        youtube: {
            title: "YouTube Lite Clone",
            subtitle: "Fast Video Feed Aggregator",
            tech: ["React JS", "RapidAPI", "HTML5", "CSS3 Flexbox"],
            bgClass: "youtube-bg",
            desc: "A compact video aggregator application mimicking YouTube. Using RapidAPI, it fetches the actual YouTube video directories, channels, and search keywords, loading feeds in a custom player container.",
            features: [
                "Instant search query bar linked to active RapidAPI YouTube engine.",
                "Inline video player using custom iframe wrappers.",
                "Responsive left navigation panel containing main category list.",
                "Related videos sidebar recommendations."
            ],
            techDetails: [
                "Tech Stack: React JS, Tailwind CSS, Axios.",
                "Third-party API: YouTube v3 API (via RapidAPI)."
            ],
            github: "https://github.com/asliddinrashidovich/youtube-lite-clone",
            demo: "https://heroic-yeot-38b858.netlify.app"
        },
        book: {
            title: "Book Store Web Application",
            subtitle: "Book E-Commerce Aggregator",
            tech: ["React JS", "Redux Toolkit", "Bootstrap", "Zod"],
            bgClass: "book-bg",
            desc: "An e-commerce app centered around listing and selling literature. Featuring Redux state-stores for managing complex items, item counters, cart states, and discount coupon validations.",
            features: [
                "Interactive catalog sorting books by author, genre, and rating.",
                "Global state tracking via Redux Toolkit.",
                "Client-side input verification for order forms using Zod schema.",
                "Responsive checkout summary lists."
            ],
            techDetails: [
                "Framework: React JS.",
                "State Management: Redux Toolkit (RTK).",
                "Styling: Bootstrap & Sass."
            ],
            github: "https://github.com/asliddinrashidovich/book-shopping",
            demo: "https://book-shopping-livid.vercel.app"
        },
        findedu: {
            title: "FindEdu Platform MVP",
            subtitle: "Education Search Engine",
            tech: ["Next.js", "Zustand", "HTML5", "CSS Grid"],
            bgClass: "findedu-bg",
            desc: "Developed during my internship at NTD Group, FindEdu helps students look up universities, schools, training bootcamps, and educational courses inside Uzbekistan, matching them by locations and budgets.",
            features: [
                "Detailed search bars utilizing debounced filters.",
                "Map integration showing institute branch locations.",
                "Interactive course comparison tables.",
                "Responsive design structure optimized for mobile screens."
            ],
            techDetails: [
                "Technologies: Next.js, Zustand, CSS Modules.",
                "API: Custom REST endpoint integrations."
            ],
            github: "https://github.com/asliddinrashidovich/find-edu",
            demo: "https://find-edu-i75x.vercel.app"
        },
        tayyor: {
            title: "Tayyor Biznes Reja Portal",
            subtitle: "Business Template Directory",
            tech: ["React JS", "CSS Modules", "Zustand"],
            bgClass: "tayyor-bg",
            desc: "An MVP platform providing pre-built business plan templates and investment presentations for local entrepreneurs in Uzbekistan, helping them structure calculations and launch companies.",
            features: [
                "Template lists categorized by industry (Agriculture, Tech, Retail).",
                "Dynamic cost sheets showing mock capital return estimations.",
                "PDF download links for pre-formatted project plan documents.",
                "Clean design with minimal layout distraction."
            ],
            techDetails: [
                "Tech Stack: React JS, CSS Modules, Zustand."
            ],
            github: "https://github.com/asliddinrashidovich/tayyor-biznes",
            demo: "https://tayyor-biznes.vercel.app"
        }
    };
    
    const modal = document.getElementById('project-modal');
    const modalClose = document.getElementById('modal-close');
    const modalOverlay = document.getElementById('modal-overlay');
    const modalBody = document.getElementById('modal-body');
    
    const openModal = (projId) => {
        const data = projectsData[projId];
        if (!data) return;
        
        // Build tech tags HTML
        let techHtml = '';
        data.tech.forEach(t => {
            techHtml += `<span>${t}</span>`;
        });
        
        // Build features HTML
        let featuresHtml = '';
        data.features.forEach(f => {
            featuresHtml += `<li>${f}</li>`;
        });
        
        // Build tech details HTML
        let detailsHtml = '';
        data.techDetails.forEach(d => {
            detailsHtml += `<li>${d}</li>`;
        });
        
        // Populate modal content
        modalBody.innerHTML = `
            <div class="modal-header-svg ${data.bgClass}">
                <span class="proj-logo" style="font-size: 2.2rem;">${data.title}</span>
            </div>
            <div class="modal-title-row">
                <div>
                    <h2>${data.title}</h2>
                    <div class="modal-tech-tags">${techHtml}</div>
                </div>
                <div class="modal-links">
                    <a href="${data.github}" target="_blank" class="btn btn-secondary">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                        <span>GitHub</span>
                    </a>
                    <a href="${data.demo}" target="_blank" class="btn btn-primary">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                        <span>Live Demo</span>
                    </a>
                </div>
            </div>
            <p class="modal-desc">${data.desc}</p>
            <div class="modal-details-grid">
                <div class="modal-col">
                    <h4>Key Features</h4>
                    <ul>${featuresHtml}</ul>
                </div>
                <div class="modal-col">
                    <h4>Tech Architecture</h4>
                    <ul>${detailsHtml}</ul>
                </div>
            </div>
        `;
        
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Stop page scroll
    };
    
    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto'; // Enable page scroll
    };
    
    // Attach click listeners to all portfolio cards
    const portfolioCards = document.querySelectorAll('.portfolio-item');
    portfolioCards.forEach(card => {
        card.addEventListener('click', () => {
            const projId = card.getAttribute('data-id');
            openModal(projId);
        });
    });
    
    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalOverlay) modalOverlay.addEventListener('click', closeModal);
    
    // Esc key closes modal too
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    /* ----------------------------------------------------
       CONTACT FORM SUBMIT LOGIC
    ------------------------------------------------------- */
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const formSubmit = document.getElementById('form-submit');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Show sending loading state
            formSubmit.disabled = true;
            formSubmit.querySelector('span').textContent = 'Sending Message...';
            formStatus.className = 'form-status';
            formStatus.textContent = '';
            
            // Simulate API request delay
            setTimeout(() => {
                formSubmit.disabled = false;
                formSubmit.querySelector('span').textContent = 'Send Message';
                formStatus.className = 'form-status success';
                formStatus.textContent = '✨ Rahmat! Xabaringiz muvaffaqiyatli yuborildi. Tez orada javob beraman.';
                
                // Clear fields
                contactForm.reset();
                
                // Auto-clear message in 6 seconds
                setTimeout(() => {
                    formStatus.textContent = '';
                }, 6000);
            }, 180000 / 120); // ~1.5s delay
        });
    }

    /* ----------------------------------------------------
       CV DOWNLOAD PLACEHOLDER TRIGGER
    ------------------------------------------------------- */
    const cvBtns = document.querySelectorAll('#hero-cta-cv, #about .btn-primary');
    cvBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Trigger alerts for missing files
            if (btn.getAttribute('href') === '#') {
                e.preventDefault();
                alert("CV yuklanmoqda... (Hozircha rezyume faylingiz yuklanmagan. Buni script.js faylidagi havola orqali osongina o'zgartirishingiz mumkin!)");
            }
        });
    });

    /* ----------------------------------------------------
       DYNAMIC AGE CALCULATOR
    ------------------------------------------------------- */
    const ageEl = document.getElementById('about-age');
    if (ageEl) {
        const birthDate = new Date(2006, 0, 24); // Jan 24, 2006
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        ageEl.textContent = age;
    }
});
