// ========================================
// NAVBAR ACTIVE STATE
// ========================================
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');

function updateActiveNav() {
    const scrollPos = window.scrollY + 200;
    
    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        
        if (scrollPos >= top && scrollPos < top + height) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('data-section') === id) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveNav);

// Smooth scroll on nav click
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const target = document.querySelector(targetId);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ========================================
// SCROLL FADE-IN ANIMATION
// ========================================
const fadeElements = document.querySelectorAll('.fade-in');

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

fadeElements.forEach(el => fadeObserver.observe(el));

// ========================================
// PORTFOLIO TABS
// ========================================
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const tab = btn.getAttribute('data-tab');
        
        // Update active tab button
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Update active tab content
        tabContents.forEach(content => {
            content.classList.remove('active');
            if (content.id === tab) {
                content.classList.add('active');
            }
        });
    });
});

// ========================================
// CAROUSEL FUNCTIONALITY
// ========================================
function changeSlide(tabId, direction) {
    const container = document.getElementById(tabId);
    const track = container.querySelector('.carousel-track');
    const cardWidth = track.firstElementChild.offsetWidth + 25; // card width + gap
    
    track.scrollBy({
        left: direction * cardWidth,
        behavior: 'smooth'
    });
}

// Touch/Swipe support for carousel
document.querySelectorAll('.carousel-track').forEach(track => {
    let isDown = false;
    let startX;
    let scrollLeft;
    
    track.addEventListener('mousedown', (e) => {
        isDown = true;
        track.style.cursor = 'grabbing';
        startX = e.pageX - track.offsetLeft;
        scrollLeft = track.scrollLeft;
    });
    
    track.addEventListener('mouseleave', () => {
        isDown = false;
        track.style.cursor = 'grab';
    });
    
    track.addEventListener('mouseup', () => {
        isDown = false;
        track.style.cursor = 'grab';
    });
    
    track.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - track.offsetLeft;
        const walk = (x - startX) * 2;
        track.scrollLeft = scrollLeft - walk;
    });
});

// ========================================
// CONTACT FORM
// ========================================
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const btn = e.target.querySelector('.btn-send');
    const originalText = btn.innerHTML;
    
    btn.innerHTML = '<i class="fas fa-check"></i> Pesan Terkirim!';
    btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
    
    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = '';
        e.target.reset();
    }, 2000);
});

// ========================================
// COMMENT FORM
// ========================================
document.getElementById('commentForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const nameInput = e.target.querySelector('input[type="text"]');
    const commentInput = e.target.querySelector('textarea');
    const name = nameInput.value.trim();
    const comment = commentInput.value.trim();
    
    if (!name || !comment) return;
    
    // Create new comment
    const commentsList = document.getElementById('commentsList');
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    
    const commentHTML = `
        <div class="comment-item" style="animation: fadeIn 0.5s ease;">
            <div class="comment-avatar"><i class="fas fa-user-circle"></i></div>
            <div class="comment-body">
                <div class="comment-header">
                    <strong>${escapeHTML(name)}</strong>
                    <span>${dateStr}</span>
                </div>
                <p>${escapeHTML(comment)}</p>
            </div>
        </div>
    `;
    
    commentsList.insertAdjacentHTML('afterbegin', commentHTML);
    
    // Update count
    const countEl = document.getElementById('commentCount');
    countEl.textContent = parseInt(countEl.textContent) + 1;
    
    // Reset form
    e.target.reset();
    
    // Success feedback
    const btn = e.target.querySelector('.btn-comment');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check"></i> Komentar Terkirim!';
    btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
    
    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = '';
    }, 2000);
});

function escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

// ========================================
// PARALLAX EFFECT ON HOME
// ========================================
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const homeBg = document.querySelector('.home-bg');
    
    if (homeBg && scrolled < window.innerHeight) {
        homeBg.style.transform = `translateY(${scrolled * 0.4}px)`;
    }
});

// ========================================
// NAVBAR BACKGROUND ON SCROLL
// ========================================
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 100) {
        navbar.style.top = '10px';
    } else {
        navbar.style.top = '20px';
    }
});

// ========================================
// PROFILE PHOTO HOVER & SPIDER-MAN REVEAL
// ========================================
const profileContainer = document.getElementById('profileContainer') || document.querySelector('.profile-photo-container');
const profileSpiderman = document.getElementById('profileSpiderman');
const profileCursorDot = document.getElementById('profileCursorDot');

if (profileContainer) {
    profileContainer.addEventListener('mouseenter', () => {
        profileContainer.classList.add('hovering');
    });

    profileContainer.addEventListener('mousemove', (e) => {
        const rect = profileContainer.getBoundingClientRect();
        const relX = e.clientX - rect.left;
        const relY = e.clientY - rect.top;
        const x = relX / rect.width;
        const y = relY / rect.height;

        const rotateX = (y - 0.5) * 10;
        const rotateY = (x - 0.5) * -10;
        profileContainer.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

        if (profileSpiderman) {
            profileSpiderman.style.setProperty('--mask-x', `${relX}px`);
            profileSpiderman.style.setProperty('--mask-y', `${relY}px`);
        }

        if (profileCursorDot) {
            profileCursorDot.style.left = `${relX}px`;
            profileCursorDot.style.top = `${relY}px`;
        }
    });

    profileContainer.addEventListener('mouseleave', () => {
        profileContainer.classList.remove('hovering');
        profileContainer.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    });
}

// ========================================
// TYPING EFFECT (Optional Enhancement)
// ========================================
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// ========================================
// COUNTER ANIMATION
// ========================================
function animateCounters() {
    const counters = document.querySelectorAll('.summary-count');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent);
        let current = 0;
        const increment = target / 30;
        const duration = 1500;
        const stepTime = duration / 30;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            counter.textContent = Math.floor(current);
        }, stepTime);
    });
}

// Trigger counter animation when summary cards are visible
const summaryCards = document.querySelector('.portfolio-summary');
if (summaryCards) {
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counterObserver.observe(summaryCards);
}

// ========================================
// SMOOTH SECTION TRANSITIONS
// ========================================
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('section-visible');
        }
    });
}, { threshold: 0.1 });

sections.forEach(section => sectionObserver.observe(section));

// ========================================
// INITIALIZE
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    // Set initial active nav
    updateActiveNav();
    
    // Add grab cursor to carousel tracks
    document.querySelectorAll('.carousel-track').forEach(track => {
        track.style.cursor = 'grab';
    });
});

