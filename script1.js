let savedReasons = [];
let savedSkiName = "";

// Handle the opening slide-out when page loads
document.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('quiz-page-load');
});

function calculateResult() {
    const terrain = document.querySelector('input[name="terrain"]:checked')?.value;
    const level = document.querySelector('input[name="level"]:checked')?.value;
    const style = document.querySelector('input[name="style"]:checked')?.value;
    const display = document.getElementById('result-display');

    if (!terrain || !level || !style) {
        display.innerHTML = "<p style='color: white;'>Please answer all questions!</p>";
        display.classList.add('show-results');
        return;
    }

    savedReasons = [];
    if (terrain === "park") {
        savedSkiName = style === "playful" ? "Line Blend" : "Armada ARV 96";
        savedReasons.push("Optimized for switch riding and buttery landings.");
        savedReasons.push("Durable edges built for rails.");
    } else {
        savedSkiName = "Nordica Enforcer 100";
        savedReasons.push("Stiff construction for high-speed stability.");
    }

    display.innerHTML = `
        <div class="result-card" style="background: white; padding: 20px; border-radius: 10px; margin-top: 20px; color: black;">
            <h3>Your Match: ${savedSkiName}</h3>
    `;

    display.classList.add('show-results');
    setTimeout(() => {
        display.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
}

function showReasons() {
    const reasonsSection = document.getElementById('reasons-section');
    const list = document.getElementById('reasons-list');
    document.getElementById('match-name').innerText = savedSkiName;

    list.innerHTML = "";
    savedReasons.forEach(r => {
        let li = document.createElement('li');
        li.innerText = r;
        list.appendChild(li);
    });

    // Simple Boot Logic
    document.getElementById('boot-name').innerText = "Atomic Hawx 100";
    document.getElementById('boot-description').innerText = "Versatile all-mountain performance.";

    reasonsSection.style.display = 'block';
    setTimeout(() => {
        reasonsSection.classList.add('show-reasons');
        reasonsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 10);
}

function goHomeReverse(e) {
    e.preventDefault();
    const overlay = document.querySelector('.transition-overlay');
    overlay.style.transition = 'none';
    overlay.style.transform = 'translateX(-100%)';
    
    setTimeout(() => {
        overlay.style.transition = 'transform 0.6s cubic-bezier(0.77, 0, 0.175, 1)';
        overlay.style.transform = 'translateX(0)';
    }, 10);

    setTimeout(() => {
        window.location.href = 'index.html';
    }, 610);
}