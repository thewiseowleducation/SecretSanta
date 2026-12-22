/* ========================================
   SECRET SANTA GIFT REVEAL SCRIPT
   Premium Minimalistic Design
   ======================================== */

// ========================================
// CONFIGURATION
// ========================================

// Security Layer: Base64 encoded data with obfuscated variable names
// This provides obfuscation to prevent casual source code inspection
const _0x4a2b = ['cmFqLnBhbnN1cml5YUBwbGF5bGlzdC5jb20=', 'QVI2NA==', 'QkdCVERO', 'S1lFUQ==', 'LQ==', '₹', 'MjAwMA==', 'NjAxNDkwMTI3MTU3MjI5NA=='];
const _0x3c9d = 42; // Security key (future use)

// Base64 decoder
function _s(encoded) {
    try {
        return atob(encoded);
    } catch(e) {
        return '';
    }
}

// Lazy-loaded secure configuration (decoded on first access)
let _cache = {};
function _getConfig(key) {
    if (_cache[key]) return _cache[key];
    
    const configs = {
        'em': () => _s(_0x4a2b[0]),
        'g1': () => _s(_0x4a2b[1]),
        'g2': () => _s(_0x4a2b[2]),
        'g3': () => _s(_0x4a2b[3]),
        'sp': () => _s(_0x4a2b[4]),
        'cr': () => _0x4a2b[5],
        'vl': () => _s(_0x4a2b[6]),
        'rf': () => _s(_0x4a2b[7])
    };
    
    if (configs[key]) {
        _cache[key] = configs[key]();
    }
    return _cache[key] || '';
}

// Public getters (these replace direct access to sensitive data)
const ALLOWED_EMAIL = (() => _getConfig('em'))();

const GIFT_PARTS = {
    get part1() { return _getConfig('g1'); },
    get part2() { return _getConfig('g2'); },
    get part3() { return _getConfig('g3'); },
    get separator() { return _getConfig('sp'); }
};

const GIFT_AMOUNT_PARTS = {
    get currency() { return _getConfig('cr'); },
    get value() { return _getConfig('vl'); }
};

const REFERENCE_ID = (() => _getConfig('rf'))();

// ========================================
// DOM ELEMENTS
// ========================================

const emailInput = document.getElementById('emailInput');
const revealBtn = document.getElementById('revealBtn');
const errorMessage = document.getElementById('errorMessage');
const emailSection = document.getElementById('emailSection');
const giftSection = document.getElementById('giftSection');
const giftCodeElement = document.getElementById('giftCode');
const giftAmountElement = document.getElementById('giftAmount');
const referenceIdElement = document.getElementById('referenceId');
const backgroundMusic = document.getElementById('backgroundMusic');
const musicToggle = document.getElementById('musicToggle');
const unmutePrompt = document.getElementById('unmutePrompt');
const unmuteButton = document.getElementById('unmuteButton');
const musicArrowIndicator = document.getElementById('musicArrowIndicator');

// ========================================
// UTILITY FUNCTIONS
// ========================================

/**
 * Normalizes email by trimming whitespace and converting to lowercase
 * @param {string} email - Email to normalize
 * @returns {string} Normalized email
 */
function normalizeEmail(email) {
    return email.trim().toLowerCase();
}

/**
 * Validates if the entered email matches the allowed email
 * @param {string} email - Email to validate
 * @returns {boolean} True if email matches
 */
function validateEmail(email) {
    const normalizedInput = normalizeEmail(email);
    const normalizedAllowed = normalizeEmail(ALLOWED_EMAIL);
    return normalizedInput === normalizedAllowed;
}

/**
 * Constructs the gift card code from obfuscated parts
 * @returns {string} Complete gift card code
 */
function constructGiftCode() {
    const { part1, part2, part3, separator } = GIFT_PARTS;
    return `${part1}${separator}${part2}${separator}${part3}`;
}

/**
 * Constructs the gift amount from obfuscated parts
 * @returns {string} Complete gift amount
 */
function constructGiftAmount() {
    const { currency, value } = GIFT_AMOUNT_PARTS;
    return `${currency}${value}`;
}

