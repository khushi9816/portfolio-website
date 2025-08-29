// Enhanced Portfolio JavaScript Functions
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all portfolio functions
    initPortfolio();
    initFormHandling();
    initCounter();
    initResponsiveFeatures();
    initAOS();
    initSkillProgress();
    
    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Initialize Portfolio
function initPortfolio() {
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        updateThemeButton(true);
    }
    
    // Add scroll effects for navbar
    initScrollEffects();
}

// Initialize AOS (Animate On Scroll)
function initAOS() {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            offset: 100
        });
    }
}

// Initialize Skill Progress Animations
function initSkillProgress() {
    const progressBars = document.querySelectorAll('.progress-bar');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const width = progressBar.getAttribute('data-width');
                progressBar.style.width = width + '%';
                progressBar.classList.add('animate');
            }
        });
    }, { threshold: 0.5 });
    
    progressBars.forEach(bar => observer.observe(bar));
}

// Scroll Effects
function initScrollEffects() {
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            if (window.scrollY > 100) {
                navbar.style.background = 'rgba(52, 58, 64, 0.95)';
                navbar.style.backdropFilter = 'blur(10px)';
            } else {
                navbar.style.background = '#343a40';
                navbar.style.backdropFilter = 'none';
            }
        }
    });
}

// Theme Toggle Function
function toggleTheme() {
    const body = document.body;
    const isDark = body.classList.contains('dark-theme');
    
    if (isDark) {
        body.classList.remove('dark-theme');
        localStorage.setItem('portfolio-theme', 'light');
        updateThemeButton(false);
    } else {
        body.classList.add('dark-theme');
        localStorage.setItem('portfolio-theme', 'dark');
        updateThemeButton(true);
    }
    
    // Add theme transition effect
    body.style.transition = 'all 0.3s ease';
    setTimeout(() => {
        body.style.transition = '';
    }, 300);
}

// Update Theme Button
function updateThemeButton(isDark) {
    const themeButton = document.getElementById('themeToggle');
    if (themeButton) {
        if (isDark) {
            themeButton.innerHTML = '<i class="fas fa-sun"></i> Light Mode';
            themeButton.className = 'btn btn-outline-light btn-sm';
        } else {
            themeButton.innerHTML = '<i class="fas fa-moon"></i> Dark Mode';
            themeButton.className = 'btn btn-outline-light btn-sm';
        }
    }
}

// Form Handling Functions
function initFormHandling() {
    // HTML Contact Form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleContactFormSubmission(this);
        });
    }
    
    // JavaScript Demo Form
    const jsDemoForm = document.getElementById('jsDemoForm');
    if (jsDemoForm) {
        jsDemoForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmission(this, 'jsFormResult');
        });
    }
}

// Handle Contact Form Submission
function handleContactFormSubmission(form) {
    const formData = new FormData(form);
    const name = formData.get('contactName') || document.getElementById('contactName')?.value;
    const email = formData.get('contactEmail') || document.getElementById('contactEmail')?.value;
    const subject = formData.get('contactSubject') || document.getElementById('contactSubject')?.value;
    const message = formData.get('contactMessage') || document.getElementById('contactMessage')?.value;
    
    if (validateContactForm(name, email, subject, message)) {
        showContactSuccess();
        form.reset();
        
        // Simulate form submission
        simulateFormSubmission(form);
    } else {
        showContactError('Please fill in all required fields correctly.');
    }
}

// Validate Contact Form
function validateContactForm(name, email, subject, message) {
    if (!name || name.length < 2) return false;
    if (!email || !isValidEmail(email)) return false;
    if (!subject || subject.length < 3) return false;
    if (!message || message.length < 10) return false;
    return true;
}

// Show Contact Success
function showContactSuccess() {
    const resultElement = document.getElementById('contactResult');
    if (resultElement) {
        resultElement.innerHTML = `
            <div class="alert alert-success">
                <i class="fas fa-check-circle me-2"></i>
                Thank you for your message! I'll get back to you soon.
            </div>
        `;
        
        // Auto-hide after 5 seconds
        setTimeout(() => {
            resultElement.innerHTML = '';
        }, 5000);
    }
}

