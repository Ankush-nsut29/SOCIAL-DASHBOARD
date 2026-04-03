const API_BASE_URL = "http://127.0.0.1:5000"; 

function animateCounters() {
    const counters = document.querySelectorAll('.number');
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const increment = target / 100;
            if (count < target && target > 0) {
                counter.innerText = Math.ceil(count + increment);
                setTimeout(updateCount, 20); 
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    });
}

async function fetchLeetCodeStats() {
    try {
        const response = await fetch(`${API_BASE_URL}/api/leetcode/Ankush_Marwaha`);
        const data = await response.json();
        if (data.totalSolved) {
            const leetcodeTotal = document.getElementById('leetcode-total');
            const leetcodeBreakdown = document.getElementById('leetcode-breakdown');
            leetcodeTotal.setAttribute('data-target', data.totalSolved);
            leetcodeBreakdown.innerText = `(${data.easy} Easy • ${data.medium} Medium)`;
            animateCounters();
        }
    } catch (error) {
        console.error("LeetCode error:", error);
        document.getElementById('leetcode-breakdown').innerText = "Backend Offline";
    }
}

async function fetchSocialStats() {
    try {
        const response = await fetch(`${API_BASE_URL}/api/socials`);
        const data = await response.json();
        document.getElementById('yt-subs').setAttribute('data-target', data.youtube.subscribers);
        document.getElementById('yt-views').setAttribute('data-target', data.youtube.views);
        document.getElementById('li-conn').setAttribute('data-target', data.linkedin.connections);
        document.getElementById('tw-foll').setAttribute('data-target', data.twitter.followers);
        animateCounters();
    } catch (error) {
        console.error("Social stats error:", error);
    }
}

fetchLeetCodeStats();
fetchSocialStats();

const form = document.getElementById('contactForm');
if (form) {
    form.addEventListener('submit', async (e) => {
        e.preventDefault(); 
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            message: document.getElementById('message').value
        };
        const statusMsg = document.getElementById('status-message');
        statusMsg.innerText = "Sending..."; 
        statusMsg.style.color = "white";
        try {
            const response = await fetch(`${API_BASE_URL}/api/contact`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            if (response.ok) {
                statusMsg.innerText = "Message Sent Successfully!";
                statusMsg.style.color = "#4ade80"; 
                form.reset(); 
            } else {
                statusMsg.innerText = "Failed to send.";
                statusMsg.style.color = "#ef4444"; 
            }
        } catch (error) {
            console.error('Error:', error);
            statusMsg.innerText = "Error: Backend is offline.";
            statusMsg.style.color = "#ef4444"; 
        }
    });
}