/**
 * Displays error message to the user
 * @param {string} message - Error message to display
 */
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.add('show');
    
    // Add error styling to input
    emailInput.style.borderColor = 'var(--primary-red)';
    
    // Reset after 4 seconds
    setTimeout(() => {
        errorMessage.classList.remove('show');
        errorMessage.textContent = '';
        emailInput.style.borderColor = '';
    }, 4000);
}

/**
 * Reveals the gift card details with smooth animation
 */
function revealGift() {
    // Disable button to prevent multiple clicks
    revealBtn.disabled = true;
    
    // Create spectacular confetti burst
    createConfettiBurst();
    
    // Fade out email section
    emailSection.style.transition = 'opacity 0.3s ease-out, transform 0.3s ease-out';
    emailSection.style.opacity = '0';
    emailSection.style.transform = 'translateY(-10px)';
    
    setTimeout(() => {
        // Hide email section and show gift section
        emailSection.style.display = 'none';
        
        // Construct and display gift details
        const giftCode = constructGiftCode();
        const giftAmount = constructGiftAmount();
        
        giftCodeElement.textContent = giftCode;
        giftAmountElement.textContent = giftAmount;
        referenceIdElement.textContent = REFERENCE_ID;
        
        // Show gift section
        giftSection.style.display = 'block';
        
        // Animate gift card values
        animateGiftReveal();
        
    }, 300);
}

/**
 * Creates spectacular confetti burst
 */
function createConfettiBurst() {
    const confettiColors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f7dc6f', '#bb8fce', '#85c1e2'];
    const confettiShapes = ['●', '■', '▲', '★', '♦'];
    const confettiCount = 80;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.textContent = confettiShapes[Math.floor(Math.random() * confettiShapes.length)];
            confetti.style.color = confettiColors[Math.floor(Math.random() * confettiColors.length)];
            confetti.style.left = '50%';
            confetti.style.top = '50%';
            
            const angle = (Math.PI * 2 * i) / confettiCount;
            const velocity = Math.random() * 300 + 200;
            const rotation = Math.random() * 720 - 360;
            
            confetti.style.setProperty('--confetti-x', Math.cos(angle) * velocity + 'px');
            confetti.style.setProperty('--confetti-y', Math.sin(angle) * velocity - 100 + 'px');
            confetti.style.setProperty('--confetti-rotation', rotation + 'deg');
            
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 2000);
        }, i * 10);
    }
}

/**
 * Animates the gift card values when revealed
 */
function animateGiftReveal() {
    // Animate the code reveal
    const code = giftCodeElement.textContent;
    giftCodeElement.textContent = '';
    
    let charIndex = 0;
    const typeInterval = setInterval(() => {
        if (charIndex < code.length) {
            giftCodeElement.textContent += code[charIndex];
            charIndex++;
        } else {
            clearInterval(typeInterval);
        }
    }, 50);
    
    // Animate the amount with count-up effect
    setTimeout(() => {
        const amountText = giftAmountElement.textContent;
        const numberMatch = amountText.match(/\d+/);
        
        if (numberMatch) {
            const targetNumber = parseInt(numberMatch[0]);
            const currency = amountText.replace(/\d+/g, '');
            let currentNumber = 0;
            const increment = Math.ceil(targetNumber / 30);
            
            const countInterval = setInterval(() => {
                currentNumber += increment;
                if (currentNumber >= targetNumber) {
                    currentNumber = targetNumber;
                    clearInterval(countInterval);
                }
                giftAmountElement.textContent = currency + currentNumber;
            }, 30);
        }
    }, 100);
}

/**
 * Handles the reveal button click event
 */
function handleRevealClick() {
    const email = emailInput.value;
    
    // Check if email is empty
    if (!email) {
        showError('Please enter your email address');
        emailInput.focus();
        return;
    }
    
    // Validate email format (basic check)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showError('Please enter a valid email address');
        emailInput.focus();
        return;
    }
    
    // Validate if email matches allowed recipient
    if (validateEmail(email)) {
        // Success - reveal the gift
        revealGift();
    } else {
        // Failure - show error message
        showError('This gift is not meant for you');
    }
}

/**
 * Handles Enter key press in email input
 * @param {KeyboardEvent} event - Keyboard event
 */
function handleKeyPress(event) {
    if (event.key === 'Enter') {
        handleRevealClick();
    }
}

