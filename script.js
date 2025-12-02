// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Mobile menu toggle
const mobileToggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');

if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
        const isVisible = navLinks.style.display === 'flex';
        navLinks.style.display = isVisible ? 'none' : 'flex';
        
        if (!isVisible && window.innerWidth <= 768) {
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.right = '0';
            navLinks.style.background = 'var(--bg-primary)';
            navLinks.style.padding = '20px';
            navLinks.style.borderTop = '1px solid var(--border-color)';
            navLinks.style.borderBottom = '1px solid var(--border-color)';
            navLinks.style.gap = '20px';
            navLinks.style.zIndex = '1000';
        } else if (isVisible) {
            navLinks.style.display = 'none';
        }
    });
}

// Form submission
const demoForm = document.getElementById('demoForm');
if (demoForm) {
    demoForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        // Simulate submission
        console.log('Form submitted:', data);
        
        // Show success message
        alert('Demonstração solicitada com sucesso! Entraremos em contato em até 24 horas.');
        
        // Reset form
        this.reset();
    });
}

// Animate numbers in hero stats
const animateNumbers = () => {
    const stats = document.querySelectorAll('.stat .number');
    
    stats.forEach(stat => {
        const text = stat.textContent;
        if (text.includes('-')) {
            // For ranges like "3-6"
            stat.innerHTML = '<span class="animated-number">0</span>-<span class="animated-number">0</span>';
            const numbers = stat.querySelectorAll('.animated-number');
            const [start, end] = text.split('-').map(n => parseInt(n.trim()));
            
            let currentStart = 0;
            let currentEnd = 0;
            const duration = 2000;
            const incrementStart = start / (duration / 16);
            const incrementEnd = end / (duration / 16);
            
            const updateNumber = () => {
                currentStart += incrementStart;
                currentEnd += incrementEnd;
                
                if (currentStart < start) {
                    numbers[0].textContent = Math.floor(currentStart);
                    numbers[1].textContent = Math.floor(currentEnd);
                    requestAnimationFrame(updateNumber);
                } else {
                    numbers[0].textContent = start;
                    numbers[1].textContent = end;
                }
            };
            
            updateNumber();
        } else {
            // For single numbers
            const target = parseInt(text);
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;
            
            const updateNumber = () => {
                current += increment;
                if (current < target) {
                    stat.textContent = Math.floor(current);
                    requestAnimationFrame(updateNumber);
                } else {
                    stat.textContent = target;
                }
            };
            
            updateNumber();
        }
    });
};

// Animate scan in device mockup
const animateScan = () => {
    const scanLine = document.querySelector('.scan-line');
    if (scanLine) {
        let position = 0;
        
        const scan = () => {
            position = (position + 0.5) % 100;
            scanLine.style.top = position + '%';
            requestAnimationFrame(scan);
        };
        
        scan();
    }
};

// Animate risk bar
const animateRiskBar = () => {
    const riskBar = document.querySelector('.bar-fill');
    if (riskBar) {
        setTimeout(() => {
            riskBar.style.width = '78%';
        }, 1000);
    }
};

// Newsletter form
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    const input = newsletterForm.querySelector('input');
    const button = newsletterForm.querySelector('button');
    
    button.addEventListener('click', (e) => {
        e.preventDefault();
        if (input.value && input.value.includes('@')) {
            input.value = '';
            input.placeholder = 'Obrigado por se inscrever!';
            setTimeout(() => {
                input.placeholder = 'Seu e-mail';
            }, 3000);
        }
    });
};

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    animateNumbers();
    animateScan();
    animateRiskBar();
    
    // Add animation to team cards
    const teamCards = document.querySelectorAll('.team-card');
    teamCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px)';
            card.style.boxShadow = '0 25px 50px rgba(255, 107, 53, 0.2)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(-5px)';
            card.style.boxShadow = 'none';
        });
    });
    
    // Add scroll animation to sections
    const sections = document.querySelectorAll('.section');
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        sectionObserver.observe(section);
    });
});

// Handle window resize
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'row';
        navLinks.style.position = 'static';
        navLinks.style.background = 'transparent';
        navLinks.style.padding = '0';
        navLinks.style.border = 'none';
    } else {
        navLinks.style.display = 'none';
    }
});