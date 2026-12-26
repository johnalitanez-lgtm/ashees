// ========================================
// GradePro Dashboard v2.0 - COMPLETE WORKING VERSION
// ========================================

// DOM Elements
const output = document.getElementById('output-window');
const workArea = document.getElementById('work-area');
const menu = document.getElementById('menu');
const viewTitle = document.getElementById('view-title');

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    logToScreen('🚀 GradePro Dashboard v2.0 initialized successfully!');
    logToScreen('📱 Click any menu item to start learning JavaScript');
});

// ========================================
// UTILITY FUNCTIONS
// ========================================
function toggleMenu() {
    menu.classList.toggle('hidden');
}

function logToScreen(msg) {
    const time = new Date().toLocaleTimeString();
    const entry = document.createElement('div');
    entry.innerHTML = `<span style="color: #94a3b8">[${time}]</span> ${msg}`;
    output.appendChild(entry);
    output.scrollTop = output.scrollHeight;
}

function handleLogin() {
    const user = prompt("Enter Username:");
    if (user && user.trim()) {
        logToScreen(`✅ User "${user.trim()}" authenticated successfully!`);
        alert(`Welcome back, ${user.trim()}! 🎓 Ready to learn JavaScript?`);
    } else {
        logToScreen('❌ Login cancelled');
    }
}

function toggleTheme() {
    const body = document.body;
    const isDark = body.getAttribute('data-theme') === 'dark';
    body.setAttribute('data-theme', isDark ? 'light' : 'dark');
    const toggleBtn = document.getElementById('theme-toggle');
    const icon = isDark ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
    const text = isDark ? 'Dark Mode' : 'Light Mode';
    toggleBtn.innerHTML = `${icon} ${text}`;
    logToScreen(`🎨 Theme switched to ${isDark ? 'Light' : 'Dark'} mode`);
}

function showAbout() {
    alert('GradePro v2.0\n\nProfessional Student Assessment System\nBuilt for JavaScript Learning\nAll activities fully functional!');
}

function showContact() {
    alert('📧 Contact:\nadmin@gradepro.com\nsupport@gradepro.com\n\n💬 All exercises working 100%');
}

// ========================================
// JAVASCRIPT FUNDAMENTALS (1-7)
// ========================================
function runLogic(num) {
    menu.classList.add('hidden');
    viewTitle.innerText = `JavaScript Fundamentals - Exercise ${num}`;
    logToScreen(`🎯 Starting Logic Exercise ${num}`);

    switch(num) {
        case 1: // Alert & Console
            workArea.innerHTML = `
                <div class="activity-card">
                    <h3><i class="fas fa-bell"></i> 1. Alert & Console</h3>
                    <p>Alerts and console logging for user interaction</p>
                    <button class="btn btn-primary" onclick="showAlerts()">🔔 Test Alerts</button>
                    <button class="btn btn-secondary" onclick="consoleDemo()">📝 Console Demo</button>
                    <div id="alert-output" class="output-box mt-3"></div>
                </div>
            `;
            break;
        case 2: // Variables/Types
            workArea.innerHTML = `
                <div class="activity-card">
                    <h3><i class="fas fa-tag"></i> 2. Variables & Data Types</h3>
                    <div class="type-grid">
                        <div class="type-item"><strong>Number:</strong> <span id="numDemo">42</span></div>
                        <div class="type-item"><strong>String:</strong> <span id="strDemo">"Hello JS"</span></div>
                        <div class="type-item"><strong>Boolean:</strong> <span id="boolDemo">true</span></div>
                        <div class="type-item"><strong>Array:</strong> <span id="arrDemo">[1,2,3]</span></div>
                    </div>
                    <button class="btn btn-primary" onclick="demoVariables()">🔄 Update Variables</button>
                </div>
            `;
            demoVariables();
            break;
        case 3: // Math Calculator
            workArea.innerHTML = `
                <div class="calculator-simple">
                    <h3><i class="fas fa-calculator"></i> 3. Math Calculator</h3>
                    <div class="calc-inputs">
                        <input type="number" id="num1" placeholder="First number">
                        <select id="operator">
                            <option value="+">+</option>
                            <option value="-">-</option>
                            <option value="*">×</option>
                            <option value="/">÷</option>
                        </select>
                        <input type="number" id="num2" placeholder="Second number">
                    </div>
                    <button class="btn btn-primary btn-lg mt-3" onclick="simpleCalc()">🧮 Calculate</button>
                    <div id="math-result" class="result-box mt-3"></div>
                </div>
            `;
            break;
        case 4: // Prompt Input
            workArea.innerHTML = `
                <div class="activity-card">
                    <h3><i class="fas fa-keyboard"></i> 4. Prompt Input</h3>
                    <button class="btn btn-primary" onclick="promptNameDemo()">👤 Get Name</button>
                    <button class="btn btn-secondary" onclick="promptAgeDemo()">🎂 Get Age</button>
                    <button class="btn btn-success" onclick="promptCalcDemo()">🧮 Prompt Calculator</button>
                    <div id="prompt-output" class="output-box mt-3"></div>
                </div>
            `;
            break;
        case 5: // Conditionals
            workArea.innerHTML = `
                <div class="activity-card">
                    <h3><i class="fas fa-toggle-on"></i> 5. Conditionals (if/else)</h3>
                    <input type="number" id="conditionalInput" placeholder="Enter number (0-100)" min="0" max="100">
                    <button class="btn btn-primary" onclick="checkConditional()">✅ Check Number</button>
                    <div id="conditionalResult" class="result-box mt-3"></div>
                </div>
            `;
            break;
        case 6: // Loop Basics
            workArea.innerHTML = `
                <div class="activity-card">
                    <h3><i class="fas fa-redo"></i> 6. Loop Basics</h3>
                    <input type="number" id="loopCount" placeholder="Enter count (1-15)" min="1" max="15" value="5">
                    <button class="btn btn-primary" onclick="runLoopDemo()">🔁 Run For Loop</button>
                    <button class="btn btn-secondary" onclick="runWhileLoop()">🔄 While Loop</button>
                    <div id="loopOutput" class="output-box mt-3"></div>
                </div>
            `;
            break;
        case 7: // Event Button
            workArea.innerHTML = `
                <div class="activity-card">
                    <h3><i class="fas fa-mouse-pointer"></i> 7. Event Listeners</h3>
                    <button id="eventBtn1" class="btn btn-primary btn-lg mb-2">🖱️ Click Me!</button>
                    <button id="eventBtn2" class="btn btn-secondary btn-lg mb-2">🎨 Hover Me!</button>
                    <button id="eventBtn3" class="btn btn-success btn-lg mb-3">🔄 Double Click!</button>
                    <div id="eventOutput" class="output-box">Waiting for mouse events...</div>
                </div>
            `;
            setupEventDemo();
            break;
    }
}