/**
 * Handles input changes to clear error states
 */
function handleInputChange() {
    emailInput.style.borderColor = '';
    if (errorMessage.classList.contains('show')) {
        errorMessage.classList.remove('show');
        errorMessage.textContent = '';
    }
}

// ========================================
// EVENT LISTENERS
// ========================================

// Attach event listener to reveal button
revealBtn.addEventListener('click', handleRevealClick);

// Allow Enter key to trigger reveal
emailInput.addEventListener('keypress', handleKeyPress);

// Clear error styling when user starts typing
emailInput.addEventListener('input', handleInputChange);

// Music toggle event listener
if (musicToggle) {
    musicToggle.addEventListener('click', toggleMusic);
}

// ========================================
// INTERACTIVE ANIMATIONS
// ========================================

/**
 * Creates cursor trail effect with Christmas particles
 */
function createCursorTrail() {
    const particles = ['❄️', '✨', '⭐', '🎄', '🎁'];
    let lastParticleTime = 0;
    const particleDelay = 100; // milliseconds between particles
    
    document.addEventListener('mousemove', (e) => {
        const currentTime = Date.now();
        
        if (currentTime - lastParticleTime > particleDelay) {
            const particle = document.createElement('div');
            particle.className = 'cursor-particle';
            particle.textContent = particles[Math.floor(Math.random() * particles.length)];
            particle.style.left = e.clientX + 'px';
            particle.style.top = e.clientY + 'px';
            
            document.body.appendChild(particle);
            
            lastParticleTime = currentTime;
            
            // Remove particle after animation
            setTimeout(() => {
                particle.remove();
            }, 1000);
        }
    });
}

/**
 * Creates parallax effect on background elements
 */
function initParallaxEffect() {
    const ornaments = document.querySelectorAll('.ornament');
    const stars = document.querySelectorAll('.star');
    
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        ornaments.forEach((ornament, index) => {
            const speed = (index + 1) * 10;
            const x = (mouseX - 0.5) * speed;
            const y = (mouseY - 0.5) * speed;
            ornament.style.transform = `translate(${x}px, ${y}px)`;
        });
        
        stars.forEach((star, index) => {
            const speed = (index + 1) * 15;
            const x = (mouseX - 0.5) * speed;
            const y = (mouseY - 0.5) * speed;
            star.style.transform = `translate(${x}px, ${y}px) scale(1)`;
        });
    });
}

/**
 * Makes card tilt on mouse move (3D effect)
 */
function initCardTiltEffect() {
    const card = document.querySelector('.card');
    const container = document.querySelector('.container');
    
    container.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    
    container.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    });
}

/**
 * Creates floating particles around the card
 */
function createFloatingParticles() {
    const container = document.querySelector('.container');
    const particleCount = 15;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'floating-particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 5 + 's';
        particle.style.animationDuration = (Math.random() * 3 + 4) + 's';
        
        const particleTypes = ['✨', '⭐', '💫'];
        particle.textContent = particleTypes[Math.floor(Math.random() * particleTypes.length)];
        
        container.appendChild(particle);
    }
}

/**
 * Interactive snowflakes that react to cursor
 */
function initInteractiveSnowflakes() {
    const snowflakes = document.querySelectorAll('.snowflake');
    
    // Make snowflakes react to cursor proximity
    document.addEventListener('mousemove', (e) => {
        snowflakes.forEach(snowflake => {
            const rect = snowflake.getBoundingClientRect();
            const snowflakeX = rect.left + rect.width / 2;
            const snowflakeY = rect.top + rect.height / 2;
            
            const distanceX = e.clientX - snowflakeX;
            const distanceY = e.clientY - snowflakeY;
            const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
            
            if (distance < 100) {
                const angle = Math.atan2(distanceY, distanceX);
                const force = (100 - distance) / 5;
                const moveX = -Math.cos(angle) * force;
                const moveY = -Math.sin(angle) * force;
                
                snowflake.style.transform = `translate(${moveX}px, ${moveY}px) rotate(45deg)`;
            } else {
                snowflake.style.transform = '';
            }
        });
    });
    
    // Make snowflakes clickable for fun
    snowflakes.forEach(snowflake => {
        snowflake.style.cursor = 'pointer';
        snowflake.style.pointerEvents = 'auto';
        
        snowflake.addEventListener('click', function(e) {
            e.stopPropagation();
            
            // Create burst effect
            for (let i = 0; i < 8; i++) {
                const particle = document.createElement('div');
                particle.className = 'snowflake-burst';
                particle.textContent = '❄️';
                particle.style.left = e.clientX + 'px';
                particle.style.top = e.clientY + 'px';
                
                const angle = (Math.PI * 2 * i) / 8;
                const velocity = 50;
                particle.style.setProperty('--burst-x', Math.cos(angle) * velocity + 'px');
                particle.style.setProperty('--burst-y', Math.sin(angle) * velocity + 'px');
                
                document.body.appendChild(particle);
                
                setTimeout(() => particle.remove(), 800);
            }
            
            // Animate the clicked snowflake
            this.style.animation = 'none';
            setTimeout(() => {
                this.style.animation = '';
            }, 10);
        });
    });
}

