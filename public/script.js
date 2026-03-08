// Data for Challenge Cards (7 Cards with Categories)
const challengeData = [
    {
        bias: "Women are too emotional for leadership",
        reality: "Empathy and emotional intelligence are key leadership traits. Women leaders often excel at team cohesion and conflict resolution.",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=220&fit=crop",
        category: "leadership"
    },
    {
        bias: "Women can't code",
        reality: "Ada Lovelace wrote the first algorithm in history. Women are pioneers in computer science and tech innovation.",
        image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=400&h=220&fit=crop",
        category: "workplace"
    },
    {
        bias: "Women are bad at math",
        reality: "Dr. Katherine Johnson calculated trajectories for NASA's first manned missions. Women excel in STEM fields.",
        image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400&h=220&fit=crop",
        category: "education"
    },
    {
        bias: "Women are too soft for business",
        reality: "Women CEOs often outperform male counterparts in profitability and employee satisfaction.",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=220&fit=crop",
        category: "workplace"
    },
    {
        bias: "Women can't handle stress",
        reality: "Women in high-pressure roles like emergency medicine and military leadership prove resilience daily.",
        image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=220&fit=crop",
        category: "society"
    },
    {
        bias: "Women are not good at sports",
        reality: "Women athletes break records and inspire millions. Sports build confidence and leadership skills.",
        image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=220&fit=crop",
        category: "society"
    },
    {
        bias: "Women can't be engineers",
        reality: "Women engineers design everything from bridges to software. Innovation needs diverse perspectives.",
        image: "https://images.unsplash.com/photo-1581092921461-eab62e97a782?w=400&h=220&fit=crop",
        category: "workplace"
    }
];

// Data for Pioneers (Women Who Changed the World)
const pioneersData = [
    {
        name: "Ada Lovelace",
        achievement: "First Computer Programmer",
        image: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=400&h=220&fit=crop"
    },
    {
        name: "Marie Curie",
        achievement: "Two Nobel Prize Winner",
        image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400&h=220&fit=crop"
    },
    {
        name: "Kalpana Chawla",
        achievement: "First Indian Woman in Space",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=220&fit=crop"
    },
    {
        name: "Mary Kom",
        achievement: "Olympic Medalist Boxer",
        image: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=400&h=220&fit=crop"
    },
    {
        name: "Indira Gandhi",
        achievement: "First Female PM of India",
        image: "https://images.unsplash.com/photo-1555861704-6e131a5c9c5e?w=400&h=220&fit=crop"
    },
    {
        name: "Sachiko Kato",
        achievement: "Women's Rights Activist",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=220&fit=crop"
    }
];

// Did You Know Facts
const facts = [
    "Ada Lovelace wrote the first computer algorithm in 1843.",
    "Kalpana Chawla was the first Indian woman in space (1997).",
    "Marie Curie won two Nobel Prizes in different fields.",
    "Women make up 70% of the global healthcare workforce.",
    "The first female CEO of a Fortune 500 company was in 1972."
];

// Global Variables
let biasCount = 0;
let progress = 0;
let storyCount = 0;

// Initialize on Page Load
document.addEventListener("DOMContentLoaded", () => {
    // Initialize AOS Animations
    AOS.init({
        duration: 800,
        once: true,
        offset: 100
    });
    
    // Load saved theme
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark");
    }
    
    // Load saved stories
    loadStories();
    
    // Update analytics
    updateAnalytics();
    
    // Render cards
    renderChallengeCards();
    renderPioneers();
});

