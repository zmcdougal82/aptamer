// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Smooth scrolling for secondary button
    const secondaryButton = document.querySelector('.secondary-button');
    if (secondaryButton) {
        secondaryButton.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    }

    // Initialize modal functionality
    initializeModal();
    
    // Add form submission handling
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', handleFormSubmission);
    }
});

// Modal functionality
function initializeModal() {
    const modal = document.getElementById('formModal');
    const closeBtn = document.querySelector('.close');

    // Close modal when clicking the X
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            closeModal();
        });
    }

    // Close modal when clicking outside of it
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeModal();
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });
}

// Show the form modal
function showForm() {
    const modal = document.getElementById('formModal');
    if (modal) {
        modal.style.display = 'block';
        // Focus on first input for better accessibility
        setTimeout(() => {
            const firstInput = modal.querySelector('input[type="text"]');
            if (firstInput) {
                firstInput.focus();
            }
        }, 100);
    }
}

// Close the form modal
function closeModal() {
    const modal = document.getElementById('formModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Handle form submission
function handleFormSubmission(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(e.target);
    const formObject = {};
    
    // Convert FormData to object
    for (let [key, value] of formData.entries()) {
        if (key === 'newsletter' || key === 'research') {
            formObject[key] = value === 'on';
        } else {
            formObject[key] = value;
        }
    }
    
    // Validate required fields
    if (!formObject.fullName || !formObject.email) {
        showValidationError('Please fill in all required fields.');
        return;
    }
    
    // Validate email format
    if (!isValidEmail(formObject.email)) {
        showValidationError('Please enter a valid email address.');
        return;
    }
    
    // Simulate form submission (in real app, this would send to server)
    submitForm(formObject);
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show validation error
function showValidationError(message) {
    // Remove existing error messages
    const existingError = document.querySelector('.form-error');
    if (existingError) {
        existingError.remove();
    }
    
    // Create and show error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'form-error';
    errorDiv.style.cssText = `
        background: #ff6b6b;
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        margin-bottom: 20px;
        font-weight: 500;
        text-align: center;
    `;
    errorDiv.textContent = message;
    
    const form = document.getElementById('contactForm');
    form.insertBefore(errorDiv, form.firstChild);
    
    // Scroll to error message
    errorDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    
    // Remove error after 5 seconds
    setTimeout(() => {
        if (errorDiv.parentNode) {
            errorDiv.remove();
        }
    }, 5000);
}

// Simulate form submission
function submitForm(formData) {
    // Show loading state
    const submitButton = document.querySelector('.submit-button');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Submitting...';
    submitButton.disabled = true;
    
    // Simulate network delay
    setTimeout(() => {
        // Log form data (in real app, this would be sent to server)
        console.log('Form submitted:', formData);
        
        // Reset button
        submitButton.textContent = originalText;
        submitButton.disabled = false;
        
        // Close form modal
        closeModal();
        
        // Show success message
        showSuccessMessage();
        
        // Reset form
        document.getElementById('contactForm').reset();
        
        // Track submission (in real app, you might use analytics)
        trackFormSubmission(formData);
        
    }, 1500); // Simulate 1.5 second delay
}

// Show success modal
function showSuccessMessage() {
    const successModal = document.getElementById('successMessage');
    if (successModal) {
        successModal.style.display = 'block';
        
        // Auto-close after 5 seconds
        setTimeout(() => {
            closeSuccess();
        }, 5000);
    }
}

// Close success modal
function closeSuccess() {
    const successModal = document.getElementById('successMessage');
    if (successModal) {
        successModal.style.display = 'none';
    }
}

// Track form submission for analytics
function trackFormSubmission(formData) {
    // In a real application, you would send this data to your analytics service
    const submissionData = {
        timestamp: new Date().toISOString(),
        profession: formData.profession || 'not specified',
        interest: formData.interest || 'not specified',
        hasOrganization: !!formData.organization,
        wantsNewsletter: formData.newsletter || false,
        interestedInResearch: formData.research || false,
        hasMessage: !!formData.message
    };
    
    console.log('Analytics data:', submissionData);
    
    // You could also send this to Google Analytics, Mixpanel, etc.
    // Example: gtag('event', 'form_submission', submissionData);
}

// Navbar background change on scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.backgroundColor = '#fff';
        navbar.style.backdropFilter = 'none';
    }
});

// Add intersection observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.content-card, .benefit-card, .step');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
});

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    .content-card,
    .benefit-card,
    .step {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .content-card.animate-in,
    .benefit-card.animate-in,
    .step.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    .form-error {
        animation: slideDown 0.3s ease-out;
    }
    
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Add keyboard navigation for accessibility
document.addEventListener('keydown', function(event) {
    // Handle Enter key on CTA buttons
    if (event.key === 'Enter' && event.target.classList.contains('cta-button')) {
        event.target.click();
    }
    
    // Handle Tab navigation in modal
    const modal = document.getElementById('formModal');
    if (modal && modal.style.display === 'block' && event.key === 'Tab') {
        const focusableElements = modal.querySelectorAll(
            'input, select, textarea, button, [tabindex]:not([tabindex="-1"])'
        );
        const firstFocusable = focusableElements[0];
        const lastFocusable = focusableElements[focusableElements.length - 1];
        
        if (event.shiftKey) {
            // Shift + Tab
            if (document.activeElement === firstFocusable) {
                event.preventDefault();
                lastFocusable.focus();
            }
        } else {
            // Tab
            if (document.activeElement === lastFocusable) {
                event.preventDefault();
                firstFocusable.focus();
            }
        }
    }
});

// Add hover effects for better interactivity
document.addEventListener('DOMContentLoaded', function() {
    // Add hover sound effect simulation (visual feedback)
    const interactiveElements = document.querySelectorAll(
        '.cta-button, .secondary-button, .submit-button, .content-card, .benefit-card'
    );
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transition = 'all 0.3s ease';
        });
    });
});

// Performance optimization: Lazy load non-critical content
function lazyLoadContent() {
    // This could be used to lazy load images or other heavy content
    const lazyElements = document.querySelectorAll('[data-lazy]');
    
    const lazyObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                // Load content here
                element.classList.add('loaded');
                lazyObserver.unobserve(element);
            }
        });
    });
    
    lazyElements.forEach(element => {
        lazyObserver.observe(element);
    });
}

// Initialize lazy loading when DOM is ready
document.addEventListener('DOMContentLoaded', lazyLoadContent);

// Add print styles optimization
window.addEventListener('beforeprint', function() {
    // Hide non-essential elements when printing
    const elementsToHide = document.querySelectorAll('.navbar, .dna-graphic, .modal');
    elementsToHide.forEach(el => {
        el.style.display = 'none';
    });
});

window.addEventListener('afterprint', function() {
    // Restore elements after printing
    const elementsToShow = document.querySelectorAll('.navbar, .dna-graphic, .modal');
    elementsToShow.forEach(el => {
        el.style.display = '';
    });
});
