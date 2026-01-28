// ===========================
// START READING FUNCTION
// ===========================
function startReading() {
    const opening = document.getElementById('opening');
    const mainContent = document.getElementById('mainContent');
    
    // Fade out opening screen
    opening.style.transition = 'opacity 1s ease';
    opening.style.opacity = '0';
    
    setTimeout(() => {
        opening.style.display = 'none';
        mainContent.classList.add('active');
        
        // Trigger first section animation
        setTimeout(() => {
            const firstSection = document.querySelector('.letter-section');
            if (firstSection) {
                firstSection.classList.add('visible');
            }
        }, 100);
    }, 1000);
}

// ===========================
// REVEAL MEMORY SECTIONS
// ===========================
function revealMemory(memoryNum) {
    const memory = document.getElementById(`memory${memoryNum}`);
    const button = event.target;
    
    if (memory && !memory.classList.contains('revealed')) {
        // Hide the button with fade out
        button.style.opacity = '0';
        button.style.transform = 'scale(0.8)';
        
        setTimeout(() => {
            button.style.display = 'none';
            
            // Reveal the memory
            memory.classList.add('revealed');
            
            // Scroll to the revealed section smoothly
            setTimeout(() => {
                memory.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'center' 
                });
            }, 300);
        }, 400);
    }
}

// ===========================
// INTERSECTION OBSERVER
// Fade in sections as user scrolls
// ===========================
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all letter sections
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.letter-section');
    sections.forEach(section => {
        observer.observe(section);
    });
});

// ===========================
// ENDING HEARTS ANIMATION
// Triggers when user reaches final section
// ===========================
function triggerEndingHearts() {
    const endingHearts = document.querySelector('.ending-hearts');
    if (endingHearts && !endingHearts.classList.contains('active')) {
        endingHearts.classList.add('active');
        
        // Create multiple floating hearts
        for (let i = 0; i < 10; i++) {
            setTimeout(() => {
                createFloatingHeart();
            }, i * 400);
        }
    }
}

function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.innerHTML = '♡';
    heart.style.position = 'fixed';
    heart.style.fontSize = `${Math.random() * 2 + 1.5}rem`;
    heart.style.color = `rgba(212, 165, 154, ${Math.random() * 0.3 + 0.3})`;
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.top = '100%';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '1001';
    heart.style.animation = `floatUp ${Math.random() * 3 + 6}s ease-in-out forwards`;
    
    document.body.appendChild(heart);
    
    // Remove heart after animation
    setTimeout(() => {
        heart.remove();
    }, 10000);
}

// Check if final section is in view
const finalSectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            triggerEndingHearts();
        }
    });
}, { threshold: 0.3 });

document.addEventListener('DOMContentLoaded', () => {
    const finalSection = document.querySelector('.final-section');
    if (finalSection) {
        finalSectionObserver.observe(finalSection);
    }
});

// ===========================
// SMOOTH SCROLL BEHAVIOR
// ===========================
document.addEventListener('DOMContentLoaded', () => {
    // Add smooth scrolling to all internal links
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// ===========================
// PHOTO HOVER EFFECTS
// Add subtle parallax on hover
// ===========================
document.addEventListener('DOMContentLoaded', () => {
    const photos = document.querySelectorAll('.photo');
    
    photos.forEach(photo => {
        photo.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.4s ease';
        });
        
        photo.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const deltaX = (x - centerX) / centerX;
            const deltaY = (y - centerY) / centerY;
            
            // Subtle movement
            this.style.transform = `scale(1.05) rotate(0deg) translate(${deltaX * 5}px, ${deltaY * 5}px)`;
        });
        
        photo.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
});

// ===========================
// KEYBOARD NAVIGATION
// ===========================
document.addEventListener('keydown', (e) => {
    // Press Enter on start button
    if (e.key === 'Enter' && document.activeElement.classList.contains('start-button')) {
        startReading();
    }
    
    // Press Enter on memory buttons
    if (e.key === 'Enter' && document.activeElement.classList.contains('memory-button')) {
        document.activeElement.click();
    }
});

// ===========================
// PRELOAD IMAGES
// Ensures smooth experience
// ===========================
function preloadImages() {
    const images = document.querySelectorAll('.photo');
    images.forEach(photo => {
        const bgImage = window.getComputedStyle(photo).backgroundImage;
        if (bgImage && bgImage !== 'none') {
            const url = bgImage.match(/url\(["']?([^"']*)["']?\)/);
            if (url && url[1]) {
                const img = new Image();
                img.src = url[1];
            }
        }
    });
}

document.addEventListener('DOMContentLoaded', preloadImages);

// ===========================
// PROGRESS INDICATOR
// Optional: Shows reading progress
// ===========================
function updateReadingProgress() {
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight - windowHeight;
    const scrolled = window.scrollY;
    const progress = (scrolled / documentHeight) * 100;
    
    // You can add a progress bar element if desired
    // For now, this function is available for future enhancement
}

window.addEventListener('scroll', updateReadingProgress);

// ===========================
// RANDOM HEART SPAWNER
// Creates occasional floating hearts while reading
// ===========================
function spawnRandomHeart() {
    if (document.getElementById('mainContent').classList.contains('active')) {
        if (Math.random() > 0.7) { // 30% chance
            createFloatingHeart();
        }
    }
}

// Spawn hearts occasionally
setInterval(spawnRandomHeart, 8000);

// ===========================
// TOUCH GESTURES FOR MOBILE
// ===========================
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', (e) => {
    touchStartY = e.changedTouches[0].screenY;
});

document.addEventListener('touchend', (e) => {
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartY - touchEndY;
    
    // Optional: Add swipe gestures if needed
    // Currently just tracking for potential future features
}

// ===========================
// CONSOLE MESSAGE
// Little easter egg
// ===========================
console.log('%c♡ Happy Birthday, Sayuri ♡', 
    'color: #d4a59a; font-size: 24px; font-weight: bold; padding: 10px;');
console.log('%cThis website was made with love, late at night, thinking about all our memories together.', 
    'color: #8b6f5c; font-size: 14px; font-style: italic;');