// Show Contact Error
function showContactError(message) {
    const resultElement = document.getElementById('contactResult');
    if (resultElement) {
        resultElement.innerHTML = `
            <div class="alert alert-danger">
                <i class="fas fa-exclamation-circle me-2"></i>
                ${message}
            </div>
        `;
        
        // Auto-hide after 5 seconds
        setTimeout(() => {
            resultElement.innerHTML = '';
        }, 5000);
    }
}

// Simulate Form Submission
function simulateFormSubmission(form) {
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.innerHTML;
    
    // Show loading state
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';
    submitButton.disabled = true;
    
    // Simulate API call delay
    setTimeout(() => {
        submitButton.innerHTML = '<i class="fas fa-check me-2"></i>Sent!';
        submitButton.className = 'btn btn-success btn-lg';
        
        // Reset button after 2 seconds
        setTimeout(() => {
            submitButton.innerHTML = originalText;
            submitButton.className = 'btn btn-primary btn-lg';
            submitButton.disabled = false;
        }, 2000);
    }, 1500);
}

// Handle Form Submission
function handleFormSubmission(form, resultId) {
    const formData = new FormData(form);
    const name = formData.get('name') || document.getElementById('jsName')?.value;
    const email = formData.get('email') || document.getElementById('jsEmail')?.value;
    const message = formData.get('message') || '';
    
    if (validateForm(name, email, message)) {
        showSuccessMessage(resultId, 'Form submitted successfully! Thank you for your message.');
        clearFormMessages(form);
        form.reset();
    } else {
        showErrorMessage(resultId, 'Please fill in all required fields correctly.');
    }
}

// Validate Form
function validateForm(name, email, message) {
    if (!name || name.length < 2) return false;
    if (!email || !isValidEmail(email)) return false;
    if (message && message.length < 10) return false;
    return true;
}

// Validate Email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show Success Message
function showSuccessMessage(resultId, message) {
    const resultElement = document.getElementById(resultId);
    if (resultElement) {
        resultElement.innerHTML = `<div class="alert alert-success">${message}</div>`;
    }
}

// Show Error Message
function showErrorMessage(resultId, message) {
    const resultElement = document.getElementById(resultId);
    if (resultElement) {
        resultElement.innerHTML = `<div class="alert alert-danger">${message}</div>`;
    }
}

// Clear Form Messages
function clearFormMessages(form) {
    const resultElements = form.parentNode.querySelectorAll('[id$="Result"]');
    resultElements.forEach(element => {
        setTimeout(() => {
            element.innerHTML = '';
        }, 3000);
    });
}

// Counter Functions
let counter = 0;
let counterInterval;

function initCounter() {
    updateCounterDisplay();
}

function incrementCounter() {
    counter++;
    updateCounterDisplay();
    addCounterAnimation();
}

function decrementCounter() {
    counter--;
    updateCounterDisplay();
    addCounterAnimation();
}

function resetCounter() {
    counter = 0;
    updateCounterDisplay();
    addCounterAnimation();
}

function updateCounterDisplay() {
    const counterElement = document.getElementById('counterValue');
    if (counterElement) {
        counterElement.textContent = counter;
    }
}

function addCounterAnimation() {
    const counterElement = document.getElementById('counterValue');
    if (counterElement) {
        counterElement.style.transform = 'scale(1.2)';
        setTimeout(() => {
            counterElement.style.transform = 'scale(1)';
        }, 200);
    }
}

// Theme Functions
function changeTheme() {
    document.body.classList.toggle('dark-theme');
    const themeButton = event.target;
    if (document.body.classList.contains('dark-theme')) {
        themeButton.innerHTML = '<i class="fas fa-sun"></i> Light Theme';
        themeButton.className = 'btn btn-warning btn-sm';
    } else {
        themeButton.innerHTML = '<i class="fas fa-palette"></i> Change Theme';
        themeButton.className = 'btn btn-info btn-sm';
    }
}

