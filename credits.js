document.addEventListener('DOMContentLoaded', () => {
    const overlay = document.querySelector('.transition-overlay');

    // Automatically slide red screen OUT on page mount
    if (overlay) {
        setTimeout(() => {
            overlay.style.transform = 'translateX(100%)';
        }, 50);
    }

    // Intercept click sequences across navigation elements to slide red IN
    const navLinks = document.querySelectorAll('.nav-link, .logo-container');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetUrl = this.getAttribute('href') || 'index.html';
            
            if (targetUrl !== '#' && !targetUrl.startsWith('javascript:')) {
                e.preventDefault();
                overlay.style.transform = 'translateX(0)';
                
                setTimeout(() => {
                    window.location.href = targetUrl;
                }, 600);
            }
        });
    });
});