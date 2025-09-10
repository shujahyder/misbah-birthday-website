// Main page JavaScript functionality

function revealSurprise() {
    // Add click animation to button
    const button = document.querySelector('.surprise-button');
    button.style.transform = 'scale(0.95)';
    
    // Create sparkle effect
    createSparkleEffect();
    
    // Wait a moment for animation, then redirect
    setTimeout(() => {
        window.location.href = 'surprise.html';
    }, 800);
}

function createSparkleEffect() {
    const sparkleContainer = document.createElement('div');
    sparkleContainer.style.position = 'fixed';
    sparkleContainer.style.top = '0';
    sparkleContainer.style.left = '0';
    sparkleContainer.style.width = '100%';
    sparkleContainer.style.height = '100%';
    sparkleContainer.style.pointerEvents = 'none';
    sparkleContainer.style.zIndex = '1000';
    
    document.body.appendChild(sparkleContainer);
    
    // Create multiple sparkles
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            createSparkle(sparkleContainer);
        }, i * 50);
    }
    
    // Remove sparkle container after animation
    setTimeout(() => {
        document.body.removeChild(sparkleContainer);
    }, 2000);
}

function createSparkle(container) {
    const sparkle = document.createElement('div');
    sparkle.innerHTML = '✨';
    sparkle.style.position = 'absolute';
    sparkle.style.fontSize = '20px';
    sparkle.style.left = Math.random() * 100 + '%';
    sparkle.style.top = Math.random() * 100 + '%';
    sparkle.style.animation = 'sparkleAnimation 1s ease-out forwards';
    
    // Add sparkle animation CSS
    if (!document.getElementById('sparkle-styles')) {
        const style = document.createElement('style');
        style.id = 'sparkle-styles';
        style.textContent = `
            @keyframes sparkleAnimation {
                0% {
                    opacity: 0;
                    transform: scale(0) rotate(0deg);
                }
                50% {
                    opacity: 1;
                    transform: scale(1.5) rotate(180deg);
                }
                100% {
                    opacity: 0;
                    transform: scale(0) rotate(360deg);
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    container.appendChild(sparkle);
    
    // Remove sparkle after animation
    setTimeout(() => {
        if (container.contains(sparkle)) {
            container.removeChild(sparkle);
        }
    }, 1000);
}

// Add some interactive effects
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effect to photo
    const photo = document.querySelector('.main-photo');
    if (photo) {
        photo.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05) rotate(2deg)';
        });
        
        photo.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    }
    
    // Add click effect to hearts
    const hearts = document.querySelectorAll('.heart');
    hearts.forEach(heart => {
        heart.addEventListener('click', function() {
            this.style.animation = 'none';
            this.style.transform = 'scale(1.5)';
            setTimeout(() => {
                this.style.animation = '';
                this.style.transform = '';
            }, 300);
        });
    });
});

// Add some background music trigger (optional)
function playBirthdaySound() {
    // This would play a birthday sound if audio file is available
    // For now, we'll just add a visual celebration
    createSparkleEffect();
}