// CSS Demo Functions
function showCardMessage() {
    alert('Hello! This is Khushi Gurung, a BBA/IT student passionate about web development. This interactive card demonstrates CSS hover effects, transitions, and modern design techniques!');
}

// Bootstrap Demo Functions
// (Bootstrap components work automatically with the framework)

// JavaScript Demo Functions
function createNewElement() {
    const list = document.getElementById('dynamicList');
    if (list) {
        const newItem = document.createElement('div');
        newItem.className = 'alert alert-success';
        newItem.innerHTML = `<i class="fas fa-check-circle me-2"></i>New item added at ${new Date().toLocaleTimeString()}`;
        list.appendChild(newItem);
        
        // Remove the placeholder text if it exists
        const placeholder = list.querySelector('.text-muted');
        if (placeholder) {
            placeholder.remove();
        }
    }
}

function removeLastElement() {
    const list = document.getElementById('dynamicList');
    if (list && list.children.length > 1) {
        list.removeChild(list.lastChild);
        
        // Add placeholder back if no items
        if (list.children.length === 1) {
            const placeholder = document.createElement('p');
            placeholder.className = 'text-muted';
            placeholder.textContent = 'Dynamic content will appear here...';
            list.appendChild(placeholder);
        }
    }
}

// Timer Functions
let timerInterval;
let seconds = 0;
let isPaused = false;

function startTimer() {
    if (!timerInterval && !isPaused) {
        timerInterval = setInterval(() => {
            seconds++;
            updateTimerDisplay();
        }, 1000);
    } else if (isPaused) {
        isPaused = false;
        timerInterval = setInterval(() => {
            seconds++;
            updateTimerDisplay();
        }, 1000);
    }
}

function pauseTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
        isPaused = true;
    }
}

function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    seconds = 0;
    isPaused = false;
    updateTimerDisplay();
}