/**
 * Add ripple effect on click/touch
 */
function initClickRippleEffect() {
    function createRipple(x, y) {
        const ripple = document.createElement('div');
        ripple.className = 'click-ripple';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        
        document.body.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }
    
    // Mouse click
    document.addEventListener('click', (e) => {
        createRipple(e.clientX, e.clientY);
    });
    
    // Touch support
    document.addEventListener('touchstart', (e) => {
        if (e.touches.length > 0) {
            createRipple(e.touches[0].clientX, e.touches[0].clientY);
        }
    });
}

/**
 * Shake ornaments when cursor is near
 */
function initOrnamentInteraction() {
    const ornaments = document.querySelectorAll('.ornament');
    
    document.addEventListener('mousemove', (e) => {
        ornaments.forEach(ornament => {
            const rect = ornament.getBoundingClientRect();
            const ornamentX = rect.left + rect.width / 2;
            const ornamentY = rect.top + rect.height / 2;
            
            const distanceX = e.clientX - ornamentX;
            const distanceY = e.clientY - ornamentY;
            const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
            
            if (distance < 150) {
                ornament.style.animation = 'shake 0.5s ease-in-out';
            } else {
                ornament.style.animation = '';
            }
        });
    });
}

/**
 * Add smooth scroll reveal animation
 */
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.card, .ornament, .star').forEach(el => {
        observer.observe(el);
    });
}

/**
 * Creates additional Santa sleigh animations at random intervals
 */
function initMultipleSantaFlights() {
    const container = document.querySelector('.santa-sleigh-container');
    if (!container) return;
    
    // Function to create a new Santa sleigh
    function createSantaSleigh() {
        const sleigh = document.createElement('div');
        sleigh.className = 'santa-sleigh santa-sleigh-extra';
        
        // Random vertical position (between 10% and 30%)
        const topPosition = Math.random() * 20 + 10;
        sleigh.style.top = topPosition + '%';
        
        // Random delay
        const delay = Math.random() * 5;
        sleigh.style.animationDelay = delay + 's';
        
        sleigh.innerHTML = `
            <div class="reindeer">🦌🦌</div>
            <div class="sleigh-rope">～～～</div>
            <div class="santa">🛷🎅</div>
            <div class="sparkles">
                <span class="sparkle">✨</span>
                <span class="sparkle">✨</span>
                <span class="sparkle">✨</span>
            </div>
        `;
        
        container.appendChild(sleigh);
        
        // Remove after animation completes to prevent DOM bloat
        setTimeout(() => {
            sleigh.remove();
        }, 30000); // 25s animation + 5s buffer
    }
    
    // Create additional Santa sleighs at intervals
    setInterval(() => {
        // 50% chance to create a Santa every 15 seconds
        if (Math.random() > 0.5) {
            createSantaSleigh();
        }
    }, 15000);
    
    // Create one extra Santa after 12 seconds
    setTimeout(() => {
        createSantaSleigh();
    }, 12000);
}

// ========================================
// INITIALIZATION
// ========================================

/**
 * Detects if device is mobile or tablet
 */
function isMobileDevice() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) 
        || window.innerWidth < 768;
}

// ========================================
// BACKGROUND MUSIC CONTROL (Muted Auto-play Strategy)
// ========================================

