// script.js

document.addEventListener('DOMContentLoaded', async () => {
    // Check if running via file:// protocol
    if (window.location.protocol === 'file:') {
        const loader = document.getElementById('loader');
        loader.innerHTML = `
            <div style="text-align: center; padding: 20px; background: white; border-radius: 10px; box-shadow: 0 4px 15px rgba(0,0,0,0.1); max-width: 80%; line-height: 1.6;">
                <h2 style="color: #ff85a1;">Local File Restriction</h2>
                <p>Browsers block some features (like loading photos and music) when you open <strong>index.html</strong> directly.</p>
                <p>To see the website properly, you need to run it through a <strong>Local Server</strong>.</p>
                <p style="font-size: 0.9rem; color: #666;">(Don't worry, I'll provide a preview link for you in a moment!)</p>
            </div>
        `;
        return;
    }

    // Register Service Worker
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('sw.js').then(reg => {
                console.log('SW registered:', reg);
            }).catch(err => {
                console.log('SW registration failed:', err);
            });
        });
    }

    let config = {};
    try {
        const response = await fetch('config.json');
        if (!response.ok) throw new Error('Failed to fetch config');
        config = await response.json();
        init(config);
    } catch (error) {
        console.error('Failed to load config:', error);
        document.getElementById('loader').style.display = 'none';
        alert('Error loading website configuration. Please ensure config.json is present and valid.');
    }
});

let passwordAttempts = 0;
const MAX_ATTEMPTS = 10;

function init(config) {
    setupTypewriter(config.herName);
    setupTimeline(config.photos);
    setupHearts();
    setupAuth(config.private);
    setupParallax();
    setupIntersectionObserver();
    
    // Hide loader
    document.getElementById('loader').style.display = 'none';
}

// 1. Typewriter Effect
function setupTypewriter(name) {
    const element = document.getElementById('typewriter');
    const text = `6 months of loving you, ${name}...`;
    let i = 0;
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, 3000 / text.length); // Complete in 3 seconds
        }
    }
    type();
}

// 2. Timeline & Gallery (Updated to Grid)
function setupTimeline(photos) {
    const container = document.getElementById('photo-timeline');
    photos.forEach((photo, index) => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        
        item.innerHTML = `
            <div onclick="openLightbox('images/${photo.filename}')">
                <img src="images/${photo.filename}" alt="Memory" loading="lazy">
                <div class="gallery-date">${formatDate(photo.date)}</div>
            </div>
        `;
        container.appendChild(item);
    });
}

function formatDate(dateStr) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateStr).toLocaleDateString(undefined, options);
}

// 3. Heart Particles
function setupHearts() {
    const container = document.getElementById('heart-container');
    
    function createHeart() {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = (Math.random() * 3 + 2) + 's';
        heart.style.opacity = Math.random();
        container.appendChild(heart);
        
        setTimeout(() => heart.remove(), 5000);
    }

    // Trigger on 15-second interval
    setInterval(createHeart, 15000);
    
    // Trigger on scroll
    window.addEventListener('scroll', () => {
        if (Math.random() > 0.95) createHeart();
    }, { passive: true });
}

// 4. Audio Player Removed

// 5. Password Protection (SHA-256)
async function setupAuth(privateData) {
    const authBtn = document.getElementById('auth-btn');
    const passInput = document.getElementById('private-password');
    const hintText = document.getElementById('auth-hint');
    const privateSection = document.getElementById('private-content');
    const authSection = document.getElementById('private-auth');
    
    authBtn.onclick = async () => {
        if (passwordAttempts >= MAX_ATTEMPTS) {
            hintText.textContent = "Too many attempts. Please try again later.";
            authBtn.disabled = true;
            return;
        }

        const password = passInput.value.trim().toLowerCase();
        const hash = await sha256(password);
        
        if (hash === window.SECRETS.passwordHash) {
            authSection.classList.add('hidden');
            privateSection.classList.remove('hidden');
            
            // Setup Private Content
            const letterContainer = document.getElementById('love-letter');
            letterContainer.innerHTML = `
                <div class="letter-text">${privateData.letter}</div>
                <div class="letter-images">
                    ${privateData.images.map(img => `<img src="images/${img}" class="letter-img" alt="Memory" loading="lazy">`).join('')}
                </div>
            `;
            
            const video = document.getElementById('private-video');
            video.querySelector('source').src = privateData.videoUrl;
            video.load();
        } else {
            passwordAttempts++;
            hintText.textContent = privateData.hint;
            passInput.value = '';
            
            if (passwordAttempts >= MAX_ATTEMPTS) {
                hintText.textContent = "Too many attempts. Locked for security.";
                authBtn.disabled = true;
            }
        }
    };
}

async function sha256(message) {
    const msgBuffer = new TextEncoder().encode(message);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// 6. Intersection Observer for animations
function setupIntersectionObserver() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.section').forEach(section => observer.observe(section));
}

// 7. Parallax Scrolling
function setupParallax() {
    const hero = document.querySelector('.hero');
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        if (scrolled < window.innerHeight) {
            hero.style.transform = `translateY(${scrolled * 0.4}px)`;
        }
    }, { passive: true });
}

// 8. Lightbox (Removed Captions)
function openLightbox(src) {
    const lb = document.getElementById('lightbox');
    const lbImg = document.getElementById('lightbox-img');
    
    lb.style.display = 'flex'; // Use flex for centering
    lb.style.justifyContent = 'center';
    lb.style.alignItems = 'center';
    lbImg.src = src;
}

document.querySelector('.close').onclick = () => {
    document.getElementById('lightbox').style.display = 'none';
};

window.onclick = (event) => {
    const lb = document.getElementById('lightbox');
    if (event.target == lb) lb.style.display = 'none';
};
