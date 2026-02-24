// ===== NAVIGATION MENU TOGGLE =====
const hamburger = document.querySelector('.hamburger');




































































═══════════════════════════════════════════════════════════Your portfolio will look complete once you add the images!✗ Images not yet added to folder✓ Certificates showing info (will show images when added)✓ Placeholder showing (will be replaced by your photo)✓ Images folder created and ready✓ Portfolio is working perfectly═══════════════════════════════════════════════════════════                   CURRENT STATUS═══════════════════════════════════════════════════════════3. I'll automatically update the HTML code for you!2. Then reply: "update html to show images"1. First, save your 3 images in the images folder with the names aboveIf you want me to do it automatically:═══════════════════════════════════════════════════════════                    QUICK METHOD═══════════════════════════════════════════════════════════Press F5 or Ctrl+R to see your images!─────────────────────────────STEP 5: REFRESH YOUR BROWSER   • Uncomment the sections that have onclick="openImage('images/...')">   • Comment out (or delete) the current cert-card sectionsB) For Certificates (around line 350-400):     <img src="images/profile.jpg" alt="Rakesh N" class="profile-photo" onclick="openImage(this.src)">   • Uncomment these lines:     </div>     ...     <div class="profile-placeholder"...>   • Comment out (or delete) these lines:A) For Profile Photo (around line 60-70):Open: index.html─────────────────────────────STEP 4: UPDATE THE HTML CODEc:\Users\User\OneDrive\Documents\ASSIGNMENTS\rakesh_portfolio\images\Copy all 3 images into this folder:───────────────────────────────STEP 3: PLACE IN IMAGES FOLDER✓ hostspacio-certificate.jpg - HostSpacio Internship Certificate✓ nptel-certificate.jpg      - NPTEL IoT Certificate  ✓ profile.jpg          - Your professional photoSave each image with these EXACT names:────────────────────────STEP 2: SAVE THE IMAGES3. HostSpacio Internship Certificate2. NPTEL Certificate (IoT Course Certificate)1. Your professional photo (the passport-style photo)From your attachments, you have 3 images to add:────────────────────────────STEP 1: PREPARE YOUR IMAGES═══════════════════════════════════════════════════════════const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// ===== ACTIVE NAVIGATION LINK ON SCROLL =====
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ===== SMOOTH SCROLL FOR NAVIGATION LINKS =====
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===== SCROLL REVEAL ANIMATION =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for animation
const animateOnScroll = document.querySelectorAll(
    '.skill-card, .project-card, .timeline-item, .cert-card, .stat-item, .soft-skill-item, .info-item'
);

animateOnScroll.forEach(el => {
    observer.observe(el);
});

// ===== TYPING EFFECT FOR HERO ROLE =====
const heroRole = document.querySelector('.hero-role');
if (heroRole) {
    const roles = ['SOFTWARE DEVELOPER', 'WEB DEVELOPER', 'PROBLEM SOLVER', 'QUICK LEARNER'];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeRole() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            heroRole.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            heroRole.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }
        
        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            typingSpeed = 2000; // Pause at end
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500; // Pause before next word
        }
        
        setTimeout(typeRole, typingSpeed);
    }
    
    // Start typing effect after page load
    setTimeout(typeRole, 1000);
}

// ===== COUNTER ANIMATION FOR STATS =====
const statItems = document.querySelectorAll('.stat-item h4');

const animateCounter = (element, target, suffix = '') => {
    let count = 0;
    const increment = target / 100;
    const duration = 2000;
    const stepTime = duration / 100;
    
    const counter = setInterval(() => {
        count += increment;
        if (count >= target) {
            element.textContent = target + suffix;
            clearInterval(counter);
        } else {
            element.textContent = Math.floor(count) + suffix;
        }
    }, stepTime);
};

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statValue = entry.target.textContent.trim();
            
            if (statValue.includes('7.82')) {
                let count = 0;
                const target = 7.82;
                const increment = target / 100;
                const counter = setInterval(() => {
                    count += increment;
                    if (count >= target) {
                        entry.target.textContent = '7.82';
                        clearInterval(counter);
                    } else {
                        entry.target.textContent = count.toFixed(2);
                    }
                }, 20);
            } else if (statValue.includes('3+')) {
                animateCounter(entry.target, 3, '+');
            } else if (statValue.includes('2+')) {
                animateCounter(entry.target, 2, '+');
            }
            
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

statItems.forEach(item => {
    statsObserver.observe(item);
});

