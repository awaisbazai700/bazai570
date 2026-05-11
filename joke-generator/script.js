// Joke Generator Script

const jokeText = document.getElementById('joke-text');
const jokeBtn = document.getElementById('joke-btn');
const copyBtn = document.getElementById('copy-btn');
const shareBtn = document.getElementById('share-btn');
const categorySelect = document.getElementById('category-select');
const loadingDiv = document.getElementById('loading');
const errorMsg = document.getElementById('error-msg');
const jokeCount = document.getElementById('joke-count');

let jokesLoaded = 0;
let currentJoke = '';

// API endpoints for different joke sources
const jokeApis = {
    random: 'https://api.jokes.one/jokes/random',
    programming: 'https://official-joke-api.appspot.com/random_joke?type=programming',
    knockKnock: 'https://api.jokes.one/jokes/knock-knock/random',
    general: 'https://official-joke-api.appspot.com/random_joke'
};

// Fetch joke based on category
async function fetchJoke() {
    const category = categorySelect.value;
    
    // Show loading state
    loadingDiv.classList.add('active');
    errorMsg.classList.remove('active');
    jokeText.textContent = '';
    
    try {
        let joke = '';
        
        if (category === 'random') {
            joke = await getRandomJoke();
        } else if (category === 'programming') {
            joke = await getProgrammingJoke();
        } else if (category === 'knock-knock') {
            joke = await getKnockKnockJoke();
        } else if (category === 'general') {
            joke = await getGeneralJoke();
        }
        
        currentJoke = joke;
        jokeText.textContent = joke;
        jokesLoaded++;
        jokeCount.textContent = jokesLoaded;
        
        // Add animation
        jokeText.style.animation = 'none';
        setTimeout(() => {
            jokeText.style.animation = 'fadeIn 0.5s ease';
        }, 10);
        
    } catch (error) {
        console.error('Error fetching joke:', error);
        showError('Failed to load joke. Please try again!');
    } finally {
        loadingDiv.classList.remove('active');
    }
}

// Get random joke from multiple sources
async function getRandomJoke() {
    const apis = [
        'https://v2.jokeapi.dev/joke/Any?safe-mode',
        'https://api.jokes.one/jokes/random',
        'https://official-joke-api.appspot.com/random_joke'
    ];
    
    const randomApi = apis[Math.floor(Math.random() * apis.length)];
    
    try {
        const response = await fetch(randomApi);
        if (!response.ok) throw new Error('API error');
        const data = await response.json();
        
        // Handle different API formats
        if (data.joke) {
            return data.joke;
        } else if (data.setup && data.punchline) {
            return `${data.setup}\n\n${data.punchline}`;
        } else if (data.value) {
            return data.value;
        }
        throw new Error('Unexpected API format');
    } catch (error) {
        console.error('Error in getRandomJoke:', error);
        throw error;
    }
}

// Get programming joke
async function getProgrammingJoke() {
    try {
        const response = await fetch(jokeApis.programming);
        if (!response.ok) throw new Error('API error');
        const data = await response.json();
        return `${data.setup}\n\n${data.punchline}`;
    } catch (error) {
        console.error('Error fetching programming joke:', error);
        throw error;
    }
}

// Get knock-knock joke
async function getKnockKnockJoke() {
    try {
        // Using a different approach for knock-knock jokes
        const response = await fetch('https://official-joke-api.appspot.com/jokes/knock-knock/random');
        if (!response.ok) throw new Error('API error');
        const data = await response.json();
        return `${data.setup}\n\n${data.punchline}`;
    } catch (error) {
        console.error('Error fetching knock-knock joke:', error);
        throw error;
    }
}

// Get general joke
async function getGeneralJoke() {
    try {
        const response = await fetch(jokeApis.general);
        if (!response.ok) throw new Error('API error');
        const data = await response.json();
        return `${data.setup}\n\n${data.punchline}`;
    } catch (error) {
        console.error('Error fetching general joke:', error);
        throw error;
    }
}

// Copy joke to clipboard
function copyJoke() {
    if (!currentJoke) {
        showError('No joke to copy!');
        return;
    }
    
    navigator.clipboard.writeText(currentJoke).then(() => {
        const originalText = copyBtn.textContent;
        copyBtn.textContent = '✓ Copied!';
        setTimeout(() => {
            copyBtn.textContent = originalText;
        }, 2000);
    }).catch(() => {
        showError('Failed to copy joke');
    });
}

// Share joke
function shareJoke() {
    if (!currentJoke) {
        showError('No joke to share!');
        return;
    }
    
    if (navigator.share) {
        navigator.share({
            title: 'Check out this joke!',
            text: currentJoke
        }).catch(err => console.log('Share error:', err));
    } else {
        // Fallback for browsers that don't support Web Share API
        const text = `Check out this joke: ${currentJoke}`;
        const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
        window.open(url, '_blank');
    }
}

// Show error message
function showError(message) {
    errorMsg.textContent = message;
    errorMsg.classList.add('active');
    setTimeout(() => {
        errorMsg.classList.remove('active');
    }, 4000);
}

// Add CSS animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: scale(0.95);
        }
        to {
            opacity: 1;
            transform: scale(1);
        }
    }
`;
document.head.appendChild(style);

// Event listeners
jokeBtn.addEventListener('click', fetchJoke);
copyBtn.addEventListener('click', copyJoke);
shareBtn.addEventListener('click', shareJoke);
categorySelect.addEventListener('change', () => {
    jokeText.textContent = 'Click the button to get a joke...';
    currentJoke = '';
});

// Load a joke on page load
window.addEventListener('load', () => {
    fetchJoke();
});

// Keyboard shortcut - press 'J' to get new joke
document.addEventListener('keypress', (e) => {
    if (e.key.toLowerCase() === 'j') {
        fetchJoke();
    }
});