let isMusicPlaying = false;
let isMusicMuted = true;

/**
 * Unmutes the audio and hides the prompt
 */
function unmuteAudio() {
    if (!backgroundMusic) return;
    
    // Unmute and set volume
    backgroundMusic.muted = false;
    backgroundMusic.volume = 0.3;
    isMusicMuted = false;
    
    // Ensure it's playing
    backgroundMusic.play().then(() => {
        isMusicPlaying = true;
        musicToggle.classList.add('playing');
        musicToggle.classList.remove('muted');
        
        const musicOnIcon = musicToggle.querySelector('.music-on');
        const musicOffIcon = musicToggle.querySelector('.music-off');
        if (musicOnIcon && musicOffIcon) {
            musicOnIcon.style.display = 'block';
            musicOffIcon.style.display = 'none';
        }
        
        console.log('🎵 Audio unmuted and playing!');
    }).catch(error => {
        console.log('Error playing audio:', error);
    });
    
    // Hide unmute prompt with animation
    if (unmutePrompt) {
        unmutePrompt.style.opacity = '0';
        setTimeout(() => {
            unmutePrompt.style.display = 'none';
        }, 300);
    }
    
    // Hide arrow indicator when music starts
    if (musicArrowIndicator) {
        musicArrowIndicator.classList.add('hidden');
    }
}

/**
 * Checks if audio is playing muted and shows unmute prompt
 */
function checkMutedAutoPlay() {
    if (!backgroundMusic) return;
    
    // Check if audio is playing (muted)
    const isPlaying = !backgroundMusic.paused;
    const isMuted = backgroundMusic.muted;
    
    console.log('🎵 Audio state - Playing:', isPlaying, 'Muted:', isMuted);
    
    if (isPlaying && isMuted) {
        // Audio is playing muted! Show unmute prompt
        console.log('✅ Muted auto-play successful! Showing unmute prompt...');
        
        if (unmutePrompt) {
            unmutePrompt.style.display = 'flex';
            setTimeout(() => {
                unmutePrompt.style.opacity = '1';
            }, 10);
        }
        
        isMusicPlaying = true;
    } else if (isPlaying && !isMuted) {
        // Already playing with sound - perfect!
        console.log('🎵 Audio is already playing with sound!');
        isMusicPlaying = true;
        isMusicMuted = false;
        musicToggle.classList.add('playing');
        
        // Hide arrow indicator if music is already playing
        if (musicArrowIndicator) {
            musicArrowIndicator.classList.add('hidden');
        }
    } else {
        // Not playing at all - try to start it
        console.log('⚠️ Audio not playing, attempting to start...');
        attemptAutoPlay();
    }
}

/**
 * Attempts to start audio playback
 */
function attemptAutoPlay() {
    if (!backgroundMusic) return;
    
    // Try muted first (more likely to succeed)
    backgroundMusic.muted = true;
    backgroundMusic.volume = 0.3;
    
    backgroundMusic.play().then(() => {
        console.log('✅ Muted auto-play started!');
        isMusicPlaying = true;
        
        // Show unmute prompt
        if (unmutePrompt) {
            unmutePrompt.style.display = 'flex';
            setTimeout(() => {
                unmutePrompt.style.opacity = '1';
            }, 10);
        }
    }).catch(error => {
        console.log('❌ Even muted auto-play blocked:', error.message);
        console.log('💡 Please click the music button to start playback');
        
        // Show music button notification
        musicToggle.classList.add('has-notification');
        musicToggle.title = 'Click to play Jingle Bells music! 🎵';
    });
}

/**
 * Initializes background music controls
 */
function initBackgroundMusic() {
    if (!backgroundMusic) {
        console.log('❌ Audio element not found');
        return;
    }
    
    console.log('🎵 Initializing background music with muted auto-play...');
    
    // Set up unmute button handler
    if (unmuteButton) {
        unmuteButton.addEventListener('click', unmuteAudio);
    }
    
    // Check if HTML5 autoplay attribute worked
    setTimeout(() => {
        checkMutedAutoPlay();
    }, 500);
    
    // Also check when audio is ready
    backgroundMusic.addEventListener('canplay', () => {
        console.log('🎵 Audio file loaded and ready');
        setTimeout(() => {
            checkMutedAutoPlay();
        }, 100);
    }, { once: true });
    
    // Fallback: try to start if not playing after 1 second
    setTimeout(() => {
        if (!isMusicPlaying) {
            console.log('🔄 Fallback: Attempting to start audio...');
            attemptAutoPlay();
        }
    }, 1000);
}

