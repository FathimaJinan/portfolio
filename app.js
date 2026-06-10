document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    /* ==========================================================================
       Theme Toggle System
       ========================================================================== */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // Load theme from localStorage or default to dark
    const savedTheme = localStorage.getItem('theme') || 'dark';
    htmlElement.setAttribute('data-theme', savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // Refresh icons if theme-specific icons are rendered
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    });

    /* ==========================================================================
       Mobile Menu Drawer
       ========================================================================== */
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileMenuClose = document.querySelector('.mobile-menu-close');
    const mobileDrawer = document.querySelector('.mobile-drawer');
    const drawerLinks = document.querySelectorAll('.drawer-link');

    const openDrawer = () => {
        mobileDrawer.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    };

    const closeDrawer = () => {
        mobileDrawer.classList.remove('active');
        document.body.style.overflow = '';
    };

    mobileMenuToggle.addEventListener('click', openDrawer);
    mobileMenuClose.addEventListener('click', closeDrawer);

    // Close drawer when a link is clicked
    drawerLinks.forEach(link => {
        link.addEventListener('click', closeDrawer);
    });

    // Close drawer if clicking outside the drawer contents
    document.addEventListener('click', (e) => {
        if (mobileDrawer.classList.contains('active') && 
            !mobileDrawer.contains(e.target) && 
            !mobileMenuToggle.contains(e.target)) {
            closeDrawer();
        }
    });

    /* ==========================================================================
       Scroll Reveal & Skill Animations
       ========================================================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const skillProgressBars = document.querySelectorAll('.skill-progress');

    // Observer for fade-in reveals
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Trigger once
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // Observer for skill progress bars
    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
        const skillsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Animate each progress bar to its target percent
                    skillProgressBars.forEach(bar => {
                        const targetWidth = bar.getAttribute('data-percent');
                        bar.style.width = targetWidth;
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.2
        });

        skillsObserver.observe(skillsSection);
    }

    /* ==========================================================================
       Copy to Clipboard Widget
       ========================================================================== */
    const copyCards = document.querySelectorAll('.contact-method-card[data-copy]');

    copyCards.forEach(card => {
        const textToCopy = card.getAttribute('data-copy');
        const copyBtn = card.querySelector('.btn-copy');
        
        const copyAction = (e) => {
            e.stopPropagation(); // Avoid double triggers on card click
            
            navigator.clipboard.writeText(textToCopy).then(() => {
                // Visual feedback on button
                if (copyBtn) {
                    copyBtn.classList.add('copied');
                    const originalIcon = copyBtn.innerHTML;
                    copyBtn.innerHTML = '<i data-lucide="check"></i>';
                    lucide.createIcons();

                    setTimeout(() => {
                        copyBtn.classList.remove('copied');
                        copyBtn.innerHTML = originalIcon;
                        lucide.createIcons();
                    }, 2000);
                }

                // Show dynamic floating alert
                showToast('Copied to clipboard!');
            }).catch(err => {
                console.error('Failed to copy text: ', err);
            });
        };

        card.addEventListener('click', copyAction);
        if (copyBtn) {
            copyBtn.addEventListener('click', copyAction);
        }
    });

    // Toast Alert Generator
    const showToast = (message) => {
        // Remove existing toast if present
        const existingToast = document.querySelector('.toast-alert');
        if (existingToast) {
            existingToast.remove();
        }

        const toast = document.createElement('div');
        toast.className = 'toast-alert';
        toast.innerHTML = `<i data-lucide="check-circle" style="color: var(--accent-cyan)"></i> <span>${message}</span>`;
        document.body.appendChild(toast);
        lucide.createIcons();

        // Style the toast dynamically via JS to keep styles self-contained or add to stylesheet
        Object.assign(toast.style, {
            position: 'fixed',
            bottom: '2rem',
            left: '50%',
            transform: 'translateX(-50%) translateY(20px)',
            backgroundColor: 'var(--bg-secondary)',
            border: '1px solid var(--border-hover)',
            color: 'var(--text-primary)',
            padding: '0.8rem 1.5rem',
            borderRadius: '50px',
            boxShadow: 'var(--card-shadow)',
            zIndex: '2000',
            display: 'flex',
            align-items: 'center',
            gap: '0.5rem',
            fontWeight: '600',
            fontSize: '0.9rem',
            opacity: '0',
            transition: 'opacity 0.3s ease, transform 0.3s ease'
        });

        // Trigger animation
        setTimeout(() => {
            toast.style.opacity = '1';
            toast.style.transform = 'translateX(-50%) translateY(0)';
        }, 50);

        // Remove toast after duration
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(-50%) translateY(20px)';
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, 2500);
    };

    /* ==========================================================================
       Contact Form Submission
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    const formSuccessMessage = document.querySelector('.form-success-message');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Gather details
            const formData = new FormData(contactForm);
            const formObj = Object.fromEntries(formData.entries());
            console.log('Submitted Contact Form:', formObj);

            // Animate transition
            contactForm.style.opacity = '0';
            setTimeout(() => {
                contactForm.style.display = 'none';
                formSuccessMessage.style.display = 'flex';
                formSuccessMessage.style.opacity = '0';
                
                setTimeout(() => {
                    formSuccessMessage.style.opacity = '1';
                    formSuccessMessage.style.transition = 'opacity 0.5s ease';
                }, 50);
            }, 300);
        });
    }
});