// Render Challenge Cards
function renderChallengeCards() {
    const grid = document.getElementById("challenge-grid");
    grid.innerHTML = "";
    
    challengeData.forEach((item, index) => {
        const card = document.createElement("div");
        card.className = "card";
        card.dataset.category = item.category;
        card.dataset.search = item.bias.toLowerCase() + " " + item.reality.toLowerCase();
        card.id = `card-${index}`;
        
        card.innerHTML = `
            <div class="card-inner">
                <div class="card-front">
                    <img src="${item.image}" alt="Bias Image">
                    <h3>${item.bias}</h3>
                    <p>Is this true? Let's find out.</p>
                    <button class="btn-break" onclick="breakBias(${index})">Break the Bias</button>
                </div>
                <div class="card-back">
                    <h3>Reality</h3>
                    <p>${item.reality}</p>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Render Pioneers
function renderPioneers() {
    const grid = document.getElementById("pioneers-grid");
    grid.innerHTML = "";
    
    pioneersData.forEach(pioneer => {
        const card = document.createElement("div");
        card.className = "card";
        card.style.height = "350px";
        
        card.innerHTML = `
            <div class="card-inner">
                <div class="card-front">
                    <img src="${pioneer.image}" alt="${pioneer.name}">
                    <h3>${pioneer.name}</h3>
                    <p>${pioneer.achievement}</p>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Break Bias Function (Updates Counter & Progress)
function breakBias(index) {
    const card = document.getElementById(`card-${index}`);
    
    // Check if already flipped
    if (card.classList.contains("flip")) return;
    
    // Flip the card
    card.classList.add("flip");
    
    // Update Counter
    biasCount++;
    document.getElementById("biasCount").innerText = biasCount;
    document.getElementById("analytics-bias").innerText = biasCount;
    
    // Update Progress (20% per card, max 100%)
    progress = Math.min(biasCount * 20, 100);
    document.getElementById("progressBar").style.width = progress + "%";
    document.getElementById("progressText").innerText = progress + "%";
    
    // Show Toast
    showToast("Bias Challenged! Great job! 🎉");
}

// Filter Bias by Category
function filterBias(category) {
    const cards = document.querySelectorAll("#challenge-grid .card");
    
    cards.forEach(card => {
        if (category === "all" || card.dataset.category === category) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

// Search Bias
function searchBias() {
    const input = document.getElementById("searchInput").value.toLowerCase();
    const cards = document.querySelectorAll("#challenge-grid .card");
    
    cards.forEach(card => {
        if (card.dataset.search.includes(input)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

// Show Random Fact
function showFact() {
    const random = Math.floor(Math.random() * facts.length);
    showToast(facts[random]);
}

// Toggle Dark Mode
function toggleTheme() {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    showToast(isDark ? "Dark Mode On 🌙" : "Light Mode On ☀️");
}

// Form Submission
document.getElementById("bias-form").addEventListener("submit", function(e) {
    e.preventDefault();
    
    const name = document.getElementById("name").value;
    const bias = document.getElementById("bias").value;
    const reality = document.getElementById("reality").value;
    
    const story = { name, bias, reality, timestamp: new Date().toLocaleDateString() };
    
    // Save to LocalStorage
    let stories = JSON.parse(localStorage.getItem("biasStories")) || [];
    stories.push(story);
    localStorage.setItem("biasStories", JSON.stringify(stories));
    
    // Update story count
    storyCount = stories.length;
    document.getElementById("analytics-stories").innerText = storyCount;
    
    // Clear form
    this.reset();
    
    // Reload wall
    loadStories();
    
    // Show Toast
    showToast("✅ Story successfully posted!");
});

// Load Stories from LocalStorage
function loadStories() {
    const container = document.getElementById("community-wall");
    const stories = JSON.parse(localStorage.getItem("biasStories")) || [];
    
    container.innerHTML = "";
    
    stories.forEach((story, index) => {
        const div = document.createElement("div");
        div.className = "card";
        div.style.height = "300px";
        
        div.innerHTML = `
            <div class="card-inner">
                <div class="card-front">
                    <h3>${story.name}</h3>
                    <p><strong>Bias:</strong> ${story.bias}</p>
                    <p><strong>Reality:</strong> ${story.reality}</p>
                    <p class="timestamp">📅 ${story.timestamp}</p>
                    <button class="like-btn" onclick="likeStory(${index})">❤️ Like</button>
                </div>
            </div>
        `;
        container.appendChild(div);
    });
}

// Like Story
function likeStory(index) {
    showToast("❤️ Story liked!");
}

// Update Analytics
function updateAnalytics() {
    const stories = JSON.parse(localStorage.getItem("biasStories")) || [];
    storyCount = stories.length;
    document.getElementById("analytics-stories").innerText = storyCount;
}

// Toast Notification
function showToast(message) {
    const toast = document.getElementById("toast");
    toast.innerText = message;
    toast.style.display = "block";
    
    setTimeout(() => {
        toast.style.display = "none";
    }, 3000);
}

// Mobile Responsive Check
window.addEventListener("resize", () => {
    if (window.innerWidth < 768) {
        document.querySelectorAll(".nav-links").forEach(link => {
            link.style.display = "none";
        });
    } else {
        document.querySelectorAll(".nav-links").forEach(link => {
            link.style.display = "flex";
        });
    }
});