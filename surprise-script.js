// Surprise page JavaScript functionality

function goBack() {
    // Add click animation to button
    const button = document.querySelector('.back-button');
    button.style.transform = 'scale(0.95)';
    
    // Wait a moment for animation, then redirect
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 300);
}

// Create additional celebration effects
function createCelebrationBurst() {
    const burstContainer = document.createElement('div');
    burstContainer.style.position = 'fixed';
    burstContainer.style.top = '0';
    burstContainer.style.left = '0';
    burstContainer.style.width = '100%';
    burstContainer.style.height = '100%';
    burstContainer.style.pointerEvents = 'none';
    burstContainer.style.zIndex = '1000';
    
    document.body.appendChild(burstContainer);
    
    // Create celebration emojis
    const celebrationEmojis = ['🎉', '🎊', '🎈', '🎂', '💜', '💖', '✨', '🌟'];
    
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            createCelebrationEmoji(burstContainer, celebrationEmojis);
        }, i * 100);
    }
    
    // Remove burst container after animation
    setTimeout(() => {
        if (document.body.contains(burstContainer)) {
            document.body.removeChild(burstContainer);
        }
    }, 3000);
}

function createCelebrationEmoji(container, emojis) {
    const emoji = document.createElement('div');
    emoji.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
    emoji.style.position = 'absolute';
    emoji.style.fontSize = '30px';
    emoji.style.left = Math.random() * 100 + '%';
    emoji.style.top = Math.random() * 100 + '%';
    emoji.style.animation = 'celebrationBurst 2s ease-out forwards';
    
    // Add celebration animation CSS
    if (!document.getElementById('celebration-styles')) {
        const style = document.createElement('style');
        style.id = 'celebration-styles';
        style.textContent = `
            @keyframes celebrationBurst {
                0% {
                    opacity: 0;
                    transform: scale(0) rotate(0deg);
                }
                20% {
                    opacity: 1;
                    transform: scale(1.5) rotate(90deg);
                }
                80% {
                    opacity: 1;
                    transform: scale(1) rotate(270deg);
                }
                100% {
                    opacity: 0;
                    transform: scale(0) rotate(360deg);
                }
            }
            
            @keyframes photoShake {
                0%, 100% { transform: translateX(0); }
                25% { transform: translateX(-5px) rotate(-1deg); }
                75% { transform: translateX(5px) rotate(1deg); }
            }
        `;
        document.head.appendChild(style);
    }
    
    container.appendChild(emoji);
    
    // Remove emoji after animation
    setTimeout(() => {
        if (container.contains(emoji)) {
            container.removeChild(emoji);
        }
    }, 2000);
}

// Add interactive effects when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Trigger celebration burst after a delay
    setTimeout(() => {
        createCelebrationBurst();
    }, 2000);
    
    // Add click effects to photos
    const photos = document.querySelectorAll('.gallery-photo');
    photos.forEach(photo => {
        photo.addEventListener('click', function() {
            this.style.animation = 'photoShake 0.5s ease-in-out';
            createCelebrationBurst();
            
            setTimeout(() => {
                this.style.animation = '';
            }, 500);
        });
        
        // Add hover effects
        photo.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05) rotate(2deg)';
            this.style.boxShadow = '0 20px 40px rgba(255, 107, 157, 0.6)';
        });
        
        photo.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
            this.style.boxShadow = '';
        });
    });
    
    // Add click effect to cake
    const cake = document.querySelector('.cake-emoji');
    if (cake) {
        cake.addEventListener('click', function() {
            this.style.animation = 'none';
            this.style.transform = 'scale(1.3) rotate(10deg)';
            createCelebrationBurst();
            
            setTimeout(() => {
                this.style.animation = '';
                this.style.transform = '';
            }, 500);
        });
    }
    
    // Add click effects to balloons
    const balloons = document.querySelectorAll('.balloon');
    balloons.forEach(balloon => {
        balloon.addEventListener('click', function() {
            this.style.animation = 'none';
            this.style.transform = 'scale(1.5) translateY(-20px)';
            
            setTimeout(() => {
                this.style.animation = '';
                this.style.transform = '';
            }, 300);
        });
    });
    
    // Add click effects to hearts
    const hearts = document.querySelectorAll('.heart');
    hearts.forEach(heart => {
        heart.addEventListener('click', function() {
            this.style.animation = 'none';
            this.style.transform = 'scale(2) rotate(360deg)';
            
            setTimeout(() => {
                this.style.animation = '';
                this.style.transform = '';
            }, 500);
        });
    });
    
    // Add click effect to message card
    const messageCard = document.querySelector('.message-card');
    if (messageCard) {
        messageCard.addEventListener('click', function() {
            this.style.transform = 'scale(1.02)';
            this.style.boxShadow = '0 25px 50px rgba(255, 107, 157, 0.4)';
            
            setTimeout(() => {
                this.style.transform = '';
                this.style.boxShadow = '';
            }, 200);
        });
    }
});

// Add periodic celebration bursts
setInterval(() => {
    if (Math.random() < 0.3) { // 30% chance every 5 seconds
        createCelebrationBurst();
    }
}, 5000);

// Add some fun sound effects (visual feedback for now)
function celebrateClick() {
    createCelebrationBurst();
}

