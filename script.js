document.addEventListener('DOMContentLoaded', () => {
    // Check if the previous page was the quiz page
    if (document.referrer.includes('page1.html')) {
        document.body.classList.add('home-page-load');
        
        // Cleanup: Remove the class after animation so it doesn't break future clicks
        setTimeout(() => {
            document.body.classList.remove('home-page-load');
        }, 700);
    }
});
window.addEventListener('scroll', () => {
    const wrapper = document.querySelector('.sticky-wrapper');
    
    // When you've scrolled 200px down, the animation starts
    if (window.scrollY > 10) {
        wrapper.classList.add('active-state');
    } else {
        wrapper.classList.remove('active-state');
    }
});

// Remove any old 'click' listeners you had for the quiz button and use this:
const startButton = document.querySelector('.quiz-button');
const overlay = document.querySelector('.transition-overlay');

if (startButton) {
    // We find the <a> tag wrapping the button
    const link = startButton.closest('a'); 
    
    link.addEventListener('click', function(e) {
        e.preventDefault(); // Stop the instant jump
        const targetUrl = this.getAttribute('href');

        overlay.classList.add('is-active'); // Start the red slide

        // Wait exactly 600ms (matching the CSS) then switch pages
        setTimeout(() => {
            window.location.href = targetUrl;
        }, 600); 
    });
}
// 3D Setup for Steezemasters
const container = document.getElementById('three-container');
if (container) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    // Load image_2d87b2.png as a texture
    const loader = new THREE.TextureLoader();
    const skiTexture = loader.load('ski-texture.webp');

    // Create a thin "box" to act as the ski slab
    const geometry = new THREE.BoxGeometry(3, 6, 0.1);
    const material = new THREE.MeshBasicMaterial({ map: skiTexture, transparent: true });
    const skis = new THREE.Mesh(geometry, material);
    
    scene.add(skis);
    camera.position.z = 5;

    // Interaction Variables
    let isDragging = false;
    let previousMouseX = 0;

    container.addEventListener('mousedown', () => isDragging = true);
    window.addEventListener('mouseup', () => isDragging = false);

    window.addEventListener('mousemove', (e) => {
        if (isDragging) {
            const deltaX = e.clientX - previousMouseX;
            skis.rotation.y += deltaX * 0.01; // Spin it!
        }
        previousMouseX = e.clientX;
    });

    // Handle Mobile Touch
    container.addEventListener('touchstart', (e) => {
        isDragging = true;
        previousMouseX = e.touches[0].clientX;
    });
    window.addEventListener('touchend', () => isDragging = false);
    window.addEventListener('touchmove', (e) => {
        if (isDragging) {
            const deltaX = e.touches[0].clientX - previousMouseX;
            skis.rotation.y += deltaX * 0.01;
            previousMouseX = e.touches[0].clientX;
        }
    });

    // Animation Loop
    function animate() {
        requestAnimationFrame(animate);
        // Subtle auto-rotation if not being dragged
        if (!isDragging) {
            skis.rotation.y += 0.005;
        }
        renderer.render(scene, camera);
    }
    animate();

    // Responsive resize
    window.addEventListener('resize', () => {
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    });
}