/**
 * Toggles background music on/off
 */
function toggleMusic() {
    if (!backgroundMusic) return;
    
    const musicOnIcon = musicToggle.querySelector('.music-on');
    const musicOffIcon = musicToggle.querySelector('.music-off');
    
    if (isMusicPlaying && !backgroundMusic.paused) {
        // Pause music
        backgroundMusic.pause();
        isMusicPlaying = false;
        musicToggle.classList.remove('playing');
        musicToggle.classList.add('muted');
        if (musicOnIcon && musicOffIcon) {
            musicOnIcon.style.display = 'none';
            musicOffIcon.style.display = 'block';
        }
        
        // Show arrow indicator when music is paused
        if (musicArrowIndicator) {
            musicArrowIndicator.classList.remove('hidden');
        }
        
        console.log('🔇 Music paused');
    } else {
        // Play music (unmuted)
        backgroundMusic.muted = false;
        backgroundMusic.volume = 0.3;
        isMusicMuted = false;
        
        backgroundMusic.play().then(() => {
            isMusicPlaying = true;
            musicToggle.classList.add('playing');
            musicToggle.classList.remove('muted');
            musicToggle.classList.remove('has-notification');
            if (musicOnIcon && musicOffIcon) {
                musicOnIcon.style.display = 'block';
                musicOffIcon.style.display = 'none';
            }
            
            // Hide unmute prompt if visible
            if (unmutePrompt && unmutePrompt.style.display !== 'none') {
                unmutePrompt.style.opacity = '0';
                setTimeout(() => {
                    unmutePrompt.style.display = 'none';
                }, 300);
            }
            
            // Hide arrow indicator when music starts
            if (musicArrowIndicator) {
                musicArrowIndicator.classList.add('hidden');
            }
            
            console.log('🎵 Music playing');
        }).catch(error => {
            console.log('❌ Audio playback failed:', error);
            alert('Unable to play audio. Please check if the audio file "jingle-bells.mp3" exists in the same folder.');
        });
    }
}


// Focus on email input when page loads
window.addEventListener('load', () => {
    // Hide loading screen after a short delay
    setTimeout(() => {
        const loadingScreen = document.getElementById('loadingScreen');
        if (loadingScreen) {
            loadingScreen.classList.add('hidden');
            setTimeout(() => {
                loadingScreen.remove();
            }, 500);
        }
    }, 1000);
    
    emailInput.focus();
    
    const isMobile = isMobileDevice();
    
    // Initialize background music
    initBackgroundMusic();
    
    // Initialize all interactive features
    if (!isMobile) {
        // Desktop-only features (more performance intensive)
        createCursorTrail();
        initParallaxEffect();
        initCardTiltEffect();
        createFloatingParticles();
        initInteractiveSnowflakes();
        initOrnamentInteraction();
    }
    
    // Features for all devices
    initClickRippleEffect();
    initScrollAnimations();
    initMultipleSantaFlights();
    
    // Add mobile-specific touch feedback
    if (isMobile) {
        document.body.classList.add('mobile-device');
    }
});

// Prevent context menu for basic security
document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
});

// Disable common keyboard shortcuts for viewing source
document.addEventListener('keydown', (e) => {
    // Disable F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U
    if (
        e.key === 'F12' ||
        (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J')) ||
        (e.ctrlKey && e.key === 'u')
    ) {
        e.preventDefault();
    }
});

// ========================================
// EARLY MUSIC INITIALIZATION
// HTML5 autoplay attribute (muted) should start audio automatically
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('🎵 DOM loaded - checking if muted auto-play started...');
    
    const audio = document.getElementById('backgroundMusic');
    if (audio) {
        // The HTML autoplay attribute should have started muted playback
        // We'll check the status in initBackgroundMusic()
        console.log('Audio element found, autoplay attribute is set to muted');
    }
});