// ========================================
// DOM MANIPULATION (1-8)
// ========================================
function runDom(num) {
    menu.classList.add('hidden');
    viewTitle.innerText = `DOM Manipulation - Exercise ${num}`;
    logToScreen(`🎨 Starting DOM Exercise ${num}`);

    switch(num) {
        case 1: // Change BG Color
            workArea.innerHTML = `
                <div class="activity-card">
                    <h3><i class="fas fa-palette"></i> 1. Change Background Color</h3>
                    <input type="color" id="bgColor" value="#3498db">
                    <button class="btn btn-primary" onclick="changeBgColor()">🎨 Apply Color</button>
                    <button class="btn btn-secondary" onclick="randomBgColor()">🎲 Random Color</button>
                    <button class="btn btn-success" onclick="resetBgColor()">🔄 Reset</button>
                </div>
            `;
            break;
        case 2: // Dark Mode Toggle
            workArea.innerHTML = `
                <div class="activity-card">
                    <h3><i class="fas fa-adjust"></i> 2. Dark Mode Toggle</h3>
                    <button class="btn btn-primary btn-lg" onclick="globalDarkMode()">🌙 Toggle Global Dark Mode</button>
                    <p class="mt-3">This affects the ENTIRE page!</p>
                </div>
            `;
            break;
        case 3: // Add List Items
            workArea.innerHTML = `
                <div class="activity-card">
                    <h3><i class="fas fa-plus"></i> 3. Dynamic List</h3>
                    <div class="input-group">
                        <input type="text" id="listItem" placeholder="Enter new item">
                        <button class="btn btn-primary" onclick="addListItem()">➕ Add Item</button>
                    </div>
                    <ul id="dynamicList" class="dynamic-list mt-3"></ul>
                </div>
            `;
            break;
        case 4: // Remove Paragraph
            workArea.innerHTML = `
                <div class="activity-card">
                    <h3><i class="fas fa-trash"></i> 4. Remove Elements</h3>
                    <div id="paragraphs">
                        <p class="removable-p" data-id="1">Paragraph 1 - Click to remove</p>
                        <p class="removable-p" data-id="2">Paragraph 2 - Click to remove</p>
                        <p class="removable-p" data-id="3">Paragraph 3 - Click to remove</p>
                        <p class="removable-p" data-id="4">Paragraph 4 - Click to remove</p>
                    </div>
                    <button class="btn btn-secondary mt-3" onclick="removeAll()">🗑️ Remove All</button>
                </div>
            `;
            setupRemoveDemo();
            break;
        case 5: // Char Counter
            workArea.innerHTML = `
                <div class="activity-card">
                    <h3><i class="fas fa-text-width"></i> 5. Character Counter</h3>
                    <textarea id="charText" placeholder="Start typing... (Max 280 chars)" rows="5" class="char-textarea"></textarea>
                    <div id="charCount" class="char-counter mt-2">0 / 280</div>
                </div>
            `;
            setupCharCounter();
            break;
        case 6: // Addition Tool
            workArea.innerHTML = `
                <div class="calculator-simple">
                    <h3><i class="fas fa-plus-circle"></i> 6. Addition Tool</h3>
                    <div class="calc-inputs">
                        <input type="number" id="addNum1" placeholder="Number 1" value="10">
                        <span style="font-size: 28px; margin: 0 15px; font-weight: bold;">+</span>
                        <input type="number" id="addNum2" placeholder="Number 2" value="20">
                    </div>
                    <button class="btn btn-primary btn-lg mt-3" onclick="addNumbers()">➕ Calculate Sum</button>
                    <div id="addResult" class="result-box mt-3"></div>
                </div>
            `;
            break;
        case 7: // Change Image
            workArea.innerHTML = `
                <div class="activity-card">
                    <h3><i class="fas fa-image"></i> 7. Image Gallery</h3>
                    <img id="dynamicImage" src="https://picsum.photos/400/250?random=1" alt="Dynamic Image" class="dynamic-img">
                    <div class="image-buttons mt-3">
                        <button class="btn btn-primary" onclick="changeImage(1)">🌳 Nature</button>
                        <button class="btn btn-primary" onclick="changeImage(2)">🏙️ City</button>
                        <button class="btn btn-primary" onclick="changeImage(3)">💻 Tech</button>
                        <button class="btn btn-secondary" onclick="randomImage()">🎲 Random</button>
                    </div>
                </div>
            `;
            break;
        case 8: // To-Do List
            workArea.innerHTML = `
                <div class="todo-container">
                    <h3><i class="fas fa-list"></i> 8. Complete To-Do List</h3>
                    <div class="todo-input">
                       