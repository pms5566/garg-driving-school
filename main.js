document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('open');
            navMenu.classList.toggle('open');
        });

        // Close menu when clicking a link
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('open');
                navMenu.classList.remove('open');
            });
        });
    }

    // 2. Active Page Highlight based on URL path
    const highlightActiveNav = () => {
        const currentPath = window.location.pathname;
        const navLinks = document.querySelectorAll('.nav-link');
        
        let matched = false;
        navLinks.forEach(link => {
            link.classList.remove('active');
            
            // Extract the filename from the href (e.g. 'services.html' from 'href="services.html"')
            const hrefAttr = link.getAttribute('href');
            if (hrefAttr) {
                // Check if currentPath ends with the href, or if path is '/' and href is 'index.html'
                if (currentPath.endsWith(hrefAttr) || 
                    (currentPath === '/' && hrefAttr === 'index.html') ||
                    (currentPath.endsWith('/') && hrefAttr === 'index.html')) {
                    link.classList.add('active');
                    matched = true;
                }
            }
        });

        // Fallback for homepage if nothing matched
        if (!matched && navLinks.length > 0) {
            const indexLink = Array.from(navLinks).find(link => link.getAttribute('href') === 'index.html');
            if (indexLink && (currentPath === '' || currentPath.endsWith('index.html') || currentPath.endsWith('/'))) {
                indexLink.classList.add('active');
            }
        }
    };

    highlightActiveNav();

    // 3. Contact Form Submission (Formspree or AJAX handler)
    const contactForm = document.getElementById('garg-contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            
            // Change button to loading state
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Sending Message...';

            const formData = new FormData(contactForm);
            
            // Validation
            const name = formData.get('name').trim();
            const phone = formData.get('phone').trim();
            const email = formData.get('email').trim();
            const message = formData.get('message').trim();

            if (!name || !phone || !email || !message) {
                showFormStatus('Please fill in all required fields.', 'error');
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
                return;
            }

            // Using Formspree endpoint placeholder, or custom handler
            // Note: Since this is a demo, we will simulate a successful submission.
            // If the action is present, we could post to it. For this demonstration, 
            // we will simulate the delay and display success, or send via fetch if action is configured.
            const formAction = contactForm.getAttribute('action');

            if (formAction && formAction.startsWith('https://formspree.io')) {
                try {
                    const response = await fetch(formAction, {
                        method: 'POST',
                        body: formData,
                        headers: {
                            'Accept': 'application/json'
                        }
                    });
                    
                    if (response.ok) {
                        showFormStatus('Success! Your inquiry has been sent. We will call you shortly.', 'success');
                        contactForm.reset();
                    } else {
                        const data = await response.json();
                        if (Object.hasOwn(data, 'errors')) {
                            showFormStatus(data.errors.map(error => error.message).join(', '), 'error');
                        } else {
                            showFormStatus('Oops! There was a problem submitting your form. Please try again.', 'error');
                        }
                    }
                } catch (error) {
                    showFormStatus('Connection error. Please try again or call us directly.', 'error');
                }
            } else {
                // Simulate network latency for demo
                await new Promise(resolve => setTimeout(resolve, 1200));
                showFormStatus('Success! Your inquiry has been sent. We will call you shortly.', 'success');
                contactForm.reset();
            }

            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
        });
    }

    const showFormStatus = (message, type) => {
        let statusDiv = document.getElementById('form-status-msg');
        if (!statusDiv) {
            statusDiv = document.createElement('div');
            statusDiv.id = 'form-status-msg';
            contactForm.appendChild(statusDiv);
        }

        statusDiv.className = ''; // Reset classes
        statusDiv.style.marginTop = '1.5rem';
        statusDiv.style.padding = '1rem';
        statusDiv.style.borderRadius = 'var(--radius-sm)';
        statusDiv.style.fontSize = '0.95rem';
        statusDiv.style.fontWeight = '600';
        statusDiv.style.textAlign = 'center';
        statusDiv.style.transition = 'all var(--transition-fast)';

        if (type === 'success') {
            statusDiv.style.backgroundColor = 'rgba(16, 185, 129, 0.1)';
            statusDiv.style.color = 'var(--color-success)';
            statusDiv.style.border = '1px solid var(--color-success)';
        } else {
            statusDiv.style.backgroundColor = 'rgba(239, 68, 68, 0.1)';
            statusDiv.style.color = 'var(--color-error)';
            statusDiv.style.border = '1px solid var(--color-error)';
        }

        statusDiv.innerHTML = message;
        
        // Remove after 6 seconds
        setTimeout(() => {
            statusDiv.style.opacity = '0';
            setTimeout(() => {
                statusDiv.remove();
            }, 300);
        }, 6000);
    };

    // 4. Calendly Placeholder Action
    const calendlyBtn = document.getElementById('calendly-booking-btn');
    if (calendlyBtn) {
        calendlyBtn.addEventListener('click', (e) => {
            e.preventDefault();
            // Inform student that Calendly integration will open in a new window or trigger modal
            alert("Booking Calendar Integration:\nIn production, this button will open the Garg Driving School Calendly scheduler directly inside an embedded modal or open the page (e.g., https://calendly.com/gargdrivingschool) for students to choose their lesson times slots.");
        });
    }
});
