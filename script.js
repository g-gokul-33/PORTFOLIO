document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // =========================================================================
    // THEME MANAGEMENT (Light / Dark)
    // =========================================================================
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    
    // Check saved theme or user preference
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
    } else if (prefersDark) {
        htmlElement.setAttribute('data-theme', 'dark');
    } else {
        htmlElement.setAttribute('data-theme', 'light');
    }
    
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // =========================================================================
    // TYPING EFFECT (Hero Section)
    // =========================================================================
    const typingTextElement = document.getElementById('typing-text');
    const taglines = [
        "B.Tech AI & Data Science Student",
        "Aspiring Entrepreneur",
        "Data Science Enthusiast",
        "AI and ML Engineer"
    ];
    let taglineIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;
    
    function type() {
        const currentTagline = taglines[taglineIndex];
        
        if (isDeleting) {
            // Remove character
            typingTextElement.textContent = currentTagline.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Deleting is faster
        } else {
            // Add character
            typingTextElement.textContent = currentTagline.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100; // Normal typing speed
        }
        
        // Handle transitions
        if (!isDeleting && charIndex === currentTagline.length) {
            // Wait before starting deletion
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            // Move to next tagline
            taglineIndex = (taglineIndex + 1) % taglines.length;
            typingSpeed = 500; // Delay before typing next tagline
        }
        
        setTimeout(type, typingSpeed);
    }
    
    // Start typing effect
    if (typingTextElement) {
        type();
    }

    // =========================================================================
    // SCROLL REVEAL (Intersection Observer)
    // =========================================================================
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                
                // If it contains skills progress bars, animate them
                const progressBars = entry.target.querySelectorAll('.skill-bar-fill');
                if (progressBars.length > 0) {
                    progressBars.forEach(bar => {
                        const percent = bar.getAttribute('data-percent');
                        bar.style.width = percent + '%';
                    });
                }
                
                // Unobserve once revealed to maintain state
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // =========================================================================
    // STATS COUNT ANIMATION
    // =========================================================================
    const counterElements = document.querySelectorAll('.animate-counter');
    
    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                const duration = 2000; // 2 seconds
                let startTime = null;
                
                function countAnimation(currentTime) {
                    if (!startTime) startTime = currentTime;
                    const progress = currentTime - startTime;
                    const run = Math.min((progress / duration) * target, target);
                    entry.target.textContent = Math.floor(run);
                    
                    if (progress < duration) {
                        requestAnimationFrame(countAnimation);
                    } else {
                        entry.target.textContent = target; // Ensure exact final value
                    }
                }
                
                requestAnimationFrame(countAnimation);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });
    
    counterElements.forEach(counter => {
        counterObserver.observe(counter);
    });

    // =========================================================================
    // DASHBOARD TABS INTERACTION
    // =========================================================================
    const dbTabs = document.querySelectorAll('.db-tab');
    const dbWidgets = document.querySelectorAll('.db-widget-content');
    
    dbTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs
            dbTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            tab.classList.add('active');
            
            const targetWidget = tab.getAttribute('data-target');
            
            // Hide all widgets
            dbWidgets.forEach(widget => {
                widget.style.display = 'none';
            });
            
            // Show target widget
            const activeWidget = document.getElementById(targetWidget);
            if (activeWidget) {
                activeWidget.style.display = 'block';
                
                // Retrigger animations inside active widgets if applicable
                const bars = activeWidget.querySelectorAll('.chart-bar');
                bars.forEach(bar => {
                    const originalHeight = bar.style.height;
                    bar.style.height = '0';
                    setTimeout(() => {
                        bar.style.height = originalHeight;
                    }, 50);
                });
            }
        });
    });

    // Set initial display of dashboard widgets
    const activeTab = document.querySelector('.db-tab.active');
    if (activeTab) {
        const targetWidget = activeTab.getAttribute('data-target');
        dbWidgets.forEach(widget => {
            if (widget.id === targetWidget) {
                widget.style.display = 'block';
            } else {
                widget.style.display = 'none';
            }
        });
    }

    // =========================================================================
    // MOBILE NAVIGATION MENU
    // =========================================================================
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const navLinksContainer = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-link');
    
    mobileToggle.addEventListener('click', () => {
        navLinksContainer.classList.toggle('mobile-open');
        const icon = mobileToggle.querySelector('i');
        if (navLinksContainer.classList.contains('mobile-open')) {
            icon.classList.remove('lucide-menu');
            icon.classList.add('lucide-x');
        } else {
            icon.classList.remove('lucide-x');
            icon.classList.add('lucide-menu');
        }
    });
    
    // Close menu when clicking link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinksContainer.classList.remove('mobile-open');
            const icon = mobileToggle.querySelector('i');
            icon.classList.remove('lucide-x');
            icon.classList.add('lucide-menu');
        });
    });

    // =========================================================================
    // ACTIVE NAVIGATION LINK HIGHLIGHTING
    // =========================================================================
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        let scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100; // Offset for sticky navbar
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelector('.nav-links a[href*=' + sectionId + ']').classList.add('active');
            } else {
                const navLinkElement = document.querySelector('.nav-links a[href*=' + sectionId + ']');
                if (navLinkElement) {
                    navLinkElement.classList.remove('active');
                }
            }
        });
    });

    // =========================================================================
    // INTERACTIVE CONTACT FORM SUBMISSION
    // =========================================================================
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const submitBtnText = document.getElementById('submit-btn-text');
    const submitBtnIcon = document.getElementById('submit-btn-icon');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Basic fields validation
            const name = document.getElementById('form-name').value.trim();
            const email = document.getElementById('form-email').value.trim();
            const subject = document.getElementById('form-subject').value.trim();
            const message = document.getElementById('form-message').value.trim();
            
            if (!name || !email || !subject || !message) {
                showStatus('Please fill in all fields.', 'error');
                return;
            }
            
            // Email structure validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showStatus('Please enter a valid email address.', 'error');
                return;
            }
            
            // Show loading state
            submitBtnText.textContent = 'Sending Message...';
            submitBtnIcon.className = 'lucide-loader-2 animate-spin';
            contactForm.querySelectorAll('input, textarea, button').forEach(el => el.disabled = true);
            
            // Simulate API response
            setTimeout(() => {
                showStatus('Thank you, Gokul! Your message has been sent successfully.', 'success');
                contactForm.reset();
                
                // Restore submit button state
                submitBtnText.textContent = 'Send Message';
                submitBtnIcon.className = 'lucide-send';
                contactForm.querySelectorAll('input, textarea, button').forEach(el => el.disabled = false);
            }, 1500);
        });
    }
    
    function showStatus(message, type) {
        formStatus.textContent = message;
        formStatus.className = 'form-status ' + type;
        
        // Automatically hide error after 4 seconds
        if (type === 'error') {
            setTimeout(() => {
                formStatus.style.display = 'none';
            }, 4000);
        }
    }
});