// ===== FORM SUBMISSION =====
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        // Create mailto link
        const mailtoLink = `mailto:rakeshrk00745@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
        
        // Open email client
        window.location.href = mailtoLink;
        
        // Show success message
        showNotification('Message prepared! Your email client will open.', 'success');
        
        // Reset form
        contactForm.reset();
    });
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #10b981 0%, #3b82f6 100%)' : 'linear-gradient(135deg, #ef4444 0%, #f59e0b 100%)'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        display: flex;
        align-items: center;
        gap: 0.8rem;
        font-weight: 500;
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add notification animations to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== CURSOR TRAIL EFFECT (Optional) =====
let cursorTrail = [];
const trailLength = 10;

document.addEventListener('mousemove', (e) => {
    if (window.innerWidth > 968) { // Only on desktop
        cursorTrail.push({ x: e.clientX, y: e.clientY });
        
        if (cursorTrail.length > trailLength) {
            cursorTrail.shift();
        }
    }
});

// ===== PARALLAX EFFECT FOR HERO SECTION =====
const heroSection = document.querySelector('.hero');

window.addEventListener('scroll', () => {
    if (heroSection) {
        const scrolled = window.pageYOffset;
        const parallax = heroSection.querySelector('.hero-content');
        
        if (parallax && scrolled < heroSection.offsetHeight) {
            parallax.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    }
});

// ===== SKILL CARD TILT EFFECT =====
const skillCards = document.querySelectorAll('.skill-card, .project-card');

skillCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// ===== THEME PARTICLES BACKGROUND (Simplified) =====
function createParticle() {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    const size = Math.random() * 3 + 1;
    const startX = Math.random() * window.innerWidth;
    const duration = Math.random() * 20 + 10;
    const delay = Math.random() * 5;
    
    particle.style.cssText = `
        position: fixed;
        width: ${size}px;
        height: ${size}px;
        background: rgba(99, 102, 241, 0.3);
        border-radius: 50%;
        pointer-events: none;
        z-index: 0;
        left: ${startX}px;
        bottom: -10px;
        animation: floatUp ${duration}s ${delay}s linear infinite;
    `;
    
    document.body.appendChild(particle);
}

// Create particles
if (window.innerWidth > 968) {
    for (let i = 0; i < 20; i++) {
        createParticle();
    }
}

// Add float animation
const particleStyle = document.createElement('style');
particleStyle.textContent = `
    @keyframes floatUp {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 0.5;
        }
        90% {
            opacity: 0.5;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(particleStyle);

// ===== PROJECT CARDS SEQUENTIAL ANIMATION =====
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
});

// ===== COPY EMAIL TO CLIPBOARD =====
const emailLinks = document.querySelectorAll('a[href^="mailto:"]');

emailLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        const email = this.textContent;
        
        // Also copy to clipboard
        if (navigator.clipboard) {
            navigator.clipboard.writeText(email).then(() => {
                // Email link will still work, but we show a notification
                setTimeout(() => {
                    showNotification('Email copied to clipboard!', 'success');
                }, 100);
            });
        }
    });
});

// ===== PREVENT CONTEXT MENU ON IMAGES (Optional Security) =====
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('contextmenu', (e) => {
        e.preventDefault();
    });
});

// ===== LAZY LOADING ENHANCEMENT =====
if ('IntersectionObserver' in window) {
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));
}

// ===== IMAGE LIGHTBOX FUNCTIONALITY =====
function openImage(imageSrc) {
    const lightbox = document.getElementById('imageLightbox');
    const lightboxImg = document.getElementById('lightboxImage');
    const caption = document.getElementById('caption');
    
    lightbox.classList.add('active');
    lightboxImg.src = imageSrc;
    
    // Extract filename for caption
    const filename = imageSrc.split('/').pop().replace(/\.(jpg|jpeg|png|gif)$/i, '');
    caption.innerHTML = filename.replace(/-/g, ' ').toUpperCase();
    
    // Prevent body scroll when lightbox is open
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('imageLightbox');
    lightbox.classList.remove('active');
    
    // Restore body scroll
    document.body.style.overflow = 'auto';
}

function showImageInstructions() {
    const instructions = `
📸 HOW TO ADD YOUR PHOTO:

1. Save your professional photo as: profile.jpg
2. Place it in the "images" folder in your portfolio directory
3. In index.html, find the hero-image section
4. Comment out the profile-placeholder div
5. Uncomment the <img> tag below it
6. Refresh the page

Your photo will appear with a beautiful floating animation!

The images folder is at:
${window.location.href.replace('index.html', 'images')}
    `;
    
    alert(instructions);
}

// Close lightbox with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeLightbox();
    }
});

// ===== CONSOLE MESSAGE =====
console.log('%c👨‍💻 Designed by Rakesh N', 'color: #6366f1; font-size: 16px; font-weight: bold;');
console.log('%c🚀 Portfolio Website v1.0', 'color: #8b5cf6; font-size: 14px;');
console.log('%c💼 Looking for opportunities in Software Development', 'color: #10b981; font-size: 12px;');

// ===== PAGE LOAD ANIMATION =====
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});