function updateTimerDisplay() {
    const timerElement = document.getElementById('timerDisplay');
    if (timerElement) {
        const minutes = Math.floor(seconds / 60);
        const secs = seconds % 60;
        timerElement.textContent = `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
}

function showCurrentTime() {
    const currentTimeElement = document.getElementById('currentTime');
    if (currentTimeElement) {
        const now = new Date();
        const timeString = now.toLocaleTimeString();
        const dateString = now.toLocaleDateString();
        currentTimeElement.innerHTML = `
            <div class="alert alert-info">
                <strong>Current Time:</strong> ${timeString}<br>
                <strong>Date:</strong> ${dateString}
            </div>
        `;
    }
}

// Storage Functions
function saveToStorage() {
    const key = document.getElementById('storageKey')?.value;
    const value = document.getElementById('storageValue')?.value;
    
    if (key && value) {
        localStorage.setItem(key, value);
        showStorageMessage('Data saved successfully!', 'success');
    } else {
        showStorageMessage('Please enter both key and value.', 'warning');
    }
}

function loadFromStorage() {
    const key = document.getElementById('storageKey')?.value;
    if (key) {
        const value = localStorage.getItem(key);
        if (value) {
            document.getElementById('storageValue').value = value;
            showStorageMessage('Data loaded successfully!', 'info');
        } else {
            showStorageMessage('No data found for this key.', 'warning');
        }
    } else {
        showStorageMessage('Please enter a key to load.', 'warning');
    }
}

function clearStorage() {
    const key = document.getElementById('storageKey')?.value;
    if (key) {
        localStorage.removeItem(key);
        showStorageMessage('Data cleared for this key.', 'success');
        document.getElementById('storageValue').value = '';
    } else {
        showStorageMessage('Please enter a key to clear.', 'warning');
    }
}

function showStorageMessage(message, type) {
    const resultElement = document.getElementById('storageResult');
    if (resultElement) {
        resultElement.innerHTML = `<div class="alert alert-${type}">${message}</div>`;
    }
}

// Responsive JavaScript Functions
function initResponsiveFeatures() {
    // Check screen size on load
    checkScreenSize();
    
    // Listen for window resize
    window.addEventListener('resize', checkScreenSize);
}

function checkScreenSize() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    
    let sizeCategory = 'Mobile';
    if (width >= 1200) sizeCategory = 'Large Desktop';
    else if (width >= 992) sizeCategory = 'Desktop';
    else if (width >= 768) sizeCategory = 'Tablet';
    
    const screenInfoElement = document.getElementById('screenInfo');
    if (screenInfoElement) {
        screenInfoElement.innerHTML = `
            <strong>${sizeCategory}</strong><br>
            <small>${width} × ${height}px</small>
        `;
    }
}

function showDeviceInfo() {
    const deviceInfoElement = document.getElementById('deviceInfo');
    if (deviceInfoElement) {
        const userAgent = navigator.userAgent;
        const platform = navigator.platform;
        const language = navigator.language;
        
        deviceInfoElement.innerHTML = `
            <div class="alert alert-success">
                <strong>Device Information:</strong><br>
                <small><strong>Platform:</strong> ${platform}</small><br>
                <small><strong>Language:</strong> ${language}</small><br>
                <small><strong>User Agent:</strong> ${userAgent.substring(0, 50)}...</small>
            </div>
        `;
    }
}

// Export functions for global access
window.portfolioFunctions = {
    toggleTheme,
    incrementCounter,
    decrementCounter,
    resetCounter,
    changeTheme,
    showCardMessage,
    createNewElement,
    removeLastElement,
    startTimer,
    pauseTimer,
    stopTimer,
    showCurrentTime,
    saveToStorage,
    loadFromStorage,
    clearStorage,
    checkScreenSize,
    showDeviceInfo
};

// Functions for HTML page demos
function addListItem() {
    const input = document.getElementById('newItem');
    const list = document.getElementById('demoList');
    
    if (input.value.trim()) {
        const li = document.createElement('li');
        li.className = 'list-group-item';
        li.textContent = input.value;
        list.appendChild(li);
        input.value = '';
    }
}

function removeListItem() {
    const list = document.getElementById('demoList');
    const items = list.querySelectorAll('li');
    
    if (items.length > 1) {
        list.removeChild(items[items.length - 1]);
    }
}

// Functions for CSS page demos
function toggleFlexDirection() {
    const container = document.querySelector('.flex-container');
    const currentDirection = container.style.flexDirection;
    container.style.flexDirection = currentDirection === 'column' ? 'row' : 'column';
}

function toggleFlexWrap() {
    const container = document.querySelector('.flex-container');
    const currentWrap = container.style.flexWrap;
    container.style.flexWrap = currentWrap === 'wrap-reverse' ? 'wrap' : 'wrap-reverse';
}

function updateCSSVariable(variable, value) {
    document.documentElement.style.setProperty(variable, value);
}

// Functions for Bootstrap page demos
function toggleCardContent() {
    const cardBody = document.querySelector('.card-body p');
    if (cardBody.style.display === 'none') {
        cardBody.style.display = 'block';
    } else {
        cardBody.style.display = 'none';
    }
}

function updateProgress() {
    const progressBar = document.getElementById('demoProgress');
    const newWidth = Math.floor(Math.random() * 100) + 1;
    progressBar.style.width = newWidth + '%';
    progressBar.textContent = newWidth + '%';
}

function toggleUtilityDemo() {
    const demo = document.querySelector('.utility-demo .d-flex');
    demo.classList.toggle('bg-dark');
    demo.classList.toggle('text-white');
}

// Functions for JavaScript page demos
function createNewElement() {
    const container = document.getElementById('elementContainer');
    const input = document.getElementById('newElementText');
    const text = input.value.trim() || 'New element created!';
    
    const newElement = document.createElement('p');
    newElement.textContent = text;
    newElement.className = 'mb-2 p-2 bg-light border rounded';
    container.appendChild(newElement);
    
    input.value = '';
    updateElementCount();
}

function removeLastElement() {
    const container = document.getElementById('elementContainer');
    const elements = container.querySelectorAll('p');
    
    if (elements.length > 1) {
        container.removeChild(elements[elements.length - 1]);
        updateElementCount();
    }
}

function updateElementCount() {
    const container = document.getElementById('elementContainer');
    const count = container.querySelectorAll('p').length;
    document.getElementById('elementCount').textContent = `Elements: ${count}`;
}

function addEventListeners() {
    const box = document.getElementById('eventBox');
    
    box.addEventListener('click', (e) => {
        logEvent('Click event triggered');
    });
    
    box.addEventListener('mouseover', (e) => {
        logEvent('Mouse over event');
    });
    
    box.addEventListener('dblclick', (e) => {
        logEvent('Double click event');
    });
    
    logEvent('Event listeners added!');
}

function logEvent(message) {
    const log = document.querySelector('.event-log');
    const timestamp = new Date().toLocaleTimeString();
    log.innerHTML = `<small><strong>${timestamp}:</strong> ${message}</small>`;
}

function clearEventLog() {
    const log = document.querySelector('.event-log');
    log.innerHTML = '<small>Event log cleared...</small>';
}

function saveToStorage() {
    const key = document.getElementById('storageKey').value;
    const value = document.getElementById('storageValue').value;
    
    if (key && value) {
        localStorage.setItem(key, value);
        showStorageResult(`Saved: ${key} = ${value}`);
    }
}

function loadFromStorage() {
    const key = document.getElementById('storageKey').value;
    const value = localStorage.getItem(key);
    
    if (value) {
        showStorageResult(`Loaded: ${key} = ${value}`);
    } else {
        showStorageResult(`No value found for key: ${key}`);
    }
}

function clearStorage() {
    const key = document.getElementById('storageKey').value;
    localStorage.removeItem(key);
    showStorageResult(`Cleared key: ${key}`);
}

function showStorageResult(message) {
    document.getElementById('storageResult').innerHTML = `<small>${message}</small>`;
}

// Timer functions
let timerSeconds = 0;

function startCounter() {
    if (!counterInterval) {
        counterInterval = setInterval(() => {
            counter++;
            document.getElementById('counterDisplay').textContent = counter;
        }, 1000);
    }
}

function stopCounter() {
    if (counterInterval) {
        clearInterval(counterInterval);
        counterInterval = null;
    }
}

function resetCounter() {
    stopCounter();
    counter = 0;
    document.getElementById('counterDisplay').textContent = counter;
}

function startTimer() {
    if (!timerInterval) {
        timerSeconds = 0;
        timerInterval = setInterval(() => {
            timerSeconds++;
            const minutes = Math.floor(timerSeconds / 60);
            const seconds = timerSeconds % 60;
            const display = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            document.getElementById('timerDisplay').textContent = display;
        }, 1000);
    }
}

// Initialize all demos when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Initialize element count for HTML demo
    if (document.getElementById('elementCount')) {
        updateElementCount();
    }
    
    // Initialize event listeners for JavaScript demo
    if (document.getElementById('eventBox')) {
        addEventListeners();
    }
    
    // Initialize breakpoint detection for Bootstrap demo
    if (document.getElementById('currentBreakpoint')) {
        updateBreakpoint();
        window.addEventListener('resize', updateBreakpoint);
    }
});

function updateBreakpoint() {
    const width = window.innerWidth;
    let breakpoint = 'Unknown';
    
    if (width < 576) breakpoint = 'XS (< 576px)';
    else if (width < 768) breakpoint = 'SM (≥ 576px)';
    else if (width < 992) breakpoint = 'MD (≥ 768px)';
    else if (width < 1200) breakpoint = 'LG (≥ 992px)';
    else breakpoint = 'XL (≥ 1200px)';
    
    document.getElementById('currentBreakpoint').textContent = breakpoint;
}
