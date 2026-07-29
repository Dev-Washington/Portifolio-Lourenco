/**
 * SpaceEngine - Procedural Starfield & Parallax
 * Washington Lourenço Portfolio
 */

class SpaceEngine {
    constructor() {
        this.canvas = document.createElement('canvas');
        this.canvas.id = 'space-canvas';
        document.body.prepend(this.canvas);
        this.ctx = this.canvas.getContext('2d');
        
        this.stars = [];
        this.numStars = 400;
        this.scrollPos = 0;
        
        this.init();
        window.addEventListener('resize', () => this.resize());
        window.addEventListener('scroll', () => this.handleScroll());
        this.animate();
    }

    init() {
        this.resize();
        this.createStars();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        // Re-generate stars to fit new size if needed
        if(this.stars.length === 0) this.createStars();
    }

    createStars() {
        this.stars = [];
        for (let i = 0; i < this.numStars; i++) {
            this.stars.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height * 3, // Create stars beyond initial view
                size: Math.random() * 1.5,
                opacity: Math.random(),
                speed: Math.random() * 0.5 + 0.1 // For parallax scroll effect
            });
        }
    }

    handleScroll() {
        this.scrollPos = window.scrollY;
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.stars.forEach(star => {
            // Calculate parallax position
            let yPos = (star.y - (this.scrollPos * star.speed)) % (this.canvas.height * 2);
            if (yPos < -10) yPos += this.canvas.height * 2;

            this.ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
            this.ctx.beginPath();
            this.ctx.arc(star.x, yPos, star.size, 0, Math.PI * 2);
            this.ctx.fill();
        });
        
        // Add a subtle vignette to the edges
        const gradient = this.ctx.createRadialGradient(
            this.canvas.width / 2, this.canvas.height / 2, 0,
            this.canvas.width / 2, this.canvas.height / 2, this.canvas.width / 1.2
        );
        gradient.addColorStop(0, 'rgba(5, 5, 5, 0)');
        gradient.addColorStop(1, 'rgba(5, 5, 5, 0.8)');
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }

    animate() {
        this.draw();
        requestAnimationFrame(() => this.animate());
    }
}

// Start engine when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new SpaceEngine();
});
